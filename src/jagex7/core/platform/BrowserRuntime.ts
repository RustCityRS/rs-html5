import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 783 obf: bootstrap.bxq
export class BrowserRuntime {
    private constructor() {}

    // 783 obf: bootstrap.bxq._jyz
    static method_15(parent: { prototype: object }, child: { prototype: object & { field_5?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_5 = child;
    }

    // 783 obf: bootstrap.bxq._jza
    static method_16<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 783 obf: bootstrap.bxq._jzm
    static method_17(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 783 obf: bootstrap.bxq._jzm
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
    // 783 obf: bootstrap.bxq._jzm
    static method_17(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 783 obf: bootstrap.bxq._jzm
    static method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 783 obf: bootstrap.bxq._jzm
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

// 783 obf: bootstrap.bxq.a
let field_4131: typeof self & {
    // 783 obf: bootstrap._jyz
    method_15?: typeof BrowserRuntime.method_15;

    // 783 obf: bootstrap._jza
    method_16?: typeof BrowserRuntime.method_16;
    // 783 obf: bootstrap._jzb
    field_33?: typeof BufferHeap;
    // 783 obf: bootstrap._jzd
    field_34?: typeof Profiler;
    // 783 obf: bootstrap._jzf
    field_35?: null;
    // 783 obf: bootstrap._jzh
    field_36?: boolean;
    // 783 obf: bootstrap._jzi
    field_37?: boolean;

    // 783 obf: bootstrap._jzm
    method_17?: typeof BrowserRuntime.method_17;
};
if (self !== undefined) {
    field_4131 = self;
} else {
    field_4131 = window;
}

// 783 obf: bootstrap.bxq._jyz
field_4131.method_15 = BrowserRuntime.method_15;

// 783 obf: bootstrap.bxq._jza
field_4131.method_16 = BrowserRuntime.method_16;
// 783 obf: bootstrap.bxq._jzb
field_4131.field_33 = BufferHeap;
// 783 obf: bootstrap.bxq._jzd
field_4131.field_34 = Profiler;
// 783 obf: bootstrap.bxq._jzf
field_4131.field_35 = null;
// 783 obf: bootstrap.bxq._jzh
field_4131.field_36 = false;
// 783 obf: bootstrap.bxq._jzi
field_4131.field_37 = true;

// 783 obf: bootstrap.bxq._jzm
field_4131.method_17 = BrowserRuntime.method_17;

// 783 obf: bootstrap.bxq._jzo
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

// 783 obf: bootstrap.bxq._jzp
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
