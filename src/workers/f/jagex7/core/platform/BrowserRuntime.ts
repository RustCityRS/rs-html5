import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 854 obf: f.dhk
export class BrowserRuntime {
    private constructor() {}

    // 854 obf: f.dhk._qjz
    static method_5450(parent: { prototype: object }, child: { prototype: object & { field_7150?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_7150 = child;
    }

    // 854 obf: f.dhk._qkb
    static method_5451<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 854 obf: f.dhk._qkm
    static method_5452<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 854 obf: f.dhk._qkm
    static method_5452(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 854 obf: f.dhk.a
let field_7826: typeof self & {
    // 854 obf: f._qjz
    method_5450?: typeof BrowserRuntime.method_5450;

    // 854 obf: f._qkb
    method_5451?: typeof BrowserRuntime.method_5451;
    // 854 obf: f._gkf
    field_7171?: null;
    // 854 obf: f._qkd
    field_7172?: boolean;
    // 854 obf: f._qke
    field_7173?: boolean;
    // 854 obf: f._internal_qkf
    _internal_qkf?: boolean;
    // 854 obf: f._qkg
    field_7174?: boolean;
    // 854 obf: f._internal_qkh
    _internal_qkh?: boolean;
    // 854 obf: f._qkj
    field_7175?: typeof BufferHeap;
    // 854 obf: f._ktx
    field_7176?: typeof Profiler;

    // 854 obf: f._qkm
    method_5452?: typeof BrowserRuntime.method_5452;
};
if (self !== undefined) {
    field_7826 = self;
} else {
    field_7826 = window;
}

// 854 obf: f.dhk._qjz
field_7826.method_5450 = BrowserRuntime.method_5450;

// 854 obf: f.dhk._qkb
field_7826.method_5451 = BrowserRuntime.method_5451;
// 854 obf: f.dhk._gkf
field_7826.field_7171 = null;
// 854 obf: f.dhk._qkd
field_7826.field_7172 = false;
// 854 obf: f.dhk._qke
field_7826.field_7173 = true;
// 854 obf: f.dhk._internal_qkf
field_7826._internal_qkf = true;
// 854 obf: f.dhk._qkg
field_7826.field_7174 = true;
// 854 obf: f.dhk._internal_qkh
field_7826._internal_qkh = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7826._internal_qkf = false;
    field_7826.field_7174 = false;
    field_7826._internal_qkh = false;
}
{
    field_7826.field_7175 = BufferHeap;
    field_7826.field_7176 = Profiler;
}

// 854 obf: f.dhk._qkm
field_7826.method_5452 = BrowserRuntime.method_5452;

// 854 obf: f.dhk._qkn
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

// 854 obf: f.dhk._qko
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
    // 854 obf: f.dhk.slice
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
