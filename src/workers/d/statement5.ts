import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 858 obf: d.run.b
let method_4244: () => { supported: boolean };

// 858 obf: d.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 858 obf: d._qkm
        method_4239<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_4239(self, 'postMessage');
// 858 obf: d.run.d
const field_5412 = {
    // 858 obf: d.run.supported
    supported: true
};
// 858 obf: d.run.c
const field_5413 = {
    // 858 obf: d.run.supported
    supported: false
};

// 858 obf: d.run.a
const method_4245 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 858 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 858 obf: d.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_5389) {
            method_4245(arg0.data, method_4244 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 858 obf: d.run.b
method_4244 = () => {
    if (!self.WebSocket) {
        return field_5413;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_5412;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_5413;
        } else {
            return field_5412;
        }
    } catch ($ex) {
        return field_5413;
    }
};

// 858 obf: d.run
export const run = undefined;
