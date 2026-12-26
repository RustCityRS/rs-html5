import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 855 obf: f.dhk
export class BrowserRuntime {
    private constructor() {}

    // 855 obf: f.dhk._qjz
    static method_5458(parent: { prototype: object }, child: { prototype: object & { field_7140?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_7140 = child;
    }

    // 855 obf: f.dhk._qkb
    static method_5459<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 855 obf: f.dhk._qkm
    static method_5460<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 855 obf: f.dhk._qkm
    static method_5460(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 855 obf: f.dhk.a
let field_7818: typeof self & {
    // 855 obf: f._qjz
    method_5458?: typeof BrowserRuntime.method_5458;

    // 855 obf: f._qkb
    method_5459?: typeof BrowserRuntime.method_5459;
    // 855 obf: f._gkf
    field_7161?: null;
    // 855 obf: f._qkd
    field_7162?: boolean;
    // 855 obf: f._qke
    field_7163?: boolean;
    // 855 obf: f._internal_qkf
    _internal_qkf?: boolean;
    // 855 obf: f._qkg
    field_7164?: boolean;
    // 855 obf: f._internal_qkh
    _internal_qkh?: boolean;
    // 855 obf: f._qkj
    field_7165?: typeof BufferHeap;
    // 855 obf: f._ktx
    field_7166?: typeof Profiler;

    // 855 obf: f._qkm
    method_5460?: typeof BrowserRuntime.method_5460;
};
if (self !== undefined) {
    field_7818 = self;
} else {
    field_7818 = window;
}

// 855 obf: f.dhk._qjz
field_7818.method_5458 = BrowserRuntime.method_5458;

// 855 obf: f.dhk._qkb
field_7818.method_5459 = BrowserRuntime.method_5459;
// 855 obf: f.dhk._gkf
field_7818.field_7161 = null;
// 855 obf: f.dhk._qkd
field_7818.field_7162 = false;
// 855 obf: f.dhk._qke
field_7818.field_7163 = true;
// 855 obf: f.dhk._internal_qkf
field_7818._internal_qkf = true;
// 855 obf: f.dhk._qkg
field_7818.field_7164 = true;
// 855 obf: f.dhk._internal_qkh
field_7818._internal_qkh = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7818._internal_qkf = false;
    field_7818.field_7164 = false;
    field_7818._internal_qkh = false;
}
{
    field_7818.field_7165 = BufferHeap;
    field_7818.field_7166 = Profiler;
}

// 855 obf: f.dhk._qkm
field_7818.method_5460 = BrowserRuntime.method_5460;

// 855 obf: f.dhk._qkn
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

// 855 obf: f.dhk._qko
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
    // 855 obf: f.dhk.slice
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
