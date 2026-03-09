#!/bin/bash
set -e

# assets clobber
su -l ec2-user -c "cd $APP_ROOT_PATH && bin/rails assets:clobber"
# assets precompile
su -l ec2-user -c "cd $APP_ROOT_PATH && bin/rails assets:precompile"
