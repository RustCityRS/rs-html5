import { Profiler } from '../debug/Profiler';
import { BufferHeap } from '../memory/BufferHeap';

// 858 obf: h.hbb.a
let field_8173: typeof self & {
    // 858 obf: h._qjz
    method_6107?: (parent: { prototype: object }, child: { prototype: object & { field_8059?: object } }) => void;

    // 858 obf: h._qkb
    method_6108?: <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void) => void;
    // 858 obf: h._gkf
    field_8080?: null;
    // 858 obf: h._qkd
    field_8081?: boolean;
    // 858 obf: h._qke
    field_8082?: boolean;
    // 858 obf: h._qkf
    field_8083?: boolean;
    // 858 obf: h._qkg
    field_8084?: boolean;
    // 858 obf: h._qkh
    field_8085?: boolean;
    // 858 obf: h._qkj
    field_8086?: typeof BufferHeap;
    // 858 obf: h._ktx
    field_8087?: typeof Profiler;

    // 858 obf: h._qkm
    method_6109?: <T>(target: Record<string, T>, key: string) => T | undefined;
};
if (self !== undefined) {
    field_8173 = self;
} else {
    field_8173 = window;
}

// 858 obf: h.hbb._qjz
field_8173.method_6107 = (parent, child) => {
    const prototype = Object.create(parent.prototype);
    if (!Reflect.set(child, 'prototype', prototype)) {
        throw new TypeError('Cannot write property prototype');
    }
    prototype.field_8059 = child;
};

// 858 obf: h.hbb._qkb
field_8173.method_6108 = <T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
    Reflect.apply(base, owner, args as Args);
};
// 858 obf: h.hbb._gkf
field_8173.field_8080 = null;
// 858 obf: h.hbb._qkd
field_8173.field_8081 = false;
// 858 obf: h.hbb._qke
field_8173.field_8082 = true;
// 858 obf: h.hbb._qkf
field_8173.field_8083 = true;
// 858 obf: h.hbb._qkg
field_8173.field_8084 = true;
// 858 obf: h.hbb._qkh
field_8173.field_8085 = true;
if (self.location.href.indexOf('client') === -1 && self.location.href.indexOf('bestiary') === -1 && self.location.href.indexOf('worldviewer') === -1) {
    field_8173.field_8083 = false;
    field_8173.field_8084 = false;
    field_8173.field_8085 = false;
}
{
    field_8173.field_8086 = BufferHeap;
    field_8173.field_8087 = Profiler;
}

// 858 obf: h.hbb._qkm
field_8173.method_6109 = (arg0, arg1) => {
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

// 858 obf: h.hbb._qkn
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

// 858 obf: h.hbb._qko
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
    // 858 obf: h.hbb.slice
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

// 858 obf: h.hbb
export const BrowserRuntime = undefined;
