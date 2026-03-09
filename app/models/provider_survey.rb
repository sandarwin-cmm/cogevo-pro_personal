class ProviderSurvey < ApplicationRecord
  def self.index(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.employee.survey.index) do |request|
      request.body = params.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.send_answers(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.employee.survey.send_answers) do |request|
      request.body = params.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end
end