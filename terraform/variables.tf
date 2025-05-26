variable "name" {
  description = "Name of the instance"
  type        = string
}

variable "region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 instance type (e.g., t2.micro)"
  type        = string
  default     = "t2.micro"
}

variable "ami" {
  description = "AMI ID for the instance"
  type        = string
}

variable "disk_size" {
  description = "Root volume size (in GB)"
  type        = number
  default     = 8
}