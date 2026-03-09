require 'nokogiri'
require 'open-uri'
class Task::TaskController < ApplicationController
  before_action :employee_language_handle
  before_action :authenticate_provider_employee_user!
  skip_before_action :verify_authenticity_token, only: [:task_main]

  def init
    @finished_id = params[:finished]
    render 'employee/user/task/init'
  end

  def task_main
    params[:ab001c_tele_login_user_uuid] = session[:AB001C_TELE_LOGIN_USER_UUID]
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                            session[:employee_language]
                          else
                            I18n.default_locale
                          end
    d = Task.task_main(params, current_provider_employee_token, current_provider_login_type)
    data = d

    render json: data, status: :ok
  end

  def index
    redirect_to "/dashboard"
  end

  def result
    if params[:key].present?
      next_task = Task::check_next_task(params, current_provider_employee_token, current_provider_login_type)
      if next_task.present?
        redirect_to "/contents/task_#{next_task['code']}/task_#{next_task['code']}.html?key=#{params[:key]}" and return
      else
        params[:locale] = "ja"
        @result = Task::result(current_provider_employee_token, params, current_provider_login_type)
        if @result['conclusion_count'] < 1
          redirect_to '/task' and return
        elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
          redirect_to "/user/task/result?trigger=#{params[:trigger]}&key=#{params[:key]}" and return
        end
      end
    else
      redirect_to '/dashboard' and return
    end
  end
end