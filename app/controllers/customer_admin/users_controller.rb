require 'csv'
require 'rqrcode'
require 'chunky_png'
require 'tempfile'
class CustomerAdmin::UsersController < ApplicationController
  before_action :authenticate_provider_company_admin_user!
  before_action :set_locale, only: [:edit_password]

  layout "provider/customer_admin/layout"

  def index
    @results = CustomerAdmin.user_index(current_provider_company_admin_token, current_provider_login_type)
  end

  def list_user
    @users = CustomerAdmin.user_list(params, current_provider_company_admin_token, current_provider_login_type)
    meta = @users['meta']
    results = @users['results']
    user_data = {
      iTotalRecords: @users['data_count'],
      iTotalDisplayRecords: meta['total_count'],
      aaData: results
    }
    render json: user_data, status: :ok
  end

  def create
    @old_data = flash[:old_data] || {}
    @results = CustomerAdmin.create(current_provider_company_admin_token, current_provider_login_type)
  end

  def store
    params[:ipaddr] = ip_address

    session[:user_language] = if params[:language] == 1
                                :ja
                              else
                                :en
                              end
    raw_password = params[:password]
    @results = CustomerAdmin.store(params, current_provider_company_admin_token, current_provider_login_type)

    if @results['error_message'].present?
      flash[:error_message] = @results['error_message']
    end
    session[:user_name] = @results["name"]
    flash[:flash_message_success] = @results['flash_message_success']
    if @results['flash_message_error'].present?
      flash[:flash_message_error] = @results['flash_message_error']
      flash[:old_data] = params.slice(:name, :furigana, :gender, :birthyear, :birthmonth, :birthdate, :email, :employee_code, :language).transform_keys(&:to_s)
    end
    redirect_to '/customer_admin/users/create'
  end

  def generate_employee_code
    @result = CustomerAdmin.generate_employee_code(current_provider_company_admin_token, current_provider_login_type)
    render json: @result, status: :ok
  end

  def show
    if params[:uuid].present?
      @results = CustomerAdmin.show(params, current_provider_company_admin_token, current_provider_login_type)
      if @results['has_user'] == false
        redirect_to '/customer_admin/login'
      end
    else
      redirect_to '/customer_admin/users'
    end
  end

  def check_email_exists
    @res = CustomerAdmin.check_email_exists(params, current_provider_company_admin_token, current_provider_login_type)
    render json: @res, status: :ok
  end

  def check_user_name_exists
    @res = CustomerAdmin.name_exist(params, current_provider_company_admin_token, current_provider_login_type)
    render json: @res, status: :ok
  end

  def check_employee_code_exists
    @res = CustomerAdmin.employee_code_exist(params, current_provider_company_admin_token, current_provider_login_type)
    render json: @res, status: :ok
  end

  def import
    render template: 'customer_admin/users/import'
  end

  def template
    headers = %w[氏名 ふりがな 性別 生年月日 従業員番号 パスワード 言語 メールアドレス]
    bom = %w[EF BB BF].map { |e| e.hex.chr }.join
    csv_data = CSV.generate(bom, headers:, write_headers: true) do |csv|
    end
    send_data csv_data, filename: "cogevo-provider_company_user_import.csv", type: :csv
  end

  def usage
    file_name = 'cogevo-provider_company_user_import_format.txt'
    file_path = "#{Rails.root}/public/template/" + file_name

    temp_name = 'tempory_file'
    temp_path = Tempfile.new(temp_name)
    File.open(temp_path, "w+") do |f|
      f.write(File.read(file_path))
    end

    text = ""
    
    text = "#{text}\n"

    ifile = File.new(file_path)
    data = ifile.readlines # read file contents into array - data

    ifile.close

    data.insert(57, text) # insert new line into data array
    File.open(file_path, "w") do |f| 
      data.each do |dt|
        f << dt
      end
    end
    file = File.read(file_path)
    send_data file, filename: "cogevo-provider_company_user_import_format.txt", type: 'text'
    File.open(file_path, "w+") do |f|
      f.write(File.read(temp_path))
    end
    temp_path.close
    temp_path.unlink
  end

  def import_upload_validation
    @user_data = CustomerAdmin::import_upload_validation(params, current_provider_company_admin_token, current_provider_login_type)
    render json: @user_data, status: :ok
  end

  def import_store
    params[:ipaddr] = ip_address

    @user_data = CustomerAdmin::import_store(params, current_provider_company_admin_token, current_provider_login_type)
    session[:users_count] = @user_data["users_count"]
    render json: @user_data, status: :ok
  end

  def users_count
    @results = CustomerAdmin::count_users(current_provider_company_admin_token, current_provider_login_type)
    render json: @results, status: :ok
  end

  def remind_mail
    render template: 'customer_admin/users/provider_remind_mail_setting'
  end

  def download_users_list
    data = CustomerAdmin.download_user_list(params, current_provider_company_admin_token, current_provider_login_type)
    render json: data, status: :ok
  end

  # PoC_csv出力処理
  def download_csv
    if params[:tk].present?
      data = CustomerAdmin.download_csv(params, current_provider_company_admin_token, current_provider_login_type)
      unless data.present? && data['has_download_job'] != false
        return redirect_to "/customer_admin/logout"
      end
      if File.extname(data['filename']) === '.csv'
        csv_data = data['csv']
        bom = %w[EF BB BF].map { |e| e.hex.chr }.join
        csv = CSV.generate(bom, headers: true) do |csv_out|
          csv_data.split("\n").each do |row|
            parsed_line = params[:task_log] ? row.split(";") : CSV.parse_line(row)
            csv_out << parsed_line
          end
        end
        send_data csv, filename: data['filename'], type: 'text/csv'
      elsif File.extname(data['filename']) === '.zip'
        zip_data = Base64.decode64(data['csv'])
        send_data zip_data, filename: data['filename'], type: 'application/zip', disposition: 'attachment'
      end
    else
      redirect_to "/"
    end
  end

  # 従業員を削除
  def delete_user
    params[:ipaddr] = ip_address
    @users = CustomerAdmin.user_delete(params, current_provider_company_admin_token, current_provider_login_type)
    session[:users_count] = @users['users_count']
    render json: @users, status: :ok
  end

  def provider_remind_mail_setting
    @remind_mail_setting = CustomerAdmin::get_remind_mail_setting(current_provider_company_admin_token, current_provider_login_type)
    render template: 'customer_admin/users/provider_remind_mail_setting'
  end

  def edit
    if params[:uuid].present?
      @results = CustomerAdmin.edit(params, current_provider_company_admin_token, current_provider_login_type)
      if @results['has_user'] == true
        render template: 'customer_admin/users/edit'
      else
        redirect_to '/customer_admin/login'
      end
    else
      redirect_to '/customer_admin/users'
    end
  end
  
  def update
    params[:ipaddr] = ip_address
    session[:user_language] = if params[:language] == 1
                                :ja
                              else
                                :en
                              end
    raw_password = params[:password]
    @results = CustomerAdmin.update(params, current_provider_company_admin_token, current_provider_login_type)
    if @results['error_message'].present?
      flash[:error_message] = @results['error_message']
    end
    session[:user_name] = @results["name"]
    flash[:flash_message_success] = @results['flash_message_success']
    if @results['flash_message_error'].present?
      flash[:flash_message_error] = @results['flash_message_error']
    end
    # Redirect to the edit page instead of create
    redirect_to "/customer_admin/users/edit?uuid=#{params[:uuid]}"
  end

  def edit_password
    return redirect_to '/customer_admin/users' unless params[:uuid].present?

    @data = CustomerAdmin.edit_password(params, current_provider_company_admin_token, current_provider_login_type)
    return redirect_to '/customer_admin/users' if @data['has_employee'] == false

    render template: 'customer_admin/users/edit_password'
  end

  def update_password
    unless params[:uuid]
      redirect_to "/customer_admin/users"
    end
    @data = CustomerAdmin.update_password(params, current_provider_company_admin_token, current_provider_login_type)
    if @data['has_employee'] == false
      redirect_to "/customer_admin/users"
    end
    return unless @data['flash_message_success'] == true

    flash[:flash_message_success] = @data['flash_message_success']
    redirect_to "/customer_admin/users/edit_password?uuid=#{params[:uuid]}"
  end

  def provider_remind_mail_settings_store
    settings = params[:settings]
    req_params = {
      settings:
    }
    CustomerAdmin.create_remind_bulk(
      req_params,
      current_provider_company_admin_token,
      current_provider_login_type
    )
    render json: { status: 1 }, status: :ok
  rescue StandardError => e
    render json: { status: 0, error: e.message }, status: 200
  end
end