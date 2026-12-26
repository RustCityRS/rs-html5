import type { Packet } from '../../../bytepacking/Packet';
import type { class_3 } from '../../../unidentified/class_3';
import type { class_131 } from '../../../unidentified/class_131';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 831 obf: bootstrap.bir.D
let method_4562: () => boolean;

// 831 obf: bootstrap.bir.B
let field_5335: {
    // 831 obf: bootstrap._mit
    field_1543: {
        method_1075: (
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
        method_1072: (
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
        method_1076: (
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
        method_844: () => void;
    };

    // 831 obf: bootstrap._miy
    getCanvasWidth: () => number;

    // 831 obf: bootstrap._mja
    getCanvasHeight: () => number;

    // 831 obf: bootstrap._mjb
    method_1112: () => void;

    // 831 obf: bootstrap._mjp
    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap._mjd
    method_1114: () => void;
};
// 831 obf: bootstrap.bir.y
let field_5336: {
    // 831 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 831 obf: bootstrap.bir.c
let field_5337: {
    // 831 obf: bootstrap._baa
    method_1406: (arg0: unknown) => { method_1385: () => class_131 };
};
// 831 obf: bootstrap.bir.g
const field_5338 = 0;
// 831 obf: bootstrap.bir.a
const field_5339 = 1;
// 831 obf: bootstrap.bir.e
const field_5340 = 2;
// 831 obf: bootstrap.bir.F
let field_5341: number;
// 831 obf: bootstrap.bir.H
let field_5342: number;
// 831 obf: bootstrap.bir.z
let field_5343: number;
// 831 obf: bootstrap.bir.h
let field_5344: number;
// 831 obf: bootstrap.bir.s
let field_5345: number;
// 831 obf: bootstrap.bir.d
let field_5346: number;
// 831 obf: bootstrap.bir.r
let field_5347: unknown;
// 831 obf: bootstrap.bir.E
let field_5348: unknown;
// 831 obf: bootstrap.bir.I
let field_5349: unknown;
// 831 obf: bootstrap.bir.b
let field_5350: unknown;
// 831 obf: bootstrap.bir.m
let field_5351: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 831 obf: bootstrap.bir.u
let field_5352: Texture2D;
// 831 obf: bootstrap.bir.G
let field_5353: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 831 obf: bootstrap.bir.v
let field_5354: Texture2D;
// 831 obf: bootstrap.bir.q
let field_5355: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 831 obf: bootstrap.bir.i
let field_5356: Texture2D;
// 831 obf: bootstrap.bir.t
let field_5357: ReturnType<typeof field_5337.method_1406>;

// 831 obf: bootstrap.bir.A
// 831 obf: bootstrap.bir
export class MessageBox {
    // 831 obf: bootstrap.bir.k
    static #field_5358: number;

    // 831 obf: bootstrap.bir.n
    static #field_5359 = false;

    // 831 obf: bootstrap.bir.x
    static #method_4563(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_5353!.getWidth();
        field_5335.field_1543.method_1075(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5356,
            false
        );
        field_5335.field_1543.method_1072(
            arg0,
            arg1,
            arg0 + field_5351!.getWidth(),
            arg1 + field_5351!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5352,
            false
        );
        field_5335.field_1543.method_1072(
            arg0 + arg2 - field_5351!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_5351!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_5352,
            false
        );
        field_5335.field_1543.method_1072(
            arg0,
            arg1 + arg3 - field_5351!.getHeight(),
            arg0 + field_5351!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_5352,
            false
        );
        field_5335.field_1543.method_1072(
            arg0 + arg2 - field_5351!.getWidth(),
            arg1 + arg3 - field_5351!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_5352,
            false
        );
        field_5335.field_1543.method_1075(
            arg0,
            arg1 + field_5351!.getHeight(),
            arg0 + var1,
            arg1 + field_5351!.getHeight() + arg3 - 2 * field_5351!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5354,
            false
        );
        field_5335.field_1543.method_1076(
            arg0 + field_5351!.getWidth(),
            arg1,
            arg0 + field_5351!.getWidth() + arg2 - 2 * field_5351!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5354,
            false,
            Math.PI / 2
        );
        field_5335.field_1543.method_1076(
            arg0 + arg2 - var1,
            arg1 + field_5351!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_5351!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5354,
            false,
            Math.PI
        );
        field_5335.field_1543.method_1076(
            arg0 + field_5351!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_5351!.getWidth() + arg2 - 2 * field_5351!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5354,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 831 obf: bootstrap.bir._gkz
    static readonly field_1845: { priority: number } = {
        // 831 obf: bootstrap.bir.priority
        priority: 10
    };

    // 831 obf: bootstrap.bir._glb
    static readonly field_1846: { priority: number } = {
        // 831 obf: bootstrap.bir.priority
        priority: 15
    };

    // 831 obf: bootstrap.bir._glc
    static readonly field_1847: { priority: number } = {
        // 831 obf: bootstrap.bir.priority
        priority: 20
    };

    // 831 obf: bootstrap.bir._gld
    static readonly field_1848: { priority: number } = {
        // 831 obf: bootstrap.bir.priority
        priority: 30
    };

    // 831 obf: bootstrap.bir._gle
    static readonly field_1849: { priority: number } = {
        // 831 obf: bootstrap.bir.priority
        priority: 4
    };

    // 831 obf: bootstrap.bir._glf
    static method_1407(
        arg0: {
            // 831 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_5360 !== undefined && arg0.priority > (field_5360.priority as number)) {
            return;
        }
        field_5360 = arg0;
        field_5361 = arg1;
    }

    // 831 obf: bootstrap.bir._glg
    static method_1408(arg0: unknown): void {
        if (field_5360 === arg0) {
            field_5360 = undefined;
            field_5361 = undefined;
        }
    }

    // 831 obf: bootstrap.bir._exl
    static method_1409(): unknown {
        return field_5361;
    }

    // 831 obf: bootstrap.bir._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._mit
            field_1543: class_3;

            // 831 obf: bootstrap._miy
            getCanvasWidth: () => number;

            // 831 obf: bootstrap._mja
            getCanvasHeight: () => number;

            // 831 obf: bootstrap._mjb
            method_1112: () => void;

            // 831 obf: bootstrap._mjp
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjd
            method_1114: () => void;
        },
        arg1: {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 831 obf: bootstrap._baa
            method_1406: (arg0: unknown) => { method_1385: () => class_131 };
        }
    ): void {
        field_5335 = arg0;
        field_5336 = arg1;
        field_5337 = arg2;
    }

    // 831 obf: bootstrap.bir._glh
    static method_1410(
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
        field_5341 = arg0;
        field_5342 = arg1;
        field_5343 = arg2;
        field_5344 = arg3;
        field_5345 = arg4;
        field_5346 = arg5;
        field_5347 = arg6;
        field_5348 = arg7;
        field_5349 = arg8;
        field_5351 = null;
        field_5353 = null;
        field_5355 = null;
        MessageBox.#field_5358 = arg9;
        field_5350 = arg10;
        method_4562();
        MessageBox.#field_5359 = true;
    }

    // 831 obf: bootstrap.bir._glj
    static readonly method_1411: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4563;

    // 831 obf: bootstrap.bir._iv
    static mainDraw(): undefined {
        if (!MessageBox.#field_5359 || field_5361 === undefined || !method_4562()) {
            return;
        }
        const var1 = 250;
        const var2 = field_5357.method_1385();
        let var3 = (
            FontRenderer.method_1402 as ((arg0: typeof field_5361, arg1: number, arg2: typeof field_5357, arg3: null) => number) &
                typeof FontRenderer.method_1402
        )(field_5361, var1, field_5357, null);
        let var4 = (
            FontRenderer.method_1401 as ((
                arg0: typeof field_5361,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_5357,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_1401
        )(field_5361, var1, var2.method_1391(), field_5357, null);
        const var5 = field_5353!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_5345) {
            var3 = field_5345;
        }
        if (var4 < field_5346) {
            var4 = field_5346;
        }
        let var7 = field_5343;
        let var8 = field_5344;
        if (field_5341 === field_5340) {
            var7 += field_5335.getCanvasWidth() - var3;
        } else if (field_5341 === field_5339) {
            var7 += (field_5335.getCanvasWidth() - var3) / 2;
        }

        if (field_5342 === field_5340) {
            var8 = field_5335.getCanvasHeight() - var8 - var4;
        } else if (field_5342 === field_5339) {
            var8 += (field_5335.getCanvasHeight() + var4) / 2;
        }

        field_5335.method_1112();
        field_5335.method_766(var7, var8, var7 + var3 - field_5353!.getWidth(), var8 + var4 - field_5353!.getWidth());
        MessageBox.#method_4563(var7, var8, var3, var4);
        (
            FontRenderer.method_1396 as ((
                arg0: typeof field_5361,
                arg1: number,
                arg2: number,
                arg3: typeof field_5357,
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
                typeof FontRenderer.method_1396
        )(
            field_5361,
            var7 + var6,
            var8 + var6,
            field_5357,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_873,
            TextAlignment.field_873,
            var2.method_1391(),
            -1,
            (MessageBox.#field_5358 << 8) | 255,
            255,
            null,
            null
        );
        field_5335.field_1543.method_844();
        field_5335.method_1114();
    }
}

// 831 obf: bootstrap.bir.j
let field_5360:
    | {
          // 831 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_5361: unknown = undefined;

// 831 obf: bootstrap.bir.D
method_4562 = (): boolean => {
    let var1 = true;

    if (field_5351 === undefined || field_5351 === null) {
        const var2: unknown = field_5336.getFile(Js5Archive.JS5_SPRITES, field_5347, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_5351 = RAWDecoder.loadSprite(var2 as Packet);
            field_5352 = new (
                Texture2D as (new (arg0: typeof field_5335, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5335, field_5351.getWidth(), field_5351.getHeight(), field_5351.getRGBA(), false);
            field_5352.method_446();
        } else {
            var1 = false;
        }
    }
    if (field_5353 === undefined || field_5353 === null) {
        const var3: unknown = field_5336.getFile(Js5Archive.JS5_SPRITES, field_5348, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_5353 = RAWDecoder.loadSprite(var3 as Packet);
            field_5354 = new (
                Texture2D as (new (arg0: typeof field_5335, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5335, field_5353.getWidth(), field_5353.getHeight(), field_5353.getRGBA(), false);
            field_5354.method_446();
        } else {
            var1 = false;
        }
    }
    if (field_5355 === undefined || field_5355 === null) {
        const var4: unknown = field_5336.getFile(Js5Archive.JS5_SPRITES, field_5349, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_5355 = RAWDecoder.loadSprite(var4 as Packet);
            field_5356 = new (
                Texture2D as (new (arg0: typeof field_5335, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5335, field_5355.getWidth(), field_5355.getHeight(), field_5355.getRGBA(), false);
            field_5356.method_446();
        } else {
            var1 = false;
        }
    }
    if (field_5357 === undefined || field_5357 === null) {
        field_5357 = field_5337.method_1406(field_5350);
        if (field_5357 === null) {
            var1 = false;
        }
    }
    return var1;
};
