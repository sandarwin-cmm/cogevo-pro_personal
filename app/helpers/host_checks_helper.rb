module HostChecksHelper
  def ip_address
    request.remote_ip
  end
  
  def current_host
    request.host
  end

  def current_port
    request.port
  end

  def current_url
    request.url
  end

  def current_url_with_port
    "http://#{current_host}:#{current_port}"
  end

  def check_current_host?(url_name)
    current_host.index(url_name) == 0
  end

  def check_current_port?(port_no)
    current_port == port_no
  end

  def personal_host?
    port_no = 3000
    url_name = "personal.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  def customer_host?
    port_no = 3001
    url_name_1 = "cloud.cogevo"
    url_name_2 = "cogevo"
    not_other_host = (!personal_host? && !cmc_admin_host? && !agency_host? && !ehime_daihatsu_host?)
    not_other_host || check_current_host?(url_name_1) || check_current_host?(url_name_2) || check_current_port?(port_no)
  end

  # プロバイダー従業員向けサイト
  def provider_host?
    port_no = 3006
    url_name = "mind.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  # 顧客利用者管理サイト
  def customer_admin_url?
    customer_host? && (current_url.include? "admin/")
  end

  def provider_customer_admin_url?
    provider_host? && (current_url.include? "customer_admin/")
  end

  def provider_admin_url?
    provider_host? && !provider_customer_admin_url? && (current_url.include? "admin/")
  end

  # agency domain
  def agency_host?
    port_no = 3002
    url_name = "agency.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  # cmc-admin domain
  def cmc_admin_host?
    port_no = 3003
    url_name = "cmc-admin.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  def ehime_daihatsu_host?
    port_no = 3004
    url_name = "driving.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  def company_admin_host?
    port_no = 3006
    url_name = "provider.cogevo"
    check_current_host?(url_name) || check_current_port?(port_no)
  end

  def ehime_daihatsu_admin_url?
    ehime_daihatsu_host? && (current_url.include? "admin/")
  end
end
