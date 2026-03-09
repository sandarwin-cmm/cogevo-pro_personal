Rails.application.routes.draw do
  # root to: 'admin/auth#login'
  root to: 'employee/auth#home'
  get "/health_checks", to: "health_checks#index"

  get '/admin', to: 'auth/auth#admin'
  get '/customer_admin', to: 'auth/auth#company_admin'
  # get '/login', to: 'auth/auth#employee'

  get '/task', to: 'task/task#index'
  post '/task-main', to: 'task/task#task_main'
  get "/task/result", to: "task/task#result"
  # 管理者向けサイト
  namespace :admin do
    # 認証
    get 'login', to: 'auth#login'
    post 'login', to: 'auth#post_login'
    get 'logout', to: 'auth#logout'
    get '/reminder', to: 'password#reminder'
    post '/reminder', to: 'password#post_email'
    get '/password/reset', to: 'password#reset_password'
    post '/password/reset_complete', to: 'password#post_reset'

    resources :customers do
      get 'list_customer', on: :collection
      get 'create', on: :collection
      post 'store', on: :collection
      get 'show', on: :collection
      get 'edit', on: :collection
      post 'update', on: :collection
      get 'edit_id', on: :collection
      post 'update_id', on: :collection
      get 'edit_password', on: :collection
      post 'update_password', on: :collection
      post 'delete_customer', on: :collection
      get 'generate_customer_code', on: :collection
      get 'check_customer_code_exists', on: :collection
      get 'check_id_exist', on: :collection
    end

    resources :members do
      get 'list_member', on: :collection
      get 'show', on: :collection
      get 'edit', on: :collection
      post 'update', on: :collection
      get 'edit_password', on: :collection
      post 'update_password', on: :collection
      get 'create', on: :collection
      post 'store', on: :collection
      post 'delete_account', on: :collection
      get 'check_email_exist', on: :collection
    end
  end

  # 企業管理者向けサイト
  namespace :customer_admin do
    # 認証
    get 'login', to: 'auth#login'
    post 'login', to: 'auth#post_login'
    get 'logout', to: 'auth#logout'
    get '/reminder', to: 'password#reminder'
    post '/reminder', to: 'password#post_email'
    get '/password/reset', to: 'password#reset_password'
    post '/password/reset_complete', to: 'password#post_reset'
    # 従業員
    resources :users do  
      get 'list_user', on: :collection
      post 'users_count', on: :collection    
      # 従業員を一括登録
      get 'import', on: :collection
      post 'import_upload_validation', on: :collection 
      post 'import_store', on: :collection
      get 'template', on: :collection
      get 'usage', on: :collection
      # 従業員を編集
      get 'create', on: :collection
      post 'store', on: :collection
      get 'edit', on: :collection
      post 'update', on: :collection
      get 'edit_password', on: :collection
      post 'update_password', on: :collection
      get 'check_user_name_exists', on: :collection
      get 'check_email_exists', on: :collection
      get 'check_employee_code_exists', on: :collection
      get 'provider_remind_mail_setting', on: :collection
      post 'download_users_list', on: :collection
      get 'download_csv', on: :collection
      # 従業員を削除
      post 'delete_user', on: :collection
      post 'provider_remind_mail_setting_store', on: :collection
      post 'provider_remind_mail_settings_store', on: :collection
      get 'generate_employee_code', on: :collection
    end
  end

  # 従業員向けサイト
  # 認証
  get 'login', to: 'employee/auth#login'
  post 'login', to: 'employee/auth#post_login'
  get "/dashboard", to: "employee/task#dashboard"
  get 'logout', to: 'employee/auth#logout'
  get '/reminder', to: 'employee/password#reminder'
  post '/reminder', to: 'employee/password#post_user_code'
  get '/password/reset', to: 'employee/password#reset_password'
  post '/password/reset_complete', to: 'employee/password#post_reset'
  resources :task_api, path: 'user/task_api', controller: 'employee/user/task_api' do
    post 'task_init', on: :collection
  end
  resources :task, path: 'user/task', controller: 'employee/user/task', only: [:index] do
    get 'result', on: :collection
    get 'mental', on: :collection
    get 'motivation_result', on: :collection
  end
  resources :task, controller: 'employee/task', only: [:index] do
    get 'dashboard', on: :collection
    get 'mental', on: :collection
    post 'task_init', on: :collection
    post 'task_main', on: :collection
    get 'graph_motivational', on: :collection
    get 'graph_mental_health', on: :collection
    get 'mental_health', on: :collection
    get 'motivation', on: :collection
  end
  resources :survey, controller: 'employee/survey', only: [:index] do
    post 'send_answers', on: :collection
    get 'complete', on: :collection
  end
  resources :change_password, controller: 'employee/change_password', only: [:index] do
    post 'complete', on: :collection
  end
  namespace :task do
    resources :task do
      get 'init', on: :collection
    end
  end
end