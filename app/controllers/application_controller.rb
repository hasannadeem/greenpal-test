class ApplicationController < ActionController::Base
  # Temporarily comment out browser restrictions to test
  # allow_browser versions: :modern

  # Add explicit content type handling
  before_action :set_default_response_format

  private

  def set_default_response_format
    request.format = :html unless request.format && request.format.symbol
  end
end
