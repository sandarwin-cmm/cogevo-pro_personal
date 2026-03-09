class Employee::AuthController < ApplicationController
  before_action :check_provider_company_employee_authentication!, only: [:login]
  def home
    render template: "/employee/auth/index", layout: "provider/employee/layout_plain"
  end

  def login
    if provider_employee_user_logged_in? && current_provider_employee_token.present?
      redirect_to "/dashboard"
      return
    end
    @data = params
    session[:customer_no] = @data[:customer_no]
    session[:flash_message_error] = nil
    @errors = []
    render 'employee/auth/login', layout: "layouts/provider/employee/layout_plain"
  end

  def post_login
    # set session login_type
    session[:provider_login_type] = CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
    # get remote ip address
    params[:ip_address] = ip_address
    @response = Auth.employee_login(params, current_provider_login_type)
    if @response.nil?
      flash[:flash_message_error] = true
      flash[:flash_message] = "入力された従業員番号とパスワードでログインできませんでした。"
      return redirect_to session[:customer_no].present? ? "/login?customer_no=#{session[:customer_no]}" : "/login"
    elsif !@response['error'].nil? # アカウントはロックされている場合
      flash[:flash_message_error] = true
      flash[:flash_message] = @response['error']
      return redirect_to session[:customer_no].present? ? "/login?customer_no=#{session[:customer_no]}" : "/login"
    end

    session[:flash_message] = nil
    session[:current_employee] = @response['provider_customer_user']
    session[:current_employee_uuid] = @response['uuid']
    session[:provider_employee_token] = @response['token']
    session[:employee_language] = @response['language']
    session[:customer_no] = params[:customer_no]
    session[:provider_company_user_code] = params[:provider_company_user_code]
    redirect_to '/dashboard'
  end

  def logout
    session[:provider_login_type] = nil
    session[:flash_message] = nil
    session[:provider_employee_token] = nil
    session[:current_employee_uuid] = nil
    session[:flash_message_error] = nil
    session[:customer_no] = nil
    session[:provider_company_user_code] = nil
    redirect_to "/login"
  end

end
