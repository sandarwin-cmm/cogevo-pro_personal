class TaskApi < ApplicationRecord
  def self.task_init(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.provider_customer.task_api.task_init) do |request|
      request.body = { course_type: params[:course_type], task_id: params[:task_id], cogevo_api_tasks_log_api_usage: params[:cogevo_api_tasks_log_api_usage], login_type:, ab001c_tele_login_user_uuid: params[:ab001c_tele_login_user_uuid], finished: params[:finished] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end
end