import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 789 obf: e.dhk
export class BrowserRuntime {
    private constructor() {}

    // 789 obf: e.dhk._qjz
    static method_5310(parent: { prototype: object }, child: { prototype: object & { field_6946?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_6946 = child;
    }

    // 789 obf: e.dhk._qkb
    static method_5311<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 789 obf: e.dhk._qkm
    static method_5312<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 789 obf: e.dhk._qkm
    static method_5312(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 789 obf: e.dhk.a
let field_7619: typeof self & {
    // 789 obf: e._qjz
    method_5310?: typeof BrowserRuntime.method_5310;

    // 789 obf: e._qkb
    method_5311?: typeof BrowserRuntime.method_5311;
    // 789 obf: e._gkf
    field_6967?: null;
    // 789 obf: e._qkd
    field_6968?: boolean;
    // 789 obf: e._qke
    field_6969?: boolean;
    // 789 obf: e._qkf
    field_6970?: boolean;
    // 789 obf: e._qkg
    field_6971?: boolean;
    // 789 obf: e._qkh
    field_6972?: boolean;
    // 789 obf: e._qkj
    field_6973?: typeof BufferHeap;
    // 789 obf: e._ktx
    field_6974?: typeof Profiler;

    // 789 obf: e._qkm
    method_5312?: typeof BrowserRuntime.method_5312;
};
if (self !== undefined) {
    field_7619 = self;
} else {
    field_7619 = window;
}

// 789 obf: e.dhk._qjz
field_7619.method_5310 = BrowserRuntime.method_5310;

// 789 obf: e.dhk._qkb
field_7619.method_5311 = BrowserRuntime.method_5311;
// 789 obf: e.dhk._gkf
field_7619.field_6967 = null;
// 789 obf: e.dhk._qkd
field_7619.field_6968 = false;
// 789 obf: e.dhk._qke
field_7619.field_6969 = true;
// 789 obf: e.dhk._qkf
field_7619.field_6970 = true;
// 789 obf: e.dhk._qkg
field_7619.field_6971 = true;
// 789 obf: e.dhk._qkh
field_7619.field_6972 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7619.field_6970 = false;
    field_7619.field_6971 = false;
    field_7619.field_6972 = false;
}
{
    field_7619.field_6973 = BufferHeap;
    field_7619.field_6974 = Profiler;
}

// 789 obf: e.dhk._qkm
field_7619.method_5312 = BrowserRuntime.method_5312;

// 789 obf: e.dhk._qkn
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

// 789 obf: e.dhk._qko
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
    // 789 obf: e.dhk.slice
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
