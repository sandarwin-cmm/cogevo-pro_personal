module CONSTANTS
  # Login type - administrator user
  SES_LOGIN_TYPE_ADMINISTRATOR = "administrator_user".freeze
  # Login type - provider company admin user
  SES_LOGIN_TYPE_COMPANY_ADMIN_USER = "company_admin_user".freeze
  # Login type - provider company employee user
  SES_LOGIN_TYPE_EMPLOYEE_USER = "employee_user".freeze

  PREFIX_UUID_COMPANY_ADMIN = "COMPANY_ADMIN_UUID_".freeze
  # provider admin label
  LABEL_HEALTH_COMPANY = "企業".freeze
  LABEL_PERSON_IN_CHARGE = "担当者".freeze
  LABEL_MEMBER = "メンバー".freeze
  EMPLOYEE = "従業員".freeze
  MANAGE_COMPANY_NAME = "株式会社トータルブレンケア".freeze
  CUP_MAX_SCORE = 17

  # 初回パスワード不正
  FIRST_TIME_PASSWORD_INVALID = "初回のパスワードが正しくありません。".freeze
end
