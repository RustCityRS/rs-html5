import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 783 obf: d.run.b
let method_5214: () => { supported: boolean };

// 783 obf: d.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 783 obf: d._qkm
        method_5209<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_5209(self, 'postMessage');
// 783 obf: d.run.d
const field_6826 = {
    // 783 obf: d.run.supported
    supported: true
};
// 783 obf: d.run.c
const field_6827 = {
    // 783 obf: d.run.supported
    supported: false
};

// 783 obf: d.run.a
const method_5215 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 783 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 783 obf: d.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_6803) {
            method_5215(arg0.data, method_5214 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 783 obf: d.run.b
method_5214 = () => {
    if (!self.WebSocket) {
        return field_6827;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_6826;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_6827;
        } else {
            return field_6826;
        }
    } catch ($ex) {
        return field_6827;
    }
};

// 783 obf: d.run
export const run = undefined;
