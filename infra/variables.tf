variable "root_domain" {
  description = "Apex domain (no protocol, no www)"
  type        = string
  default     = "brand.in"
}

variable "cloudflare_api_token" {
  description = "Scoped to Zone:Read, Zone:Edit, DNS:Edit, WAF:Edit, Page Rules:Edit on the brand zone"
  type        = string
  sensitive   = true
}

variable "vercel_api_token" {
  type      = string
  sensitive = true
}

variable "vercel_team_id" {
  type    = string
  default = ""
}

variable "vercel_project_id" {
  type = string
}

variable "vercel_admin_project_id" {
  type        = string
  description = "Separate Vercel project for admin.brand.in"
}

variable "r2_public_endpoint" {
  type        = string
  description = "Cloudflare R2 public bucket endpoint (for cdn.brand.in)"
}

variable "ip_allowlist_admin" {
  description = "IPs allowed to hit admin.brand.in (office VPN egresses)"
  type        = list(string)
  default     = []
}
