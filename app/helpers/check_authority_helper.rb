module CheckAuthorityHelper
  include SessionsHelper
  # 管理者サイト
  def has_authority?(item, authorities)
    current_authority = current_customer_admin_user['member_authorities']
    is_login_privileged? || current_authority[item][authorities]
  end

  def is_login_privileged?
    current_customer_admin_user['role'] == 'privileged'
  end

  def is_login_admin?
    current_customer_admin_user['role'] == 'admin'
  end

  def is_login_general_user?
    current_customer_admin_user['role'] == 'general'
  end

  def is_checkbox_disabled?(chk_type, current_role, authority)
    case chk_type
    when 'readable'
      authority['creatable'] || authority['updatable'] || authority['deletable'] || authority['bulk_operationable'] || authority['operationable'] || authority['authority_settingable']
    else
      !is_login_privileged? && is_admin?(current_role)
    end
  end
  
  def is_admin?(role)
    role == 'admin'
  end
end
