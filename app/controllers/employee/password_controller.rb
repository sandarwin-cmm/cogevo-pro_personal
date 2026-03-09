class Employee::PasswordController < ApplicationController
  before_action :set_locale, only: [:reset_password]
  def reminder
    @customer_no = session[:customer_no]
    render template: 'employee/auth/reminder', layout: "layouts/provider/admin/layout_plain"
  end

  def post_user_code
    @customer_no = session[:customer_no]
    reset_password_path = '/reminder'
    errors = ''
    errors += '従業員番号は必要です。' unless params[:provider_company_user_code].present?
    @password = Password::employee_post_user_code(params, current_provider_login_type)
    if @password['status'] != 1
      errors += '入力された企業番号と従業員番号は登録されていません。'
    end
    if errors.length.positive?
      flash[:errors] = errors
      return redirect_to reset_password_path
    end
    render template: 'employee/auth/reminder_complete', layout: "layouts/provider/admin/layout_plain"
  end

  def reset_password
    @customer_no = session[:customer_no]
    if params[:token].present?
      @password_reset =  Password::employee_get_reset(params, current_provider_login_type)
      unless @password_reset['valid_token']
        flash[:flash_message] = 'URLの有効期限が切れました。'
        if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER
          return redirect_to '/customer_admin/login'
        elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
          return redirect_to '/login'
        end
      end
      if !@password_reset['email'].blank?
        render template: 'employee/auth/password_reset', layout: "layouts/provider/admin/layout_plain"
      else
        redirect_to '/login'
      end
    else
      render_not_found
    end
  end

  def post_reset
    @customer_no = session[:customer_no]
    @password_complete = Password::employee_post_reset(params, current_provider_login_type)
    if @password_complete['status'] == true
      render template: 'employee/auth/password_reset_complete', layout: "layouts/provider/admin/layout_plain"
    else
      flash[:errors] = 'エラーが発生しています。'
      redirect_to '/login'
    end
  end

end
