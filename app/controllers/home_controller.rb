class HomeController < ApplicationController
  def index
    respond_to do |format|
      format.html { render :index }
      format.any { redirect_to root_path }
    end
  end
end
