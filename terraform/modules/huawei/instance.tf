provider "huaweicloud" {
  region     = var.region
  access_key = var.access_key
  secret_key = var.secret_key
}

resource "huaweicloud_compute_instance" "vm" {
  name     = var.name
  image_id = "image-id"     # Dependente do OS
  flavor_id = "flavor-id"   # Baseado em CPU/memory

  root_volume {
    size       = var.disk
    volume_type = "SATA"
  }
}