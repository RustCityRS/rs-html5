import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 831 obf: d.dhk
export class BrowserRuntime {
    private constructor() {}

    // 831 obf: d.dhk._qjz
    static method_5441(parent: { prototype: object }, child: { prototype: object & { field_7213?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_7213 = child;
    }

    // 831 obf: d.dhk._qkb
    static method_5442<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 831 obf: d.dhk._qkm
    static method_5443<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 831 obf: d.dhk._qkm
    static method_5443(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 831 obf: d.dhk.a
let field_7890: typeof self & {
    // 831 obf: d._qjz
    method_5441?: typeof BrowserRuntime.method_5441;

    // 831 obf: d._qkb
    method_5442?: typeof BrowserRuntime.method_5442;
    // 831 obf: d._gkf
    field_7234?: null;
    // 831 obf: d._qkd
    field_7235?: boolean;
    // 831 obf: d._qke
    field_7236?: boolean;
    // 831 obf: d._qkf
    field_7237?: boolean;
    // 831 obf: d._qkg
    field_7238?: boolean;
    // 831 obf: d._qkh
    field_7239?: boolean;
    // 831 obf: d._qkj
    field_7240?: typeof BufferHeap;
    // 831 obf: d._ktx
    field_7241?: typeof Profiler;

    // 831 obf: d._qkm
    method_5443?: typeof BrowserRuntime.method_5443;
};
if (self !== undefined) {
    field_7890 = self;
} else {
    field_7890 = window;
}

// 831 obf: d.dhk._qjz
field_7890.method_5441 = BrowserRuntime.method_5441;

// 831 obf: d.dhk._qkb
field_7890.method_5442 = BrowserRuntime.method_5442;
// 831 obf: d.dhk._gkf
field_7890.field_7234 = null;
// 831 obf: d.dhk._qkd
field_7890.field_7235 = false;
// 831 obf: d.dhk._qke
field_7890.field_7236 = true;
// 831 obf: d.dhk._qkf
field_7890.field_7237 = true;
// 831 obf: d.dhk._qkg
field_7890.field_7238 = true;
// 831 obf: d.dhk._qkh
field_7890.field_7239 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7890.field_7237 = false;
    field_7890.field_7238 = false;
    field_7890.field_7239 = false;
}
{
    field_7890.field_7240 = BufferHeap;
    field_7890.field_7241 = Profiler;
}

// 831 obf: d.dhk._qkm
field_7890.method_5443 = BrowserRuntime.method_5443;

// 831 obf: d.dhk._qkn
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

// 831 obf: d.dhk._qko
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
    // 831 obf: d.dhk.slice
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
