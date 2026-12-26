import type { Packet } from '../../../bytepacking/Packet';
import type { class_84 } from '../../../unidentified/class_84';
import type { class_122 } from '../../../unidentified/class_122';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 855 obf: bootstrap.bpq.A
let method_4642: () => boolean;

// 855 obf: bootstrap.bpq.x
let field_5501: {
    // 855 obf: bootstrap._mhp
    field_1107: {
        method_481: (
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
        method_478: (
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
        method_482: (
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
        method_485: () => void;
    };

    // 855 obf: bootstrap._mhv
    getCanvasWidth: () => number;

    // 855 obf: bootstrap._mhw
    getCanvasHeight: () => number;

    // 855 obf: bootstrap._mhy
    method_1083: () => void;

    // 855 obf: bootstrap._mil
    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap._mhz
    method_1085: () => void;
};
// 855 obf: bootstrap.bpq.v
let field_5502: {
    // 855 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 855 obf: bootstrap.bpq.E
let field_5503: {
    // 855 obf: bootstrap._zk
    method_1200: (arg0: unknown) => { method_1177: () => class_122 };
};
// 855 obf: bootstrap.bpq.e
const field_5504 = 0;
// 855 obf: bootstrap.bpq.a
const field_5505 = 1;
// 855 obf: bootstrap.bpq.d
const field_5506 = 2;
// 855 obf: bootstrap.bpq.C
let field_5507: number;
// 855 obf: bootstrap.bpq.F
let field_5508: number;
// 855 obf: bootstrap.bpq.h
let field_5509: number;
// 855 obf: bootstrap.bpq.g
let field_5510: number;
// 855 obf: bootstrap.bpq.r
let field_5511: number;
// 855 obf: bootstrap.bpq.c
let field_5512: number;
// 855 obf: bootstrap.bpq.q
let field_5513: unknown;
// 855 obf: bootstrap.bpq.B
let field_5514: unknown;
// 855 obf: bootstrap.bpq.H
let field_5515: unknown;
// 855 obf: bootstrap.bpq.b
let field_5516: unknown;
// 855 obf: bootstrap.bpq.k
let field_5517: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 855 obf: bootstrap.bpq.t
let field_5518: Texture2D;
// 855 obf: bootstrap.bpq.D
let field_5519: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 855 obf: bootstrap.bpq.u
let field_5520: Texture2D;
// 855 obf: bootstrap.bpq.o
let field_5521: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 855 obf: bootstrap.bpq.i
let field_5522: Texture2D;
// 855 obf: bootstrap.bpq.s
let field_5523: ReturnType<typeof field_5503.method_1200>;

// 855 obf: bootstrap.bpq.y
// 855 obf: bootstrap.bpq
export class MessageBox {
    // 855 obf: bootstrap.bpq.j
    static #field_5524: number;

    // 855 obf: bootstrap.bpq.m
    static #field_5525 = false;

    // 855 obf: bootstrap.bpq.I
    static #method_4643(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_5519!.getWidth();
        field_5501.field_1107.method_481(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5522,
            false
        );
        field_5501.field_1107.method_478(
            arg0,
            arg1,
            arg0 + field_5517!.getWidth(),
            arg1 + field_5517!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5518,
            false
        );
        field_5501.field_1107.method_478(
            arg0 + arg2 - field_5517!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_5517!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_5518,
            false
        );
        field_5501.field_1107.method_478(
            arg0,
            arg1 + arg3 - field_5517!.getHeight(),
            arg0 + field_5517!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_5518,
            false
        );
        field_5501.field_1107.method_478(
            arg0 + arg2 - field_5517!.getWidth(),
            arg1 + arg3 - field_5517!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_5518,
            false
        );
        field_5501.field_1107.method_481(
            arg0,
            arg1 + field_5517!.getHeight(),
            arg0 + var1,
            arg1 + field_5517!.getHeight() + arg3 - 2 * field_5517!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5520,
            false
        );
        field_5501.field_1107.method_482(
            arg0 + field_5517!.getWidth(),
            arg1,
            arg0 + field_5517!.getWidth() + arg2 - 2 * field_5517!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5520,
            false,
            Math.PI / 2
        );
        field_5501.field_1107.method_482(
            arg0 + arg2 - var1,
            arg1 + field_5517!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_5517!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5520,
            false,
            Math.PI
        );
        field_5501.field_1107.method_482(
            arg0 + field_5517!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_5517!.getWidth() + arg2 - 2 * field_5517!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_5520,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 855 obf: bootstrap.bpq._giw
    static readonly field_1888: { priority: number } = {
        // 855 obf: bootstrap.bpq.priority
        priority: 10
    };

    // 855 obf: bootstrap.bpq._gix
    static readonly field_1889: { priority: number } = {
        // 855 obf: bootstrap.bpq.priority
        priority: 15
    };

    // 855 obf: bootstrap.bpq._giz
    static readonly field_1890: { priority: number } = {
        // 855 obf: bootstrap.bpq.priority
        priority: 20
    };

    // 855 obf: bootstrap.bpq._gja
    static readonly field_1891: { priority: number } = {
        // 855 obf: bootstrap.bpq.priority
        priority: 30
    };

    // 855 obf: bootstrap.bpq._gjc
    static readonly field_1892: { priority: number } = {
        // 855 obf: bootstrap.bpq.priority
        priority: 4
    };

    // 855 obf: bootstrap.bpq._gjd
    static method_1627(
        arg0: {
            // 855 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_5526 !== undefined && arg0.priority > (field_5526.priority as number)) {
            return;
        }
        field_5526 = arg0;
        field_5527 = arg1;
    }

    // 855 obf: bootstrap.bpq._gjf
    static method_1628(arg0: unknown): void {
        if (field_5526 === arg0) {
            field_5526 = undefined;
            field_5527 = undefined;
        }
    }

    // 855 obf: bootstrap.bpq._etf
    static method_1144(): unknown {
        return field_5527;
    }

    // 855 obf: bootstrap.bpq._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._mhp
            field_1107: class_84;

            // 855 obf: bootstrap._mhv
            getCanvasWidth: () => number;

            // 855 obf: bootstrap._mhw
            getCanvasHeight: () => number;

            // 855 obf: bootstrap._mhy
            method_1083: () => void;

            // 855 obf: bootstrap._mil
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mhz
            method_1085: () => void;
        },
        arg1: {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 855 obf: bootstrap._zk
            method_1200: (arg0: unknown) => { method_1177: () => class_122 };
        }
    ): void {
        field_5501 = arg0;
        field_5502 = arg1;
        field_5503 = arg2;
    }

    // 855 obf: bootstrap.bpq._gjg
    static method_1629(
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
        field_5507 = arg0;
        field_5508 = arg1;
        field_5509 = arg2;
        field_5510 = arg3;
        field_5511 = arg4;
        field_5512 = arg5;
        field_5513 = arg6;
        field_5514 = arg7;
        field_5515 = arg8;
        field_5517 = null;
        field_5519 = null;
        field_5521 = null;
        MessageBox.#field_5524 = arg9;
        field_5516 = arg10;
        method_4642();
        MessageBox.#field_5525 = true;
    }

    // 855 obf: bootstrap.bpq._gjh
    static readonly method_1630: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4643;

    // 855 obf: bootstrap.bpq._iu
    static mainDraw(): undefined {
        if (!MessageBox.#field_5525 || field_5527 === undefined || !method_4642()) {
            return;
        }
        const var1 = 250;
        const var2 = field_5523.method_1177();
        let var3 = (
            FontRenderer.method_1194 as ((arg0: typeof field_5527, arg1: number, arg2: typeof field_5523, arg3: null) => number) &
                typeof FontRenderer.method_1194
        )(field_5527, var1, field_5523, null);
        let var4 = (
            FontRenderer.method_1193 as ((
                arg0: typeof field_5527,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_5523,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_1193
        )(field_5527, var1, var2.method_1183(), field_5523, null);
        const var5 = field_5519!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_5511) {
            var3 = field_5511;
        }
        if (var4 < field_5512) {
            var4 = field_5512;
        }
        let var7 = field_5509;
        let var8 = field_5510;
        if (field_5507 === field_5506) {
            var7 += field_5501.getCanvasWidth() - var3;
        } else if (field_5507 === field_5505) {
            var7 += (field_5501.getCanvasWidth() - var3) / 2;
        }

        if (field_5508 === field_5506) {
            var8 = field_5501.getCanvasHeight() - var8 - var4;
        } else if (field_5508 === field_5505) {
            var8 += (field_5501.getCanvasHeight() + var4) / 2;
        }

        field_5501.method_1083();
        field_5501.method_185(var7, var8, var7 + var3 - field_5519!.getWidth(), var8 + var4 - field_5519!.getWidth());
        MessageBox.#method_4643(var7, var8, var3, var4);
        (
            FontRenderer.method_1188 as ((
                arg0: typeof field_5527,
                arg1: number,
                arg2: number,
                arg3: typeof field_5523,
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
                typeof FontRenderer.method_1188
        )(
            field_5527,
            var7 + var6,
            var8 + var6,
            field_5523,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_1319,
            TextAlignment.field_1319,
            var2.method_1183(),
            -1,
            (MessageBox.#field_5524 << 8) | 255,
            255,
            null,
            null
        );
        field_5501.field_1107.method_485();
        field_5501.method_1085();
    }
}

// 855 obf: bootstrap.bpq.G
let field_5526:
    | {
          // 855 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_5527: unknown = undefined;

// 855 obf: bootstrap.bpq.A
method_4642 = (): boolean => {
    let var1 = true;

    if (field_5517 === undefined || field_5517 === null) {
        const var2: unknown = field_5502.getFile(Js5Archive.JS5_SPRITES, field_5513, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_5517 = RAWDecoder.loadSprite(var2 as Packet);
            field_5518 = new (
                Texture2D as (new (arg0: typeof field_5501, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5501, field_5517.getWidth(), field_5517.getHeight(), field_5517.getRGBA(), false);
            field_5518.method_105();
        } else {
            var1 = false;
        }
    }
    if (field_5519 === undefined || field_5519 === null) {
        const var3: unknown = field_5502.getFile(Js5Archive.JS5_SPRITES, field_5514, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_5519 = RAWDecoder.loadSprite(var3 as Packet);
            field_5520 = new (
                Texture2D as (new (arg0: typeof field_5501, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5501, field_5519.getWidth(), field_5519.getHeight(), field_5519.getRGBA(), false);
            field_5520.method_105();
        } else {
            var1 = false;
        }
    }
    if (field_5521 === undefined || field_5521 === null) {
        const var4: unknown = field_5502.getFile(Js5Archive.JS5_SPRITES, field_5515, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_5521 = RAWDecoder.loadSprite(var4 as Packet);
            field_5522 = new (
                Texture2D as (new (arg0: typeof field_5501, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_5501, field_5521.getWidth(), field_5521.getHeight(), field_5521.getRGBA(), false);
            field_5522.method_105();
        } else {
            var1 = false;
        }
    }
    if (field_5523 === undefined || field_5523 === null) {
        field_5523 = field_5503.method_1200(field_5516);
        if (field_5523 === null) {
            var1 = false;
        }
    }
    return var1;
};
