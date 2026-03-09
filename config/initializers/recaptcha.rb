Recaptcha.configure do |config|
  config.site_key   = Settings&.recaptcha&.site_key
  config.secret_key = Settings&.recaptcha&.secret_key
  config.skip_verify_env = Settings&.recaptcha&.skip_verify_env || config.skip_verify_env
end