class Task < ApplicationRecord
  
  def self.mental(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.task.mental) do |request|
      request.body = { locale: params[:locale] }.to_json
    end

    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.task_main(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.provider_customer.task_api.task_main) do |request|
      request.body = { type: params[:type], key: params[:key], tcode: params[:tcode], locale: params[:locale], resultdata: params[:resultdata], trigger: params[:trigger], ab001c_tele_login_user_uuid: params[:ab001c_tele_login_user_uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.check_next_task(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.provider_customer.task_api.check_next_task) do |request|
      request.body = { session: params[:key] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.result(token, params, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.task.result) do |request|
      request.body = { key: params[:key], locale: params[:locale], login_type:, cogevo_api_tasks_return_url: params[:cogevo_api_tasks_return_url], cross_marketing_connect: params[:cross_marketing_connect] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.mental_result(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.task.mental) do |request|
      request.body = { key: params[:key], locale: params[:locale] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.motivation_result(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.task.motivation_result) do |request|
      request.body = { key: params[:key], locale: params[:locale] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

end