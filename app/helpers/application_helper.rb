module ApplicationHelper
  def home_redirect_path
    @redirect_url = request.original_fullpath
    if @redirect_url.include? "/customer_admin/"
      if session[:provider_company_admin_token].present?
        '/customer_admin/users'
      else
        '/customer_admin/logout'
      end
    elsif @redirect_url.include? "/admin/"
      if session[:provider_administrator_token].present?
        '/admin/customers'
      else
        '/admin/logout'
      end
    else
      session[:provider_employee_token].present? ? '/dashboard' : '/logout'
    end
  end
end
