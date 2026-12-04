import http from 'node:http';
import { loadConfig } from './config.js';
import { createLogger } from './log.js';
import { Bot } from './bot.js';
import { PanelServer } from './panel/server.js';
import { LANGUAGES } from './i18n/index.js';

const log = createLogger('bot');

let config;
try {
  config = loadConfig();
} catch (err) {
  log.error(err.message);
  process.exit(1);
}

// HTTPS_PROXY (e.g. to reach Spotify from a country it doesn't serve): Node's fetch ignores it
// unless told otherwise, and Pterodactyl can't pass NODE_USE_ENV_PROXY, so Mendil turns it on itself.
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy;
if (proxy) {
  if (typeof http.setGlobalProxyFromEnv === 'function') {
    http.setGlobalProxyFromEnv();
    log.info(`web requests go through the proxy at ${proxyHost(proxy)}`);
  } else if (!process.env.NODE_USE_ENV_PROXY) {
    log.warn(`HTTPS_PROXY is set, but Node.js ${process.version} can't apply it by itself: also set NODE_USE_ENV_PROXY=1 (Node.js 22.21 or newer)`);
  }
}

function proxyHost(url) {
  try {
    return new URL(url).host; // without the user name and password
  } catch {
    return 'an unparsable address';
  }
}

if (!LANGUAGES[config.bot.language]) {
  log.warn(`unknown BOT_LANGUAGE "${config.bot.language}", using English. Available: ${Object.keys(LANGUAGES).join(', ')}`);
}

const bot = new Bot(config, log);
const panel = config.panel.port ? new PanelServer({ bot, config, log: log.child('panel') }) : null;

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  log.info(`${signal} received, shutting down…`);
  const force = setTimeout(() => process.exit(1), 15_000);
  force.unref();
  try {
    await panel?.stop();
    await bot.shutdown();
  } finally {
    process.exit(0);
  }
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => log.error('unhandled rejection:', err));

panel?.start().catch((err) => log.error(`web panel could not start: ${err.message}`));
bot.start().catch((err) => {
  log.error('startup failed:', err);
  process.exit(1);
});
