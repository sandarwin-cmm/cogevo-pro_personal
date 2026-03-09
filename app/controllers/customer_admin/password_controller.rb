class CustomerAdmin::PasswordController < ApplicationController
  before_action :set_locale, only: [:reset_password]
  def reminder
    render template: 'customer_admin/auth/reminder', layout: "layouts/provider/customer_admin/layout_plain"
  end

  def post_email
    reset_password_path = '/customer_admin/reminder'
    errors = ''
    errors += 'IDは必要です。' unless params[:login_id].present?
    @password = Password::post_email(params, current_provider_login_type)
    
    if @password['status'] != 1
      errors += '入力されたIDのメールアドレスは登録されていません。'
    end
    if errors.length.positive?
      flash[:errors] = errors
      return redirect_to reset_password_path
    end
    render template: 'customer_admin/auth/reminder_complete', layout: "layouts/provider/customer_admin/layout_plain"
  end

  def reset_password
    if params[:token].present?
      @password_reset =  Password::get_reset(params, current_provider_login_type)
      
      unless @password_reset['valid_token']
        
        flash[:flash_message] = 'URLの有効期限が切れました。'
        if current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER
          return redirect_to '/customer_admin/login'
        elsif current_provider_login_type == CONSTANTS::SES_LOGIN_TYPE_EMPLOYEE_USER
          return redirect_to '/login'
        end
      end
      if !@password_reset['email'].blank?
        render template: 'customer_admin/auth/password_reset', layout: "layouts/provider/customer_admin/layout_plain"
      else
        redirect_to '/customer_admin/login'
      end
    else
      render_not_found
    end
  end

  def post_reset
    @password_complete = Password::post_reset(params, current_provider_login_type)
    if @password_complete['status'] == true
      render template: 'customer_admin/auth/password_reset_complete', layout: "layouts/provider/customer_admin/layout_plain"
    else
      flash[:errors] = 'エラーが発生しています。'
      redirect_to '/customer_admin/login'
    end
  end

end
