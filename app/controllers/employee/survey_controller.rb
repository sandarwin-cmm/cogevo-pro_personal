class Employee::SurveyController < ApplicationController
  before_action :employee_language_handle
  before_action :check_provider_company_employee_authentication!
  layout "provider/employee/layout"

  def index
    session[:login_type] = CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
    @surveys = ProviderSurvey.index(params, current_provider_employee_token, current_provider_login_type)
  end

  def send_answers
    @surveys = ProviderSurvey.send_answers(params, current_provider_employee_token, current_provider_login_type)
    render json: @surveys, status: :ok
  end

  def complete
    @finished_id = params[:finished]
  end
end
