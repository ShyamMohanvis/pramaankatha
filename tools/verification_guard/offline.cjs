// This preload applies to verification subprocesses only.
const fs = require('node:fs');
const net = require('node:net');
const tls = require('node:tls');
const dgram = require('node:dgram');
const path = require('node:path');
const { fileURLToPath } = require('node:url');
function denied() { throw new Error('PK_OFFLINE_NETWORK_DENIED'); }
net.connect = net.createConnection = net.Socket.prototype.connect = denied;
tls.connect = denied;
dgram.createSocket = denied;
globalThis.fetch = denied;
function under(file, root) {
  const rel = path.relative(root, file);
  return rel === '' || (!rel.startsWith('..'+path.sep) && rel !== '..' && !path.isAbsolute(rel));
}
function check(value, write) {
  if (typeof value === 'number') return;
  const file = path.resolve(value instanceof URL ? fileURLToPath(value) : String(value));
  if (under(file, process.env.VIDEO_RESET_VERIFY_STAGE) ||
      write && !under(file, process.env.VIDEO_RESET_VERIFY_SCRATCH)) {
    throw new Error('Verification filesystem access denied: '+file);
  }
}
function wrap(obj, names, write) {
  for (const name of names) {
    const existing = obj[name];
    if (typeof existing === 'function') obj[name] = function (file, ...args) {
      check(file, write);
      return existing.call(this, file, ...args);
    };
  }
}
wrap(fs, ['readFileSync','readFile','createReadStream','readdir','readdirSync'], false);
wrap(fs, ['writeFileSync','writeFile','appendFile','appendFileSync','createWriteStream','unlink','unlinkSync','rm','rmSync','mkdir','mkdirSync','rmdir','rmdirSync'], true);
wrap(fs.promises, ['readFile','readdir'], false);
wrap(fs.promises, ['writeFile','appendFile','unlink','rm','mkdir','rmdir'], true);
process.env.VIDEO_RESET_NODE_GUARD = '1';

