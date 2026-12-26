import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 858 obf: d.cew.a
let field_5411: typeof self & {
    // 858 obf: d._qjz
    method_4237?: (parent: { prototype: object }, child: { prototype: object & { field_5365?: object } }) => void;

    // 858 obf: d._qkb
    method_4238?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 858 obf: d._gkf
    field_5381?: null;
    // 858 obf: d._qkd
    field_5382?: boolean;
    // 858 obf: d._qke
    field_5383?: boolean;
    // 858 obf: d._qkf
    field_5384?: boolean;
    // 858 obf: d._qkg
    field_5385?: boolean;
    // 858 obf: d._qkh
    field_5386?: boolean;
    // 858 obf: d._qkj
    field_5387?: typeof BufferHeap;
    // 858 obf: d._ktx
    field_5388?: typeof Profiler;

    // 858 obf: d._qkm
    method_4239?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_5411 = self;
} else {
    field_5411 = window;
}

// 858 obf: d.cew._qjz
field_5411.method_4237 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_5365 = child;
};

// 858 obf: d.cew._qkb
field_5411.method_4238 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 858 obf: d.cew._gkf
field_5411.field_5381 = null;
// 858 obf: d.cew._qkd
field_5411.field_5382 = false;
// 858 obf: d.cew._qke
field_5411.field_5383 = true;
// 858 obf: d.cew._qkf
field_5411.field_5384 = true;
// 858 obf: d.cew._qkg
field_5411.field_5385 = true;
// 858 obf: d.cew._qkh
field_5411.field_5386 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_5411.field_5384 = false;
    field_5411.field_5385 = false;
    field_5411.field_5386 = false;
}
{
    field_5411.field_5387 = BufferHeap;
    field_5411.field_5388 = Profiler;
}

// 858 obf: d.cew._qkm
field_5411.method_4239 = (arg0, arg1) => {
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
};

// 858 obf: d.cew._qkn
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

// 858 obf: d.cew._qko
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
    // 858 obf: d.cew.slice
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

// 858 obf: d.cew
export const BrowserRuntime = undefined;
