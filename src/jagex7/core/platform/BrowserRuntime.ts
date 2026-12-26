import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 855 obf: bootstrap.tv
export class BrowserRuntime {
    private constructor() {}

    // 855 obf: bootstrap.tv._kkp
    static method_15(parent: { prototype: object }, child: { prototype: object & { field_5?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_5 = child;
    }

    // 855 obf: bootstrap.tv._kkq
    static method_16<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 855 obf: bootstrap.tv._klg
    static method_17(
        target: object,
        key: 'BlobBuilder'
    ): (() => { append(value: ArrayBuffer | Blob | string): void; getBlob(type: string): Blob }) | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 855 obf: bootstrap.tv._klg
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
    // 855 obf: bootstrap.tv._klg
    static method_17(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 855 obf: bootstrap.tv._klg
    static method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 855 obf: bootstrap.tv._klg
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

// 855 obf: bootstrap.tv.a
let field_4241: typeof self & {
    // 855 obf: bootstrap._kkp
    method_15?: typeof BrowserRuntime.method_15;

    // 855 obf: bootstrap._kkq
    method_16?: typeof BrowserRuntime.method_16;
    // 855 obf: bootstrap._kks
    field_33?: null;
    // 855 obf: bootstrap._kkt
    field_34?: boolean;
    // 855 obf: bootstrap._kkv
    field_35?: boolean;
    // 855 obf: bootstrap._kkx
    field_36?: boolean;
    // 855 obf: bootstrap._kky
    field_37?: boolean;
    // 855 obf: bootstrap._kla
    field_38?: boolean;
    // 855 obf: bootstrap._klc
    field_39?: typeof BufferHeap;
    // 855 obf: bootstrap._gfv
    field_40?: typeof Profiler;

    // 855 obf: bootstrap._klg
    method_17?: typeof BrowserRuntime.method_17;
};
if (self !== undefined) {
    field_4241 = self;
} else {
    field_4241 = window;
}

// 855 obf: bootstrap.tv._kkp
field_4241.method_15 = BrowserRuntime.method_15;

// 855 obf: bootstrap.tv._kkq
field_4241.method_16 = BrowserRuntime.method_16;
// 855 obf: bootstrap.tv._kks
field_4241.field_33 = null;
// 855 obf: bootstrap.tv._kkt
field_4241.field_34 = false;
// 855 obf: bootstrap.tv._kkv
field_4241.field_35 = true;
// 855 obf: bootstrap.tv._kkx
field_4241.field_36 = true;
// 855 obf: bootstrap.tv._kky
field_4241.field_37 = true;
// 855 obf: bootstrap.tv._kla
field_4241.field_38 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_4241.field_36 = false;
    field_4241.field_37 = false;
    field_4241.field_38 = false;
}
{
    field_4241.field_39 = BufferHeap;
    field_4241.field_40 = Profiler;
}

// 855 obf: bootstrap.tv._klg
field_4241.method_17 = BrowserRuntime.method_17;

// 855 obf: bootstrap.tv._klh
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

// 855 obf: bootstrap.tv._klj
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
    // 855 obf: bootstrap.tv.slice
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
