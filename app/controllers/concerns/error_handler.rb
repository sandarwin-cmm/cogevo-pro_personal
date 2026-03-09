module ErrorHandler
  extend ActiveSupport::Concern

  include ApplicationHelper

  included do
    # Rescure 400 bad_request
    rescue_from ApplicationRecord::BadRequestError, with: :render_bad_request
    # Rescure 401 unauthorized
    rescue_from ApplicationRecord::UnauthorizedError, with: :render_unauthorized
    # Rescure 404 not_found
    rescue_from ApplicationRecord::ResourceNotFoundError, with: :render_not_found
    # Rescure 500 internal_server_error
    rescue_from ApplicationRecord::InternalServerError, with: :render_internal_server_error
  end

  # 400 bad_request
  def render_bad_request
    status = 400
    @status = status
    @message = 'Bad Request'
    @redirect_url = home_redirect_path
    render template: 'error', layout: 'plain_layout', status:
  end

  # 401 unauthorized
  def render_unauthorized
    flash[:errors] = '認証エラーが発生しています。'
    if provider_admin_url?
      redirect_to '/admin/logout'
    elsif provider_customer_admin_url?
      redirect_to '/customer_admin/logout'
    elsif provider_host?
      redirect_to '/logout'
    end
  end

  # 404 not_found
  def render_not_found
    status = 404
    @status = status
    @message = 'File not found.'
    @redirect_url = home_redirect_path
    render template: 'error', layout: 'plain_layout', status:
  end

  # 500 internal_server_error
  def render_internal_server_error
    status = 500
    @status = status
    @message = 'Internal Server Error'
    @redirect_url = home_redirect_path
    render template: 'error', layout: 'plain_layout', status:
  end
end
