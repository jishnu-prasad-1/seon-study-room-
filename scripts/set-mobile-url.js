const fs = require('fs');
const path = require('path');

const cfgPath = path.resolve(__dirname, '..', 'capacitor.config.json');
const rawUrl = (process.argv[2] || '').trim();
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));

if (!rawUrl || rawUrl === '--offline' || rawUrl === 'offline') {
  if (cfg.server) delete cfg.server.url;
  console.log('Capacitor configured for OFFLINE bundled www/ mode.');
} else {
  const cleanUrl = rawUrl.startsWith('http') ? rawUrl.replace(/\/+$/, '') : ('https://' + rawUrl.replace(/\/+$/, ''));
  cfg.server = cfg.server || {};
  cfg.server.url = cleanUrl;
  cfg.server.androidScheme = 'https';
  console.log(`Capacitor Live-URL set to: ${cleanUrl}`);
  console.log('Next run build-apk.bat (or npm run mobile:apk) to package the live-updating APK.');
}

fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
