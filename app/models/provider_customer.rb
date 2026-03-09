class ProviderCustomer < ApplicationRecord
  
  def self.create(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.create)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end
  
  def self.store(params, token, login_type)
    conn = Faraday.new(url: Settings.api_host) do |faraday|
      faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
      faraday.headers['auth-user-type'] = login_type
    end

    # Build base payload
    payload = {
      name: params[:name],
      furigana: params[:furigana],
      company_name: params[:company_name],
      email: params[:email],
      max_user: params[:max_user],
      customer_id: params[:customer_id],
      password: params[:password],
      provider_customer_code: params[:provider_customer_code]
    }

    # Check if a file exists
    if params[:icon_image].present? && params[:icon_image].is_a?(ActionDispatch::Http::UploadedFile)
      conn.request :multipart
      payload[:icon_image] = Faraday::UploadIO.new(
        params[:icon_image].tempfile.path,
        params[:icon_image].content_type,
        params[:icon_image].original_filename
      )
      response = conn.post(Settings.api.provider.admin.customer.store) do |req|
        req.body = payload
      end
    else
      # No file, send JSON
      conn.headers['Content-Type'] = 'application/json'
      response = conn.post(Settings.api.provider.admin.customer.store, payload.to_json)
    end

    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == 200
  end

  def self.show(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.show) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.edit(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.edit) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.update(params, token, login_type)
    if params[:icon_image].present?
      conn = Faraday.new(url: Settings.api_host) do |faraday|
        faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
        faraday.headers['auth-user-type'] = login_type
        faraday.request :multipart
      end
      payload = { uuid: params[:uuid], companyName: params[:companyName], customerName: params[:customerName], customerNameFurigana: params[:customerNameFurigana],
                  companyMail: params[:companyMail], companyMaxUser: params[:companyMaxUser],
                  icon_image: Faraday::UploadIO.new(params[:icon_image], params[:icon_image].content_type) }
      response = conn.put Settings.api.provider.admin.customer.update, payload
    else
      response = fraday_api(token, login_type).put(Settings.api.provider.admin.customer.update) do |request|
        request.body = { uuid: params[:uuid], companyName: params[:companyName], customerName: params[:customerName], customerNameFurigana: params[:customerNameFurigana],
                         companyMail: params[:companyMail], companyMaxUser: params[:companyMaxUser] }.to_json
      end
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK || response.status == UNPROCESSABLE_ENTITY
  end

  def self.edit_id(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.edit_id) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.update_id(params, token, login_type)
    response = fraday_api(token, login_type).put(Settings.api.provider.admin.customer.update_id) do |request|
      request.body = { uuid: params[:uuid], newId: params[:newId] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.edit_password(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.edit_password) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.update_password(params, token, login_type)
    response = fraday_api(token, login_type).put(Settings.api.provider.admin.customer.update_password) do |request|
      request.body = { uuid: params[:uuid], newPassword: params[:newPassword] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.generate_customer_code(token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.generate_customer_code)
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end

  def self.customer_code_exist(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.customer_code_exist) do |request|
      request.body = { provider_customer_code: params[:provider_customer_code], uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK  
  end

  def self.id_exist(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.customer.id_exist) do |request|
      request.body = { customer_id: params[:customer_id]}.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK  
  end

end
