output "zone_id" {
  value = data.cloudflare_zone.brand.id
}

output "name_servers" {
  value = data.cloudflare_zone.brand.name_servers
  description = "Set these at the registrar"
}

output "dns_records" {
  value = {
    apex   = cloudflare_record.apex.hostname
    www    = cloudflare_record.www.hostname
    api    = cloudflare_record.api.hostname
    admin  = cloudflare_record.admin.hostname
    cdn    = cloudflare_record.cdn.hostname
    status = cloudflare_record.status.hostname
  }
}
