#!/bin/bash
set -e

# Stop puma service
sudo systemctl stop puma.service
if sudo mount|grep s3fs; then
  # unmount s3fs
  sudo umount $TASK_CONTENT_S3_BUCKET_MOUNT_DIR
fi