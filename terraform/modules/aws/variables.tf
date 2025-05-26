variable "name" {
  description = "Name of the instance"
  type        = string
}

variable "region" {
  description = "AWS region"
  type        = string
}

variable "instance_type" {
  description = "Instance type"
  type        = string
}

variable "ami" {
  description = "AMI ID"
  type        = string
}

variable "disk_size" {
  description = "Root volume size"
  type        = number
}