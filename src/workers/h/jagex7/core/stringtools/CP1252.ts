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

// 831 obf: h.bal.r
const field_9945 = '?'.charCodeAt(0);
// 831 obf: h.bal.c
const field_9946 = 'A'.charCodeAt(0);
// 831 obf: h.bal.e
const field_9947 = 'a'.charCodeAt(0);
// 831 obf: h.bal.n
const field_9948 = 'F'.charCodeAt(0);
// 831 obf: h.bal.a
const field_9949 = 'f'.charCodeAt(0);
// 831 obf: h.bal.v
const field_9950 = 'Z'.charCodeAt(0);
// 831 obf: h.bal.q
const field_9951 = 'z'.charCodeAt(0);
// 831 obf: h.bal.b
const field_9952 = '0'.charCodeAt(0);
// 831 obf: h.bal.d
const field_9953 = '9'.charCodeAt(0);
// 831 obf: h.bal.u
const field_9954: Record<number, number> = {};
field_9954['€'.charCodeAt(0)] = 128;
field_9954['‚'.charCodeAt(0)] = 130;
field_9954['ƒ'.charCodeAt(0)] = 131;
field_9954['„'.charCodeAt(0)] = 132;
field_9954['…'.charCodeAt(0)] = 133;
field_9954['†'.charCodeAt(0)] = 134;
field_9954['‡'.charCodeAt(0)] = 135;
field_9954['ˆ'.charCodeAt(0)] = 136;
field_9954['‰'.charCodeAt(0)] = 137;
field_9954['Š'.charCodeAt(0)] = 138;
field_9954['‹'.charCodeAt(0)] = 139;
field_9954['Œ'.charCodeAt(0)] = 140;
field_9954['Ž'.charCodeAt(0)] = 142;
field_9954['‘'.charCodeAt(0)] = 145;
field_9954['’'.charCodeAt(0)] = 146;
field_9954['“'.charCodeAt(0)] = 147;
field_9954['”'.charCodeAt(0)] = 148;
field_9954['•'.charCodeAt(0)] = 149;
field_9954['–'.charCodeAt(0)] = 150;
field_9954['—'.charCodeAt(0)] = 151;
field_9954['˜'.charCodeAt(0)] = 152;
field_9954['™'.charCodeAt(0)] = 153;
field_9954['š'.charCodeAt(0)] = 154;
field_9954['›'.charCodeAt(0)] = 155;
field_9954['œ'.charCodeAt(0)] = 156;
field_9954['ž'.charCodeAt(0)] = 158;
field_9954['Ÿ'.charCodeAt(0)] = 159;

// 831 obf: h.bal.s
// 831 obf: h.bal
export class CP1252 {
    // 831 obf: h.bal.t
    static readonly #field_9955 = [
        '€'.charCodeAt(0),
        0,
        '‚'.charCodeAt(0),
        'ƒ'.charCodeAt(0),
        '„'.charCodeAt(0),
        '…'.charCodeAt(0),
        '†'.charCodeAt(0),
        '‡'.charCodeAt(0),
        'ˆ'.charCodeAt(0),
        '‰'.charCodeAt(0),
        'Š'.charCodeAt(0),
        '‹'.charCodeAt(0),
        'Œ'.charCodeAt(0),
        0,
        'Ž'.charCodeAt(0),
        0,
        0,
        '‘'.charCodeAt(0),
        '’'.charCodeAt(0),
        '“'.charCodeAt(0),
        '”'.charCodeAt(0),
        '•'.charCodeAt(0),
        '–'.charCodeAt(0),
        '—'.charCodeAt(0),
        '˜'.charCodeAt(0),
        '™'.charCodeAt(0),
        'š'.charCodeAt(0),
        '›'.charCodeAt(0),
        'œ'.charCodeAt(0),
        0,
        'ž'.charCodeAt(0),
        'Ÿ'.charCodeAt(0)
    ];

    // 831 obf: h.bal.o
    static #method_7435(arg0: number): boolean {
        arg0 = arg0 & 255;
        if (arg0 >= 128 && arg0 < 160) {
            if (CP1252.#field_9955[arg0 - 128] === 0) {
                return false;
            }
        }
        return true;
    }

    // 831 obf: h.bal.k
    static #method_7436(arg0: number): number {
        let var1 = arg0 & 255;
        if (var1 === 0) {
            throw new Error('99 ' + arg0);
        }
        if (var1 >= 128 && var1 < 160) {
            let var2 = CP1252.#field_9955[var1 - 128];
            if (var2 === 0) {
                var2 = field_9945;
            }
            var1 = var2;
        }
        return var1;
    }

    private constructor() {}

    // 831 obf: h.bal._dve
    static readonly method_7271: (arg0: number) => boolean = CP1252.#method_7435;

    // 831 obf: h.bal._dvg
    static method_7272(arg0: number): number {
        let var1: number;
        if ((arg0 > 0 && arg0 < 128) || (arg0 >= 160 && arg0 <= 255)) {
            var1 = arg0;
        } else {
            var1 = field_9954[arg0];
        }
        if (var1 === undefined) {
            var1 = field_9945;
        }
        return var1;
    }

    // 831 obf: h.bal._dvi
    static readonly method_7273: (arg0: number) => number = CP1252.#method_7436;

    // 831 obf: h.bal._dvk
    static method_7274(arg0: string): number[] {
        const var1 = arg0.length;
        const var2 = new Array<number>(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            const var4 = arg0.charCodeAt(var3);
            if ((var4 > 0 && var4 < 128) || (var4 >= 160 && var4 <= 255)) {
                var2[var3] = var4;
                continue;
            }
            var2[var3] = field_9954[var4];
            if (var2[var3] === undefined) {
                var2[var3] = field_9945;
            }
        }
        return var2;
    }

    // 831 obf: h.bal.i
    // 831 obf: h.bal._dvm
    static method_7275(arg0: ArrayLike<number>): string {
        const var1 = arg0.length;
        const var2 = new Uint16Array(var1);
        let var3 = 0;
        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = arg0[var4] & 255;
            if (var5 === 0) {
                continue;
            }
            if (var5 >= 128 && var5 < 160) {
                let var6 = CP1252.#field_9955[var5 - 128];
                if (var6 === 0) {
                    var6 = field_9945;
                }
                var5 = var6;
            }
            var2[var3++] = var5;
        }
        return (
            String.fromCharCode.apply as ((arg0: undefined, arg1: Uint16Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
        )(undefined, var2.subarray(0, var3));
    }

    // 831 obf: h.bal.h
    // 831 obf: h.bal._dvn
    static method_7276(arg0: string): string {
        let var1 = '';

        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charAt(var2);
            const var4 = var3.charCodeAt(0);
            if ((var4 >= field_9947 && var4 <= field_9951) || (var4 >= field_9946 && var4 <= field_9950) || var3 === '.' || var3 === '-' || var3 === '*' || var3 === '_') {
                var1 += var3;
            } else if (var3 === ' ') {
                var1 += '+';
            } else {
                const var5: number[] = CP1252.#method_7437(var3);
                var1 += '%';
                let var6 = (+var5 >> 4) & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9946 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9952 + var6);
                }
                var6 = +var5 & 15;
                if (var6 >= 10) {
                    var1 += String.fromCharCode(field_9946 - 10 + var6);
                } else {
                    var1 += String.fromCharCode(field_9952 + var6);
                }
            }
        }
        return var1;
    }

    // 831 obf: h.bal.g
    // 831 obf: h.bal._dvo
    static method_7277(arg0: string): string {
        let var1 = '';

        const var2 = arg0.length;
        for (let var3 = 0; var3 < var2; var3++) {
            let var4 = arg0.charAt(var3);
            if (var4 === '%' && var2 > var3 + 2) {
                var4 = arg0.charAt(var3 + 1);
                let var5 = var4.charCodeAt(0);
                let var6 = 0;
                if (var5 >= field_9947 && var5 <= field_9949) {
                    var6 = 10 + var5 - field_9947;
                } else if (var5 >= field_9946 && var5 <= field_9948) {
                    var6 = 10 + var5 - field_9946;
                } else if (var5 >= field_9952 && var5 <= field_9953) {
                    var6 = var5 - field_9952;
                } else {
                    var1 += '%';
                    continue;
                }

                var5 = var5 << 4;
                var4 = arg0.charAt(var3 + 2);
                var5 = var4.charCodeAt(0);
                if (var5 >= field_9947 && var5 <= field_9949) {
                    var6 += 10 + var5 - field_9947;
                } else if (var5 >= field_9946 && var5 <= field_9948) {
                    var6 += 10 + var5 - field_9946;
                } else if (var5 >= field_9952 && var5 <= field_9953) {
                    var6 += var5 - field_9952;
                } else {
                    var1 += '%';
                    continue;
                }

                if (var6 !== 0 && CP1252.#method_7435(var6)) {
                    var1 += CP1252.#method_7436(var6);
                }
            } else if (var4 === '+') {
                var1 += ' ';
            } else {
                var1 += var4;
            }
        }
        return var1;
    }

    // 831 obf: h.bal.j
    static readonly #method_7437 = CP1252.method_7274;
}
