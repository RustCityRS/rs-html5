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

// 831 obf: d.efh.q
const field_7870 = false;
// 831 obf: d.efh._dcf
const field_7871 = {
    // 831 obf: d.efh._dch
    field_7213: Float32Array
};
// 831 obf: d.efh._dcj
const field_7872 = {
    // 831 obf: d.efh._dch
    field_7213: Int32Array
};
// 831 obf: d.efh._dcl
const field_7873 = {
    // 831 obf: d.efh._dch
    field_7213: Uint32Array
};

// 831 obf: d.efh.g
// 831 obf: d.efh
export class BufferHeap {
    private constructor() {}

    // 831 obf: d.efh._dcf
    static readonly field_7212: { field_7213: unknown } = field_7871;

    // 831 obf: d.efh._dcj
    static readonly field_7214: { field_7213: unknown } = field_7872;

    // 831 obf: d.efh._dcl
    static readonly field_7215: { field_7213: unknown } = field_7873;

    // 831 obf: d.efh._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 831 obf: d.efh._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 831 obf: d.efh._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 831 obf: d.efh._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 831 obf: d.efh._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 831 obf: d.efh._dcu
    static readonly UINT32_MIN: number = 0;

    // 831 obf: d.efh._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 831 obf: d.efh.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 831 obf: d.efh._dcy
    static field_7216: ArrayBuffer | undefined;

    // 831 obf: d.efh._dcz
    static field_7217: Float32Array | undefined;

    // 831 obf: d.efh._dda
    static field_7218: Int32Array | undefined;

    // 831 obf: d.efh._ddb
    static field_7219: Uint32Array | undefined;

    // 831 obf: d.efh._bg
    static init: (arg0: number) => void;

    // 831 obf: d.efh._ddh
    static method_5430: (arg0: number) => { field_7211: number };

    // 831 obf: d.efh._ddr
    static destruct: (arg0: {
        // 831 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 831 obf: d.efh._dds
    static method_5431: (
        arg0: { field_7211: number; field_7220: number; type: unknown; field_7216: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 831 obf: d._dee
            field_7210: number;
        }
    ) => number;

    // 831 obf: d.efh._ddu
    static method_5432: (
        arg0: { field_7220: number; field_7216: unknown[]; field_7211: number; field_7221: unknown }[],
        arg1: {
            // 831 obf: d._ddl
            field_7211: number;
        }
    ) => void;

    // 831 obf: d.efh._ddy
    static method_5433: (
        arg0: {
            field_7222: number;
            field_7223: number;
            field_7224: number;
            type: unknown;
            field_7216: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 831 obf: d.efh._deg
    static method_5434: (arg0: number, arg1: { field_7220: number; field_7211: number }[]) => { field_7211: number };

    // 831 obf: d.efh._dej
    static method_5435: (
        arg0: { field_7220: number; field_7216: unknown[]; field_7211: number; field_7221: unknown }[],
        arg1: {
            // 831 obf: d._ddl
            field_7211: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 831 obf: d.efh.d
const field_7874 = 16777216;
// 831 obf: d.efh.j
const field_7875 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7874]);
// 831 obf: d.efh.e
const field_7876 = 524288;
// 831 obf: d.efh.l
let field_7877: number;
// 831 obf: d.efh._dcy
let field_7878: ArrayBuffer | undefined = (BufferHeap.field_7216 = undefined);
// 831 obf: d.efh.k
let field_7879 = 0;
// 831 obf: d.efh._dcz
let field_7880: Float32Array | undefined = (BufferHeap.field_7217 = undefined);
// 831 obf: d.efh._dda
let field_7881: Int32Array | undefined = (BufferHeap.field_7218 = undefined);
// 831 obf: d.efh._ddb
let field_7882: Uint32Array | undefined = (BufferHeap.field_7219 = undefined);
// 831 obf: d.efh.h
const field_7883 = new Array<{
    field_7225: number;
    field_7226: { field_7227: number; field_7211: number; poolSize: boolean }[];
    field_7228: number;
}>(field_7875.length);

// 831 obf: d.efh._bg
BufferHeap.init = (arg0: number): void => {
    field_7877 = arg0;
    field_7878 = BufferHeap.field_7216 = new ArrayBuffer(field_7877);
    field_7880 = BufferHeap.field_7217 = new Float32Array(field_7878);
    field_7881 = BufferHeap.field_7218 = new Int32Array(field_7878);
    field_7882 = BufferHeap.field_7219 = new Uint32Array(field_7878);
    for (let var1 = 0; var1 < field_7875.length; var1++) {
        let var2 = field_7876 / field_7875[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7883[var1] = {
            field_7225: field_7875[var1],
            field_7226: new Array<{ field_7227: number; field_7211: number; poolSize: boolean }>(var2),
            field_7228: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 831 obf: d.efh._ddh
BufferHeap.method_5430 = (arg0: number) => {
    if (arg0 > field_7874) {
        throw new Error('1616 ' + arg0);
    }
    if (arg0 + field_7879 > field_7877) {
        throw new Error('1617 ');
    }
    let var1 = 0;
    let var2 = field_7875[var1];
    while (var2 < arg0) {
        var2 = field_7875[++var1];
    }
    const var3 = field_7883[var1];
    if (var3.field_7228 === var3.field_7226.length) {
        let var4 = field_7876 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_7226 = (
            var3.field_7226.concat as ((arg0: unknown[]) => { field_7227: number; field_7211: number; poolSize: boolean }[]) &
                typeof var3.field_7226.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_7226[var3.field_7228++] = {
        field_7227: var2,
        field_7211: field_7879 / 4,
        poolSize: true
    });
    field_7879 += var2;
    return var5;
};
// 831 obf: d.efh.i
const method_6073 = BufferHeap.method_5430;

// 831 obf: d.efh._ddr
BufferHeap.destruct = (arg0: {
    // 831 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 831 obf: d.efh._dds
BufferHeap.method_5431 = (
    arg0: { field_7211: number; field_7220: number; type: unknown; field_7216: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 831 obf: d._dee
        field_7210: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7210 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7211 = var2 / 4;
        if (var4.field_7220 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_7220 * 4;
        }
        if (var4.type === field_7871) {
            var4.field_7216 = field_7880;
        } else if (var4.type === field_7872) {
            var4.field_7216 = field_7881;
        } else if (var4.type === field_7873) {
            var4.field_7216 = field_7882;
        }
    }
    return var2;
};

// 831 obf: d.efh._ddu
BufferHeap.method_5432 = (
    arg0: { field_7220: number; field_7216: unknown[]; field_7211: number; field_7221: unknown }[],
    arg1: {
        // 831 obf: d._ddl
        field_7211: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7220 === undefined) {
            var2.field_7216[arg1.field_7211 + var2.field_7211] = var2.field_7221;
        } else {
            for (let var3 = 0; var3 < var2.field_7220; var3++) {
                var2.field_7216[arg1.field_7211 + var2.field_7211 + var3] = var2.field_7221;
            }
        }
    }
};

// 831 obf: d.efh._ddy
BufferHeap.method_5433 = (
    arg0: {
        field_7222: number;
        field_7223: number;
        field_7224: number;
        type: unknown;
        field_7216: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_7222 = var1++;
        var3.field_7223 = 1 + 2 * var3.field_7222;
        var3.field_7224 = 1 + 2 * var3.field_7222 + 1;
        if (var3.type === field_7871) {
            var3.field_7216 = field_7880;
        } else if (var3.type === field_7872) {
            var3.field_7216 = field_7881;
        } else if (var3.type === field_7873) {
            var3.field_7216 = field_7882;
        }
    }
    (arg0 as typeof arg0 & { field_7210: number }).field_7210 = var1;
};

// 831 obf: d.efh._deg
BufferHeap.method_5434 = (arg0: number, arg1: { field_7220: number; field_7211: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 831 obf: d._dei
            field_7220: number;
            // 831 obf: d._ddl
            field_7211: number;
        } = arg1[var1];
        if (var3.field_7220 !== undefined) {
            var3.field_7211 = var2 / 4;
            var2 += var3.field_7220 * 4;
        }
    }
    const var4 = method_6073(var2);
    field_7882![var4.field_7211] = (arg1 as typeof arg1 & { field_7210: number }).field_7210;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 831 obf: d._dei
            field_7220: number;
            // 831 obf: d._ddl
            field_7211: number;
        } = arg1[var1];
        if (var6.field_7220 !== undefined) {
            field_7882![var4.field_7211 + 1 + var5 * 2] = var6.field_7211;
            field_7882![var4.field_7211 + 1 + var5 * 2 + 1] = var6.field_7220;
            var5++;
        }
    }
    return var4;
};

// 831 obf: d.efh._dej
BufferHeap.method_5435 = (
    arg0: { field_7220: number; field_7216: unknown[]; field_7211: number; field_7221: unknown }[],
    arg1: {
        // 831 obf: d._ddl
        field_7211: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7220 !== undefined) {
            for (let var3 = 0; var3 < var2.field_7220; var3++) {
                var2.field_7216[arg1.field_7211 + var2.field_7211 + var3] = var2.field_7221;
            }
        }
    }
};
