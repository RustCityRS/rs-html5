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

// 780 obf: e.efh.q
const field_7462 = false;
// 780 obf: e.efh._dcf
const field_7463 = {
    // 780 obf: e.efh._dch
    field_6804: Float32Array
};
// 780 obf: e.efh._dcj
const field_7464 = {
    // 780 obf: e.efh._dch
    field_6804: Int32Array
};
// 780 obf: e.efh._dcl
const field_7465 = {
    // 780 obf: e.efh._dch
    field_6804: Uint32Array
};

// 780 obf: e.efh.g
// 780 obf: e.efh
export class BufferHeap {
    private constructor() {}

    // 780 obf: e.efh._dcf
    static readonly field_6803: { field_6804: unknown } = field_7463;

    // 780 obf: e.efh._dcj
    static readonly field_6805: { field_6804: unknown } = field_7464;

    // 780 obf: e.efh._dcl
    static readonly field_6806: { field_6804: unknown } = field_7465;

    // 780 obf: e.efh._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 780 obf: e.efh._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 780 obf: e.efh._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 780 obf: e.efh._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 780 obf: e.efh._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 780 obf: e.efh._dcu
    static readonly UINT32_MIN: number = 0;

    // 780 obf: e.efh._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 780 obf: e.efh.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 780 obf: e.efh._dcy
    static field_6807: ArrayBuffer | undefined;

    // 780 obf: e.efh._dcz
    static field_6808: Float32Array | undefined;

    // 780 obf: e.efh._dda
    static field_6809: Int32Array | undefined;

    // 780 obf: e.efh._ddb
    static field_6810: Uint32Array | undefined;

    // 780 obf: e.efh._bg
    static init: (arg0: number) => void;

    // 780 obf: e.efh._ddh
    static method_5186: (arg0: number) => { field_6802: number };

    // 780 obf: e.efh._ddr
    static destruct: (arg0: {
        // 780 obf: e._ji
        poolSize: boolean;
    }) => void;

    // 780 obf: e.efh._dds
    static method_5187: (
        arg0: { field_6802: number; field_6811: number; type: unknown; field_6807: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 780 obf: e._dee
            field_6801: number;
        }
    ) => number;

    // 780 obf: e.efh._ddu
    static method_5188: (
        arg0: { field_6811: number; field_6807: unknown[]; field_6802: number; field_6812: unknown }[],
        arg1: {
            // 780 obf: e._ddl
            field_6802: number;
        }
    ) => void;

    // 780 obf: e.efh._ddy
    static method_5189: (
        arg0: {
            field_6813: number;
            field_6814: number;
            field_6815: number;
            type: unknown;
            field_6807: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 780 obf: e.efh._deg
    static method_5190: (arg0: number, arg1: { field_6811: number; field_6802: number }[]) => { field_6802: number };

    // 780 obf: e.efh._dej
    static method_5191: (
        arg0: { field_6811: number; field_6807: unknown[]; field_6802: number; field_6812: unknown }[],
        arg1: {
            // 780 obf: e._ddl
            field_6802: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 780 obf: e.efh.d
const field_7466 = 16777216;
// 780 obf: e.efh.j
const field_7467 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7466]);
// 780 obf: e.efh.e
const field_7468 = 524288;
// 780 obf: e.efh.l
let field_7469: number;
// 780 obf: e.efh._dcy
let field_7470: ArrayBuffer | undefined = (BufferHeap.field_6807 = undefined);
// 780 obf: e.efh.k
let field_7471 = 0;
// 780 obf: e.efh._dcz
let field_7472: Float32Array | undefined = (BufferHeap.field_6808 = undefined);
// 780 obf: e.efh._dda
let field_7473: Int32Array | undefined = (BufferHeap.field_6809 = undefined);
// 780 obf: e.efh._ddb
let field_7474: Uint32Array | undefined = (BufferHeap.field_6810 = undefined);
// 780 obf: e.efh.h
const field_7475 = new Array<{
    field_6816: number;
    field_6817: { field_6818: number; field_6802: number; poolSize: boolean }[];
    field_6819: number;
}>(field_7467.length);

// 780 obf: e.efh._bg
BufferHeap.init = (arg0: number): void => {
    field_7469 = arg0;
    field_7470 = BufferHeap.field_6807 = new ArrayBuffer(field_7469);
    field_7472 = BufferHeap.field_6808 = new Float32Array(field_7470);
    field_7473 = BufferHeap.field_6809 = new Int32Array(field_7470);
    field_7474 = BufferHeap.field_6810 = new Uint32Array(field_7470);
    for (let var1 = 0; var1 < field_7467.length; var1++) {
        let var2 = field_7468 / field_7467[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7475[var1] = {
            field_6816: field_7467[var1],
            field_6817: new Array<{ field_6818: number; field_6802: number; poolSize: boolean }>(var2),
            field_6819: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 780 obf: e.efh._ddh
BufferHeap.method_5186 = (arg0: number) => {
    if (arg0 > field_7466) {
        throw new Error('1616 ' + arg0);
    }
    if (arg0 + field_7471 > field_7469) {
        throw new Error('1617 ');
    }
    let var1 = 0;
    let var2 = field_7467[var1];
    while (var2 < arg0) {
        var2 = field_7467[++var1];
    }
    const var3 = field_7475[var1];
    if (var3.field_6819 === var3.field_6817.length) {
        let var4 = field_7468 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_6817 = (
            var3.field_6817.concat as ((arg0: unknown[]) => { field_6818: number; field_6802: number; poolSize: boolean }[]) &
                typeof var3.field_6817.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_6817[var3.field_6819++] = {
        field_6818: var2,
        field_6802: field_7471 / 4,
        poolSize: true
    });
    field_7471 += var2;
    return var5;
};
// 780 obf: e.efh.i
const method_5830 = BufferHeap.method_5186;

// 780 obf: e.efh._ddr
BufferHeap.destruct = (arg0: {
    // 780 obf: e._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 780 obf: e.efh._dds
BufferHeap.method_5187 = (
    arg0: { field_6802: number; field_6811: number; type: unknown; field_6807: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 780 obf: e._dee
        field_6801: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_6801 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_6802 = var2 / 4;
        if (var4.field_6811 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_6811 * 4;
        }
        if (var4.type === field_7463) {
            var4.field_6807 = field_7472;
        } else if (var4.type === field_7464) {
            var4.field_6807 = field_7473;
        } else if (var4.type === field_7465) {
            var4.field_6807 = field_7474;
        }
    }
    return var2;
};

// 780 obf: e.efh._ddu
BufferHeap.method_5188 = (
    arg0: { field_6811: number; field_6807: unknown[]; field_6802: number; field_6812: unknown }[],
    arg1: {
        // 780 obf: e._ddl
        field_6802: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6811 === undefined) {
            var2.field_6807[arg1.field_6802 + var2.field_6802] = var2.field_6812;
        } else {
            for (let var3 = 0; var3 < var2.field_6811; var3++) {
                var2.field_6807[arg1.field_6802 + var2.field_6802 + var3] = var2.field_6812;
            }
        }
    }
};

// 780 obf: e.efh._ddy
BufferHeap.method_5189 = (
    arg0: {
        field_6813: number;
        field_6814: number;
        field_6815: number;
        type: unknown;
        field_6807: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_6813 = var1++;
        var3.field_6814 = 1 + 2 * var3.field_6813;
        var3.field_6815 = 1 + 2 * var3.field_6813 + 1;
        if (var3.type === field_7463) {
            var3.field_6807 = field_7472;
        } else if (var3.type === field_7464) {
            var3.field_6807 = field_7473;
        } else if (var3.type === field_7465) {
            var3.field_6807 = field_7474;
        }
    }
    (arg0 as typeof arg0 & { field_6801: number }).field_6801 = var1;
};

// 780 obf: e.efh._deg
BufferHeap.method_5190 = (arg0: number, arg1: { field_6811: number; field_6802: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 780 obf: e._dei
            field_6811: number;
            // 780 obf: e._ddl
            field_6802: number;
        } = arg1[var1];
        if (var3.field_6811 !== undefined) {
            var3.field_6802 = var2 / 4;
            var2 += var3.field_6811 * 4;
        }
    }
    const var4 = method_5830(var2);
    field_7474![var4.field_6802] = (arg1 as typeof arg1 & { field_6801: number }).field_6801;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 780 obf: e._dei
            field_6811: number;
            // 780 obf: e._ddl
            field_6802: number;
        } = arg1[var1];
        if (var6.field_6811 !== undefined) {
            field_7474![var4.field_6802 + 1 + var5 * 2] = var6.field_6802;
            field_7474![var4.field_6802 + 1 + var5 * 2 + 1] = var6.field_6811;
            var5++;
        }
    }
    return var4;
};

// 780 obf: e.efh._dej
BufferHeap.method_5191 = (
    arg0: { field_6811: number; field_6807: unknown[]; field_6802: number; field_6812: unknown }[],
    arg1: {
        // 780 obf: e._ddl
        field_6802: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6811 !== undefined) {
            for (let var3 = 0; var3 < var2.field_6811; var3++) {
                var2.field_6807[arg1.field_6802 + var2.field_6802 + var3] = var2.field_6812;
            }
        }
    }
};
