class ApplicationController < ActionController::Base
  # Status Code
  OK = 200
  CREATED = 201
  BAD_REQUEST = 400
  NOT_FOUND = 404
  UNAUTHORIZED = 401
  UNPROCESSABLE_ENTITY = 422

  # Current customer user
  attr_reader :current_customer_user_data
  # Current customer admin user
  attr_reader :current_admin_data
  # Current personal user
  attr_reader :current_personal_data
  # Current provider admin data
  attr_reader :current_company_admin_data
  # Current provider employee data
  attr_reader :current_provider_employee_data
  # Current provider administrator data
  attr_reader :current_administrator_data

  # helper
  include SessionsHelper
  include HostChecksHelper
  # concerns
  include ErrorHandler
  include Authenticator
  include RedisHelpers
  include AclHandler
  # before_action
  # before_action :check_authentication!
  # before_action :check_auth
  helper_method :current_admin_data
  helper_method :current_personal_data
  helper_method :current_customer_user_data
  helper_method :current_company_admin_data
  helper_method :current_provider_employee_data
  helper_method :current_administrator_data

  def ip_address
    request.remote_ip
  end

  private

  def current_administrator_data
    return @current_administrator_data if @current_administrator_data.present?

    @current_administrator_data = Api.current_administrator_data(session[:provider_administrator_token], current_provider_login_type)

    @current_administrator_data
  end

  def current_company_admin_data
    return @current_company_admin_data if @current_company_admin_data.present?

    @current_company_admin_data = Api.current_company_admin_data(session[:provider_company_admin_token], current_provider_login_type)

    @current_company_admin_data
  end

  def check_provider_employee_user_initial_password_changed!
    # 初回のパスワード変更済みかどうか確認
    if @current_provider_employee_data && !@current_provider_employee_data.key?('login_at')
      return redirect_to '/logout'
    elsif @current_provider_employee_data && @current_provider_employee_data['login_at'].nil?
      return redirect_to '/change_password'
    end

    nil
  end

  def current_provider_employee_data
    return @current_provider_employee_data if @current_provider_employee_data.present?

    @current_provider_employee_data = Api.current_provider_employee_data(session[:provider_employee_token], current_provider_login_type)

    @current_provider_employee_data
  end

  def agreement_employee_auth
    employee_account = session[:current_employee]
    if employee_account.nil?
      return redirect_to '/login'
    elsif employee_account['agreement'] != 1
      return redirect_to '/agreement'
    end

    nil
  end

  def employee_language_handle
    I18n.locale = session[:employee_language]
  end

  def set_locale
    I18n.locale = "ja"
  end

end
