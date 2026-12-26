import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 831 obf: bootstrap.bma
export class BrowserRuntime {
    private constructor() {}

    // 831 obf: bootstrap.bma._kmn
    static method_35(parent: { prototype: object }, child: { prototype: object & { field_62?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_62 = child;
    }

    // 831 obf: bootstrap.bma._kmp
    static method_36<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'BlobBuilder'
    ): (() => { append(value: ArrayBuffer | Blob | string): void; getBlob(type: string): Blob }) | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'storageInfo'
    ):
        | {
              PERSISTENT: number;
              TEMPORARY: number;
              queryUsageAndQuota(storage: number, ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(storage: number, bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 831 obf: bootstrap.bma._knb
    static method_37<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 831 obf: bootstrap.bma._knb
    static method_37(arg0: Record<string, unknown>, arg1: string): unknown {
        let var1 = arg0[arg1];
        if (var1) {
            return var1;
        }
        const var2 = arg1.charAt(0).toUpperCase() + arg1.slice(1);
        var1 = arg0['webkit' + var2];
        if (var1) {
            return var1;
        }
        var1 = arg0['moz' + var2];
        if (var1) {
            return var1;
        }
        var1 = arg0['ms' + var2];
        if (var1) {
            return var1;
        }
        return undefined;
    }
}

// 831 obf: bootstrap.bma.a
let field_4376: typeof self & {
    // 831 obf: bootstrap._kmn
    method_35?: typeof BrowserRuntime.method_35;

    // 831 obf: bootstrap._kmp
    method_36?: typeof BrowserRuntime.method_36;
    // 831 obf: bootstrap._kmq
    field_90?: null;
    // 831 obf: bootstrap._kmr
    field_91?: boolean;
    // 831 obf: bootstrap._kmt
    field_92?: boolean;
    // 831 obf: bootstrap._kmu
    field_93?: boolean;
    // 831 obf: bootstrap._kmv
    field_94?: boolean;
    // 831 obf: bootstrap._kmx
    field_95?: boolean;
    // 831 obf: bootstrap._kmy
    field_96?: typeof BufferHeap;
    // 831 obf: bootstrap._gib
    field_97?: typeof Profiler;

    // 831 obf: bootstrap._knb
    method_37?: typeof BrowserRuntime.method_37;
};
if (self !== undefined) {
    field_4376 = self;
} else {
    field_4376 = window;
}

// 831 obf: bootstrap.bma._kmn
field_4376.method_35 = BrowserRuntime.method_35;

// 831 obf: bootstrap.bma._kmp
field_4376.method_36 = BrowserRuntime.method_36;
// 831 obf: bootstrap.bma._kmq
field_4376.field_90 = null;
// 831 obf: bootstrap.bma._kmr
field_4376.field_91 = false;
// 831 obf: bootstrap.bma._kmt
field_4376.field_92 = true;
// 831 obf: bootstrap.bma._kmu
field_4376.field_93 = true;
// 831 obf: bootstrap.bma._kmv
field_4376.field_94 = true;
// 831 obf: bootstrap.bma._kmx
field_4376.field_95 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_4376.field_93 = false;
    field_4376.field_94 = false;
    field_4376.field_95 = false;
}
{
    field_4376.field_96 = BufferHeap;
    field_4376.field_97 = Profiler;
}

// 831 obf: bootstrap.bma._knb
field_4376.method_37 = BrowserRuntime.method_37;

// 831 obf: bootstrap.bma._knc
if (
    !Reflect.set(
        String.prototype,
        'method_38',
        {
            method_38(this: string, arg0: string) {
                return this.indexOf(arg0, this.length - arg0.length) !== -1;
            }
        }.method_38
    )
) {
    throw new TypeError('Cannot write property method_38');
}

// 831 obf: bootstrap.bma._kne
if (
    !Reflect.set(
        String.prototype,
        'method_39',
        {
            method_39(this: string, arg0: string) {
                return this.indexOf(arg0) === 0;
            }
        }.method_39
    )
) {
    throw new TypeError('Cannot write property method_39');
}
if (!ArrayBuffer.prototype.slice) {
    // 831 obf: bootstrap.bma.slice
    if (
        !Reflect.set(
            ArrayBuffer.prototype,
            'slice',
            {
                slice(this: ArrayBuffer, arg0?: number, arg1?: number) {
                    if (arg0 === void 0) {
                        arg0 = 0;
                    }
                    if (arg1 === void 0) {
                        arg1 = this.byteLength;
                    }
                    arg0 = Math.floor(arg0);
                    arg1 = Math.floor(arg1);
                    if (arg0 < 0) {
                        arg0 += this.byteLength;
                    }
                    if (arg1 < 0) {
                        arg1 += this.byteLength;
                    }
                    arg0 = Math.min(Math.max(0, arg0), this.byteLength);
                    arg1 = Math.min(Math.max(0, arg1), this.byteLength);
                    if (arg1 - arg0 <= 0) {
                        return new ArrayBuffer(0);
                    }
                    const var1 = new ArrayBuffer(arg1 - arg0);
                    const var2 = new Uint8Array(var1);
                    const var3 = new Uint8Array(this, arg0, arg1 - arg0);
                    var2.set(var3);
                    return var1;
                }
            }.slice
        )
    ) {
        throw new TypeError('Cannot write property slice');
    }
}
