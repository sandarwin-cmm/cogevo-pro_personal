class ApplicationRecord
  # 400 Bad Request Error
  class BadRequestError < StandardError; end

  # 401 Unauthorized Error
  class UnauthorizedError < StandardError; end

  # 404 Record Not Found Error
  class ResourceNotFoundError < StandardError; end

  # 500 Internal Server Error
  class InternalServerError < StandardError; end

  # Status Code
  OK = 200
  CREATED = 201
  BAD_REQUEST = 400
  UNAUTHORIZED = 401
  NOT_FOUND = 404
  INTERNAL_SERVER_ERROR = 500
  UNPROCESSABLE_ENTITY = 422

  def self.url_with_id(url, id)
    url.gsub(':id', id.to_s)
  end

  def self.url_with_token(url, token)
    url.gsub(':token', token.to_s)
  end

  # fetch_full_url
  def self.fetch_full_url(endpoint)
    Settings.api_host + endpoint
  end

  # fraday_api connection
  def self.fraday_api(token = nil, login_type = nil)
    Faraday.new(
      url: Settings.api_host,
      headers: {
        'Content-Type' => 'application/json',
        'Authorization' => token ? "Bearer #{token}" : "",
        'auth-user-type' => login_type || ""
      } 
    ) do |builder|
      builder.options[:timeout] = 3600
    end
  end
end
