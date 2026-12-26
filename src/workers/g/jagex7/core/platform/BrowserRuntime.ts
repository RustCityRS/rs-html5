import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 858 obf: g.exv
export class BrowserRuntime {
    private constructor() {}

    // 858 obf: g.exv._qjz
    static method_5217(parent: { prototype: object }, child: { prototype: object & { field_6761?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_6761 = child;
    }

    // 858 obf: g.exv._qkb
    static method_5218<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 858 obf: g.exv._qkm
    static method_5219<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 858 obf: g.exv._qkm
    static method_5219(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 858 obf: g.exv.a
let field_7519: typeof self & {
    // 858 obf: g._qjz
    method_5217?: typeof BrowserRuntime.method_5217;

    // 858 obf: g._qkb
    method_5218?: typeof BrowserRuntime.method_5218;
    // 858 obf: g._gkf
    field_6777?: null;
    // 858 obf: g._qkd
    field_6778?: boolean;
    // 858 obf: g._qke
    field_6779?: boolean;
    // 858 obf: g._qkf
    field_6780?: boolean;
    // 858 obf: g._qkg
    field_6781?: boolean;
    // 858 obf: g._qkh
    field_6782?: boolean;
    // 858 obf: g._qkj
    field_6783?: typeof BufferHeap;
    // 858 obf: g._ktx
    field_6784?: typeof Profiler;

    // 858 obf: g._qkm
    method_5219?: typeof BrowserRuntime.method_5219;
};
if (self !== undefined) {
    field_7519 = self;
} else {
    field_7519 = window;
}

// 858 obf: g.exv._qjz
field_7519.method_5217 = BrowserRuntime.method_5217;

// 858 obf: g.exv._qkb
field_7519.method_5218 = BrowserRuntime.method_5218;
// 858 obf: g.exv._gkf
field_7519.field_6777 = null;
// 858 obf: g.exv._qkd
field_7519.field_6778 = false;
// 858 obf: g.exv._qke
field_7519.field_6779 = true;
// 858 obf: g.exv._qkf
field_7519.field_6780 = true;
// 858 obf: g.exv._qkg
field_7519.field_6781 = true;
// 858 obf: g.exv._qkh
field_7519.field_6782 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7519.field_6780 = false;
    field_7519.field_6781 = false;
    field_7519.field_6782 = false;
}
{
    field_7519.field_6783 = BufferHeap;
    field_7519.field_6784 = Profiler;
}

// 858 obf: g.exv._qkm
field_7519.method_5219 = BrowserRuntime.method_5219;

// 858 obf: g.exv._qkn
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

// 858 obf: g.exv._qko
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
    // 858 obf: g.exv.slice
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
