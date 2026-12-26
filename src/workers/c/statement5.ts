import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 789 obf: c.run.b
let method_19: () => { supported: boolean };

// 789 obf: c.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 789 obf: c._qkm
        method_14<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_14(self, 'postMessage');
// 789 obf: c.run.d
const field_56 = {
    // 789 obf: c.run.supported
    supported: true
};
// 789 obf: c.run.c
const field_57 = {
    // 789 obf: c.run.supported
    supported: false
};

// 789 obf: c.run.a
const method_20 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 789 obf: c.run.onmessage
self.onmessage = (arg0: {
    // 789 obf: c.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_33) {
            method_20(arg0.data, method_19 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 789 obf: c.run.b
method_19 = () => {
    if (!self.WebSocket) {
        return field_57;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_56;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_57;
        } else {
            return field_56;
        }
    } catch ($ex) {
        return field_57;
    }
};

// 789 obf: c.run
export const run = undefined;
