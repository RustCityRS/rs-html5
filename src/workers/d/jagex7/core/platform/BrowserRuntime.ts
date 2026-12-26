import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 822 obf: d.cew.a
let field_7163: typeof self & {
    // 822 obf: d._qjz
    method_5442?: (parent: { prototype: object }, child: { prototype: object & { field_7117?: object } }) => void;

    // 822 obf: d._qkb
    method_5443?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 822 obf: d._gkf
    field_7133?: null;
    // 822 obf: d._qkd
    field_7134?: boolean;
    // 822 obf: d._qke
    field_7135?: boolean;
    // 822 obf: d._qkf
    field_7136?: boolean;
    // 822 obf: d._qkg
    field_7137?: boolean;
    // 822 obf: d._qkh
    field_7138?: boolean;
    // 822 obf: d._qkj
    field_7139?: typeof BufferHeap;
    // 822 obf: d._ktx
    field_7140?: typeof Profiler;

    // 822 obf: d._qkm
    method_5444?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_7163 = self;
} else {
    field_7163 = window;
}

// 822 obf: d.cew._qjz
field_7163.method_5442 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_7117 = child;
};

// 822 obf: d.cew._qkb
field_7163.method_5443 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 822 obf: d.cew._gkf
field_7163.field_7133 = null;
// 822 obf: d.cew._qkd
field_7163.field_7134 = false;
// 822 obf: d.cew._qke
field_7163.field_7135 = true;
// 822 obf: d.cew._qkf
field_7163.field_7136 = true;
// 822 obf: d.cew._qkg
field_7163.field_7137 = true;
// 822 obf: d.cew._qkh
field_7163.field_7138 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_7163.field_7136 = false;
    field_7163.field_7137 = false;
    field_7163.field_7138 = false;
}
{
    field_7163.field_7139 = BufferHeap;
    field_7163.field_7140 = Profiler;
}

// 822 obf: d.cew._qkm
field_7163.method_5444 = (arg0, arg1) => {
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

// 822 obf: d.cew._qkn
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

// 822 obf: d.cew._qko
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
    // 822 obf: d.cew.slice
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

// 822 obf: d.cew
export const BrowserRuntime = undefined;
