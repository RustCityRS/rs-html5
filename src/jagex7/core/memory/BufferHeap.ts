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

// 822 obf: bootstrap.bth.s
const field_4259 = false;
// 822 obf: bootstrap.bth._cuy
const field_4260 = {
    // 822 obf: bootstrap.bth._cva
    field_5: Float32Array
};
// 822 obf: bootstrap.bth._cvb
const field_4261 = {
    // 822 obf: bootstrap.bth._cva
    field_5: Int32Array
};
// 822 obf: bootstrap.bth._cvd
const field_4262 = {
    // 822 obf: bootstrap.bth._cva
    field_5: Uint32Array
};

// 822 obf: bootstrap.bth.e
// 822 obf: bootstrap.bth
export class BufferHeap {
    private constructor() {}

    // 822 obf: bootstrap.bth._cuy
    static readonly field_4: { field_5: unknown } = field_4260;

    // 822 obf: bootstrap.bth._cvb
    static readonly field_6: { field_5: unknown } = field_4261;

    // 822 obf: bootstrap.bth._cvd
    static readonly field_7: { field_5: unknown } = field_4262;

    // 822 obf: bootstrap.bth._cvf
    static field_8: number = -3.4 * Math.pow(10, 38);

    // 822 obf: bootstrap.bth._cvh
    static field_9: number = 3.4 * Math.pow(10, 38);

    // 822 obf: bootstrap.bth._cvi
    static readonly field_10: number = 0x7fffffff;

    // 822 obf: bootstrap.bth._cvj
    static readonly field_11: number = -0x80000000;

    // 822 obf: bootstrap.bth._cvl
    static readonly field_12: number = 0xffffffff;

    // 822 obf: bootstrap.bth._cvn
    static readonly field_13: number = 0;

    // 822 obf: bootstrap.bth._cvp
    static readonly field_14: number = 1;

    // 822 obf: bootstrap.bth.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 822 obf: bootstrap.bth._cvr
    static field_15: ArrayBuffer | undefined;

    // 822 obf: bootstrap.bth._cvt
    static field_16: Float32Array | undefined;

    // 822 obf: bootstrap.bth._cvv
    static field_17: Int32Array | undefined;

    // 822 obf: bootstrap.bth._cvx
    static field_18: Uint32Array | undefined;

    // 822 obf: bootstrap.bth._bg
    static method_1: (arg0: number) => void;

    // 822 obf: bootstrap.bth._cwc
    static method_2: (arg0: number) => { field_3: number };

    // 822 obf: bootstrap.bth._cwn
    static method_3: (arg0: {
        // 822 obf: bootstrap._cwg
        field_1: boolean;
    }) => void;

    // 822 obf: bootstrap.bth._cwp
    static method_4: (
        arg0: { field_3: number; field_19: number; type: unknown; field_15: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 822 obf: bootstrap._cxa
            field_2: number;
        }
    ) => number;

    // 822 obf: bootstrap.bth._cwq
    static method_5: (
        arg0: { field_19: number; field_15: unknown[]; field_3: number; field_20: unknown }[],
        arg1: {
            // 822 obf: bootstrap._cwf
            field_3: number;
        }
    ) => void;

    // 822 obf: bootstrap.bth._cws
    static method_6: (
        arg0: {
            field_21: number;
            field_22: number;
            field_23: number;
            type: unknown;
            field_15: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 822 obf: bootstrap.bth._cxb
    static method_7: (arg0: number, arg1: { field_19: number; field_3: number }[]) => { field_3: number };

    // 822 obf: bootstrap.bth._cxe
    static method_8: (
        arg0: { field_19: number; field_15: unknown[]; field_3: number; field_20: unknown }[],
        arg1: {
            // 822 obf: bootstrap._cwf
            field_3: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 822 obf: bootstrap.bth.b
const field_4263 = 16777216;
// 822 obf: bootstrap.bth.m
const field_4264 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_4263]);
// 822 obf: bootstrap.bth.d
const field_4265 = 524288;
// 822 obf: bootstrap.bth.r
let field_4266: number;
// 822 obf: bootstrap.bth._cvr
let field_4267: ArrayBuffer | undefined = (BufferHeap.field_15 = undefined);
// 822 obf: bootstrap.bth.n
let field_4268 = 0;
// 822 obf: bootstrap.bth._cvt
let field_4269: Float32Array | undefined = (BufferHeap.field_16 = undefined);
// 822 obf: bootstrap.bth._cvv
let field_4270: Int32Array | undefined = (BufferHeap.field_17 = undefined);
// 822 obf: bootstrap.bth._cvx
let field_4271: Uint32Array | undefined = (BufferHeap.field_18 = undefined);
// 822 obf: bootstrap.bth.i
const field_4272 = new Array<{ field_24: number; field_25: { field_26: number; field_3: number; field_1: boolean }[]; field_27: number }>(
    field_4264.length
);

// 822 obf: bootstrap.bth._bg
BufferHeap.method_1 = (arg0: number): void => {
    field_4266 = arg0;
    field_4267 = BufferHeap.field_15 = new ArrayBuffer(field_4266);
    field_4269 = BufferHeap.field_16 = new Float32Array(field_4267);
    field_4270 = BufferHeap.field_17 = new Int32Array(field_4267);
    field_4271 = BufferHeap.field_18 = new Uint32Array(field_4267);
    for (let var1 = 0; var1 < field_4264.length; var1++) {
        let var2 = field_4265 / field_4264[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_4272[var1] = {
            field_24: field_4264[var1],
            field_25: new Array<{ field_26: number; field_3: number; field_1: boolean }>(var2),
            field_27: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.field_8;
    var3[1] = BufferHeap.field_9;
    BufferHeap.field_8 = var3[0];
    BufferHeap.field_9 = var3[1];
};

// 822 obf: bootstrap.bth._cwc
BufferHeap.method_2 = (arg0: number) => {
    if (arg0 > field_4263) {
        throw new Error('802 ' + arg0);
    }
    if (arg0 + field_4268 > field_4266) {
        throw new Error('803 ');
    }
    let var1 = 0;
    let var2 = field_4264[var1];
    while (var2 < arg0) {
        var2 = field_4264[++var1];
    }
    const var3 = field_4272[var1];
    if (var3.field_27 === var3.field_25.length) {
        let var4 = field_4265 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_25 = (
            var3.field_25.concat as ((arg0: unknown[]) => { field_26: number; field_3: number; field_1: boolean }[]) &
                typeof var3.field_25.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_25[var3.field_27++] = {
        field_26: var2,
        field_3: field_4268 / 4,
        field_1: true
    });
    field_4268 += var2;
    return var5;
};
// 822 obf: bootstrap.bth.a
const method_4047 = BufferHeap.method_2;

// 822 obf: bootstrap.bth._cwn
BufferHeap.method_3 = (arg0: {
    // 822 obf: bootstrap._cwg
    field_1: boolean;
}): void => {
    arg0.field_1 = false;
};

// 822 obf: bootstrap.bth._cwp
BufferHeap.method_4 = (
    arg0: { field_3: number; field_19: number; type: unknown; field_15: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 822 obf: bootstrap._cxa
        field_2: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_2 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_3 = var2 / 4;
        if (var4.field_19 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_19 * 4;
        }
        if (var4.type === field_4260) {
            var4.field_15 = field_4269;
        } else if (var4.type === field_4261) {
            var4.field_15 = field_4270;
        } else if (var4.type === field_4262) {
            var4.field_15 = field_4271;
        }
    }
    return var2;
};

// 822 obf: bootstrap.bth._cwq
BufferHeap.method_5 = (
    arg0: { field_19: number; field_15: unknown[]; field_3: number; field_20: unknown }[],
    arg1: {
        // 822 obf: bootstrap._cwf
        field_3: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_19 === undefined) {
            var2.field_15[arg1.field_3 + var2.field_3] = var2.field_20;
        } else {
            for (let var3 = 0; var3 < var2.field_19; var3++) {
                var2.field_15[arg1.field_3 + var2.field_3 + var3] = var2.field_20;
            }
        }
    }
};

// 822 obf: bootstrap.bth._cws
BufferHeap.method_6 = (
    arg0: {
        field_21: number;
        field_22: number;
        field_23: number;
        type: unknown;
        field_15: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_21 = var1++;
        var3.field_22 = 1 + 2 * var3.field_21;
        var3.field_23 = 1 + 2 * var3.field_21 + 1;
        if (var3.type === field_4260) {
            var3.field_15 = field_4269;
        } else if (var3.type === field_4261) {
            var3.field_15 = field_4270;
        } else if (var3.type === field_4262) {
            var3.field_15 = field_4271;
        }
    }
    (arg0 as typeof arg0 & { field_2: number }).field_2 = var1;
};

// 822 obf: bootstrap.bth._cxb
BufferHeap.method_7 = (arg0: number, arg1: { field_19: number; field_3: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 822 obf: bootstrap._cxd
            field_19: number;
            // 822 obf: bootstrap._cwf
            field_3: number;
        } = arg1[var1];
        if (var3.field_19 !== undefined) {
            var3.field_3 = var2 / 4;
            var2 += var3.field_19 * 4;
        }
    }
    const var4 = method_4047(var2);
    field_4271![var4.field_3] = (arg1 as typeof arg1 & { field_2: number }).field_2;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 822 obf: bootstrap._cxd
            field_19: number;
            // 822 obf: bootstrap._cwf
            field_3: number;
        } = arg1[var1];
        if (var6.field_19 !== undefined) {
            field_4271![var4.field_3 + 1 + var5 * 2] = var6.field_3;
            field_4271![var4.field_3 + 1 + var5 * 2 + 1] = var6.field_19;
            var5++;
        }
    }
    return var4;
};

// 822 obf: bootstrap.bth._cxe
BufferHeap.method_8 = (
    arg0: { field_19: number; field_15: unknown[]; field_3: number; field_20: unknown }[],
    arg1: {
        // 822 obf: bootstrap._cwf
        field_3: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_19 !== undefined) {
            for (let var3 = 0; var3 < var2.field_19; var3++) {
                var2.field_15[arg1.field_3 + var2.field_3 + var3] = var2.field_20;
            }
        }
    }
};
