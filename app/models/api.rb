class Api < ApplicationRecord
  def self.current_administrator_data(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.api.current_administrator_data)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
  
  def self.current_company_admin_data(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.api.current_company_admin_data)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.current_provider_employee_data(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.employee.api.current_provider_employee_data)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
end