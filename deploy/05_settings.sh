#!/bin/bash
# update credentials
su -l ec2-user -c "cd $APP_ROOT_PATH && rm config/credentials.yml.enc"
su -l ec2-user -c "cd $APP_ROOT_PATH && EDITOR='mate --wait' bin/rails credentials:edit"
