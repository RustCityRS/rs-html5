// 858 d.js. Keep side-effect imports in registration order.
import { BrowserRuntime } from '../jagex7/core/platform/BrowserRuntime';
import '../jagex7/core/debug/Profiler';
import '../jagex7/core/memory/BufferHeap';
import { CapabilityQueryType } from '../jagex7/hal/render/CapabilityQueryType';

self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
const supported = {
    supported: true
};
const unsupported = {
    supported: false
};

function respond(messageType: number, query: () => { supported: boolean; data?: boolean }) {
    const result = query();
    self.postMessage({
        messageType,
        supported: result.supported,
        data: result.data
    });
}
self.onmessage = ({ data: request }: MessageEvent<number>) => {
    if (request === undefined || request === null) {
        return;
    }
    try {
        if (request === CapabilityQueryType.member58) {
            respond(request, checkWebSocket);
        }
    } catch (g) {
        self.postMessage({
            messageType: request,
            error: g.message,
            supported: false
        });
    }
};
function checkWebSocket() {
    if (!self.WebSocket) {
        return unsupported;
    }
    if ('binaryType' in WebSocket.prototype) {
        return supported;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return unsupported;
        } else {
            return supported;
        }
    } catch (f) {
        return unsupported;
    }
}
