import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 780 obf: bootstrap.qr
export class BrowserRuntime {
    private constructor() {}

    // 780 obf: bootstrap.qr._jyn
    static method_15(parent: { prototype: object }, child: { prototype: object & { field_10?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_10 = child;
    }

    // 780 obf: bootstrap.qr._jyp
    static method_16<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 780 obf: bootstrap.qr._jza
    static method_17(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 780 obf: bootstrap.qr._jza
    static method_17(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 780 obf: bootstrap.qr._jza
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
    // 780 obf: bootstrap.qr._jza
    static method_17(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 780 obf: bootstrap.qr._jza
    static method_17(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 780 obf: bootstrap.qr._jza
    static method_17(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 780 obf: bootstrap.qr._jza
    static method_17(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 780 obf: bootstrap.qr._jza
    static method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 780 obf: bootstrap.qr._jza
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

// 780 obf: bootstrap.qr.a
let field_4122: typeof self & {
    // 780 obf: bootstrap._jyn
    method_15?: typeof BrowserRuntime.method_15;

    // 780 obf: bootstrap._jyp
    method_16?: typeof BrowserRuntime.method_16;
    // 780 obf: bootstrap._jyq
    field_33?: typeof BufferHeap;
    // 780 obf: bootstrap._jyr
    field_34?: typeof Profiler;
    // 780 obf: bootstrap._jyt
    field_35?: null;
    // 780 obf: bootstrap._jyv
    field_36?: boolean;
    // 780 obf: bootstrap._jyw
    field_37?: boolean;

    // 780 obf: bootstrap._jza
    method_17?: typeof BrowserRuntime.method_17;
};
if (self !== undefined) {
    field_4122 = self;
} else {
    field_4122 = window;
}

// 780 obf: bootstrap.qr._jyn
field_4122.method_15 = BrowserRuntime.method_15;

// 780 obf: bootstrap.qr._jyp
field_4122.method_16 = BrowserRuntime.method_16;
// 780 obf: bootstrap.qr._jyq
field_4122.field_33 = BufferHeap;
// 780 obf: bootstrap.qr._jyr
field_4122.field_34 = Profiler;
// 780 obf: bootstrap.qr._jyt
field_4122.field_35 = null;
// 780 obf: bootstrap.qr._jyv
field_4122.field_36 = false;
// 780 obf: bootstrap.qr._jyw
field_4122.field_37 = true;

// 780 obf: bootstrap.qr._jza
field_4122.method_17 = BrowserRuntime.method_17;

// 780 obf: bootstrap.qr._jzb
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

// 780 obf: bootstrap.qr._jzd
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
