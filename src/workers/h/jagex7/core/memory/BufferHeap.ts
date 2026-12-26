/*!
 * This software uses a number of 3rd party libraries and
 * algorithms under various license terms. We are grateful
 * for the contributions of these 3rd parties and are happy
 * to include their licenses and acknowledgements below:
 */
/*!
 * General thanks to:
 *
 * Webkit/Chromium/Chrome teams and contributors
 * Mozilla and FireFox teams and contributors
 * Khronos Group, particularly the WebGL authors and contributors
 *	- Brandon Jones
 * 	- Florian Boesch
 * The W3C, particularly the games working group
 * Anyone on StackOverflow who has answered any obscure WebGL or HTML5 question :)
 *
 * Without their ideas, code or input this project would not have been possible!
 */
/*!
 * require.js deployment system (removed from final builds, but invaluable during development!):
 *
 * @license RequireJS 2.0.6 Copyright (c) 2010-2012, The Dojo Foundation All Rights Reserved.
 * Available via the MIT or new BSD license.
 * see: http://github.com/jrburke/requirejs for details
 */
/*!
 * GLMatrix maths library (with modifications):
 *
 * Copyright (c) 2011 Brandon Jones
 *
 * This software is provided 'as-is', without any express or implied
 * warranty. In no event will the authors be held liable for any damages
 * arising from the use of this software.
 *
 * Permission is granted to anyone to use this software for any purpose,
 * including commercial applications, and to alter it and redistribute it
 * freely, subject to the following restrictions:
 *
 * 1. The origin of this software must not be misrepresented; you must not
 * claim that you wrote the original software. If you use this software
 * in a product, an acknowledgment in the product documentation would be
 * appreciated but is not required.
 *
 * 2. Altered source versions must be plainly marked as such, and must not
 * be misrepresented as being the original software.
 *
 * 3. This notice may not be removed or altered from any source
 * distribution.
 */
/*!
 * ZLib decompression library:
 *
 * Copyright (c) 2011 Mozilla Foundation
 *
 * Contributors: Andreas Gal <gal@mozilla.com>
 * Chris G Jones <cjones@mozilla.com>
 * Shaon Barman <shaon.barman@gmail.com>
 * Vivien Nicolas <21@vingtetun.org>
 * Justin D'Arcangelo <justindarc@gmail.com>
 * Yury Delendik
 *
 * Permission is hereby granted, free of charge, to any person obtaining a
 * copy of this software and associated documentation files (the "Software"),
 * to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense,
 * and/or sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
 * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
 * DEALINGS IN THE SOFTWARE.
 */
/*!
 * Leemon Baird's BigInt Javascript library (with modifications):
 *
 * Big Integer Library v. 5.4
 * Created 2000, last modified 2009
 * Leemon Baird
 * www.leemon.com
 *
 * This file is public domain.   You can use it for any purpose without restriction.
 * I do not guarantee that it is correct, so use it at your own risk.  If you use
 * it for something interesting, I'd appreciate hearing about it.  If you find
 * any bugs or make any improvements, I'd appreciate hearing about those too.
 * It would also be nice if my name and URL were left in the comments.  But none
 * of that is required.
 */
/*!
 * FXAA algorithm and shader code:
 *
 * Based on standard FXAA algorithm by Timothy Lottes at NVIDIA, WebGL GLSL port from
 * Florian Boesch:
 * https://github.com/pyalot/webgl-deferred-irradiance-volumes/blob/master/README.md
 *
 * MIT Licensed:
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this
 * software and associated documentation files (the "Software"), to deal in the Software
 * without restriction, including without limitation the rights to use, copy, modify,
 * merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies
 * or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
 * INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
 * PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
 * TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE
 * OR OTHER DEALINGS IN THE SOFTWARE.
 */
'use strict';

// 858 obf: h.gpr.p
const field_8153 = false;
// 858 obf: h.gpr._dcf
const field_8154 = {
    // 858 obf: h.gpr._dch
    field_8059: Float32Array
};
// 858 obf: h.gpr._dcj
const field_8155 = {
    // 858 obf: h.gpr._dch
    field_8059: Int32Array
};
// 858 obf: h.gpr._dcl
const field_8156 = {
    // 858 obf: h.gpr._dch
    field_8059: Uint32Array
};

// 858 obf: h.gpr.f
// 858 obf: h.gpr
export class BufferHeap {
    private constructor() {}

    // 858 obf: h.gpr._dcf
    static readonly field_8058: { field_8059: unknown } = field_8154;

    // 858 obf: h.gpr._dcj
    static readonly field_8060: { field_8059: unknown } = field_8155;

    // 858 obf: h.gpr._dcl
    static readonly field_8061: { field_8059: unknown } = field_8156;

    // 858 obf: h.gpr._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 858 obf: h.gpr._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 858 obf: h.gpr._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 858 obf: h.gpr._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 858 obf: h.gpr._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 858 obf: h.gpr._dcu
    static readonly UINT32_MIN: number = 0;

    // 858 obf: h.gpr._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 858 obf: h.gpr.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 858 obf: h.gpr._dcy
    static field_8062: ArrayBuffer | undefined;

    // 858 obf: h.gpr._dcz
    static field_8063: Float32Array | undefined;

    // 858 obf: h.gpr._dda
    static field_8064: Int32Array | undefined;

    // 858 obf: h.gpr._ddb
    static field_8065: Uint32Array | undefined;

    // 858 obf: h.gpr._bg
    static init: (arg0: number) => void;

    // 858 obf: h.gpr._ddh
    static method_6096: (arg0: number) => { field_8057: number };

    // 858 obf: h.gpr._ddr
    static destruct: (arg0: {
        // 858 obf: h._ji
        poolSize: boolean;
    }) => void;

    // 858 obf: h.gpr._dds
    static method_6097: (
        arg0: { field_8057: number; field_8066: number; type: unknown; field_8062: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 858 obf: h._dee
            field_8056: number;
        }
    ) => number;

    // 858 obf: h.gpr._ddu
    static method_6098: (
        arg0: { field_8066: number; field_8062: unknown[]; field_8057: number; field_8067: unknown }[],
        arg1: {
            // 858 obf: h._ddl
            field_8057: number;
        }
    ) => void;

    // 858 obf: h.gpr._ddy
    static method_6099: (
        arg0: {
            field_8068: number;
            field_8069: number;
            field_8070: number;
            type: unknown;
            field_8062: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 858 obf: h.gpr._deg
    static method_6100: (arg0: number, arg1: { field_8066: number; field_8057: number }[]) => { field_8057: number };

    // 858 obf: h.gpr._dej
    static method_6101: (
        arg0: { field_8066: number; field_8062: unknown[]; field_8057: number; field_8067: unknown }[],
        arg1: {
            // 858 obf: h._ddl
            field_8057: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 858 obf: h.gpr.d
const field_8157 = 16777216;
// 858 obf: h.gpr.i
const field_8158 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_8157]);
// 858 obf: h.gpr.e
const field_8159 = 524288;
// 858 obf: h.gpr.k
let field_8160: number;
// 858 obf: h.gpr._dcy
let field_8161: ArrayBuffer | undefined = (BufferHeap.field_8062 = undefined);
// 858 obf: h.gpr.j
let field_8162 = 0;
// 858 obf: h.gpr._dcz
let field_8163: Float32Array | undefined = (BufferHeap.field_8063 = undefined);
// 858 obf: h.gpr._dda
let field_8164: Int32Array | undefined = (BufferHeap.field_8064 = undefined);
// 858 obf: h.gpr._ddb
let field_8165: Uint32Array | undefined = (BufferHeap.field_8065 = undefined);
// 858 obf: h.gpr.g
const field_8166 = new Array<{
    field_8071: number;
    field_8072: { field_8073: number; field_8057: number; poolSize: boolean }[];
    field_8074: number;
}>(field_8158.length);

// 858 obf: h.gpr._bg
BufferHeap.init = (arg0: number): void => {
    field_8160 = arg0;
    field_8161 = BufferHeap.field_8062 = new ArrayBuffer(field_8160);
    field_8163 = BufferHeap.field_8063 = new Float32Array(field_8161);
    field_8164 = BufferHeap.field_8064 = new Int32Array(field_8161);
    field_8165 = BufferHeap.field_8065 = new Uint32Array(field_8161);
    for (let var1 = 0; var1 < field_8158.length; var1++) {
        let var2 = field_8159 / field_8158[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_8166[var1] = {
            field_8071: field_8158[var1],
            field_8072: new Array<{ field_8073: number; field_8057: number; poolSize: boolean }>(var2),
            field_8074: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 858 obf: h.gpr._ddh
BufferHeap.method_6096 = (arg0: number) => {
    if (arg0 > field_8157) {
        throw new Error('3064 ' + arg0);
    }
    if (arg0 + field_8162 > field_8160) {
        throw new Error('3065 ');
    }
    let var1 = 0;
    let var2 = field_8158[var1];
    while (var2 < arg0) {
        var2 = field_8158[++var1];
    }
    const var3 = field_8166[var1];
    if (var3.field_8074 === var3.field_8072.length) {
        let var4 = field_8159 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8072 = (
            var3.field_8072.concat as ((arg0: unknown[]) => { field_8073: number; field_8057: number; poolSize: boolean }[]) &
                typeof var3.field_8072.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8072[var3.field_8074++] = {
        field_8073: var2,
        field_8057: field_8162 / 4,
        poolSize: true
    });
    field_8162 += var2;
    return var5;
};
// 858 obf: h.gpr.h
const method_6154 = BufferHeap.method_6096;

// 858 obf: h.gpr._ddr
BufferHeap.destruct = (arg0: {
    // 858 obf: h._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 858 obf: h.gpr._dds
BufferHeap.method_6097 = (
    arg0: { field_8057: number; field_8066: number; type: unknown; field_8062: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 858 obf: h._dee
        field_8056: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8056 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8057 = var2 / 4;
        if (var4.field_8066 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8066 * 4;
        }
        if (var4.type === field_8154) {
            var4.field_8062 = field_8163;
        } else if (var4.type === field_8155) {
            var4.field_8062 = field_8164;
        } else if (var4.type === field_8156) {
            var4.field_8062 = field_8165;
        }
    }
    return var2;
};

// 858 obf: h.gpr._ddu
BufferHeap.method_6098 = (
    arg0: { field_8066: number; field_8062: unknown[]; field_8057: number; field_8067: unknown }[],
    arg1: {
        // 858 obf: h._ddl
        field_8057: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8066 === undefined) {
            var2.field_8062[arg1.field_8057 + var2.field_8057] = var2.field_8067;
        } else {
            for (let var3 = 0; var3 < var2.field_8066; var3++) {
                var2.field_8062[arg1.field_8057 + var2.field_8057 + var3] = var2.field_8067;
            }
        }
    }
};

// 858 obf: h.gpr._ddy
BufferHeap.method_6099 = (
    arg0: {
        field_8068: number;
        field_8069: number;
        field_8070: number;
        type: unknown;
        field_8062: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8068 = var1++;
        var3.field_8069 = 1 + 2 * var3.field_8068;
        var3.field_8070 = 1 + 2 * var3.field_8068 + 1;
        if (var3.type === field_8154) {
            var3.field_8062 = field_8163;
        } else if (var3.type === field_8155) {
            var3.field_8062 = field_8164;
        } else if (var3.type === field_8156) {
            var3.field_8062 = field_8165;
        }
    }
    (arg0 as typeof arg0 & { field_8056: number }).field_8056 = var1;
};

// 858 obf: h.gpr._deg
BufferHeap.method_6100 = (arg0: number, arg1: { field_8066: number; field_8057: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 858 obf: h._dei
            field_8066: number;
            // 858 obf: h._ddl
            field_8057: number;
        } = arg1[var1];
        if (var3.field_8066 !== undefined) {
            var3.field_8057 = var2 / 4;
            var2 += var3.field_8066 * 4;
        }
    }
    const var4 = method_6154(var2);
    field_8165![var4.field_8057] = (arg1 as typeof arg1 & { field_8056: number }).field_8056;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 858 obf: h._dei
            field_8066: number;
            // 858 obf: h._ddl
            field_8057: number;
        } = arg1[var1];
        if (var6.field_8066 !== undefined) {
            field_8165![var4.field_8057 + 1 + var5 * 2] = var6.field_8057;
            field_8165![var4.field_8057 + 1 + var5 * 2 + 1] = var6.field_8066;
            var5++;
        }
    }
    return var4;
};

// 858 obf: h.gpr._dej
BufferHeap.method_6101 = (
    arg0: { field_8066: number; field_8062: unknown[]; field_8057: number; field_8067: unknown }[],
    arg1: {
        // 858 obf: h._ddl
        field_8057: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8066 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8066; var3++) {
                var2.field_8062[arg1.field_8057 + var2.field_8057 + var3] = var2.field_8067;
            }
        }
    }
};
