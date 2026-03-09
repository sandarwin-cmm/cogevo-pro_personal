#!/bin/bash
set -e

sudo s3fs $TASK_CONTENT_S3_BUCKET $TASK_CONTENT_S3_BUCKET_MOUNT_DIR -o passwd_file=${HOME}/.passwd-s3fs,nonempty,allow_other,umask=002,endpoint=ap-northeast-1,iam_role=auto
