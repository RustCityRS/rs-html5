import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 855 obf: h.exv
export class BrowserRuntime {
    private constructor() {}

    // 855 obf: h.exv._qjz
    static method_6405(parent: { prototype: object }, child: { prototype: object & { field_8477?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_8477 = child;
    }

    // 855 obf: h.exv._qkb
    static method_6406<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 855 obf: h.exv._qkm
    static method_6407<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 855 obf: h.exv._qkm
    static method_6407(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 855 obf: h.exv.a
let field_9235: typeof self & {
    // 855 obf: h._qjz
    method_6405?: typeof BrowserRuntime.method_6405;

    // 855 obf: h._qkb
    method_6406?: typeof BrowserRuntime.method_6406;
    // 855 obf: h._gkf
    field_8493?: null;
    // 855 obf: h._qkd
    field_8494?: boolean;
    // 855 obf: h._qke
    field_8495?: boolean;
    // 855 obf: h._qkf
    field_8496?: boolean;
    // 855 obf: h._qkg
    field_8497?: boolean;
    // 855 obf: h._qkh
    field_8498?: boolean;
    // 855 obf: h._qkj
    field_8499?: typeof BufferHeap;
    // 855 obf: h._ktx
    field_8500?: typeof Profiler;

    // 855 obf: h._qkm
    method_6407?: typeof BrowserRuntime.method_6407;
};
if (self !== undefined) {
    field_9235 = self;
} else {
    field_9235 = window;
}

// 855 obf: h.exv._qjz
field_9235.method_6405 = BrowserRuntime.method_6405;

// 855 obf: h.exv._qkb
field_9235.method_6406 = BrowserRuntime.method_6406;
// 855 obf: h.exv._gkf
field_9235.field_8493 = null;
// 855 obf: h.exv._qkd
field_9235.field_8494 = false;
// 855 obf: h.exv._qke
field_9235.field_8495 = true;
// 855 obf: h.exv._qkf
field_9235.field_8496 = true;
// 855 obf: h.exv._qkg
field_9235.field_8497 = true;
// 855 obf: h.exv._qkh
field_9235.field_8498 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_9235.field_8496 = false;
    field_9235.field_8497 = false;
    field_9235.field_8498 = false;
}
{
    field_9235.field_8499 = BufferHeap;
    field_9235.field_8500 = Profiler;
}

// 855 obf: h.exv._qkm
field_9235.method_6407 = BrowserRuntime.method_6407;

// 855 obf: h.exv._qkn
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

// 855 obf: h.exv._qko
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
    // 855 obf: h.exv.slice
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
