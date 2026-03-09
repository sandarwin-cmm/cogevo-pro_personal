class Employee::User::TaskController < ApplicationController
  before_action :employee_language_handle
  before_action :authenticate_provider_employee_user!
  layout "provider/employee/layout"

  def index
    redirect_to "/dashboard"
  end

  def result
    if params[:key].present?
      next_task = Task::check_next_task(params, current_provider_employee_token, current_provider_login_type)
      if next_task.present?
        redirect_to "/contents/task_#{next_task['code']}/task_#{next_task['code']}.html?key=#{params[:key]}"
      else
        params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                            session[:employee_language]
                          else
                            I18n.default_locale
                          end
        @result = Task::result(current_provider_employee_token, params, current_provider_login_type)
        if @result['conclusion_count'] < 1
          redirect_to '/task'
        end
      end
    else
      redirect_to '/task'
    end
  end

  def motivation_result
    if params[:key].present?
      params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                          session[:employee_language]
                        else
                          I18n.default_locale
                        end
      @result = Task::motivation_result(params, current_provider_employee_token, current_provider_login_type)
      if @result.count < 1
        redirect_to '/task'
      end
    else
      redirect_to '/task'
    end
  end

  def mental
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                        session[:employee_language]
                      else
                        I18n.default_locale
                      end
    response = Task::mental_result(params, current_provider_employee_token, current_provider_login_type)
    render json: response, status: :ok
  end

end