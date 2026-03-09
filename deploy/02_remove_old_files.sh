#!/bin/bash
set -e

if sudo mount|grep s3fs; then
  echo "Need unmount s3"
else
  # remove
  sudo rm -rf $APP_ROOT_PATH
  sudo mkdir -p $APP_ROOT_PATH
fi