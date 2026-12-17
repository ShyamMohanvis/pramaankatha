// Scoped to the verification process. Chromium has its own offline context.
const deny = () => { throw Error('PK_OFFLINE_NETWORK_DENIED'); };
const net = require('node:net');
net.Socket.prototype.connect = deny;
require('node:tls').connect = deny;
require('node:dgram').createSocket = deny;
globalThis.fetch = deny;
