class Dashboard < ApplicationRecord
  def self.dashboard(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.dashboard.dashboard) do |request|
      request.body = { locale: params[:locale] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.graph_mental_health(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.dashboard.graph_mental_health) do |request|
      request.body = { locale: params[:locale] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.graph_motivational(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.dashboard.graph_motivational) do |request|
      request.body = { locale: params[:locale] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.mental_health(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.dashboard.mental_health)

    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.motivation(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.provider_customer.dashboard.motivation)

    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end
end
