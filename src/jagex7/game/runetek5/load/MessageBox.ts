import type { Packet } from '../../../bytepacking/Packet';
import type { class_68 } from '../../../unidentified/class_68';
import type { class_14 } from '../../../unidentified/class_14';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 854 obf: bootstrap.pd.C
let method_4572: () => boolean;

// 854 obf: bootstrap.pd.z
let field_5245: {
    // 854 obf: bootstrap._mhi
    field_1369: {
        method_1256: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number,
            arg9: Texture2D,
            arg10: boolean
        ) => void;
        method_1253: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number,
            arg9: Texture2D,
            arg10: boolean
        ) => void;
        method_1257: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number,
            arg9: Texture2D,
            arg10: boolean,
            arg11: number
        ) => void;
        method_755: () => void;
    };

    // 854 obf: bootstrap._mhm
    getCanvasWidth: () => number;

    // 854 obf: bootstrap._mho
    getCanvasHeight: () => number;

    // 854 obf: bootstrap._mhq
    method_1291: () => void;

    // 854 obf: bootstrap._mif
    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap._mhs
    method_1293: () => void;
};
// 854 obf: bootstrap.pd.y
let field_5246: {
    // 854 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 854 obf: bootstrap.pd.h
let field_5247: {
    // 854 obf: bootstrap._zs
    method_1336: (arg0: unknown) => { method_1320: () => class_14 };
};
// 854 obf: bootstrap.pd.g
const field_5248 = 0;
// 854 obf: bootstrap.pd.a
const field_5249 = 1;
// 854 obf: bootstrap.pd.e
const field_5250 = 2;
// 854 obf: bootstrap.pd.E
let field_5251: number;
// 854 obf: bootstrap.pd.G
let field_5252: number;
// 854 obf: bootstrap.pd.b
let field_5253: number;
// 854 obf: bootstrap.pd.i
let field_5254: number;
// 854 obf: bootstrap.pd.t
let field_5255: number;
// 854 obf: bootstrap.pd.d
let field_5256: number;
// 854 obf: bootstrap.pd.s
let field_5257: unknown;
// 854 obf: bootstrap.pd.D
let field_5258: unknown;
// 854 obf: bootstrap.pd.I
let field_5259: unknown;
// 854 obf: bootstrap.pd.c
let field_5260: unknown;
// 854 obf: bootstrap.pd.m
let field_5261: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 854 obf: bootstrap.pd.v
let field_5262: Texture2D;
// 854 obf: bootstrap.pd.F
let field_5263: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 854 obf: bootstrap.pd.x
let field_5264: Texture2D;
// 854 obf: bootstrap.pd.r
let field_5265: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 854 obf: bootstrap.pd.j
let field_5266: Texture2D;
// 854 obf: bootstrap.pd.u
let field_5267: ReturnType<typeof field_5247.method_1336>;

// 854 obf: bootstrap.pd.A
// 854 obf: bootstrap.pd
export class MessageBox {
    // 854 obf: bootstrap.pd.k
    static #field_5268: number;

    // 854 obf: bootstrap.pd.n
    static #field_5269 = false;

    // 854 obf: bootstrap.pd.H
    static #method_4573(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_5263!.getWidth();
        field_5245.field_1369.method_1256(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5266,
            false
        );
        field_5245.field_1369.method_1253(
            arg0,
            arg1,
            arg0 + field_5261!.getWidth(),
            arg1 + field_5261!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5262,
            false
        );
        field_5245.field_1369.method_1253(
            arg0 + arg2 - field_5261!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_5261!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_5262,
            false
        );
        field_5245.field_1369.method_1253(
            arg0,
            arg1 + arg3 - field_5261!.getHeight(),
            arg0 + field_5261!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_5262,
            false
        );
        field_5245.field_1369.method_1253(
            arg0 + arg2 - field_5261!.getWidth(),
            arg1 + arg3 - field_5261!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_5262,
            false
        );
        field_5245.field_1369.method_1256(
            arg0,
            arg1 + field_5261!.getHeight(),
            arg0 + var1,
            arg1 + field_5261!.getHeight() + arg3 - 2 * field_5261!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5264,
            false
        );
        field_5245.field_1369.method_1257(
            arg0 + field_5261!.getWidth(),
            arg1,
            arg0 + field_5261!.getWidth() + arg2 - 2 * field_5261!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5264,
            false,
            Math.PI / 2
        );
        field_5245.field_1369.method_1257(
            arg0 + arg2 - var1,
            arg1 + field_5261!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_5261!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5264,
            false,
            Math.PI
        );
        field_5245.field_1369.method_1257(
            arg0 + field_5261!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_5261!.getWidth() + arg2 - 2 * field_5261!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5264,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 854 obf: bootstrap.pd._giy
    static readonly field_1385: { priority: number } = {
        // 854 obf: bootstrap.pd.priority
        priority: 10
    };

    // 854 obf: bootstrap.pd._giz
    static readonly field_1386: { priority: number } = {
        // 854 obf: bootstrap.pd.priority
        priority: 15
    };

    // 854 obf: bootstrap.pd._gja
    static readonly field_1387: { priority: number } = {
        // 854 obf: bootstrap.pd.priority
        priority: 20
    };

    // 854 obf: bootstrap.pd._gjc
    static readonly field_1388: { priority: number } = {
        // 854 obf: bootstrap.pd.priority
        priority: 30
    };

    // 854 obf: bootstrap.pd._gje
    static readonly field_1389: { priority: number } = {
        // 854 obf: bootstrap.pd.priority
        priority: 4
    };

    // 854 obf: bootstrap.pd._gjf
    static method_1337(
        arg0: {
            // 854 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_5270 !== undefined && arg0.priority > (field_5270.priority as number)) {
            return;
        }
        field_5270 = arg0;
        field_5271 = arg1;
    }

    // 854 obf: bootstrap.pd._gjh
    static method_1338(arg0: unknown): void {
        if (field_5270 === arg0) {
            field_5270 = undefined;
            field_5271 = undefined;
        }
    }

    // 854 obf: bootstrap.pd._euk
    static method_1339(): unknown {
        return field_5271;
    }

    // 854 obf: bootstrap.pd._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._mhi
            field_1369: class_68;

            // 854 obf: bootstrap._mhm
            getCanvasWidth: () => number;

            // 854 obf: bootstrap._mho
            getCanvasHeight: () => number;

            // 854 obf: bootstrap._mhq
            method_1291: () => void;

            // 854 obf: bootstrap._mif
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mhs
            method_1293: () => void;
        },
        arg1: {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 854 obf: bootstrap._zs
            method_1336: (arg0: unknown) => { method_1320: () => class_14 };
        }
    ): void {
        field_5245 = arg0;
        field_5246 = arg1;
        field_5247 = arg2;
    }

    // 854 obf: bootstrap.pd._gjj
    static method_1340(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: number,
        arg10: unknown
    ): void {
        field_5251 = arg0;
        field_5252 = arg1;
        field_5253 = arg2;
        field_5254 = arg3;
        field_5255 = arg4;
        field_5256 = arg5;
        field_5257 = arg6;
        field_5258 = arg7;
        field_5259 = arg8;
        field_5261 = null;
        field_5263 = null;
        field_5265 = null;
        MessageBox.#field_5268 = arg9;
        field_5260 = arg10;
        method_4572();
        MessageBox.#field_5269 = true;
    }

    // 854 obf: bootstrap.pd._gjl
    static readonly method_1341: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4573;

    // 854 obf: bootstrap.pd._jg
    static mainDraw(): undefined {
        if (!MessageBox.#field_5269 || field_5271 === undefined || !method_4572()) {
            return;
        }
        const var1 = 250;
        const var2 = field_5267.method_1320();
        let var3 = (
            FontRenderer.method_1332 as ((arg0: typeof field_5271, arg1: number, arg2: typeof field_5267, arg3: null) => number) &
                typeof FontRenderer.method_1332
        )(field_5271, var1, field_5267, null);
        let var4 = (
            FontRenderer.method_1331 as ((
                arg0: typeof field_5271,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_5267,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_1331
        )(field_5271, var1, var2.method_98(), field_5267, null);
        const var5 = field_5263!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_5255) {
            var3 = field_5255;
        }
        if (var4 < field_5256) {
            var4 = field_5256;
        }
        let var7 = field_5253;
        let var8 = field_5254;
        if (field_5251 === field_5250) {
            var7 += field_5245.getCanvasWidth() - var3;
        } else if (field_5251 === field_5249) {
            var7 += (field_5245.getCanvasWidth() - var3) / 2;
        }

        if (field_5252 === field_5250) {
            var8 = field_5245.getCanvasHeight() - var8 - var4;
        } else if (field_5252 === field_5249) {
            var8 += (field_5245.getCanvasHeight() + var4) / 2;
        }

        field_5245.method_1291();
        field_5245.method_432(var7, var8, var7 + var3 - field_5263!.getWidth(), var8 + var4 - field_5263!.getWidth());
        MessageBox.#method_4573(var7, var8, var3, var4);
        (
            FontRenderer.method_1326 as ((
                arg0: typeof field_5271,
                arg1: number,
                arg2: number,
                arg3: typeof field_5267,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: unknown,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: null,
                arg13: null
            ) => void) &
                typeof FontRenderer.method_1326
        )(
            field_5271,
            var7 + var6,
            var8 + var6,
            field_5267,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_1371,
            TextAlignment.field_1371,
            var2.method_98(),
            -1,
            (MessageBox.#field_5268 << 8) | 255,
            255,
            null,
            null
        );
        field_5245.field_1369.method_755();
        field_5245.method_1293();
    }
}

// 854 obf: bootstrap.pd.q
let field_5270:
    | {
          // 854 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_5271: unknown = undefined;

// 854 obf: bootstrap.pd.C
method_4572 = (): boolean => {
    let var1 = true;

    if (field_5261 === undefined || field_5261 === null) {
        const var2: unknown = field_5246.getFile(Js5Archive.JS5_SPRITES, field_5257, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_5261 = RAWDecoder.loadSprite(var2 as Packet);
            field_5262 = new (
                Texture2D as (new (arg0: typeof field_5245, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5245, field_5261.getWidth(), field_5261.getHeight(), field_5261.getRGBA(), false);
            field_5262.method_315();
        } else {
            var1 = false;
        }
    }
    if (field_5263 === undefined || field_5263 === null) {
        const var3: unknown = field_5246.getFile(Js5Archive.JS5_SPRITES, field_5258, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_5263 = RAWDecoder.loadSprite(var3 as Packet);
            field_5264 = new (
                Texture2D as (new (arg0: typeof field_5245, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5245, field_5263.getWidth(), field_5263.getHeight(), field_5263.getRGBA(), false);
            field_5264.method_315();
        } else {
            var1 = false;
        }
    }
    if (field_5265 === undefined || field_5265 === null) {
        const var4: unknown = field_5246.getFile(Js5Archive.JS5_SPRITES, field_5259, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_5265 = RAWDecoder.loadSprite(var4 as Packet);
            field_5266 = new (
                Texture2D as (new (arg0: typeof field_5245, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5245, field_5265.getWidth(), field_5265.getHeight(), field_5265.getRGBA(), false);
            field_5266.method_315();
        } else {
            var1 = false;
        }
    }
    if (field_5267 === undefined || field_5267 === null) {
        field_5267 = field_5247.method_1336(field_5260);
        if (field_5267 === null) {
            var1 = false;
        }
    }
    return var1;
};
