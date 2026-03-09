class Admin::MembersController < ApplicationController
  before_action :authenticate_provider_administrator!
  before_action :set_locale, only: [:edit_password]
  layout "provider/admin/layout"

  def index; end

  def list_member
    @data = Member.member_list(params, current_provider_administrator_token, current_provider_login_type)
    meta = @data['meta']
    results = @data['results']
    member_data = {
      iTotalRecords: @data['data_count'],
      iTotalDisplayRecords: meta['total_count'],
      aaData: results
    }
    render json: member_data, status: :ok
  end

  def show
    return redirect_to '/admin/members' unless params[:uuid].present?

    @data = Member.show(params, current_provider_administrator_token, current_provider_login_type)
    return redirect_to '/admin/members' if @data['has_administrator'] == false

    render template: '/admin/members/show'
  end

  def edit
    @old_data = flash[:old_data] || {}
    return redirect_to '/admin/members' unless params[:uuid].present?

    @data = Member.edit(params, current_provider_administrator_token, current_provider_login_type)
    return redirect_to '/admin/members' if @data['has_administrator'] == false

    render template: '/admin/members/edit'
  end

  def update
    unless params[:uuid].present?
      redirect_to "/admin/members"
    end
    params[:ip_address] = ip_address
    @data = Member.update(params, current_provider_administrator_token, current_provider_login_type)
    if @data['has_administrator'] == false
      redirect_to "/admin/members"
    end
    if @data['redirect_message'] == true
      flash[:errors] = @data['messages']
      flash[:old_data] = params.slice(:company, :email, :person).transform_keys(&:to_s)
      redirect_to "/admin/members/edit?uuid=#{params[:uuid]}"
    end
    return unless @data['flash_message_success'] == true

    flash[:flash_message_success] = @data['flash_message_success']
    redirect_to "/admin/members/edit?uuid=#{params[:uuid]}"
  end

  def edit_password
    return redirect_to '/admin/members' unless params[:uuid].present?

    @data = Member.edit_password(params, current_provider_administrator_token, current_provider_login_type)
    return redirect_to '/admin/members' if @data['has_administrator'] == false

    return render template: '/admin/members/edit_password'
  end

  def update_password
    unless params[:uuid]
      redirect_to '/admin/members'
    end
    params[:ip_address] = ip_address
    @data = Member.update_password(params, current_provider_administrator_token, current_provider_login_type)
    if @data['has_administrator'] == false
      redirect_to '/admin/members'
    end
    return unless @data['flash_message_success'] == true

    flash[:flash_message_success] = @data['flash_message_success']
    redirect_to "/admin/members/edit_password?uuid=#{params[:uuid]}"
  end

  def create
    @old = flash[:old_data] || {}
  end

  def store
    response = Member.store(params, current_provider_administrator_token, current_provider_login_type)
    @data = JSON.parse(response.body)
    if response.status == OK
      if @data['messages'].present?
        flash[:errors] = @data['messages']
        flash[:old_data] = params.slice(:organization, :email, :name).transform_keys(&:to_s)
        redirect_to "/admin/members/create"
      end
      session[:member_name] = @data['name']
      return unless @data['flash_message_success'] == true

      flash[:flash_message_member_success] = @data['flash_message_success']
      @old = {}
    else
      flash[:errors] = []
      keys = @data.keys
      keys.each do |key|
        flash[:errors].push(@data[key][0])
      end
    end
    redirect_to "/admin/members/create"
  end

  def delete_account
    return unless params[:uuid].present?

    data = Member.delete_account(params, current_provider_administrator_token, current_provider_login_type)
    render json: data, status: :ok
  end

  def check_email_exist
    @res = Member.check_email_exist(params, current_provider_administrator_token, current_provider_login_type)
    render json: @res, status: :ok
  end

end
