import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../bytepacking/Packet';
import type { GUIBase } from '../../../graphics/runetek7/gui/GUIBase';
import type { FontMetrics } from '../../../graphics/runetek7/fonts/FontMetrics';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 858 obf: bootstrap.ri.A
let method_3231: () => boolean;

// 858 obf: bootstrap.ri.y
let field_3225: {
    // 858 obf: bootstrap._mhf
    field_930: {
        method_905: (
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
        method_882: (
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
        method_906: (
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
        method_486: () => void;
    };

    // 858 obf: bootstrap._mhk
    getCanvasWidth: () => number;

    // 858 obf: bootstrap._mhm
    getCanvasHeight: () => number;

    // 858 obf: bootstrap._mho
    pushViewportClipping: () => void;

    // 858 obf: bootstrap._mic
    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap._mhq
    popViewportClipping: () => void;
};
// 858 obf: bootstrap.ri.v
let field_3226: {
    // 858 obf: bootstrap.getFile
    getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
};
// 858 obf: bootstrap.ri.E
let field_3227: {
    // 858 obf: bootstrap._zm
    method_904: (arg0: number) => { method_883: () => FontMetrics };
};
// 858 obf: bootstrap.ri.e
const field_3228 = 0;
// 858 obf: bootstrap.ri.a
const field_3229 = 1;
// 858 obf: bootstrap.ri.d
const field_3230 = 2;
// 858 obf: bootstrap.ri.D
let field_3231: number;
// 858 obf: bootstrap.ri.G
let field_3232: number;
// 858 obf: bootstrap.ri.I
let field_3233: number;
// 858 obf: bootstrap.ri.g
let field_3234: number;
// 858 obf: bootstrap.ri.r
let field_3235: number;
// 858 obf: bootstrap.ri.c
let field_3236: number;
// 858 obf: bootstrap.ri.q
let field_3237: number;
// 858 obf: bootstrap.ri.C
let field_3238: number;
// 858 obf: bootstrap.ri.H
let field_3239: number;
// 858 obf: bootstrap.ri.b
let field_3240: number;
// 858 obf: bootstrap.ri.j
let field_3241: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 858 obf: bootstrap.ri.t
let field_3242: Texture2D;
// 858 obf: bootstrap.ri.F
let field_3243: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 858 obf: bootstrap.ri.u
let field_3244: Texture2D;
// 858 obf: bootstrap.ri.o
let field_3245: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 858 obf: bootstrap.ri.h
let field_3246: Texture2D;
// 858 obf: bootstrap.ri.s
let field_3247: ReturnType<typeof field_3227.method_904>;

// 858 obf: bootstrap.ri.x
// 858 obf: bootstrap.ri
export class MessageBox {
    // 858 obf: bootstrap.ri.i
    static #field_3248: number;

    // 858 obf: bootstrap.ri.k
    static #field_3249 = false;

    // 858 obf: bootstrap.ri.z
    static #method_3232(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_3243!.getWidth();
        field_3225.field_930.method_905(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3246,
            false
        );
        field_3225.field_930.method_882(
            arg0,
            arg1,
            arg0 + field_3241!.getWidth(),
            arg1 + field_3241!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3242,
            false
        );
        field_3225.field_930.method_882(
            arg0 + arg2 - field_3241!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_3241!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_3242,
            false
        );
        field_3225.field_930.method_882(
            arg0,
            arg1 + arg3 - field_3241!.getHeight(),
            arg0 + field_3241!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_3242,
            false
        );
        field_3225.field_930.method_882(
            arg0 + arg2 - field_3241!.getWidth(),
            arg1 + arg3 - field_3241!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_3242,
            false
        );
        field_3225.field_930.method_905(
            arg0,
            arg1 + field_3241!.getHeight(),
            arg0 + var1,
            arg1 + field_3241!.getHeight() + arg3 - 2 * field_3241!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3244,
            false
        );
        field_3225.field_930.method_906(
            arg0 + field_3241!.getWidth(),
            arg1,
            arg0 + field_3241!.getWidth() + arg2 - 2 * field_3241!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3244,
            false,
            Math.PI / 2
        );
        field_3225.field_930.method_906(
            arg0 + arg2 - var1,
            arg1 + field_3241!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_3241!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3244,
            false,
            Math.PI
        );
        field_3225.field_930.method_906(
            arg0 + field_3241!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_3241!.getWidth() + arg2 - 2 * field_3241!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_3244,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 858 obf: bootstrap.ri._ghs
    static readonly field_931: { priority: number } = {
        // 858 obf: bootstrap.ri.priority
        priority: 10
    };

    // 858 obf: bootstrap.ri._ght
    static readonly field_932: { priority: number } = {
        // 858 obf: bootstrap.ri.priority
        priority: 15
    };

    // 858 obf: bootstrap.ri._ghu
    static readonly field_933: { priority: number } = {
        // 858 obf: bootstrap.ri.priority
        priority: 20
    };

    // 858 obf: bootstrap.ri._ghw
    static readonly field_934: { priority: number } = {
        // 858 obf: bootstrap.ri.priority
        priority: 30
    };

    // 858 obf: bootstrap.ri._ghx
    static readonly field_935: { priority: number } = {
        // 858 obf: bootstrap.ri.priority
        priority: 4
    };

    // 858 obf: bootstrap.ri._ghy
    static method_907(
        arg0: {
            // 858 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_3250 !== undefined && arg0.priority > (field_3250.priority as number)) {
            return;
        }
        field_3250 = arg0;
        field_3251 = arg1;
    }

    // 858 obf: bootstrap.ri._gia
    static method_908(arg0: unknown): void {
        if (field_3250 === arg0) {
            field_3250 = undefined;
            field_3251 = undefined;
        }
    }

    // 858 obf: bootstrap.ri._ets
    static method_909(): unknown {
        return field_3251;
    }

    // 858 obf: bootstrap.ri._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._mhf
            field_930: GUIBase;

            // 858 obf: bootstrap._mhk
            getCanvasWidth: () => number;

            // 858 obf: bootstrap._mhm
            getCanvasHeight: () => number;

            // 858 obf: bootstrap._mho
            pushViewportClipping: () => void;

            // 858 obf: bootstrap._mic
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mhq
            popViewportClipping: () => void;
        },
        arg1: {
            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
        },
        arg2: {
            // 858 obf: bootstrap._zm
            method_904: (arg0: number) => { method_883: () => FontMetrics };
        }
    ): void {
        field_3225 = arg0;
        field_3226 = arg1;
        field_3227 = arg2;
    }

    // 858 obf: bootstrap.ri._gib
    static method_910(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ): void {
        field_3231 = arg0;
        field_3232 = arg1;
        field_3233 = arg2;
        field_3234 = arg3;
        field_3235 = arg4;
        field_3236 = arg5;
        field_3237 = arg6;
        field_3238 = arg7;
        field_3239 = arg8;
        field_3241 = null;
        field_3243 = null;
        field_3245 = null;
        MessageBox.#field_3248 = arg9;
        field_3240 = arg10;
        method_3231();
        MessageBox.#field_3249 = true;
    }

    // 858 obf: bootstrap.ri._gid
    static readonly method_911: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_3232;

    // 858 obf: bootstrap.ri._il
    static mainDraw(): undefined {
        if (!MessageBox.#field_3249 || field_3251 === undefined || !method_3231()) {
            return;
        }
        const var1 = 250;
        const var2 = field_3247.method_883();
        let var3 = (
            FontRenderer.method_900 as ((arg0: typeof field_3251, arg1: number, arg2: typeof field_3247, arg3: null) => number) &
                typeof FontRenderer.method_900
        )(field_3251, var1, field_3247, null);
        let var4 = (
            FontRenderer.method_899 as ((
                arg0: typeof field_3251,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_3247,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_899
        )(field_3251, var1, var2.method_889(), field_3247, null);
        const var5 = field_3243!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_3235) {
            var3 = field_3235;
        }
        if (var4 < field_3236) {
            var4 = field_3236;
        }
        let var7 = field_3233;
        let var8 = field_3234;
        if (field_3231 === field_3230) {
            var7 += field_3225.getCanvasWidth() - var3;
        } else if (field_3231 === field_3229) {
            var7 += (field_3225.getCanvasWidth() - var3) / 2;
        }

        if (field_3232 === field_3230) {
            var8 = field_3225.getCanvasHeight() - var8 - var4;
        } else if (field_3232 === field_3229) {
            var8 += (field_3225.getCanvasHeight() + var4) / 2;
        }

        field_3225.pushViewportClipping();
        field_3225.setClipping(var7, var8, var7 + var3 - field_3243!.getWidth(), var8 + var4 - field_3243!.getWidth());
        MessageBox.#method_3232(var7, var8, var3, var4);
        (
            FontRenderer.method_894 as ((
                arg0: typeof field_3251,
                arg1: number,
                arg2: number,
                arg3: typeof field_3247,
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
                typeof FontRenderer.method_894
        )(
            field_3251,
            var7 + var6,
            var8 + var6,
            field_3247,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_920,
            TextAlignment.field_920,
            var2.method_889(),
            -1,
            (MessageBox.#field_3248 << 8) | 255,
            255,
            null,
            null
        );
        field_3225.field_930.method_486();
        field_3225.popViewportClipping();
    }
}

// 858 obf: bootstrap.ri.n
let field_3250:
    | {
          // 858 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_3251: unknown = undefined;

// 858 obf: bootstrap.ri.A
method_3231 = (): boolean => {
    let var1 = true;

    if (field_3241 === undefined || field_3241 === null) {
        const var2: unknown = field_3226.getFile(Js5Archive.JS5_SPRITES, field_3237, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_3241 = RAWDecoder.loadSprite(var2 as Packet);
            field_3242 = new (
                Texture2D as (new (arg0: typeof field_3225, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_3225, field_3241.getWidth(), field_3241.getHeight(), field_3241.getRGBA(), false);
            field_3242.uploadState();
        } else {
            var1 = false;
        }
    }
    if (field_3243 === undefined || field_3243 === null) {
        const var3: unknown = field_3226.getFile(Js5Archive.JS5_SPRITES, field_3238, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_3243 = RAWDecoder.loadSprite(var3 as Packet);
            field_3244 = new (
                Texture2D as (new (arg0: typeof field_3225, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_3225, field_3243.getWidth(), field_3243.getHeight(), field_3243.getRGBA(), false);
            field_3244.uploadState();
        } else {
            var1 = false;
        }
    }
    if (field_3245 === undefined || field_3245 === null) {
        const var4: unknown = field_3226.getFile(Js5Archive.JS5_SPRITES, field_3239, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_3245 = RAWDecoder.loadSprite(var4 as Packet);
            field_3246 = new (
                Texture2D as (new (arg0: typeof field_3225, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_3225, field_3245.getWidth(), field_3245.getHeight(), field_3245.getRGBA(), false);
            field_3246.uploadState();
        } else {
            var1 = false;
        }
    }
    if (field_3247 === undefined || field_3247 === null) {
        field_3247 = field_3227.method_904(field_3240);
        if (field_3247 === null) {
            var1 = false;
        }
    }
    return var1;
};
