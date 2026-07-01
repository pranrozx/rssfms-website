# Deploying RSSFMS to a Hostinger VPS

One-time setup, run once via SSH after provisioning the VPS (Ubuntu) in hPanel and
pointing your domain's A record at the VPS IP.

## 1. Install dependencies

```bash
sudo apt update && sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
sudo apt install -y certbot python3-certbot-nginx
```

## 2. Clone the repo

```bash
sudo mkdir -p /var/www/rssfms
sudo chown $USER:$USER /var/www/rssfms
git clone https://github.com/<your-org>/<your-repo>.git /var/www/rssfms
cd /var/www/rssfms
npm install
npm run build --prefix apps/web
```

## 3. Configure PocketBase

```bash
echo "PB_ENCRYPTION_KEY=$(openssl rand -hex 16)" | sudo tee apps/pocketbase/.env
chmod +x apps/pocketbase/pocketbase

sudo cp deploy/pocketbase.service /etc/systemd/system/pocketbase.service
sudo systemctl daemon-reload
sudo systemctl enable --now pocketbase
sudo systemctl status pocketbase   # should show "active (running)"
```

## 4. Configure nginx + HTTPS

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/rssfms.conf
sudo ln -s /etc/nginx/sites-available/rssfms.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

sudo certbot --nginx -d rssfms.com -d www.rssfms.com
```

## 5. Let www-data run the redeploy commands passwordlessly

The GitHub Actions runner SSHes in as a deploy user and runs `deploy/deploy.sh`,
which needs `sudo systemctl restart pocketbase` / `reload nginx` without a password prompt:

```bash
echo "$USER ALL=(ALL) NOPASSWD: /bin/systemctl restart pocketbase, /bin/systemctl reload nginx" | sudo tee /etc/sudoers.d/rssfms-deploy
```

## 6. Add GitHub repo secrets

In GitHub: Settings → Secrets and variables → Actions, add:
- `VPS_HOST` — the VPS IP or domain
- `VPS_USER` — the SSH user from step 2/5
- `VPS_SSH_KEY` — the private key matching a public key added to `~/.ssh/authorized_keys` on the VPS for that user

## 7. Verify

```bash
curl -I https://rssfms.com/                      # 200, serves the SPA
curl -I https://rssfms.com/hcgi/platform/api/health  # 200, PocketBase reachable
```

From then on, every `git push` to `main` triggers `.github/workflows/deploy.yml`,
which SSHes in and runs `deploy/deploy.sh` (`git pull` → `npm install` → `vite build` →
restart PocketBase → reload nginx). No manual redeploy needed.
