#!/bin/bash
su -l ec2-user -c "cd $APP_ROOT_PATH && bundle install --without development test"
