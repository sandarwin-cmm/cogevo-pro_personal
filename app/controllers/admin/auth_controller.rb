class Admin::AuthController < ApplicationController
  before_action :check_provider_administrator_authentication!, only: [:login]
  def login
    @errors = []
    return render 'admin/auth/login', layout: "layouts/provider/admin/layout_plain"
  end

  def post_login
    # 認証コード確認
    if params['is_verify_otp'] == 'true'
      response = Auth.verify_otp(params[:otp_code], session[:current_provider_administrator_user_id], ip_address)
      res = JSON.parse(response.body)

      if res['status'] == 0
        @otp_invalid_msg = res['message']
        @is_login_success = true
        render 'admin/auth/login', layout: "layouts/provider/admin/layout_plain"
      else
        session[:provider_administrator_token] = res['data']['token']
        session[:provider_administrator] = res['data']['administrator']
        redirect_to '/admin/customers'
      end

      return
    end
    # 認証コード再送信
    if params['is_verify_otp'] == 'false'
      Auth.mail_send(session[:current_provider_administrator_user_id])
      @resend_msg = "再送信しました。"
      @is_login_success = true
      render 'admin/auth/login', layout: "layouts/provider/admin/layout_plain"
      return 
    end
    session[:provider_administrator_login_type] = CONSTANTS::SES_LOGIN_TYPE_ADMINISTRATOR
    response = Auth.administrator_login(params, current_provider_login_type)
    unless response.status == 200
      flash[:errors] = "入力されたメールアドレスとパスワードでログインできませんでした。"
      flash[:email] = params[:email]
      redirect_to '/admin/login'
      return
    end
    
    res = JSON.parse(response.body)

    if res['error'].present?
      flash[:errors] = res['error']
      redirect_to '/admin/login'
      return
    end

    session[:current_provider_administrator_user_id] = res['administrator_id']
    session[:current_provider_administrator_user_uuid] = res['uuid']

    @is_login_success = res['is_login_success']
    # 認証コード送信
    Auth.mail_send(res['administrator_id'])
    render 'admin/auth/login', layout: "layouts/provider/admin/layout_plain"
  end

  def logout
    params[:ip_address] = ip_address
    params[:uuid] = session[:current_provider_administrator_user_uuid]

    session[:provider_administrator_token] = nil
    session[:current_provider_administrator_user_uuid] = nil
    session[:provider_administrator_login_type] = nil
    redirect_to '/admin/login'
    return 
  end
end
