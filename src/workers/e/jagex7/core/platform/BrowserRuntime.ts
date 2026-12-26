import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 822 obf: e.dhk
export class BrowserRuntime {
    private constructor() {}

    // 822 obf: e.dhk._qjz
    static method_5462(parent: { prototype: object }, child: { prototype: object & { field_7169?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_7169 = child;
    }

    // 822 obf: e.dhk._qkb
    static method_5463<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 822 obf: e.dhk._qkm
    static method_5464<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 822 obf: e.dhk._qkm
    static method_5464(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 822 obf: e.dhk.a
let field_7846: typeof self & {
    // 822 obf: e._qjz
    method_5462?: typeof BrowserRuntime.method_5462;

    // 822 obf: e._qkb
    method_5463?: typeof BrowserRuntime.method_5463;
    // 822 obf: e._gkf
    field_7190?: null;
    // 822 obf: e._qkd
    field_7191?: boolean;
    // 822 obf: e._qke
    field_7192?: boolean;
    // 822 obf: e._qkf
    field_7193?: boolean;
    // 822 obf: e._qkg
    field_7194?: boolean;
    // 822 obf: e._qkh
    field_7195?: boolean;
    // 822 obf: e._qkj
    field_7196?: typeof BufferHeap;
    // 822 obf: e._ktx
    field_7197?: typeof Profiler;

    // 822 obf: e._qkm
    method_5464?: typeof BrowserRuntime.method_5464;
};
if (self !== undefined) {
    field_7846 = self;
} else {
    field_7846 = window;
}

// 822 obf: e.dhk._qjz
field_7846.method_5462 = BrowserRuntime.method_5462;

// 822 obf: e.dhk._qkb
field_7846.method_5463 = BrowserRuntime.method_5463;
// 822 obf: e.dhk._gkf
field_7846.field_7190 = null;
// 822 obf: e.dhk._qkd
field_7846.field_7191 = false;
// 822 obf: e.dhk._qke
field_7846.field_7192 = true;
// 822 obf: e.dhk._qkf
field_7846.field_7193 = true;
// 822 obf: e.dhk._qkg
field_7846.field_7194 = true;
// 822 obf: e.dhk._qkh
field_7846.field_7195 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7846.field_7193 = false;
    field_7846.field_7194 = false;
    field_7846.field_7195 = false;
}
{
    field_7846.field_7196 = BufferHeap;
    field_7846.field_7197 = Profiler;
}

// 822 obf: e.dhk._qkm
field_7846.method_5464 = BrowserRuntime.method_5464;

// 822 obf: e.dhk._qkn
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

// 822 obf: e.dhk._qko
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
    // 822 obf: e.dhk.slice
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
