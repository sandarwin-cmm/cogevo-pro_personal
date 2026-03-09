class Admin < ApplicationRecord

  def self.index(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.index)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.list_customer(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.list_customer) do |request|
      request.body = { dt_params: params }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.delete_customer(params, token, login_type)
    response = fraday_api(token, login_type).delete(Settings.api.provider.admin.customer.delete_customer) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
end