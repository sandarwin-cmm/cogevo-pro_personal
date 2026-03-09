class Employee::User::TaskApiController < ApplicationController
  layout "provider/employee/layout"

  def task_init
    session[:login_type] = CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
    session[:NK2P_USER_TASK_SELECTED_COURSE_TYPE] = params[:course_type]
    params[:cogevo_api_tasks_log_api_usage] = session[:COGEVO_API_TASKS_LOG_API_USAGE]
    params[:ab001c_tele_login_user_uuid] = session[:AB001C_TELE_LOGIN_USER_UUID]
    params[:finished] = params[:finished]
    @response = TaskApi.task_init(params, current_provider_employee_token, current_provider_login_type)
    session[:NK2P_USER_TASK_SELECTED_TASK_ID] = params[:task_id]

    render json: @response, status: :ok
  end
end