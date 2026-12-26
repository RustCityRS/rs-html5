import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 855 obf: d.run.b
let method_5445: () => { supported: boolean };

// 855 obf: d.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 855 obf: d._qkm
        method_5440<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_5440(self, 'postMessage');
// 855 obf: d.run.d
const field_7135 = {
    // 855 obf: d.run.supported
    supported: true
};
// 855 obf: d.run.c
const field_7136 = {
    // 855 obf: d.run.supported
    supported: false
};

// 855 obf: d.run.a
const method_5446 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 855 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 855 obf: d.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_7112) {
            method_5446(arg0.data, method_5445 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 855 obf: d.run.b
method_5445 = () => {
    if (!self.WebSocket) {
        return field_7136;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_7135;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_7136;
        } else {
            return field_7135;
        }
    } catch ($ex) {
        return field_7136;
    }
};

// 855 obf: d.run
export const run = undefined;
