class CustomerAdmin < ApplicationRecord

  def self.user_index(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.index)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    return JSON.parse(response.body) if response.status == OK
  end

  def self.user_list(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.list_user) do |request|
      request.body = { target: params[:target], dt_params: params }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.download_user_list(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.download_user_list) do |request|
      request.body = { from: params[:from], to: params[:to], search_params: params[:search_params] }.to_json
    end

    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.download_csv(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.download_csv) do |request|
      request.body = { tk: params[:tk], id: params[:id] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
  
  def self.create(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.create)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.check_email_exists(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.email_exist) do |request|
      request.body = { email: params[:email], uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.name_exist(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.name_exist) do |request|
      request.body = { name: params[:name], uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK  
  end

  def self.employee_code_exist(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.employee_code_exist) do |request|
      request.body = { employee_code: params[:employee_code], uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK  
  end

  def self.store(params, token, login_type)
    if params[:icon_image].present?
      conn = Faraday.new(url: Settings.api_host) do |faraday|
        faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
        faraday.headers['auth-user-type'] = login_type || ""
        faraday.request :multipart
      end
      payload = { name: params[:name], furigana: params[:furigana], birthyear: params[:birthyear], birthmonth: params[:birthmonth], birthdate: params[:birthdate], email: params[:email], gender: params[:gender], language: params[:language], password: params[:password], ipaddr: params[:ipaddr], employee_code: params[:employee_code],
                  icon_image: Faraday::UploadIO.new(params[:icon_image], params[:icon_image].content_type) }
      response = conn.post Settings.api.provider.customer_admin.user.store, payload

    else
      response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.store) do |request|
        request.body = { name: params[:name], furigana: params[:furigana], birthyear: params[:birthyear], birthmonth: params[:birthmonth], birthdate: params[:birthdate], email: params[:email], gender: params[:gender], language: params[:language], icon_image: params[:icon_image], employee_code: params[:employee_code], password: params[:password], ipaddr: params[:ipaddr] }.to_json
      end

    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK || response.status == UNPROCESSABLE_ENTITY
  end

  def self.generate_employee_code(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.generate_employee_code)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.user_delete(params, token, login_type)
    response = fraday_api(token, login_type).delete(Settings.api.provider.customer_admin.user.delete_user) do |request|
      request.body = { uuid: params[:uuid], ipaddr: params[:ipaddr] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end
     
  def self.import_upload_validation(params, token, login_type)
    conn = Faraday.new(url: Settings.api_host) do |faraday|
      faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
      faraday.headers['auth-user-type'] = login_type || ""
      faraday.request :multipart
    end
    payload = { upload_file: Faraday::UploadIO.new(params[:upload_file], params[:upload_file].content_type) }
    response = conn.post Settings.api.provider.customer_admin.user.import_upload_validation, payload
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.import_store(params, token, login_type)
    conn = Faraday.new(url: Settings.api_host) do |faraday|
      faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
      faraday.headers['auth-user-type'] = login_type || ""
      faraday.request :multipart
    end
    payload = { ipaddr: params[:ipaddr], upload_file: Faraday::UploadIO.new(params[:upload_file], params[:upload_file].content_type) }
    response = conn.post Settings.api.provider.customer_admin.user.import_store, payload
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.count_users(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.users_count)
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED
    
    JSON.parse(response.body) if response.status == OK
  end
  
  def self.show_remind(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.show_remind) do |request|
      request.body = { token: params[:token], u: params[:u] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.create_remind(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.create_remind) do |request|
      request.body = { setting_date: params[:provider_remind_mail_setting_date], setting_time: params[:provider_remind_mail_setting_time] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.create_remind_bulk(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.create_remind_bulk) do |request|
      request.body = { uuids: params[:uuids], settings: params[:settings] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.show(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.show) do |request|
      request.body = {
        uuid: params[:uuid]
      }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.edit(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.edit) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.update(params, token, login_type)
    if params[:icon_image].present?
      conn = Faraday.new(url: Settings.api_host) do |faraday|
        faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
        faraday.headers['auth-user-type'] = login_type || ""
        faraday.request :multipart
      end
      payload = {
        id: params[:id],
        uuid: params[:uuid],
        name: params[:name],
        furigana: params[:furigana],
        nickname: params[:nickname],
        birthyear: params[:birthyear],
        birthmonth: params[:birthmonth],
        birthdate: params[:birthdate],
        email: params[:email],
        gender: params[:gender],
        language: params[:language],
        employee_code: params[:employee_code],
        provider_company_user_code: params[:provider_company_user_code],
        ipaddr: params[:ipaddr],
        icon_image: Faraday::UploadIO.new(params[:icon_image], params[:icon_image].content_type)
      }
      payload[:password] = params[:password] if params[:password].present?
      response = conn.post Settings.api.provider.customer_admin.user.update, payload
    else
      response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.update) do |request|
        body = {
          id: params[:id],
          uuid: params[:uuid],
          name: params[:name],
          furigana: params[:furigana],
          nickname: params[:nickname],
          birthyear: params[:birthyear],
          birthmonth: params[:birthmonth],
          birthdate: params[:birthdate],
          email: params[:email],
          gender: params[:gender],
          language: params[:language],
          employee_code: params[:employee_code],
          provider_company_user_code: params[:provider_company_user_code],
          ipaddr: params[:ipaddr]
        }
        body[:password] = params[:password] if params[:password].present?
        request.body = body.to_json
      end
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK || response.status == UNPROCESSABLE_ENTITY
  end

  def self.edit_password(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.edit_password) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.update_password(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.customer_admin.user.update_password) do |request|
      request.body = {
        uuid: params[:uuid],
        new_password: params[:newPassword],
        ip_address: params[:ip_address]
      }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.get_remind_mail_setting(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.customer_admin.user.get_remind_mail_setting)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
end