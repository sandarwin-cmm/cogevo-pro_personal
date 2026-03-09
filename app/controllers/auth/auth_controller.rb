class Auth::AuthController < ApplicationController

  def admin
    redirect_to '/admin/login'
  end

  def company_admin
    redirect_to '/customer_admin/login'
  end

  # def employee
  #   redirect_to '/employee/login'
  # end

end
