class Member < ApplicationRecord

  def self.member_list(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.member.list_member) do |request|
      request.body = { dt_params: params }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.show(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.member.show) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.store(params, token, login_type)
    if params[:icon_image].present?
      conn = Faraday.new(url: Settings.api_host) do |faraday|
        faraday.headers['Authorization'] = token ? "Bearer #{token}" : ""
        faraday.headers['auth-user-type'] = login_type
        faraday.request :multipart
      end
      payload = { name: params[:name], 
                  email: params[:email],
                  organization: params[:organization],
                  password: params[:password],
                  icon_image: Faraday::UploadIO.new(params[:icon_image], params[:icon_image].content_type) }
      response = conn.post Settings.api.provider.admin.member.create, payload
    else
      response = fraday_api(token, login_type).post(Settings.api.provider.admin.member.create) do |request|
        request.body = { 
          name: params[:name], 
          email: params[:email],
          organization: params[:organization],
          password: params[:password]
        }.to_json
      end
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    response
  end

  def self.edit(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.member.edit) do |request|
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
      payload = { email: params[:email], 
                  person: params[:person], 
                  company: params[:company],
                  uuid: params[:uuid],
                  ip_address: params[:ip_address],
                  icon_image: Faraday::UploadIO.new(params[:icon_image], params[:icon_image].content_type) }
      response = conn.post Settings.api.provider.admin.member.update, payload

    else
      response = fraday_api(token, login_type).post(Settings.api.provider.admin.member.update) do |request|
        request.body = { 
          email: params[:email], 
          person: params[:person], 
          company: params[:company], 
          uuid: params[:uuid],
          ip_address: params[:ip_address]
        }.to_json
      end
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.edit_password(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.member.edit_password) do |request|
      request.body = { uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    JSON.parse(response.body) if response.status == OK
  end

  def self.update_password(params, token, login_type)
    response = fraday_api(token, login_type).post(Settings.api.provider.admin.member.update_password) do |request|
      request.body = { uuid: params[:uuid], new_password: params[:newPassword], ip_address: params[:ip_address] }.to_json
    end
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    raise UnauthorizedError if response.status == UNAUTHORIZED

    JSON.parse(response.body) if response.status == OK
  end

  def self.delete_account(params, token, login_type)
    response = fraday_api(token, login_type).delete(Settings.api.provider.admin.member.delete_account) do |request|
      request.body = { uuid: params[:uuid], ip_address: params[:ip_address] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR

    return JSON.parse(response.body) if response.status == OK
  end

  def self.check_email_exist(params, token, login_type)
    response = fraday_api(token, login_type).get(Settings.api.provider.admin.member.email_exist) do |request|
      request.body = { email: params[:email], uuid: params[:uuid] }.to_json
    end
    raise UnauthorizedError if response.status == UNAUTHORIZED
    raise InternalServerError if response.status == INTERNAL_SERVER_ERROR
    return JSON.parse(response.body) if response.status == OK
  end
end