import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 822 obf: d.run.b
let method_5449: () => { supported: boolean };

// 822 obf: d.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 822 obf: d._qkm
        method_5444<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_5444(self, 'postMessage');
// 822 obf: d.run.d
const field_7164 = {
    // 822 obf: d.run.supported
    supported: true
};
// 822 obf: d.run.c
const field_7165 = {
    // 822 obf: d.run.supported
    supported: false
};

// 822 obf: d.run.a
const method_5450 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 822 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 822 obf: d.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_7141) {
            method_5450(arg0.data, method_5449 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 822 obf: d.run.b
method_5449 = () => {
    if (!self.WebSocket) {
        return field_7165;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_7164;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_7165;
        } else {
            return field_7164;
        }
    } catch ($ex) {
        return field_7165;
    }
};

// 822 obf: d.run
export const run = undefined;
