# RedisHelpers
module RedisHelpers
  extend ActiveSupport::Concern

  def redis
    redis_url = ENV.fetch('REDIS_URL', Settings.redis.url)

    @redis ||= Redis.new(url: "#{redis_url}/1")
  end
end