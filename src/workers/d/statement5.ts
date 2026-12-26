import { CapabilityQueryType } from './jagex7/hal/render/CapabilityQueryType';

// 780 obf: d.run.b
let method_5184: () => { supported: boolean };

// 780 obf: d.run.postMessage
self.postMessage = (
    globalThis as typeof globalThis & {
        // 780 obf: d._qkm
        method_5179<T extends object, K extends keyof T>(target: T, key: K): T[K];
    }
).method_5179(self, 'postMessage');
// 780 obf: d.run.d
const field_6799 = {
    // 780 obf: d.run.supported
    supported: true
};
// 780 obf: d.run.c
const field_6800 = {
    // 780 obf: d.run.supported
    supported: false
};

// 780 obf: d.run.a
const method_5185 = (arg0: number, arg1: () => { supported: boolean; data: unknown }): void => {
    const var1 = arg1();
    self.postMessage({
        messageType: arg0,
        supported: var1.supported,
        data: var1.data
    });
};

// 780 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 780 obf: d.data
    data: number;
}) => {
    if (arg0.data === undefined || arg0.data === null) {
        return;
    }
    try {
        const selector = arg0.data;
        if (selector === CapabilityQueryType.field_6776) {
            method_5185(arg0.data, method_5184 as () => { supported: boolean; data: unknown });
        }
    } catch ($ex) {
        self.postMessage({
            messageType: arg0.data,
            error: ($ex as { message: unknown }).message,
            supported: false
        });
    }
};

// 780 obf: d.run.b
method_5184 = () => {
    if (!self.WebSocket) {
        return field_6800;
    }
    if ('binaryType' in WebSocket.prototype) {
        return field_6799;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return field_6800;
        } else {
            return field_6799;
        }
    } catch ($ex) {
        return field_6800;
    }
};

// 780 obf: d.run
export const run = undefined;
