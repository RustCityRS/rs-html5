import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 854 obf: bootstrap.boj
export class BrowserRuntime {
    private constructor() {}

    // 854 obf: bootstrap.boj._kjv
    static method_15(parent: { prototype: object }, child: { prototype: object & { field_5?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_5 = child;
    }

    // 854 obf: bootstrap.boj._kjx
    static method_16<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 854 obf: bootstrap.boj._kkl
    static method_17(
        target: object,
        key: 'BlobBuilder'
    ): (() => { append(value: ArrayBuffer | Blob | string): void; getBlob(type: string): Blob }) | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(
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
    // 854 obf: bootstrap.boj._kkl
    static method_17(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 854 obf: bootstrap.boj._kkl
    static method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 854 obf: bootstrap.boj._kkl
    static method_17(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 854 obf: bootstrap.boj.a
let field_4246: typeof self & {
    // 854 obf: bootstrap._kjv
    method_15?: typeof BrowserRuntime.method_15;

    // 854 obf: bootstrap._kjx
    method_16?: typeof BrowserRuntime.method_16;
    // 854 obf: bootstrap._kjz
    field_33?: null;
    // 854 obf: bootstrap._kka
    field_34?: boolean;
    // 854 obf: bootstrap._kkb
    field_35?: boolean;
    // 854 obf: bootstrap._kkd
    field_36?: boolean;
    // 854 obf: bootstrap._kkf
    field_37?: boolean;
    // 854 obf: bootstrap._kkh
    field_38?: boolean;
    // 854 obf: bootstrap._kkj
    field_39?: typeof BufferHeap;
    // 854 obf: bootstrap._ggb
    field_40?: typeof Profiler;

    // 854 obf: bootstrap._kkl
    method_17?: typeof BrowserRuntime.method_17;
};
if (self !== undefined) {
    field_4246 = self;
} else {
    field_4246 = window;
}

// 854 obf: bootstrap.boj._kjv
field_4246.method_15 = BrowserRuntime.method_15;

// 854 obf: bootstrap.boj._kjx
field_4246.method_16 = BrowserRuntime.method_16;
// 854 obf: bootstrap.boj._kjz
field_4246.field_33 = null;
// 854 obf: bootstrap.boj._kka
field_4246.field_34 = false;
// 854 obf: bootstrap.boj._kkb
field_4246.field_35 = true;
// 854 obf: bootstrap.boj._kkd
field_4246.field_36 = true;
// 854 obf: bootstrap.boj._kkf
field_4246.field_37 = true;
// 854 obf: bootstrap.boj._kkh
field_4246.field_38 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_4246.field_36 = false;
    field_4246.field_37 = false;
    field_4246.field_38 = false;
}
{
    field_4246.field_39 = BufferHeap;
    field_4246.field_40 = Profiler;
}

// 854 obf: bootstrap.boj._kkl
field_4246.method_17 = BrowserRuntime.method_17;

// 854 obf: bootstrap.boj._kkn
if (
    !Reflect.set(
        String.prototype,
        'method_18',
        {
            method_18(this: string, arg0: string) {
                return this.indexOf(arg0, this.length - arg0.length) !== -1;
            }
        }.method_18
    )
) {
    throw new TypeError('Cannot write property method_18');
}

// 854 obf: bootstrap.boj._kko
if (
    !Reflect.set(
        String.prototype,
        'method_19',
        {
            method_19(this: string, arg0: string) {
                return this.indexOf(arg0) === 0;
            }
        }.method_19
    )
) {
    throw new TypeError('Cannot write property method_19');
}
if (!ArrayBuffer.prototype.slice) {
    // 854 obf: bootstrap.boj.slice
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
