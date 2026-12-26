import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 789 obf: c.cew.a
let field_55: typeof self & {
    // 789 obf: c._qjz
    method_12?: (parent: { prototype: object }, child: { prototype: object & { field_9?: object } }) => void;

    // 789 obf: c._qkb
    method_13?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 789 obf: c._gkf
    field_25?: null;
    // 789 obf: c._qkd
    field_26?: boolean;
    // 789 obf: c._qke
    field_27?: boolean;
    // 789 obf: c._qkf
    field_28?: boolean;
    // 789 obf: c._qkg
    field_29?: boolean;
    // 789 obf: c._qkh
    field_30?: boolean;
    // 789 obf: c._qkj
    field_31?: typeof BufferHeap;
    // 789 obf: c._ktx
    field_32?: typeof Profiler;

    // 789 obf: c._qkm
    method_14?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_55 = self;
} else {
    field_55 = window;
}

// 789 obf: c.cew._qjz
field_55.method_12 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_9 = child;
};

// 789 obf: c.cew._qkb
field_55.method_13 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 789 obf: c.cew._gkf
field_55.field_25 = null;
// 789 obf: c.cew._qkd
field_55.field_26 = false;
// 789 obf: c.cew._qke
field_55.field_27 = true;
// 789 obf: c.cew._qkf
field_55.field_28 = true;
// 789 obf: c.cew._qkg
field_55.field_29 = true;
// 789 obf: c.cew._qkh
field_55.field_30 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_55.field_28 = false;
    field_55.field_29 = false;
    field_55.field_30 = false;
}
{
    field_55.field_31 = BufferHeap;
    field_55.field_32 = Profiler;
}

// 789 obf: c.cew._qkm
field_55.method_14 = (arg0, arg1) => {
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

// 789 obf: c.cew._qkn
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

// 789 obf: c.cew._qko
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
    // 789 obf: c.cew.slice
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

// 789 obf: c.cew
export const BrowserRuntime = undefined;
