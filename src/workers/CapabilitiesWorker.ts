// 858 d.js. Keep side-effect imports in registration order.
import { BrowserRuntime } from '../jagex7/core/platform/BrowserRuntime';
import '../jagex7/core/debug/Profiler';
import '../jagex7/core/memory/BufferHeap';
import { CapabilityQueryType } from '../jagex7/hal/render/CapabilityQueryType';

self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
const d = {
    supported: true
};
const c = {
    supported: false
};
const a = function (f, g) {
    const e = g();
    self.postMessage({
        messageType: f,
        supported: e.supported,
        data: e.data
    });
};
self.onmessage = function (f) {
    if (f.data === undefined || f.data === null) {
        return;
    }
    try {
        switch (f.data) {
            case CapabilityQueryType.member58:
                a(f.data, b);
                break;
            default:
        }
    } catch (g) {
        self.postMessage({
            messageType: f.data,
            error: g.message,
            supported: false
        });
    }
};
var b = function () {
    if (!self.WebSocket) {
        return c;
    }
    if ('binaryType' in WebSocket.prototype) {
        return d;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return c;
        } else {
            return d;
        }
    } catch (f) {
        return c;
    }
};
