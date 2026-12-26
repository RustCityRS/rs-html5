import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 783 obf: e.dhk
export class BrowserRuntime {
    private constructor() {}

    // 783 obf: e.dhk._qjz
    static method_5227(parent: { prototype: object }, child: { prototype: object & { field_6831?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_6831 = child;
    }

    // 783 obf: e.dhk._qkb
    static method_5228<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 783 obf: e.dhk._qkm
    static method_5229<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 783 obf: e.dhk._qkm
    static method_5229(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 783 obf: e.dhk.a
let field_7510: typeof self & {
    // 783 obf: e._qjz
    method_5227?: typeof BrowserRuntime.method_5227;

    // 783 obf: e._qkb
    method_5228?: typeof BrowserRuntime.method_5228;
    // 783 obf: e._gkf
    field_6852?: null;
    // 783 obf: e._qkd
    field_6853?: boolean;
    // 783 obf: e._qke
    field_6854?: boolean;
    // 783 obf: e._qkf
    field_6855?: boolean;
    // 783 obf: e._qkg
    field_6856?: boolean;
    // 783 obf: e._qkh
    field_6857?: boolean;
    // 783 obf: e._qkj
    field_6858?: typeof BufferHeap;
    // 783 obf: e._ktx
    field_6859?: typeof Profiler;

    // 783 obf: e._qkm
    method_5229?: typeof BrowserRuntime.method_5229;
};
if (self !== undefined) {
    field_7510 = self;
} else {
    field_7510 = window;
}

// 783 obf: e.dhk._qjz
field_7510.method_5227 = BrowserRuntime.method_5227;

// 783 obf: e.dhk._qkb
field_7510.method_5228 = BrowserRuntime.method_5228;
// 783 obf: e.dhk._gkf
field_7510.field_6852 = null;
// 783 obf: e.dhk._qkd
field_7510.field_6853 = false;
// 783 obf: e.dhk._qke
field_7510.field_6854 = true;
// 783 obf: e.dhk._qkf
field_7510.field_6855 = true;
// 783 obf: e.dhk._qkg
field_7510.field_6856 = true;
// 783 obf: e.dhk._qkh
field_7510.field_6857 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7510.field_6855 = false;
    field_7510.field_6856 = false;
    field_7510.field_6857 = false;
}
{
    field_7510.field_6858 = BufferHeap;
    field_7510.field_6859 = Profiler;
}

// 783 obf: e.dhk._qkm
field_7510.method_5229 = BrowserRuntime.method_5229;

// 783 obf: e.dhk._qkn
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

// 783 obf: e.dhk._qko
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
    // 783 obf: e.dhk.slice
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
