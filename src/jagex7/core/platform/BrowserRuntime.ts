import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 789 obf: bootstrap.baw
export class BrowserRuntime {
    private constructor() {}

    // 789 obf: bootstrap.baw._kca
    static method_35(parent: { prototype: object }, child: { prototype: object & { field_67?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_67 = child;
    }

    // 789 obf: bootstrap.baw._kcb
    static method_36<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 789 obf: bootstrap.baw._kcp
    static method_37(
        target: object,
        key: 'requestFileSystem'
    ): ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37(
        target: object,
        key: 'persistentStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 789 obf: bootstrap.baw._kcp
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
    // 789 obf: bootstrap.baw._kcp
    static method_37(
        target: object,
        key: 'openDatabase'
    ): ((name: string, version: string, description: string, quota: number) => object) | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37(target: object, key: 'audioContext'): typeof AudioContext | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37(target: object, key: 'cancelFullscreen'): (() => void) | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37(target: object, key: 'cancelFullScreen'): (() => void) | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37(
        target: object,
        key: 'temporaryStorage'
    ):
        | {
              queryUsageAndQuota(ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void;
              requestQuota(bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void;
          }
        | undefined;
    // 789 obf: bootstrap.baw._kcp
    static method_37<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 789 obf: bootstrap.baw._kcp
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

// 789 obf: bootstrap.baw.a
let field_4256: typeof self & {
    // 789 obf: bootstrap._kca
    method_35?: typeof BrowserRuntime.method_35;

    // 789 obf: bootstrap._kcb
    method_36?: typeof BrowserRuntime.method_36;
    // 789 obf: bootstrap._kcc
    field_90?: typeof BufferHeap;
    // 789 obf: bootstrap._kcd
    field_91?: typeof Profiler;
    // 789 obf: bootstrap._kcf
    field_92?: null;
    // 789 obf: bootstrap._kcg
    field_93?: boolean;
    // 789 obf: bootstrap._kch
    field_94?: boolean;
    // 789 obf: bootstrap._kcj
    field_95?: boolean;
    // 789 obf: bootstrap._kck
    field_96?: boolean;
    // 789 obf: bootstrap._kcm
    field_97?: boolean;

    // 789 obf: bootstrap._kcp
    method_37?: typeof BrowserRuntime.method_37;
};
if (self !== undefined) {
    field_4256 = self;
} else {
    field_4256 = window;
}

// 789 obf: bootstrap.baw._kca
field_4256.method_35 = BrowserRuntime.method_35;

// 789 obf: bootstrap.baw._kcb
field_4256.method_36 = BrowserRuntime.method_36;
// 789 obf: bootstrap.baw._kcc
field_4256.field_90 = BufferHeap;
// 789 obf: bootstrap.baw._kcd
field_4256.field_91 = Profiler;
// 789 obf: bootstrap.baw._kcf
field_4256.field_92 = null;
// 789 obf: bootstrap.baw._kcg
field_4256.field_93 = false;
// 789 obf: bootstrap.baw._kch
field_4256.field_94 = true;
// 789 obf: bootstrap.baw._kcj
field_4256.field_95 = true;
// 789 obf: bootstrap.baw._kck
field_4256.field_96 = true;
// 789 obf: bootstrap.baw._kcm
field_4256.field_97 = true;
if (self.location.href.indexOf('/html5/client') === -1) {
    field_4256.field_95 = false;
    field_4256.field_96 = false;
    field_4256.field_97 = false;
}

// 789 obf: bootstrap.baw._kcp
field_4256.method_37 = BrowserRuntime.method_37;

// 789 obf: bootstrap.baw._kcq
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

// 789 obf: bootstrap.baw._kcs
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
