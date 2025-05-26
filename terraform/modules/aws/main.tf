resource "aws_instance" "this" {
  ami                    = var.ami
  instance_type          = var.instance_type
  availability_zone      = "${var.region}a"
  tags = {
    Name = var.name
  }

  root_block_device {
    volume_size = var.disk_size
    volume_type = "gp2"
  }
}