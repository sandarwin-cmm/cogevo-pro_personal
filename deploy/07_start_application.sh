#!/bin/bash
set -e

# mount s3fs
su -l ec2-user -c "cd $APP_ROOT_PATH && ./s3fs_mount.sh"
# Restart nginx
sudo systemctl restart nginx
# Start puma service
sudo systemctl start puma.service
