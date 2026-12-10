#!/bin/bash
# Usage: ./scripts/init-npmrc.sh <repository> <domain> <domain_owner> [profile]
aws codeartifact login --tool npm --repository "$1" --domain "$2" --domain-owner "$3" --region "eu-west-3" ${4:+--profile "$4"}
