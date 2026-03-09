Rails.application.configure do
  config.exceptions_app = lambda { |env|
    Rails.logger.error "*****************************************************************"
    Rails.logger.error env["action_dispatch.exception"].inspect
    Rails.logger.error "*****************************************************************"
    ErrorsController.action(:show).call(env)
  }
end
