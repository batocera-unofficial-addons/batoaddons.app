---
title: "Github 429"
description: "A fix for rate limits imposed on South American countries"
sidebar:
  order: 4
---

## (For BUA / Add-On Installers)

### Summary

Some regions—especially parts of South America—may hit strict GitHub rate limits due to shared IP ranges or unstable routing. When this happens, BUA installers or update scripts may show errors like:

```
API rate limit exceeded
HTTP 403: Forbidden
HTTP 429: Too Many Requests
```

This guide shows you how to raise your GitHub limit from **60 requests/hour → 5,000+ requests/hour**, without changing anything that could break your system.

---

## How It Works

* BUA scripts use `curl` and `wget` to fetch files from GitHub.
* GitHub gives unauthenticated users only **60 requests per hour per IP**.
* Shared ISP IPs cause multiple users to hit the same limit.
* Adding a personal GitHub access token to Batocera’s curl & wget settings:

  * Authenticates requests privately
  * Raises the limit to **5,000 requests/hour**
  * Requires **no changes** to BUA scripts

---

## Step 1 — Create a GitHub Token

1. Visit: [https://github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token (classic)**
3. Name: `batocera-bua`
4. Set expiration (90 days or 1 year)
5. Scopes to enable:

   * `public_repo` (optional but recommended)
6. Copy your token (`ghp_xxxxxx...`). Keep it private.

---

## Step 2 — Add the Token to `curl` (Batocera)

Create `/userdata/system/.curlrc`:

```sh
cat <<'EOF' > /userdata/system/.curlrc
header = "Authorization: token <YOUR_GITHUB_TOKEN_HERE>"
EOF

chmod 600 /userdata/system/.curlrc
```

Replace `YOUR_GITHUB_TOKEN_HERE` with your actual token.

---

---

## Verify Everything Works

### Test 1 — Rate Limit

```sh
curl -I https://api.github.com/rate_limit
```

Expected:

```
x-ratelimit-limit: 5000
```

### Test 2 — Raw Download

```sh
curl -I https://raw.githubusercontent.com/batocera-unofficial-addons/bua/main/install.sh
```

Should return `200 OK`.

---

## Notes

* `.curlrc` and `.wgetrc` in `/userdata` survive reboots.
* Works for all GitHub-related operations in BUA.
* No modifications to BUA codebase required.

---

## Removing the Token

```sh
rm /userdata/system/.curlrc /userdata/system/.wgetrc
```

---

## Troubleshooting

**403 even with token?** Token expired.

**429 Too Many Requests?** Temporary burst limit. Retry shortly.

**Curl still shows 60 limit?** Ensure HOME is `/userdata/system`:

```sh
echo $HOME
export HOME=/userdata/system
```

---

## Done!

You now have **5,000+ GitHub requests/hour** on Batocera!
