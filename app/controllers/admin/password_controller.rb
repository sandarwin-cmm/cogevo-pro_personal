class Admin::PasswordController < ApplicationController
  before_action :set_locale, only: [:reset_password]
  def reminder
    render template: 'admin/auth/reminder', layout: "layouts/provider/admin/layout_plain"
  end

  def post_email
    session[:provider_administrator_login_type] = CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
    reset_password_path = '/admin/reminder'
    errors = ''
    errors += 'メールは必要です。<br>' unless params[:email].present?
    @password = Password::admin_post_email(params, session[:provider_administrator_login_type])
    if @password['status'] != 1
      errors += '入力されたメールアドレスは登録されていません。'
    end
    if errors.length.positive?
      flash[:errors] = errors
      return redirect_to reset_password_path
    end
    render 'admin/auth/reminder_complete', layout: "layouts/provider/admin/layout_plain"
  end

  def reset_password
    session[:provider_administrator_login_type] = CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
    if params[:token].present?
      @password_reset =  Password::admin_get_reset(params, session[:provider_administrator_login_type])
      unless @password_reset['valid_token']
        flash[:flash_message] = 'URLの有効期限が切れました。'
        return redirect_to '/admin/login'
      end
      if !@password_reset['email'].blank?
        render 'admin/auth/password_reset', layout: "layouts/provider/admin/layout_plain"
      else
        return redirect_to '/admin/login'
      end
    else
      render_not_found
    end
  end

  def post_reset
    session[:provider_administrator_login_type] = CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
    @password_complete = Password::admin_post_reset(params, session[:provider_administrator_login_type])
    if @password_complete['status'] == true
      render 'admin/auth/password_reset_complete', layout: "layouts/provider/admin/layout_plain"
    else
      flash[:errors] = 'エラーが発生しています。'
      return redirect_to '/admin/login'
    end
  end

end
