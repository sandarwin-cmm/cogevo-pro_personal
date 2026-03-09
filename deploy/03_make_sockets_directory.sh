#!/bin/bash
set -e

sudo mkdir -p $APP_ROOT_PATH/tmp/sockets
sudo chown -R ec2-user $APP_ROOT_PATH/tmp/sockets
sudo chown -R ec2-user $APP_ROOT_PATH
