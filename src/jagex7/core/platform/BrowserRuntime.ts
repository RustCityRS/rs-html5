import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 858 obf: bootstrap.uj
export class BrowserRuntime {
    private constructor() {}

    // 858 obf: bootstrap.uj._kkk
    static method_14(parent: { prototype: object }, child: { prototype: object & { field_9?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_9 = child;
    }

    // 858 obf: bootstrap.uj._kkl
    static method_15<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 858 obf: bootstrap.uj._kla
    static method_16(
        target: object,
        key: 'BlobBuilder'
    ): (() => { append(value: ArrayBuffer | Blob | string): void; getBlob(type: string): Blob }) | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(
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
    // 858 obf: bootstrap.uj._kla
    static method_16(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 858 obf: bootstrap.uj._kla
    static method_16<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 858 obf: bootstrap.uj._kla
    static method_16(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 858 obf: bootstrap.uj.a
let field_2528: typeof self & {
    // 858 obf: bootstrap._kkk
    method_14?: typeof BrowserRuntime.method_14;

    // 858 obf: bootstrap._kkl
    method_15?: typeof BrowserRuntime.method_15;
    // 858 obf: bootstrap._kkn
    field_25?: null;
    // 858 obf: bootstrap._kkp
    field_26?: boolean;
    // 858 obf: bootstrap._kkr
    field_27?: boolean;
    // 858 obf: bootstrap._kks
    field_28?: boolean;
    // 858 obf: bootstrap._kkt
    field_29?: boolean;
    // 858 obf: bootstrap._kku
    field_30?: boolean;
    // 858 obf: bootstrap._kkw
    field_31?: typeof BufferHeap;
    // 858 obf: bootstrap._gev
    field_32?: typeof Profiler;

    // 858 obf: bootstrap._kla
    method_16?: typeof BrowserRuntime.method_16;
};
if (self !== undefined) {
    field_2528 = self;
} else {
    field_2528 = window;
}

// 858 obf: bootstrap.uj._kkk
field_2528.method_14 = BrowserRuntime.method_14;

// 858 obf: bootstrap.uj._kkl
field_2528.method_15 = BrowserRuntime.method_15;
// 858 obf: bootstrap.uj._kkn
field_2528.field_25 = null;
// 858 obf: bootstrap.uj._kkp
field_2528.field_26 = false;
// 858 obf: bootstrap.uj._kkr
field_2528.field_27 = true;
// 858 obf: bootstrap.uj._kks
field_2528.field_28 = true;
// 858 obf: bootstrap.uj._kkt
field_2528.field_29 = true;
// 858 obf: bootstrap.uj._kku
field_2528.field_30 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_2528.field_28 = false;
    field_2528.field_29 = false;
    field_2528.field_30 = false;
}
{
    field_2528.field_31 = BufferHeap;
    field_2528.field_32 = Profiler;
}

// 858 obf: bootstrap.uj._kla
field_2528.method_16 = BrowserRuntime.method_16;

// 858 obf: bootstrap.uj._klb
if (
    !Reflect.set(
        String.prototype,
        'hasSuffix',
        {
            hasSuffix(this: string, arg0: string) {
                return this.indexOf(arg0, this.length - arg0.length) !== -1;
            }
        }.hasSuffix
    )
) {
    throw new TypeError('Cannot write property hasSuffix');
}

// 858 obf: bootstrap.uj._kld
if (
    !Reflect.set(
        String.prototype,
        'hasPrefix',
        {
            hasPrefix(this: string, arg0: string) {
                return this.indexOf(arg0) === 0;
            }
        }.hasPrefix
    )
) {
    throw new TypeError('Cannot write property hasPrefix');
}
if (!ArrayBuffer.prototype.slice) {
    // 858 obf: bootstrap.uj.slice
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
