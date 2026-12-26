import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 858 obf: f.dhk
export class BrowserRuntime {
    private constructor() {}

    // 858 obf: f.dhk._qjz
    static method_4257(parent: { prototype: object }, child: { prototype: object & { field_5417?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_5417 = child;
    }

    // 858 obf: f.dhk._qkb
    static method_4258<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 858 obf: f.dhk._qkm
    static method_4259<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 858 obf: f.dhk._qkm
    static method_4259(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 858 obf: f.dhk.a
let field_6102: typeof self & {
    // 858 obf: f._qjz
    method_4257?: typeof BrowserRuntime.method_4257;

    // 858 obf: f._qkb
    method_4258?: typeof BrowserRuntime.method_4258;
    // 858 obf: f._gkf
    field_5438?: null;
    // 858 obf: f._qkd
    field_5439?: boolean;
    // 858 obf: f._qke
    field_5440?: boolean;
    // 858 obf: f._qkf
    field_5441?: boolean;
    // 858 obf: f._qkg
    field_5442?: boolean;
    // 858 obf: f._qkh
    field_5443?: boolean;
    // 858 obf: f._qkj
    field_5444?: typeof BufferHeap;
    // 858 obf: f._ktx
    field_5445?: typeof Profiler;

    // 858 obf: f._qkm
    method_4259?: typeof BrowserRuntime.method_4259;
};
if (self !== undefined) {
    field_6102 = self;
} else {
    field_6102 = window;
}

// 858 obf: f.dhk._qjz
field_6102.method_4257 = BrowserRuntime.method_4257;

// 858 obf: f.dhk._qkb
field_6102.method_4258 = BrowserRuntime.method_4258;
// 858 obf: f.dhk._gkf
field_6102.field_5438 = null;
// 858 obf: f.dhk._qkd
field_6102.field_5439 = false;
// 858 obf: f.dhk._qke
field_6102.field_5440 = true;
// 858 obf: f.dhk._qkf
field_6102.field_5441 = true;
// 858 obf: f.dhk._qkg
field_6102.field_5442 = true;
// 858 obf: f.dhk._qkh
field_6102.field_5443 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_6102.field_5441 = false;
    field_6102.field_5442 = false;
    field_6102.field_5443 = false;
}
{
    field_6102.field_5444 = BufferHeap;
    field_6102.field_5445 = Profiler;
}

// 858 obf: f.dhk._qkm
field_6102.method_4259 = BrowserRuntime.method_4259;

// 858 obf: f.dhk._qkn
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

// 858 obf: f.dhk._qko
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
    // 858 obf: f.dhk.slice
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
