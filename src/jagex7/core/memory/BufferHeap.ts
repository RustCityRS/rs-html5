// Candidate method: _bg = init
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

// 831 obf: bootstrap.jn.s
const field_4356 = false;
// 831 obf: bootstrap.jn._cvk
const field_4357 = {
    // 831 obf: bootstrap.jn._cvl
    field_62: Float32Array
};
// 831 obf: bootstrap.jn._cvm
const field_4358 = {
    // 831 obf: bootstrap.jn._cvl
    field_62: Int32Array
};
// 831 obf: bootstrap.jn._cvo
const field_4359 = {
    // 831 obf: bootstrap.jn._cvl
    field_62: Uint32Array
};

// 831 obf: bootstrap.jn.i
// 831 obf: bootstrap.jn
export class BufferHeap {
    private constructor() {}

    // 831 obf: bootstrap.jn._cvk
    static readonly field_61: { field_62: unknown } = field_4357;

    // 831 obf: bootstrap.jn._cvm
    static readonly field_63: { field_62: unknown } = field_4358;

    // 831 obf: bootstrap.jn._cvo
    static readonly field_64: { field_62: unknown } = field_4359;

    // 831 obf: bootstrap.jn._cvp
    static field_65: number = -3.4 * Math.pow(10, 38);

    // 831 obf: bootstrap.jn._cvq
    static field_66: number = 3.4 * Math.pow(10, 38);

    // 831 obf: bootstrap.jn._cvs
    static readonly field_67: number = 0x7fffffff;

    // 831 obf: bootstrap.jn._cvu
    static readonly field_68: number = -0x80000000;

    // 831 obf: bootstrap.jn._cvv
    static readonly field_69: number = 0xffffffff;

    // 831 obf: bootstrap.jn._cvw
    static readonly field_70: number = 0;

    // 831 obf: bootstrap.jn._cvy
    static readonly field_71: number = 1;

    // 831 obf: bootstrap.jn.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 831 obf: bootstrap.jn._cvz
    static field_72: ArrayBuffer | undefined;

    // 831 obf: bootstrap.jn._cwa
    static field_73: Float32Array | undefined;

    // 831 obf: bootstrap.jn._cwb
    static field_74: Int32Array | undefined;

    // 831 obf: bootstrap.jn._cwc
    static field_75: Uint32Array | undefined;

    // 831 obf: bootstrap.jn._bg
    static method_21: (arg0: number) => void;

    // 831 obf: bootstrap.jn._cwj
    static method_22: (arg0: number) => { field_60: number };

    // 831 obf: bootstrap.jn._cww
    static method_23: (arg0: {
        // 831 obf: bootstrap._cwo
        field_58: boolean;
    }) => void;

    // 831 obf: bootstrap.jn._cwy
    static method_24: (
        arg0: { field_60: number; field_76: number; type: unknown; field_72: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 831 obf: bootstrap._cxj
            field_59: number;
        }
    ) => number;

    // 831 obf: bootstrap.jn._cxa
    static method_25: (
        arg0: { field_76: number; field_72: unknown[]; field_60: number; field_77: unknown }[],
        arg1: {
            // 831 obf: bootstrap._cwm
            field_60: number;
        }
    ) => void;

    // 831 obf: bootstrap.jn._cxe
    static method_26: (
        arg0: {
            field_78: number;
            field_79: number;
            field_80: number;
            type: unknown;
            field_72: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 831 obf: bootstrap.jn._cxk
    static method_27: (arg0: number, arg1: { field_76: number; field_60: number }[]) => { field_60: number };

    // 831 obf: bootstrap.jn._cxm
    static method_28: (
        arg0: { field_76: number; field_72: unknown[]; field_60: number; field_77: unknown }[],
        arg1: {
            // 831 obf: bootstrap._cwm
            field_60: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 831 obf: bootstrap.jn.e
const field_4360 = 16777216;
// 831 obf: bootstrap.jn.k
const field_4361 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_4360]);
// 831 obf: bootstrap.jn.h
const field_4362 = 524288;
// 831 obf: bootstrap.jn.o
let field_4363: number;
// 831 obf: bootstrap.jn._cvz
let field_4364: ArrayBuffer | undefined = (BufferHeap.field_72 = undefined);
// 831 obf: bootstrap.jn.n
let field_4365 = 0;
// 831 obf: bootstrap.jn._cwa
let field_4366: Float32Array | undefined = (BufferHeap.field_73 = undefined);
// 831 obf: bootstrap.jn._cwb
let field_4367: Int32Array | undefined = (BufferHeap.field_74 = undefined);
// 831 obf: bootstrap.jn._cwc
let field_4368: Uint32Array | undefined = (BufferHeap.field_75 = undefined);
// 831 obf: bootstrap.jn.j
const field_4369 = new Array<{ field_81: number; field_82: { field_83: number; field_60: number; field_58: boolean }[]; field_84: number }>(
    field_4361.length
);

// 831 obf: bootstrap.jn._bg
BufferHeap.method_21 = (arg0: number): void => {
    field_4363 = arg0;
    field_4364 = BufferHeap.field_72 = new ArrayBuffer(field_4363);
    field_4366 = BufferHeap.field_73 = new Float32Array(field_4364);
    field_4367 = BufferHeap.field_74 = new Int32Array(field_4364);
    field_4368 = BufferHeap.field_75 = new Uint32Array(field_4364);
    for (let var1 = 0; var1 < field_4361.length; var1++) {
        let var2 = field_4362 / field_4361[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_4369[var1] = {
            field_81: field_4361[var1],
            field_82: new Array<{ field_83: number; field_60: number; field_58: boolean }>(var2),
            field_84: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.field_65;
    var3[1] = BufferHeap.field_66;
    BufferHeap.field_65 = var3[0];
    BufferHeap.field_66 = var3[1];
};

// 831 obf: bootstrap.jn._cwj
BufferHeap.method_22 = (arg0: number) => {
    if (arg0 > field_4360) {
        throw new Error('65 ' + arg0);
    }
    if (arg0 + field_4365 > field_4363) {
        throw new Error('66 ');
    }
    let var1 = 0;
    let var2 = field_4361[var1];
    while (var2 < arg0) {
        var2 = field_4361[++var1];
    }
    const var3 = field_4369[var1];
    if (var3.field_84 === var3.field_82.length) {
        let var4 = field_4362 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_82 = (
            var3.field_82.concat as ((arg0: unknown[]) => { field_83: number; field_60: number; field_58: boolean }[]) &
                typeof var3.field_82.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_82[var3.field_84++] = {
        field_83: var2,
        field_60: field_4365 / 4,
        field_58: true
    });
    field_4365 += var2;
    return var5;
};
// 831 obf: bootstrap.jn.m
const method_4028 = BufferHeap.method_22;

// 831 obf: bootstrap.jn._cww
BufferHeap.method_23 = (arg0: {
    // 831 obf: bootstrap._cwo
    field_58: boolean;
}): void => {
    arg0.field_58 = false;
};

// 831 obf: bootstrap.jn._cwy
BufferHeap.method_24 = (
    arg0: { field_60: number; field_76: number; type: unknown; field_72: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 831 obf: bootstrap._cxj
        field_59: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_59 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_60 = var2 / 4;
        if (var4.field_76 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_76 * 4;
        }
        if (var4.type === field_4357) {
            var4.field_72 = field_4366;
        } else if (var4.type === field_4358) {
            var4.field_72 = field_4367;
        } else if (var4.type === field_4359) {
            var4.field_72 = field_4368;
        }
    }
    return var2;
};

// 831 obf: bootstrap.jn._cxa
BufferHeap.method_25 = (
    arg0: { field_76: number; field_72: unknown[]; field_60: number; field_77: unknown }[],
    arg1: {
        // 831 obf: bootstrap._cwm
        field_60: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_76 === undefined) {
            var2.field_72[arg1.field_60 + var2.field_60] = var2.field_77;
        } else {
            for (let var3 = 0; var3 < var2.field_76; var3++) {
                var2.field_72[arg1.field_60 + var2.field_60 + var3] = var2.field_77;
            }
        }
    }
};

// 831 obf: bootstrap.jn._cxe
BufferHeap.method_26 = (
    arg0: {
        field_78: number;
        field_79: number;
        field_80: number;
        type: unknown;
        field_72: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_78 = var1++;
        var3.field_79 = 1 + 2 * var3.field_78;
        var3.field_80 = 1 + 2 * var3.field_78 + 1;
        if (var3.type === field_4357) {
            var3.field_72 = field_4366;
        } else if (var3.type === field_4358) {
            var3.field_72 = field_4367;
        } else if (var3.type === field_4359) {
            var3.field_72 = field_4368;
        }
    }
    (arg0 as typeof arg0 & { field_59: number }).field_59 = var1;
};

// 831 obf: bootstrap.jn._cxk
BufferHeap.method_27 = (arg0: number, arg1: { field_76: number; field_60: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 831 obf: bootstrap._cxl
            field_76: number;
            // 831 obf: bootstrap._cwm
            field_60: number;
        } = arg1[var1];
        if (var3.field_76 !== undefined) {
            var3.field_60 = var2 / 4;
            var2 += var3.field_76 * 4;
        }
    }
    const var4 = method_4028(var2);
    field_4368![var4.field_60] = (arg1 as typeof arg1 & { field_59: number }).field_59;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 831 obf: bootstrap._cxl
            field_76: number;
            // 831 obf: bootstrap._cwm
            field_60: number;
        } = arg1[var1];
        if (var6.field_76 !== undefined) {
            field_4368![var4.field_60 + 1 + var5 * 2] = var6.field_60;
            field_4368![var4.field_60 + 1 + var5 * 2 + 1] = var6.field_76;
            var5++;
        }
    }
    return var4;
};

// 831 obf: bootstrap.jn._cxm
BufferHeap.method_28 = (
    arg0: { field_76: number; field_72: unknown[]; field_60: number; field_77: unknown }[],
    arg1: {
        // 831 obf: bootstrap._cwm
        field_60: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_76 !== undefined) {
            for (let var3 = 0; var3 < var2.field_76; var3++) {
                var2.field_72[arg1.field_60 + var2.field_60 + var3] = var2.field_77;
            }
        }
    }
};
