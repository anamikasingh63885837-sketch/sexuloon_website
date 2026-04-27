# =============================================================================
# DNS records
# =============================================================================

resource "cloudflare_record" "apex" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "@"
  type    = "A"
  value   = "76.76.21.21" # Vercel apex
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "www" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "www"
  type    = "CNAME"
  value   = "cname.vercel-dns.com"
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "api" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "api"
  type    = "CNAME"
  value   = "cname.vercel-dns.com"
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "admin" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "admin"
  type    = "CNAME"
  value   = "cname.vercel-dns.com"
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "cdn" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "cdn"
  type    = "CNAME"
  value   = var.r2_public_endpoint
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "status" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "status"
  type    = "CNAME"
  value   = "statuspage.betterstack.com"
  proxied = false
  ttl     = 300
}

# Email auth
resource "cloudflare_record" "spf" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "@"
  type    = "TXT"
  value   = "v=spf1 include:_spf.resend.com -all"
  proxied = false
  ttl     = 300
}

resource "cloudflare_record" "dmarc" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "_dmarc"
  type    = "TXT"
  value   = "v=DMARC1; p=quarantine; rua=mailto:dmarc@${var.root_domain}; ruf=mailto:dmarc@${var.root_domain}; pct=100; adkim=s; aspf=s; sp=reject"
  proxied = false
  ttl     = 300
}

resource "cloudflare_record" "mta_sts_well_known" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "mta-sts"
  type    = "CNAME"
  value   = "cname.vercel-dns.com"
  proxied = true
  ttl     = 1
}

resource "cloudflare_record" "mta_sts_record" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "_mta-sts"
  type    = "TXT"
  value   = "v=STSv1; id=2026042701"
  proxied = false
  ttl     = 300
}

resource "cloudflare_record" "tls_rpt" {
  zone_id = data.cloudflare_zone.brand.id
  name    = "_smtp._tls"
  type    = "TXT"
  value   = "v=TLSRPTv1; rua=mailto:tlsrpt@${var.root_domain}"
  proxied = false
  ttl     = 300
}

# =============================================================================
# Zone settings — TLS, HTTPS upgrade, no-Tor block (we don't get traffic from there)
# =============================================================================

resource "cloudflare_zone_settings_override" "brand" {
  zone_id = data.cloudflare_zone.brand.id
  settings {
    always_use_https         = "on"
    automatic_https_rewrites = "on"
    min_tls_version          = "1.2"
    tls_1_3                  = "on"
    ssl                      = "strict"
    opportunistic_encryption = "on"
    security_level           = "medium"
    challenge_ttl            = 1800
    browser_check            = "on"
    privacy_pass             = "on"
    ipv6                     = "on"
    websockets               = "on"
    brotli                   = "on"
  }
}

# =============================================================================
# WAF — managed rulesets + custom rules
# =============================================================================

resource "cloudflare_ruleset" "owasp" {
  zone_id     = data.cloudflare_zone.brand.id
  name        = "OWASP managed"
  description = "Cloudflare-managed OWASP Top 10 ruleset"
  kind        = "zone"
  phase       = "http_request_firewall_managed"

  rules {
    action = "execute"
    action_parameters {
      id = "4814384a9e5d4991b9815dcfc25d2f1f" # Cloudflare OWASP Core Ruleset
      overrides {
        action = "managed_challenge"
      }
    }
    expression  = "true"
    description = "Apply OWASP Core Ruleset; challenge on match"
    enabled     = true
  }
}

resource "cloudflare_ruleset" "custom_rules" {
  zone_id     = data.cloudflare_zone.brand.id
  name        = "Custom rules"
  description = "Brand-specific WAF custom rules"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules {
    action      = "block"
    description = "Block requests with empty UA on POST"
    expression  = "(http.request.method eq \"POST\" and http.user_agent eq \"\")"
    enabled     = true
  }

  rules {
    action      = "managed_challenge"
    description = "Challenge OTP request endpoint at the edge"
    expression  = "(http.request.uri.path contains \"auth.requestOtp\")"
    enabled     = true
  }

  rules {
    action      = "block"
    description = "Block Razorpay-signature header on non-webhook paths"
    expression  = "(any(http.request.headers.names[*] eq \"x-razorpay-signature\") and not http.request.uri.path eq \"/api/webhooks/razorpay\")"
    enabled     = true
  }

  rules {
    action      = "challenge"
    description = "Challenge requests with Cloudflare Threat Score over 30 hitting the API"
    expression  = "(cf.threat_score gt 30 and starts_with(http.request.uri.path, \"/api/\"))"
    enabled     = true
  }

  rules {
    action      = "block"
    description = "Block known scraper ASNs from /learn"
    expression  = "(starts_with(http.request.uri.path, \"/en/learn\") and ip.geoip.asnum in {14618 16509})"
    enabled     = false
  }

  rules {
    action      = "block"
    description = "Allow admin only from office IPs"
    expression  = "(starts_with(http.host, \"admin.\") and not ip.src in {${join(",", var.ip_allowlist_admin)}})"
    enabled     = length(var.ip_allowlist_admin) > 0
  }
}

# =============================================================================
# Rate limiting — edge layer (in addition to app-layer Redis limit)
# =============================================================================

resource "cloudflare_ruleset" "rate_limit" {
  zone_id     = data.cloudflare_zone.brand.id
  name        = "Rate limit"
  description = "Edge rate limits"
  kind        = "zone"
  phase       = "http_ratelimit"

  rules {
    action      = "block"
    description = "OTP request — 5/min/IP at edge"
    expression  = "(http.request.uri.path contains \"auth.requestOtp\")"
    enabled     = true
    ratelimit {
      characteristics    = ["cf.colo.id", "ip.src"]
      period             = 60
      requests_per_period = 5
      mitigation_timeout = 60
    }
  }

  rules {
    action      = "managed_challenge"
    description = "Quiz submit — 30/hr/IP at edge"
    expression  = "(http.request.uri.path contains \"quiz.submit\")"
    enabled     = true
    ratelimit {
      characteristics    = ["cf.colo.id", "ip.src"]
      period             = 3600
      requests_per_period = 30
      mitigation_timeout = 3600
    }
  }
}

# =============================================================================
# Bot management — Super Bot Fight Mode
# =============================================================================

resource "cloudflare_bot_management" "brand" {
  zone_id                  = data.cloudflare_zone.brand.id
  enable_js                = true
  fight_mode               = false
  using_latest_model       = true
  optimize_wordpress       = false
  sbfm_definitely_automated = "block"
  sbfm_likely_automated    = "managed_challenge"
  sbfm_verified_bots       = "allow"
  sbfm_static_resource_protection = false
  suppress_session_score   = false
}
