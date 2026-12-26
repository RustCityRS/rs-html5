import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 780 obf: g.exv
export class BrowserRuntime {
    private constructor() {}

    // 780 obf: g.exv._qjz
    static method_6150(parent: { prototype: object }, child: { prototype: object & { field_8141?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_8141 = child;
    }

    // 780 obf: g.exv._qkb
    static method_6151<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 780 obf: g.exv._qkm
    static method_6152<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 780 obf: g.exv._qkm
    static method_6152(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 780 obf: g.exv.a
let field_8893: typeof self & {
    // 780 obf: g._qjz
    method_6150?: typeof BrowserRuntime.method_6150;

    // 780 obf: g._qkb
    method_6151?: typeof BrowserRuntime.method_6151;
    // 780 obf: g._gkf
    field_8157?: null;
    // 780 obf: g._qkd
    field_8158?: boolean;
    // 780 obf: g._qke
    field_8159?: boolean;
    // 780 obf: g._qkf
    field_8160?: boolean;
    // 780 obf: g._qkg
    field_8161?: boolean;
    // 780 obf: g._qkh
    field_8162?: boolean;
    // 780 obf: g._qkj
    field_8163?: typeof BufferHeap;
    // 780 obf: g._ktx
    field_8164?: typeof Profiler;

    // 780 obf: g._qkm
    method_6152?: typeof BrowserRuntime.method_6152;
};
if (self !== undefined) {
    field_8893 = self;
} else {
    field_8893 = window;
}

// 780 obf: g.exv._qjz
field_8893.method_6150 = BrowserRuntime.method_6150;

// 780 obf: g.exv._qkb
field_8893.method_6151 = BrowserRuntime.method_6151;
// 780 obf: g.exv._gkf
field_8893.field_8157 = null;
// 780 obf: g.exv._qkd
field_8893.field_8158 = false;
// 780 obf: g.exv._qke
field_8893.field_8159 = true;
// 780 obf: g.exv._qkf
field_8893.field_8160 = true;
// 780 obf: g.exv._qkg
field_8893.field_8161 = true;
// 780 obf: g.exv._qkh
field_8893.field_8162 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_8893.field_8160 = false;
    field_8893.field_8161 = false;
    field_8893.field_8162 = false;
}
{
    field_8893.field_8163 = BufferHeap;
    field_8893.field_8164 = Profiler;
}

// 780 obf: g.exv._qkm
field_8893.method_6152 = BrowserRuntime.method_6152;

// 780 obf: g.exv._qkn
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

// 780 obf: g.exv._qko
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
    // 780 obf: g.exv.slice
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
