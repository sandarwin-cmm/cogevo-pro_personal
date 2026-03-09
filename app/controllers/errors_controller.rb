class ErrorsController < ApplicationController
  include ApplicationHelper
  def show
    # from config/initializers/exceptions_app.rb
    env = request.env
    Rails.logger.debug env["action_dispatch.exception"].inspect
    status_code = ActionDispatch::ExceptionWrapper.new(env, env["action_dispatch.exception"]).status_code
    Rails.logger.debug status_code
    message = case status_code
              when 400, 401, 403, 404, 408, 414
                'File not found.'
              when 500
                'Internal Server Error'
              when 502
                'Bad Gateway'
              when 503
                'Service Unavailable'
              else
                'Server Error'
              end
    render_error(status_code, message)
  end

  private

  def render_error(status, message)
    @status = status
    @message = message
    @redirect_url = home_redirect_path
    render template: 'error', layout: 'plain_layout', status:
  end
end
