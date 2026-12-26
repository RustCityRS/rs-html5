import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 783 obf: d.cew.a
let field_6825: typeof self & {
    // 783 obf: d._qjz
    method_5207?: (parent: { prototype: object }, child: { prototype: object & { field_6779?: object } }) => void;

    // 783 obf: d._qkb
    method_5208?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 783 obf: d._gkf
    field_6795?: null;
    // 783 obf: d._qkd
    field_6796?: boolean;
    // 783 obf: d._qke
    field_6797?: boolean;
    // 783 obf: d._qkf
    field_6798?: boolean;
    // 783 obf: d._qkg
    field_6799?: boolean;
    // 783 obf: d._qkh
    field_6800?: boolean;
    // 783 obf: d._qkj
    field_6801?: typeof BufferHeap;
    // 783 obf: d._ktx
    field_6802?: typeof Profiler;

    // 783 obf: d._qkm
    method_5209?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_6825 = self;
} else {
    field_6825 = window;
}

// 783 obf: d.cew._qjz
field_6825.method_5207 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_6779 = child;
};

// 783 obf: d.cew._qkb
field_6825.method_5208 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 783 obf: d.cew._gkf
field_6825.field_6795 = null;
// 783 obf: d.cew._qkd
field_6825.field_6796 = false;
// 783 obf: d.cew._qke
field_6825.field_6797 = true;
// 783 obf: d.cew._qkf
field_6825.field_6798 = true;
// 783 obf: d.cew._qkg
field_6825.field_6799 = true;
// 783 obf: d.cew._qkh
field_6825.field_6800 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_6825.field_6798 = false;
    field_6825.field_6799 = false;
    field_6825.field_6800 = false;
}
{
    field_6825.field_6801 = BufferHeap;
    field_6825.field_6802 = Profiler;
}

// 783 obf: d.cew._qkm
field_6825.method_5209 = (arg0, arg1) => {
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

// 783 obf: d.cew._qkn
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

// 783 obf: d.cew._qko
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
    // 783 obf: d.cew.slice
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

// 783 obf: d.cew
export const BrowserRuntime = undefined;
