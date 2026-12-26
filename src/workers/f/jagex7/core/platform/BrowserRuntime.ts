import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 831 obf: f.exv
export class BrowserRuntime {
    private constructor() {}

    // 831 obf: f.exv._qjz
    static method_6393(parent: { prototype: object }, child: { prototype: object & { field_8549?: object } }): void {
        const prototype = Object.create(parent.prototype);
        if (!Reflect.set(child, 'prototype', prototype)) {
            throw new TypeError('Cannot write property prototype');
        }
        prototype.field_8549 = child;
    }

    // 831 obf: f.exv._qkb
    static method_6394<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: Args): void {
        Reflect.apply(base, owner, args as Args);
    }

    // 831 obf: f.exv._qkm
    static method_6395<T extends object, K extends keyof T>(target: T, key: K): T[K];
    // 831 obf: f.exv._qkm
    static method_6395(arg0: Record<string, unknown>, arg1: string): unknown {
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

// 831 obf: f.exv.a
let field_9305: typeof self & {
    // 831 obf: f._qjz
    method_6393?: typeof BrowserRuntime.method_6393;

    // 831 obf: f._qkb
    method_6394?: typeof BrowserRuntime.method_6394;
    // 831 obf: f._gkf
    field_8565?: null;
    // 831 obf: f._qkd
    field_8566?: boolean;
    // 831 obf: f._qke
    field_8567?: boolean;
    // 831 obf: f._qkf
    field_8568?: boolean;
    // 831 obf: f._qkg
    field_8569?: boolean;
    // 831 obf: f._qkh
    field_8570?: boolean;
    // 831 obf: f._qkj
    field_8571?: typeof BufferHeap;
    // 831 obf: f._ktx
    field_8572?: typeof Profiler;

    // 831 obf: f._qkm
    method_6395?: typeof BrowserRuntime.method_6395;
};
if (self !== undefined) {
    field_9305 = self;
} else {
    field_9305 = window;
}

// 831 obf: f.exv._qjz
field_9305.method_6393 = BrowserRuntime.method_6393;

// 831 obf: f.exv._qkb
field_9305.method_6394 = BrowserRuntime.method_6394;
// 831 obf: f.exv._gkf
field_9305.field_8565 = null;
// 831 obf: f.exv._qkd
field_9305.field_8566 = false;
// 831 obf: f.exv._qke
field_9305.field_8567 = true;
// 831 obf: f.exv._qkf
field_9305.field_8568 = true;
// 831 obf: f.exv._qkg
field_9305.field_8569 = true;
// 831 obf: f.exv._qkh
field_9305.field_8570 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_9305.field_8568 = false;
    field_9305.field_8569 = false;
    field_9305.field_8570 = false;
}
{
    field_9305.field_8571 = BufferHeap;
    field_9305.field_8572 = Profiler;
}

// 831 obf: f.exv._qkm
field_9305.method_6395 = BrowserRuntime.method_6395;

// 831 obf: f.exv._qkn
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

// 831 obf: f.exv._qko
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
    // 831 obf: f.exv.slice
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
