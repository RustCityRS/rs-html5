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

// 854 obf: f.efh.q
const field_7806 = false;
// 854 obf: f.efh._dcf
const field_7807 = {
    // 854 obf: f.efh._dch
    field_7150: Float32Array
};
// 854 obf: f.efh._dcj
const field_7808 = {
    // 854 obf: f.efh._dch
    field_7150: Int32Array
};
// 854 obf: f.efh._dcl
const field_7809 = {
    // 854 obf: f.efh._dch
    field_7150: Uint32Array
};

// 854 obf: f.efh.g
// 854 obf: f.efh
export class BufferHeap {
    private constructor() {}

    // 854 obf: f.efh._dcf
    static readonly field_7149: { field_7150: unknown } = field_7807;

    // 854 obf: f.efh._dcj
    static readonly field_7151: { field_7150: unknown } = field_7808;

    // 854 obf: f.efh._dcl
    static readonly field_7152: { field_7150: unknown } = field_7809;

    // 854 obf: f.efh._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 854 obf: f.efh._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 854 obf: f.efh._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 854 obf: f.efh._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 854 obf: f.efh._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 854 obf: f.efh._dcu
    static readonly UINT32_MIN: number = 0;

    // 854 obf: f.efh._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 854 obf: f.efh.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 854 obf: f.efh._dcy
    static field_7153: ArrayBuffer | undefined;

    // 854 obf: f.efh._dcz
    static field_7154: Float32Array | undefined;

    // 854 obf: f.efh._dda
    static field_7155: Int32Array | undefined;

    // 854 obf: f.efh._ddb
    static field_7156: Uint32Array | undefined;

    // 854 obf: f.efh._bg
    static init: (arg0: number) => void;

    // 854 obf: f.efh._ddh
    static method_5439: (arg0: number) => { field_7148: number };

    // 854 obf: f.efh._ddr
    static destruct: (arg0: {
        // 854 obf: f._ji
        poolSize: boolean;
    }) => void;

    // 854 obf: f.efh._dds
    static method_5440: (
        arg0: { field_7148: number; field_7157: number; type: unknown; field_7153: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 854 obf: f._dee
            field_7147: number;
        }
    ) => number;

    // 854 obf: f.efh._ddu
    static method_5441: (
        arg0: { field_7157: number; field_7153: unknown[]; field_7148: number; field_7158: unknown }[],
        arg1: {
            // 854 obf: f._ddl
            field_7148: number;
        }
    ) => void;

    // 854 obf: f.efh._ddy
    static method_5442: (
        arg0: {
            field_7159: number;
            field_7160: number;
            field_7161: number;
            type: unknown;
            field_7153: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 854 obf: f.efh._deg
    static method_5443: (arg0: number, arg1: { field_7157: number; field_7148: number }[]) => { field_7148: number };

    // 854 obf: f.efh._dej
    static method_5444: (
        arg0: { field_7157: number; field_7153: unknown[]; field_7148: number; field_7158: unknown }[],
        arg1: {
            // 854 obf: f._ddl
            field_7148: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 854 obf: f.efh.d
const field_7810 = 16777216;
// 854 obf: f.efh.j
const field_7811 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7810]);
// 854 obf: f.efh.e
const field_7812 = 524288;
// 854 obf: f.efh.l
let field_7813: number;
// 854 obf: f.efh._dcy
let field_7814: ArrayBuffer | undefined = (BufferHeap.field_7153 = undefined);
// 854 obf: f.efh.k
let field_7815 = 0;
// 854 obf: f.efh._dcz
let field_7816: Float32Array | undefined = (BufferHeap.field_7154 = undefined);
// 854 obf: f.efh._dda
let field_7817: Int32Array | undefined = (BufferHeap.field_7155 = undefined);
// 854 obf: f.efh._ddb
let field_7818: Uint32Array | undefined = (BufferHeap.field_7156 = undefined);
// 854 obf: f.efh.h
const field_7819 = new Array<{
    field_7162: number;
    field_7163: { field_7164: number; field_7148: number; poolSize: boolean }[];
    field_7165: number;
}>(field_7811.length);

// 854 obf: f.efh._bg
BufferHeap.init = (arg0: number): void => {
    field_7813 = arg0;
    field_7814 = BufferHeap.field_7153 = new ArrayBuffer(field_7813);
    field_7816 = BufferHeap.field_7154 = new Float32Array(field_7814);
    field_7817 = BufferHeap.field_7155 = new Int32Array(field_7814);
    field_7818 = BufferHeap.field_7156 = new Uint32Array(field_7814);
    for (let var1 = 0; var1 < field_7811.length; var1++) {
        let var2 = field_7812 / field_7811[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7819[var1] = {
            field_7162: field_7811[var1],
            field_7163: new Array<{ field_7164: number; field_7148: number; poolSize: boolean }>(var2),
            field_7165: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 854 obf: f.efh._ddh
BufferHeap.method_5439 = (arg0: number) => {
    if (arg0 > field_7810) {
        throw new Error('1616 ' + arg0);
    }
    if (arg0 + field_7815 > field_7813) {
        throw new Error('1617 ');
    }
    let var1 = 0;
    let var2 = field_7811[var1];
    while (var2 < arg0) {
        var2 = field_7811[++var1];
    }
    const var3 = field_7819[var1];
    if (var3.field_7165 === var3.field_7163.length) {
        let var4 = field_7812 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_7163 = (
            var3.field_7163.concat as ((arg0: unknown[]) => { field_7164: number; field_7148: number; poolSize: boolean }[]) &
                typeof var3.field_7163.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_7163[var3.field_7165++] = {
        field_7164: var2,
        field_7148: field_7815 / 4,
        poolSize: true
    });
    field_7815 += var2;
    return var5;
};
// 854 obf: f.efh.i
const method_6080 = BufferHeap.method_5439;

// 854 obf: f.efh._ddr
BufferHeap.destruct = (arg0: {
    // 854 obf: f._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 854 obf: f.efh._dds
BufferHeap.method_5440 = (
    arg0: { field_7148: number; field_7157: number; type: unknown; field_7153: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 854 obf: f._dee
        field_7147: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7147 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7148 = var2 / 4;
        if (var4.field_7157 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_7157 * 4;
        }
        if (var4.type === field_7807) {
            var4.field_7153 = field_7816;
        } else if (var4.type === field_7808) {
            var4.field_7153 = field_7817;
        } else if (var4.type === field_7809) {
            var4.field_7153 = field_7818;
        }
    }
    return var2;
};

// 854 obf: f.efh._ddu
BufferHeap.method_5441 = (
    arg0: { field_7157: number; field_7153: unknown[]; field_7148: number; field_7158: unknown }[],
    arg1: {
        // 854 obf: f._ddl
        field_7148: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7157 === undefined) {
            var2.field_7153[arg1.field_7148 + var2.field_7148] = var2.field_7158;
        } else {
            for (let var3 = 0; var3 < var2.field_7157; var3++) {
                var2.field_7153[arg1.field_7148 + var2.field_7148 + var3] = var2.field_7158;
            }
        }
    }
};

// 854 obf: f.efh._ddy
BufferHeap.method_5442 = (
    arg0: {
        field_7159: number;
        field_7160: number;
        field_7161: number;
        type: unknown;
        field_7153: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_7159 = var1++;
        var3.field_7160 = 1 + 2 * var3.field_7159;
        var3.field_7161 = 1 + 2 * var3.field_7159 + 1;
        if (var3.type === field_7807) {
            var3.field_7153 = field_7816;
        } else if (var3.type === field_7808) {
            var3.field_7153 = field_7817;
        } else if (var3.type === field_7809) {
            var3.field_7153 = field_7818;
        }
    }
    (arg0 as typeof arg0 & { field_7147: number }).field_7147 = var1;
};

// 854 obf: f.efh._deg
BufferHeap.method_5443 = (arg0: number, arg1: { field_7157: number; field_7148: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 854 obf: f._dei
            field_7157: number;
            // 854 obf: f._ddl
            field_7148: number;
        } = arg1[var1];
        if (var3.field_7157 !== undefined) {
            var3.field_7148 = var2 / 4;
            var2 += var3.field_7157 * 4;
        }
    }
    const var4 = method_6080(var2);
    field_7818![var4.field_7148] = (arg1 as typeof arg1 & { field_7147: number }).field_7147;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 854 obf: f._dei
            field_7157: number;
            // 854 obf: f._ddl
            field_7148: number;
        } = arg1[var1];
        if (var6.field_7157 !== undefined) {
            field_7818![var4.field_7148 + 1 + var5 * 2] = var6.field_7148;
            field_7818![var4.field_7148 + 1 + var5 * 2 + 1] = var6.field_7157;
            var5++;
        }
    }
    return var4;
};

// 854 obf: f.efh._dej
BufferHeap.method_5444 = (
    arg0: { field_7157: number; field_7153: unknown[]; field_7148: number; field_7158: unknown }[],
    arg1: {
        // 854 obf: f._ddl
        field_7148: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7157 !== undefined) {
            for (let var3 = 0; var3 < var2.field_7157; var3++) {
                var2.field_7153[arg1.field_7148 + var2.field_7148 + var3] = var2.field_7158;
            }
        }
    }
};
