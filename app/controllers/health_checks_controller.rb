class HealthChecksController < ApplicationController
  def index
    render plain: 'ok', status: :ok
  end
end
