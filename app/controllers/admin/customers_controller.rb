class Admin::CustomersController < ApplicationController
  before_action :authenticate_provider_administrator!
  before_action :set_locale, only: [:edit_password]
  layout "provider/admin/layout"

  def index
    render template: '/admin/customers/index'
  end
  
  def list_customer
    list = Admin.list_customer(params, current_provider_administrator_token, current_provider_login_type)
    meta = list['meta']
    results = list['datas']
    customer_data = {
      iTotalRecords: list['data_count'],
      iTotalDisplayRecords: meta['total_count'],
      aaData: results
    }
    render json: customer_data, status: :ok
  end

  def create
    @old_data = flash[:old_data] || {}
    @results = ProviderCustomer.create(current_provider_administrator_token, current_provider_login_type)
    render template: '/admin/customers/create'
  end

  def store
    @results = ProviderCustomer.store(params, current_provider_administrator_token, current_provider_login_type)
    if @results['flash_message_error'].present?
      flash[:flash_message_error] = @results['flash_message_error']
      flash[:old_data] = params.slice(:name, :furigana, :company_name, :email, :max_user, :provider_customer_code, :customer_id).transform_keys(&:to_s)
      redirect_to '/admin/customers/create'
    end

    if @results['flash_message_success'] == true
      session[:provider_customer_name] = @results['name']
      flash[:flash_message_success] =  @results['flash_message_success']
      @old_data = {}
      redirect_to '/admin/customers/create'
    end
  end


  def show
    if params[:uuid].present?
      @customer = ProviderCustomer::show(params, current_provider_administrator_token, current_provider_login_type)
      if @customer['has_customer'] == false
        redirect_to '/admin/customers'
      else
        render template: '/admin/customers/show'
      end
    else
      redirect_to '/admin/customers'
    end
  end

  def delete_customer
    list = Admin::delete_customer(params, current_provider_administrator_token, current_provider_login_type)
    render json: list, status: :ok
  end

  def edit
    if params[:uuid].present?
      @provider_admin_customer = ProviderCustomer.edit(params, current_provider_administrator_token, current_provider_login_type)
      if @provider_admin_customer['has_customer'] == false
        redirect_to '/admin/customers'
      elsif @provider_admin_customer['has_customer_account'] == false
        redirect_to '/admin/customers'
      else
        render template: '/admin/customers/edit'
      end
    else
      redirect_to '/admin/customers'
    end
  end

  def update
    unless params[:uuid]
      redirect_to '/admin/customers'
    end
    @provider_admin_customer = ProviderCustomer.update(params, current_provider_administrator_token, current_provider_login_type)

    if @provider_admin_customer['has_customer'] == false
      redirect_to '/admin/customers'
    end
    if @provider_admin_customer['has_customer_account'] == false
      redirect_to '/admin/customers'
    end
    if @provider_admin_customer['flash_message_error']
      flash[:flash_message_error] = @provider_admin_customer['flash_message_error']
      redirect_to "/admin/customers/edit?uuid=#{params[:uuid]}"
    end
    return unless @provider_admin_customer['flash_message_success'] == true

    flash[:flash_message_success] = @provider_admin_customer['flash_message_success']
    redirect_to "/admin/customers/edit?uuid=#{params[:uuid]}"
  end
  
  def edit_id
    @old_data = flash[:old_data] || {}
    return redirect_to '/admin/customers' unless params[:uuid].present?

    @data = ProviderCustomer.edit_id(params, current_provider_administrator_token, current_provider_login_type)
    return redirect_to '/admin/customers' if @data['has_customer'] == false
    return redirect_to '/admin/customers' if @data['has_customer_account'] == false

    render template: 'admin/customers/edit_id'
  end

  def update_id
    unless params[:uuid]
      redirect_to '/admin/customers'
    end
    @data = ProviderCustomer.update_id(params, current_provider_administrator_token, current_provider_login_type)
    if @data['has_customer'] == false
      redirect_to '/admin/customers'
    end
    if @data['has_customer_account'] == false
      redirect_to '/admin/customers'
    end
    if @data['flash_message_error']
      flash[:flash_message_error] = @data['flash_message_error']
      flash[:old_data] = params.slice(:newId)
      redirect_to "/admin/customers/edit_id?uuid=#{params[:uuid]}"
    end
    return unless @data['flash_message_success'] == true

    flash[:flash_message_success] = @data['flash_message_success']
    @old_data = {}
    redirect_to "/admin/customers/edit_id?uuid=#{params[:uuid]}"
    
  end

  def edit_password
    return redirect_to '/admin/customers' unless params[:uuid].present?

    @data = ProviderCustomer.edit_password(params, current_provider_administrator_token, current_provider_login_type)
    return redirect_to '/admin/customers' if @data['has_customer'] == false
    return redirect_to '/admin/customers' if @data['has_customer_account'] == false

    render template: 'admin/customers/edit_password'
  end

  def update_password
    unless params[:uuid]
      redirect_to '/admin/customers'
    end
    @data = ProviderCustomer.update_password(params, current_provider_administrator_token, current_provider_login_type)
    if @data['has_customer'] == false
      redirect_to '/admin/customers'
    end
    if @data['has_customer_account'] == false
      redirect_to '/admin/customers'
    end
    return unless @data['flash_message_success'] == true

    flash[:flash_message_success] = @data['flash_message_success']
    redirect_to "/admin/customers/edit_password?uuid=#{params[:uuid]}"
  end

  def generate_customer_code
    @result = ProviderCustomer.generate_customer_code(current_provider_administrator_token, current_provider_login_type)
    render json: @result, status: :ok
  end

  def check_customer_code_exists
    @res = ProviderCustomer.customer_code_exist(params, current_provider_administrator_token, current_provider_login_type)
    render json: @res, status: :ok
  end

  def check_id_exist
    @res = ProviderCustomer.id_exist(params, current_provider_administrator_token, current_provider_login_type)
    render json: @res, status: :ok
  end
end
