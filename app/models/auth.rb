class Auth < ApplicationRecord
  def self.administrator_login(params, login_type)
    fraday_api(nil, login_type).post(Settings.api.provider.admin.auth.create) do |request|
      request.body = { email: params[:email], password: params[:password], ip_address: params[:ip_address] }.to_json
    end
  end

  def self.company_admin_login(params, _current_login_type)
    response = fraday_api.post(Settings.api.provider.customer_admin.auth.create) do |request|
      request.body = { login_id: params[:login_id], password: params[:password], login_type: _current_login_type, ip_address: params[:ip_address] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.employee_login(params, _current_login_type)
    response = fraday_api.post(Settings.api.provider.employee.auth.create) do |request|
      request.body = { provider_company_user_code: params[:provider_company_user_code], password: params[:password], provider_customer_code: params[:customer_no], login_type: _current_login_type, ip_address: params[:ip_address] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.verify_otp(otp_code, current_user_id, ip_address)
    response = fraday_api.post(Settings.api.provider.admin.auth.verify_otp) do |request|
      request.body = { otp_code: otp_code, current_administrator_user_id: current_user_id, ip_address: }.to_json
    end
  end

  def self.mail_send(current_user_id)
    response = fraday_api.get(Settings.api.provider.admin.auth.mail_send) do |request|
      request.body = { current_administrator_user_id: current_user_id }.to_json
    end
  end
end