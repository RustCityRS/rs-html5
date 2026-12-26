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

// 789 obf: bootstrap.pf.b
// 789 obf: bootstrap.pf
export class Profiler {
    // 789 obf: bootstrap.pf.i
    static readonly #field_4235 = false;

    // 789 obf: bootstrap.pf.h
    static readonly #field_4236: Record<
        number,
        | ({
              // 789 obf: bootstrap._mwn
              field_58: boolean;
              // 789 obf: bootstrap._mwo
              field_59: number;
          } & {
              // 789 obf: bootstrap.name
              name: number;
              // 789 obf: bootstrap._mwk
              field_60: number;
              // 789 obf: bootstrap._mwl
              field_61: number;
              // 789 obf: bootstrap._mwp
              field_62: Record<number, number | undefined>;

              [slot: number]:
                  | {
                        // 789 obf: bootstrap._mwn
                        field_58: boolean;
                        // 789 obf: bootstrap._mwo
                        field_59: number;
                    }
                  | undefined;
          })
        | undefined
    > = {};

    // 789 obf: bootstrap.pf.g
    static #field_4237 = false;

    // 789 obf: bootstrap.pf.c
    static readonly #field_4238 = false;

    // 789 obf: bootstrap.pf.a
    static #method_3979(): number {
        let var1 = self;
        if (var1 === undefined) {
            var1 = window;
        }
        if (var1.performance !== undefined) {
            if (var1.performance.now !== undefined) {
                return var1.performance.now() + var1.performance.timing.navigationStart;
            }
            if ((var1.performance as Performance & { webkitNow(): number }).webkitNow !== undefined) {
                return (var1.performance as Performance & { webkitNow(): number }).webkitNow() + var1.performance.timing.navigationStart;
            }
        }
        if (!Profiler.#field_4237) {
            Profiler.#field_4237 = true;
        }
        return Date.now();
    }

    // 789 obf: bootstrap.pf.e
    static readonly #field_4239 = false;

    // 789 obf: bootstrap.pf.d
    static #method_3980(arg0: number, arg1?: number): string {
        return arg0 + (arg1 !== undefined ? '(' + arg1 + ')' : '');
    }

    // 789 obf: bootstrap.pf.f
    static readonly #method_3981 = ((arg0: number, arg1?: number) => {
        let var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            var1 = Profiler.#field_4236[arg0] = {
                name: arg0,
                field_60: 0,
                field_61: 0,
                field_58: false,
                field_59: 0,
                field_62: {}
            };
        }
        let var2: {
            // 789 obf: bootstrap._mwn
            field_58: boolean;
            // 789 obf: bootstrap._mwo
            field_59: number;
        } = var1;
        if (arg1 !== undefined) {
            if (var1[arg1] !== undefined) {
                var2 = var1[arg1];
            } else {
                var2 = var1[arg1] = {
                    field_58: false,
                    field_59: 0
                };
            }
        }
        return var2;
    }) as {
        // 789 mapped synthetic constructor
        (name: number): {
            // 789 obf: bootstrap._mwn
            field_58: boolean;
            // 789 obf: bootstrap._mwo
            field_59: number;
        } & {
            // 789 obf: bootstrap.name
            name: number;
            // 789 obf: bootstrap._mwk
            field_60: number;
            // 789 obf: bootstrap._mwl
            field_61: number;
            // 789 obf: bootstrap._mwp
            field_62: Record<number, number | undefined>;

            [slot: number]:
                | {
                      // 789 obf: bootstrap._mwn
                      field_58: boolean;
                      // 789 obf: bootstrap._mwo
                      field_59: number;
                  }
                | undefined;
        };

        // 789 mapped synthetic constructor
        (
            name: number,
            slot?: number
        ): {
            // 789 obf: bootstrap._mwn
            field_58: boolean;
            // 789 obf: bootstrap._mwo
            field_59: number;
        };
    };

    private constructor() {}

    // 789 obf: bootstrap.pf._mwr
    static method_21(arg0: number, arg1: number): void {
        if (Profiler.#field_4239 && (console as typeof console & { method_26: unknown }).method_26) {
            (console as typeof console & { method_26: (arg0: string) => void }).method_26(Profiler.#method_3980(arg0, arg1));
        }
        const var1 = Profiler.#method_3981(arg0, arg1);
        if (var1.field_58) {
            throw new Error('964 ' + arg0 + '964 ');
        }
        var1.field_58 = true;
        var1.field_59 = Profiler.#method_3979();
    }

    // 789 obf: bootstrap.pf._mwt
    static method_22(arg0: number, arg1?: number): void {
        if (Profiler.#field_4239 && console.timeEnd) {
            console.timeEnd(Profiler.#method_3980(arg0, arg1));
        }
        const var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            throw new Error('965 ' + arg0 + '965 ');
        }
        let var2:
            | {
                  // 789 obf: bootstrap._mwn
                  field_58: boolean;
                  // 789 obf: bootstrap._mwo
                  field_59: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            throw new Error('966 ' + arg0 + '966 ' + arg1 + '966 ');
        }
        if (!var2.field_58) {
            throw new Error('967 ' + arg0 + (arg1 !== undefined ? '967 ' + arg1 : '967 ') + '967 ');
        }
        var2.field_58 = false;
        const var3 = Profiler.#method_3979() - var2.field_59;
        var1.field_60 += var3;
        var1.field_61++;
        if (Profiler.#field_4238) {
            const var4 = 10 * Math.floor(var3 / 10);
            if (var1.field_62[var4] === undefined) {
                var1.field_62[var4] = 1;
            } else {
                var1.field_62[var4]++;
            }
        }
        if (arg1 !== undefined) {
            delete var1[arg1];
        }
    }

    // 789 obf: bootstrap.pf._mwu
    static method_23(arg0: number, arg1?: number): boolean {
        const var1 = Profiler.#field_4236[arg0];
        if (var1 === undefined) {
            return false;
        }
        let var2:
            | {
                  // 789 obf: bootstrap._mwn
                  field_58: boolean;
                  // 789 obf: bootstrap._mwo
                  field_59: number;
              }
            | undefined = var1;
        if (arg1 !== undefined) {
            var2 = var1[arg1];
        }
        if (var2 === undefined) {
            return false;
        }
        return var2.field_58;
    }

    // 789 obf: bootstrap.pf._mwv
    static method_24(arg0: number, arg1: number): void {
        const var1 = Profiler.#method_3981(arg0);
        var1.field_61++;
        var1.field_60 += arg1;
        if (Profiler.#field_4238) {
            const var2 = 10 * Math.floor(arg1 / 10);
            if (var1.field_62[var2] === undefined) {
                var1.field_62[var2] = 1;
            } else {
                var1.field_62[var2]++;
            }
        }
    }

    // 789 obf: bootstrap.pf._gxp
    static method_25(): void {}
}
