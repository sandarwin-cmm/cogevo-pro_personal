module SessionsHelper
  # current_user login type
  def current_login_type
    session[:login_type] || CONSTANTS::SES_LOGIN_TYPE_PERSONAL_USER
  end

  # current_provider login type
  def current_provider_login_type
    if provider_customer_admin_url?
      CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER
    elsif provider_admin_url?
      CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
    else
      CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
    end
  end

  # current_customer token for admin or user
  def current_customer_token
    customer_admin_url? ? current_customer_admin_token : current_customer_user_token
  end

  # current_user token for customer user
  def current_customer_user_token
    session[:customer_user_token] || ''
  end

  # current_user token for customer admin user
  def current_customer_admin_token
    session[:customer_admin_user_token] || ''
  end

  # current_user token for provider admin user
  def current_provider_company_admin_token
    session[:provider_company_admin_token] || ''
  end

  def current_provider_employee_token
    session[:provider_employee_token] || ''
  end

  # current_user for customer user
  def current_customer_user
    return @current_customer_user_data ||= current_customer_user_data unless current_customer_user_token.blank?

    nil
  end

  # user_logged_in for customer user
  def customer_user_logged_in?
    !!current_customer_user
  end

  # current_user for customer admin user
  def current_customer_admin_user
    return @current_admin_data ||= current_admin_data unless current_customer_admin_token.blank?

    nil
  end

  # current_user for company provider admin user
  def current_provider_company_admin_user
    return @current_company_admin_data ||= current_company_admin_data unless current_provider_company_admin_token.blank?

    nil
  end

  # user_logged_in for customer admin user
  def customer_admin_user_logged_in?
    !!current_customer_admin_user
  end

  # current_user for provider employee user
  def current_provider_employee_user
    return @current_provider_employee_data ||= current_provider_employee_data unless current_provider_employee_token.blank?

    nil
  end

  # user_logged_in for provider company admin 
  def provider_company_admin_user_logged_in?
    !!current_provider_company_admin_user
  end

  # current_user for provider employee user
  def provider_employee_user_logged_in?
    !!current_provider_employee_user
  end

  # token for provider administrator
  def current_provider_administrator_token
    session[:provider_administrator_token] || ''
  end

  # current_user for administrator provider
  def current_provider_administrator
    return @current_administrator_data ||= current_administrator_data unless current_provider_administrator_token.blank?

    nil
  end

  # check if provider admin is logged in
  def provider_administrator_logged_in?
    !!current_provider_administrator
  end
end
