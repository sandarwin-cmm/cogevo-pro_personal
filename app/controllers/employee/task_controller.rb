class Employee::TaskController < ApplicationController
  before_action :employee_language_handle
  before_action :authenticate_provider_employee_user!, only: [:dashboard]
  layout "provider/employee/dashboard_layout"

  def dashboard
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                        session[:employee_language]
                      else
                        I18n.default_locale
                      end
    @record = Dashboard::dashboard(params, current_provider_employee_token, current_provider_login_type)
    
    render template: '/employee/dashboard/dashboard'
    
  end

  def mental
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                        session[:employee_language]
                      else
                        I18n.default_locale
                      end
    chart_line = Task::mental(params, current_provider_employee_token, current_provider_login_type)

    render json: chart_line, status: :ok
  end

  def graph_motivational
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                        session[:employee_language]
                      else
                        I18n.default_locale
                      end
    graph_motivational = Dashboard::graph_motivational(params, current_provider_employee_token, current_provider_login_type)

    render json: graph_motivational, status: :ok
  end

  def mental_health
    mental_value = Dashboard::mental_health(current_provider_employee_token, current_provider_login_type)

    render json: mental_value, status: :ok
  end

  def motivation
    motivation = Dashboard::motivation(current_provider_employee_token, current_provider_login_type)

    render json: motivation, status: :ok
  end

  def graph_mental_health
    params[:locale] = if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
                        session[:employee_language]
                      else
                        I18n.default_locale
                      end
    graph_mental_health = Dashboard::graph_mental_health(params, current_provider_employee_token, current_provider_login_type)

    render json: graph_mental_health, status: :ok
  end
end