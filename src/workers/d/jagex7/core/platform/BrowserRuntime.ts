import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 780 obf: d.cew.a
let field_6798: typeof self & {
    // 780 obf: d._qjz
    method_5177?: (parent: { prototype: object }, child: { prototype: object & { field_6752?: object } }) => void;

    // 780 obf: d._qkb
    method_5178?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 780 obf: d._gkf
    field_6768?: null;
    // 780 obf: d._qkd
    field_6769?: boolean;
    // 780 obf: d._qke
    field_6770?: boolean;
    // 780 obf: d._qkf
    field_6771?: boolean;
    // 780 obf: d._qkg
    field_6772?: boolean;
    // 780 obf: d._qkh
    field_6773?: boolean;
    // 780 obf: d._qkj
    field_6774?: typeof BufferHeap;
    // 780 obf: d._ktx
    field_6775?: typeof Profiler;

    // 780 obf: d._qkm
    method_5179?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_6798 = self;
} else {
    field_6798 = window;
}

// 780 obf: d.cew._qjz
field_6798.method_5177 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_6752 = child;
};

// 780 obf: d.cew._qkb
field_6798.method_5178 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 780 obf: d.cew._gkf
field_6798.field_6768 = null;
// 780 obf: d.cew._qkd
field_6798.field_6769 = false;
// 780 obf: d.cew._qke
field_6798.field_6770 = true;
// 780 obf: d.cew._qkf
field_6798.field_6771 = true;
// 780 obf: d.cew._qkg
field_6798.field_6772 = true;
// 780 obf: d.cew._qkh
field_6798.field_6773 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_6798.field_6771 = false;
    field_6798.field_6772 = false;
    field_6798.field_6773 = false;
}
{
    field_6798.field_6774 = BufferHeap;
    field_6798.field_6775 = Profiler;
}

// 780 obf: d.cew._qkm
field_6798.method_5179 = (arg0, arg1) => {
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

// 780 obf: d.cew._qkn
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

// 780 obf: d.cew._qko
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
    // 780 obf: d.cew.slice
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

// 780 obf: d.cew
export const BrowserRuntime = undefined;
