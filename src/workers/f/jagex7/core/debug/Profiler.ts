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
import { console } from '../../../statement176';

// 831 obf: f.fjp.b
// 831 obf: f.fjp
export class Profiler {
    // 831 obf: f.fjp.j
    static readonly #field_9284 = false;

    // 831 obf: f.fjp.i
    static readonly #field_9285: Record<
        number,
        | ({
              // 831 obf: f._crj
              field_8541: boolean;
              // 831 obf: f._crl
              field_8542: number;
          } & {
              // 831 obf: f.name
              name: number;
              // 831 obf: f._crf
              field_8543: number;
              // 831 obf: f._crh
              field_8544: number;
              // 831 obf: f._crm
              field_8545: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 831 obf: f._crj
                        field_8541: boolean;
                        // 831 obf: f._crl
                        field_8542: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 831 obf: f.fjp.h
    static #field_9286 = false;

    // 831 obf: f.fjp.c
    static readonly #field_9287 = false;

    // 831 obf: f.fjp.a
    static #method_6996(): number {
        let var1 = self;
        if (var1 === undefined) {
            var1 = window;
        }
        if (var1.performance !== undefined) {
            if (var1.performance.now !== undefined && var1.performance.timing !== undefined) {
                return var1.performance.now() + var1.performance.timing.navigationStart;
            }
            if ((var1.performance as Performance & { webkitNow(): number }).webkitNow !== undefined && var1.performance.timing !== undefined) {
                return (var1.performance as Performance & { webkitNow(): number }).webkitNow() + var1.performance.timing.navigationStart;
            }
        }
        if (!Profiler.#field_9286) {
            Profiler.#field_9286 = true;
        }
        return Date.now();
    }

    // 831 obf: f.fjp.e
    static readonly #field_9288 = false;

    // 831 obf: f.fjp.d
    static #method_6997(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 831 obf: f.fjp.g
    static readonly #method_6998 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_9285[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_9285[arg0] = {
                name: arg0,
                field_8543: 0,
                field_8544: 0,
                field_8541: false,
                field_8542: 0,
                field_8545: {}
            };
        }
        let var2: {
            // 831 obf: f._crj
            field_8541: boolean;
            // 831 obf: f._crl
            field_8542: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_8541: false,
                    field_8542: 0
                };
            }
        }
        return var2;
    }) as {
        // 831 mapped synthetic constructor
        (name: number): {
            // 831 obf: f._crj
            field_8541: boolean;
            // 831 obf: f._crl
            field_8542: number;
        } & {
            // 831 obf: f.name
            name: number;
            // 831 obf: f._crf
            field_8543: number;
            // 831 obf: f._crh
            field_8544: number;
            // 831 obf: f._crm
            field_8545: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 831 obf: f._crj
                      field_8541: boolean;
                      // 831 obf: f._crl
                      field_8542: number;
                  }
                | undefined;
        };

        // 831 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 831 obf: f._crj
            field_8541: boolean;
            // 831 obf: f._crl
            field_8542: number;
        };
    };

    private constructor() {}

    // 831 obf: f.fjp._crn
    static method_6382(arg0: number, arg1: number): void {
        if (Profiler.#field_9288 && (console as typeof console & { time: unknown }).time) {
            (console as typeof console & { time: (arg0: string) => void }).time(Profiler.#method_6997(arg0, arg1));
        }
        const var1 = Profiler.#method_6998(arg0, arg1);
        if (var1.field_8541) {
            throw new Error('2317 ' + arg0 + '2317 ');
        }
        var1.field_8541 = true;
        var1.field_8542 = Profiler.#method_6996();
    }

    // 831 obf: f.fjp._crp
    static method_6383(arg0: number, arg1?: number): void {
        if (Profiler.#field_9288 && (console as typeof console & { timeEnd: unknown }).timeEnd) {
            (console as typeof console & { timeEnd: (arg0: string) => void }).timeEnd(Profiler.#method_6997(arg0, arg1));
        }
        const var1 = Profiler.#field_9285[arg0];
        if (var1 === undefined) {
            throw new Error('2318 ' + arg0 + '2318 ');
        }
        let var2:
            | {
                  // 831 obf: f._crj
                  field_8541: boolean;
                  // 831 obf: f._crl
                  field_8542: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('2319 ' + arg0 + '2319 ' + arg1 + '2319 ');
        }
        if (!var2.field_8541) {
            throw new Error('2320 ' + arg0 + (arg1 !== undefined ? '2320 ' + arg1 : '2320 ') + '2320 ');
        }
        var2.field_8541 = false;
        const var3 = Profiler.#method_6996() - var2.field_8542;
        var1.field_8543 += var3;
        var1.field_8544++;
        if (Profiler.#field_9287) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_8545[var4] === undefined) {
                var1.field_8545[var4] = 1;
            } else {
                var1.field_8545[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 831 obf: f.fjp._crq
    static method_6384(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_9285[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 831 obf: f._crj
                  field_8541: boolean;
                  // 831 obf: f._crl
                  field_8542: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_8541;
    }

    // 831 obf: f.fjp._crs
    static method_6385(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_6998(arg0);
        var1.field_8544++;
        var1.field_8543 += arg1;
        if (Profiler.#field_9287) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_8545[var2] === undefined) {
                var1.field_8545[var2] = 1;
            } else {
                var1.field_8545[var2]++;
            }
        }
    }

    // 831 obf: f.fjp._crt
    static method_6386(): void {}
}
