terraform {
  required_version = ">= 1.0.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

module "aws_vm" {
  source         = "./modules/aws"
  name           = var.name
  region         = var.region
  instance_type  = var.instance_type
  ami            = var.ami
  disk_size      = var.disk_size
}