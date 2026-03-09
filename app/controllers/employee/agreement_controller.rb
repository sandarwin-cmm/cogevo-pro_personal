class Employee::AgreementController < ApplicationController
  layout false

  before_action :employee_language_handle, only: [:index]

  def index
    render template: '/employee/agreement/index'
  end

  def agreement_user
    @agreement = Api.agreement(current_provider_employee_token, current_provider_login_type)
    session[:current_employee]['agreement'] = @agreement['agreement']
    render json: @agreement, status: :ok
  end
end