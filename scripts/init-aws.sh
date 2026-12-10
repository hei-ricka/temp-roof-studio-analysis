#!/bin/bash
# Usage: ./scripts/init-aws.sh <access_key_id> <secret_access_key> <region> [profile]
P=${4:+--profile "$4"}
aws configure set aws_access_key_id "$1" $P
aws configure set aws_secret_access_key "$2" $P
aws configure set ${4:+profile.$4.}region "$3"
