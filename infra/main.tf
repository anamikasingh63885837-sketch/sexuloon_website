terraform {
  required_version = ">= 1.6"
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.40"
    }
    vercel = {
      source  = "vercel/vercel"
      version = "~> 5.3"
    }
  }

  cloud {
    organization = "brand"
    workspaces { name = "production" }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

provider "vercel" {
  api_token = var.vercel_api_token
  team      = var.vercel_team_id
}

# Cloudflare zone is created out-of-band (registrar set Cloudflare as nameservers).
data "cloudflare_zone" "brand" {
  name = var.root_domain
}
