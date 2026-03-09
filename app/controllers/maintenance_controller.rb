class MaintenanceController < ApplicationController
  before_action :device_session
  layout false
  def maintenance; end

  def app_reset_android; end

  def app_reset; end
end
