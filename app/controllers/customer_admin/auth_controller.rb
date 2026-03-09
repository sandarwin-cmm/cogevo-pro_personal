class CustomerAdmin::AuthController < ApplicationController
  before_action :check_provider_company_admin_authentication!, only: [:login]
  def login
    session[:flash_message_error] = nil
    @errors = []
    render 'customer_admin/auth/login', layout: "layouts/provider/customer_admin/layout_plain"
  end

  def post_login
    # set session login_type
    session[:provider_login_type] = CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER
    # get remote ip address
    params[:ip_address] = ip_address
    @response = Auth.company_admin_login(params, CONSTANTS::SES_LOGIN_TYPE_COMPANY_ADMIN_USER)
    if @response.nil?
      flash[:flash_message_error] = true
      flash[:flash_message] = "入力されたIDとパスワードでログインできませんでした。"
      return redirect_to '/customer_admin/login'
    elsif !@response['error'].nil? # アカウントはロックされている場合
      flash[:flash_message_error] = true
      flash[:flash_message] = @response['error']
      return redirect_to '/customer_admin/login'
    end
    session[:flash_message] = nil
    session[:current_company_admin_uuid] = @response['uuid']
    session[:provider_company_admin_token] = @response['token']
    redirect_to '/customer_admin/users'
  end

  def logout
    # get remote ip address
    params[:ip_address] = ip_address
    session[:provider_login_type] = nil
    session[:flash_message] = nil
    redirect_url = '/customer_admin/login'
    session[:provider_company_admin_token] = nil
    session[:flash_message_error] = nil
    redirect_to redirect_url
  end

end
