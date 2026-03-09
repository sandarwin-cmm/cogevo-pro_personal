class Employee::LicenseController < ApplicationController
  before_action :authenticate_provider_employee!, only: [:index, :create]
  def index
    @response = License.index(current_provider_employee_token, current_provider_login_type)
    render template: 'employee/license/index', layout: "layouts/provider/employee/layout_plain"
  end

  def create
    @response = License.create(current_provider_employee_token, current_provider_login_type)

    if (@response['status']).zero?
      return redirect_to '/logout' if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER

      return redirect_to '/customer_admin/logout'
    end

    session[:AB001C_COMPANY_EMPLOYEE_LICENSE] = @response['license']
    render template: 'employee/license/create', layout: "layouts/provider/employee/layout_plain"
  end

  def setting_device_force
    @response = License.setting_device_force(current_provider_employee_token, current_provider_login_type)
    render json: @response, status: :ok
  end

end