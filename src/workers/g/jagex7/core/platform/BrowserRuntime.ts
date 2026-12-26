import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 854 obf: g.exv
export class BrowserRuntime {
    private constructor() {}

    // 854 obf: g.exv._qjz
    static method_6400(parent: { prototype: object }, child: { prototype: object & { field_8485?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_8485 = child;
    }

    // 854 obf: g.exv._qkb
    static method_6401<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 854 obf: g.exv._qkm
    static method_6402<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 854 obf: g.exv._qkm
    static method_6402(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 854 obf: g.exv.a
let field_9241: typeof self & {
    // 854 obf: g._qjz
    method_6400?: typeof BrowserRuntime.method_6400;

    // 854 obf: g._qkb
    method_6401?: typeof BrowserRuntime.method_6401;
    // 854 obf: g._gkf
    field_8501?: null;
    // 854 obf: g._qkd
    field_8502?: boolean;
    // 854 obf: g._qke
    field_8503?: boolean;
    // 854 obf: g._qkf
    field_8504?: boolean;
    // 854 obf: g._qkg
    field_8505?: boolean;
    // 854 obf: g._qkh
    field_8506?: boolean;
    // 854 obf: g._qkj
    field_8507?: typeof BufferHeap;
    // 854 obf: g._ktx
    field_8508?: typeof Profiler;

    // 854 obf: g._qkm
    method_6402?: typeof BrowserRuntime.method_6402;
};
if (self !== undefined) {
    field_9241 = self;
} else {
    field_9241 = window;
}

// 854 obf: g.exv._qjz
field_9241.method_6400 = BrowserRuntime.method_6400;

// 854 obf: g.exv._qkb
field_9241.method_6401 = BrowserRuntime.method_6401;
// 854 obf: g.exv._gkf
field_9241.field_8501 = null;
// 854 obf: g.exv._qkd
field_9241.field_8502 = false;
// 854 obf: g.exv._qke
field_9241.field_8503 = true;
// 854 obf: g.exv._qkf
field_9241.field_8504 = true;
// 854 obf: g.exv._qkg
field_9241.field_8505 = true;
// 854 obf: g.exv._qkh
field_9241.field_8506 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_9241.field_8504 = false;
    field_9241.field_8505 = false;
    field_9241.field_8506 = false;
}
{
    field_9241.field_8507 = BufferHeap;
    field_9241.field_8508 = Profiler;
}

// 854 obf: g.exv._qkm
field_9241.method_6402 = BrowserRuntime.method_6402;

// 854 obf: g.exv._qkn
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

// 854 obf: g.exv._qko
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
    // 854 obf: g.exv.slice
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
