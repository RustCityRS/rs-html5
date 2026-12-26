import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 780 obf: e.dhk
export class BrowserRuntime {
    private constructor() {}

    // 780 obf: e.dhk._qjz
    static method_5197(parent: { prototype: object }, child: { prototype: object & { field_6804?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_6804 = child;
    }

    // 780 obf: e.dhk._qkb
    static method_5198<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 780 obf: e.dhk._qkm
    static method_5199<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 780 obf: e.dhk._qkm
    static method_5199(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 780 obf: e.dhk.a
let field_7482: typeof self & {
    // 780 obf: e._qjz
    method_5197?: typeof BrowserRuntime.method_5197;

    // 780 obf: e._qkb
    method_5198?: typeof BrowserRuntime.method_5198;
    // 780 obf: e._gkf
    field_6825?: null;
    // 780 obf: e._qkd
    field_6826?: boolean;
    // 780 obf: e._qke
    field_6827?: boolean;
    // 780 obf: e._qkf
    field_6828?: boolean;
    // 780 obf: e._qkg
    field_6829?: boolean;
    // 780 obf: e._qkh
    field_6830?: boolean;
    // 780 obf: e._qkj
    field_6831?: typeof BufferHeap;
    // 780 obf: e._ktx
    field_6832?: typeof Profiler;

    // 780 obf: e._qkm
    method_5199?: typeof BrowserRuntime.method_5199;
};
if (self !== undefined) {
    field_7482 = self;
} else {
    field_7482 = window;
}

// 780 obf: e.dhk._qjz
field_7482.method_5197 = BrowserRuntime.method_5197;

// 780 obf: e.dhk._qkb
field_7482.method_5198 = BrowserRuntime.method_5198;
// 780 obf: e.dhk._gkf
field_7482.field_6825 = null;
// 780 obf: e.dhk._qkd
field_7482.field_6826 = false;
// 780 obf: e.dhk._qke
field_7482.field_6827 = true;
// 780 obf: e.dhk._qkf
field_7482.field_6828 = true;
// 780 obf: e.dhk._qkg
field_7482.field_6829 = true;
// 780 obf: e.dhk._qkh
field_7482.field_6830 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7482.field_6828 = false;
    field_7482.field_6829 = false;
    field_7482.field_6830 = false;
}
{
    field_7482.field_6831 = BufferHeap;
    field_7482.field_6832 = Profiler;
}

// 780 obf: e.dhk._qkm
field_7482.method_5199 = BrowserRuntime.method_5199;

// 780 obf: e.dhk._qkn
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

// 780 obf: e.dhk._qko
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
    // 780 obf: e.dhk.slice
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
