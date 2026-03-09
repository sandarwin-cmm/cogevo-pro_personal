class Employee::ChangePasswordController < ApplicationController
  before_action :set_locale, only: [:index]
  layout "provider/employee/layout_plain"
  def index
    @provider_customer_code = session[:customer_no]
  end

  def complete
    response = Password::change_complete(params, current_provider_login_type)
    return render template: 'employee/change_password/complete' if response['password_check_status'] == true
    flash[:flash_message_password_error] = CONSTANTS::FIRST_TIME_PASSWORD_INVALID 
    redirect_to '/change_password'
  end
end