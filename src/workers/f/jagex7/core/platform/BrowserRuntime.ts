import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 789 obf: f.exv
export class BrowserRuntime {
    private constructor() {}

    // 789 obf: f.exv._qjz
    static method_6261(parent: { prototype: object }, child: { prototype: object & { field_8278?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_8278 = child;
    }

    // 789 obf: f.exv._qkb
    static method_6262<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 789 obf: f.exv._qkm
    static method_6263<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 789 obf: f.exv._qkm
    static method_6263(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 789 obf: f.exv.a
let field_9033: typeof self & {
    // 789 obf: f._qjz
    method_6261?: typeof BrowserRuntime.method_6261;

    // 789 obf: f._qkb
    method_6262?: typeof BrowserRuntime.method_6262;
    // 789 obf: f._gkf
    field_8294?: null;
    // 789 obf: f._qkd
    field_8295?: boolean;
    // 789 obf: f._qke
    field_8296?: boolean;
    // 789 obf: f._qkf
    field_8297?: boolean;
    // 789 obf: f._qkg
    field_8298?: boolean;
    // 789 obf: f._qkh
    field_8299?: boolean;
    // 789 obf: f._qkj
    field_8300?: typeof BufferHeap;
    // 789 obf: f._ktx
    field_8301?: typeof Profiler;

    // 789 obf: f._qkm
    method_6263?: typeof BrowserRuntime.method_6263;
};
if (self !== undefined) {
    field_9033 = self;
} else {
    field_9033 = window;
}

// 789 obf: f.exv._qjz
field_9033.method_6261 = BrowserRuntime.method_6261;

// 789 obf: f.exv._qkb
field_9033.method_6262 = BrowserRuntime.method_6262;
// 789 obf: f.exv._gkf
field_9033.field_8294 = null;
// 789 obf: f.exv._qkd
field_9033.field_8295 = false;
// 789 obf: f.exv._qke
field_9033.field_8296 = true;
// 789 obf: f.exv._qkf
field_9033.field_8297 = true;
// 789 obf: f.exv._qkg
field_9033.field_8298 = true;
// 789 obf: f.exv._qkh
field_9033.field_8299 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_9033.field_8297 = false;
    field_9033.field_8298 = false;
    field_9033.field_8299 = false;
}
{
    field_9033.field_8300 = BufferHeap;
    field_9033.field_8301 = Profiler;
}

// 789 obf: f.exv._qkm
field_9033.method_6263 = BrowserRuntime.method_6263;

// 789 obf: f.exv._qkn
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

// 789 obf: f.exv._qko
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
    // 789 obf: f.exv.slice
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
