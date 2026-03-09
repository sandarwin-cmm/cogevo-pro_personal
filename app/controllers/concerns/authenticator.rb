module Authenticator
  extend ActiveSupport::Concern

  # authenticate_user for provider company admin user
  def authenticate_provider_company_admin_user!
    # check logged in
    provider_company_admin_user_logged_in? || render_unauthorized_for_provider_company_admin_user
    # check initail password changed 
    # check_provider_company_admin_user_initial_password_changed!
  end

  # render_unauthorized for provider company admin user
  def render_unauthorized_for_provider_company_admin_user
    if request.xhr?
      render json: { message: 'Unauthorized.' }, status: :unauthorized
    elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER
      redirect_to "/customer_admin/login"
    end
  end

  # authenticate_user for provider employee user
  def authenticate_provider_employee_user!
    # check logged in
    provider_employee_user_logged_in? || render_unauthorized_for_provider_employee_user
    # check initail password changed
    check_provider_employee_user_initial_password_changed!
  end

  # render_unauthorized for provider employee user
  def render_unauthorized_for_provider_employee_user
    if request.xhr?
      render json: { message: 'Unauthorized.' }, status: :unauthorized
    elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
      redirect_to "/login"
    end
  end

  def check_provider_company_employee_authentication!
    return unless request.original_url.include?('login') ||
                  request.original_url.include?('reminder') ||
                  request.original_url.include?('password/reset') ||
                  request.original_url.end_with?('/')
    return unless provider_employee_user_logged_in?
    return true if current_provider_employee_token.present?
    redirect_to '/', layout: "layouts/provider/admin/layout_plain"
  end

  def check_provider_company_admin_authentication!
    return unless (request.original_url.include? 'login') || (request.original_url.include? 'reminder') || (request.original_url.include? 'password/reset') || (request.original_url.end_with? '/')
    return unless provider_company_admin_user_logged_in?
    return true unless current_provider_company_admin_token.present?

    redirect_to '/customer_admin/users'
  end

  def check_provider_administrator_authentication!
    return unless (request.original_url.include? 'login') || (request.original_url.include? 'register') || (request.original_url.include? 'reminder') || (request.original_url.include? 'password/reset') || (request.original_url.end_with? '/')
    return unless provider_administrator_logged_in?
    return true unless current_provider_administrator_token.present?

    return redirect_to '/admin/customers'
  end

  def authenticate_provider_administrator!
    provider_administrator_logged_in? || render_unauthorized_for_administrator
  end

  # render_unauthorized for provider company admin user
  def render_unauthorized_for_administrator
    if request.xhr?
      render json: { message: 'Unauthorized.' }, status: :unauthorized
    elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
      return redirect_to "/admin/login"
    end
  end
end
