class Password < ApplicationRecord

  def self.admin_post_email(params, login_type)
    response = fraday_api(nil, login_type).post(Settings.api.provider.admin.password.reminder) do |request|
      request.body = { email: params[:email] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.admin_get_reset(params, login_type)
    response = fraday_api(nil, login_type).get(Settings.api.provider.admin.password.get_reset) do |request|
      request.body = { token: params[:token] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.admin_post_reset(params, login_type)
    response = fraday_api(nil, login_type).put(Settings.api.provider.admin.password.post_reset) do |request|
      request.body = { email: params[:email], token: params[:token], password: params[:password] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.post_email(params, login_type)
    response = fraday_api(nil, login_type).post(Settings.api.provider.customer_admin.password.reminder) do |request|
      request.body = { login_id: params[:login_id], login_type: }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.get_reset(params, login_type)
    response = fraday_api(nil, login_type).get(Settings.api.provider.customer_admin.password.get_reset) do |request|
      request.body = { token: params[:token] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.post_reset(params, login_type)
    response = fraday_api(nil, login_type).put(Settings.api.provider.customer_admin.password.post_reset) do |request|
      request.body = { email: params[:email], token: params[:token], password: params[:password] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.employee_post_user_code(params, login_type)
    response = fraday_api(nil, login_type).post(Settings.api.provider.employee.password.reminder) do |request|
      request.body = { provider_company_user_code: params[:provider_company_user_code],provider_customer_code: params[:provider_customer_code], login_type: }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.employee_get_reset(params, login_type)
    response = fraday_api(nil, login_type).get(Settings.api.provider.employee.password.get_reset) do |request|
      request.body = { token: params[:token] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.employee_post_reset(params, login_type)
    response = fraday_api(nil, login_type).put(Settings.api.provider.employee.password.post_reset) do |request|
      request.body = { email: params[:email], token: params[:token], password: params[:password], provider_company_user_code: params[:provider_company_user_code], provider_customer_code: params[:provider_customer_code] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.change_complete(params, login_type)
    response = fraday_api(nil, login_type).post(Settings.api.provider.employee.password.complete) do |request|
      request.body = { email: params[:email], token: params[:token], old_password: params[:old_password], password: params[:password], provider_company_user_code: params[:provider_company_user_code], provider_customer_code: params[:provider_customer_code] }.to_json    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
  
end
