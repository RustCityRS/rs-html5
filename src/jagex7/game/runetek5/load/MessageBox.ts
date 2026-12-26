import type { Packet } from '../../../bytepacking/Packet';
import type { class_105 } from '../../../unidentified/class_105';
import type { class_21 } from '../../../unidentified/class_21';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 822 obf: bootstrap.bbe.C
let method_4275: () => boolean;

// 822 obf: bootstrap.bbe.z
let field_4678: {
    // 822 obf: bootstrap._mcp
    field_844: {
        method_784: (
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
        method_762: (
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
        method_785: (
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
        method_601: () => void;
    };

    // 822 obf: bootstrap._mcu
    getCanvasWidth: () => number;

    // 822 obf: bootstrap._mcv
    getCanvasHeight: () => number;

    // 822 obf: bootstrap._mcx
    method_786: () => void;

    // 822 obf: bootstrap._mdk
    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap._mcz
    method_787: () => void;
};
// 822 obf: bootstrap.bbe.y
let field_4679: {
    // 822 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 822 obf: bootstrap.bbe.E
let field_4680: {
    // 822 obf: bootstrap._zi
    method_783: (arg0: unknown) => { method_763: () => class_21 };
};
// 822 obf: bootstrap.bbe.g
const field_4681 = 0;
// 822 obf: bootstrap.bbe.a
const field_4682 = 1;
// 822 obf: bootstrap.bbe.e
const field_4683 = 2;
// 822 obf: bootstrap.bbe.F
let field_4684: number;
// 822 obf: bootstrap.bbe.H
let field_4685: number;
// 822 obf: bootstrap.bbe.i
let field_4686: number;
// 822 obf: bootstrap.bbe.h
let field_4687: number;
// 822 obf: bootstrap.bbe.s
let field_4688: number;
// 822 obf: bootstrap.bbe.d
let field_4689: number;
// 822 obf: bootstrap.bbe.r
let field_4690: unknown;
// 822 obf: bootstrap.bbe.D
let field_4691: unknown;
// 822 obf: bootstrap.bbe.I
let field_4692: unknown;
// 822 obf: bootstrap.bbe.b
let field_4693: unknown;
// 822 obf: bootstrap.bbe.m
let field_4694: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 822 obf: bootstrap.bbe.v
let field_4695: Texture2D;
// 822 obf: bootstrap.bbe.G
let field_4696: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 822 obf: bootstrap.bbe.x
let field_4697: Texture2D;
// 822 obf: bootstrap.bbe.q
let field_4698: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 822 obf: bootstrap.bbe.j
let field_4699: Texture2D;
// 822 obf: bootstrap.bbe.u
let field_4700: ReturnType<typeof field_4680.method_783>;

// 822 obf: bootstrap.bbe.A
// 822 obf: bootstrap.bbe
export class MessageBox {
    // 822 obf: bootstrap.bbe.k
    static #field_4701: number;

    // 822 obf: bootstrap.bbe.n
    static #field_4702 = false;

    // 822 obf: bootstrap.bbe.c
    static #method_4276(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_4696!.getWidth();
        field_4678.field_844.method_784(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4699,
            false
        );
        field_4678.field_844.method_762(
            arg0,
            arg1,
            arg0 + field_4694!.getWidth(),
            arg1 + field_4694!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4695,
            false
        );
        field_4678.field_844.method_762(
            arg0 + arg2 - field_4694!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_4694!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_4695,
            false
        );
        field_4678.field_844.method_762(
            arg0,
            arg1 + arg3 - field_4694!.getHeight(),
            arg0 + field_4694!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_4695,
            false
        );
        field_4678.field_844.method_762(
            arg0 + arg2 - field_4694!.getWidth(),
            arg1 + arg3 - field_4694!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_4695,
            false
        );
        field_4678.field_844.method_784(
            arg0,
            arg1 + field_4694!.getHeight(),
            arg0 + var1,
            arg1 + field_4694!.getHeight() + arg3 - 2 * field_4694!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4697,
            false
        );
        field_4678.field_844.method_785(
            arg0 + field_4694!.getWidth(),
            arg1,
            arg0 + field_4694!.getWidth() + arg2 - 2 * field_4694!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4697,
            false,
            Math.PI / 2
        );
        field_4678.field_844.method_785(
            arg0 + arg2 - var1,
            arg1 + field_4694!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_4694!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4697,
            false,
            Math.PI
        );
        field_4678.field_844.method_785(
            arg0 + field_4694!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_4694!.getWidth() + arg2 - 2 * field_4694!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4697,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 822 obf: bootstrap.bbe._gkb
    static readonly field_845: { priority: number } = {
        // 822 obf: bootstrap.bbe.priority
        priority: 10
    };

    // 822 obf: bootstrap.bbe._gkc
    static readonly field_846: { priority: number } = {
        // 822 obf: bootstrap.bbe.priority
        priority: 15
    };

    // 822 obf: bootstrap.bbe._gke
    static readonly field_847: { priority: number } = {
        // 822 obf: bootstrap.bbe.priority
        priority: 20
    };

    // 822 obf: bootstrap.bbe._gkf
    static readonly field_848: { priority: number } = {
        // 822 obf: bootstrap.bbe.priority
        priority: 30
    };

    // 822 obf: bootstrap.bbe._gkg
    static readonly field_849: { priority: number } = {
        // 822 obf: bootstrap.bbe.priority
        priority: 4
    };

    // 822 obf: bootstrap.bbe._gkh
    static method_788(
        arg0: {
            // 822 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_4703 !== undefined && arg0.priority > (field_4703.priority as number)) {
            return;
        }
        field_4703 = arg0;
        field_4704 = arg1;
    }

    // 822 obf: bootstrap.bbe._gki
    static method_789(arg0: unknown): void {
        if (field_4703 === arg0) {
            field_4703 = undefined;
            field_4704 = undefined;
        }
    }

    // 822 obf: bootstrap.bbe._ewx
    static method_790(): unknown {
        return field_4704;
    }

    // 822 obf: bootstrap.bbe._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._mcp
            field_844: class_105;

            // 822 obf: bootstrap._mcu
            getCanvasWidth: () => number;

            // 822 obf: bootstrap._mcv
            getCanvasHeight: () => number;

            // 822 obf: bootstrap._mcx
            method_786: () => void;

            // 822 obf: bootstrap._mdk
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mcz
            method_787: () => void;
        },
        arg1: {
            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 822 obf: bootstrap._zi
            method_783: (arg0: unknown) => { method_763: () => class_21 };
        }
    ): void {
        field_4678 = arg0;
        field_4679 = arg1;
        field_4680 = arg2;
    }

    // 822 obf: bootstrap.bbe._gkj
    static method_791(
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
        field_4684 = arg0;
        field_4685 = arg1;
        field_4686 = arg2;
        field_4687 = arg3;
        field_4688 = arg4;
        field_4689 = arg5;
        field_4690 = arg6;
        field_4691 = arg7;
        field_4692 = arg8;
        field_4694 = null;
        field_4696 = null;
        field_4698 = null;
        MessageBox.#field_4701 = arg9;
        field_4693 = arg10;
        method_4275();
        MessageBox.#field_4702 = true;
    }

    // 822 obf: bootstrap.bbe._gkk
    static readonly method_792: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4276;

    // 822 obf: bootstrap.bbe._jf
    static mainDraw(): undefined {
        if (!MessageBox.#field_4702 || field_4704 === undefined || !method_4275()) {
            return;
        }
        const var1 = 250;
        const var2 = field_4700.method_763();
        let var3 = (
            FontRenderer.method_779 as ((arg0: typeof field_4704, arg1: number, arg2: typeof field_4700, arg3: null) => number) &
                typeof FontRenderer.method_779
        )(field_4704, var1, field_4700, null);
        let var4 = (
            FontRenderer.method_778 as ((
                arg0: typeof field_4704,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_4700,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_778
        )(field_4704, var1, var2.method_769(), field_4700, null);
        const var5 = field_4696!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_4688) {
            var3 = field_4688;
        }
        if (var4 < field_4689) {
            var4 = field_4689;
        }
        let var7 = field_4686;
        let var8 = field_4687;
        if (field_4684 === field_4683) {
            var7 += field_4678.getCanvasWidth() - var3;
        } else if (field_4684 === field_4682) {
            var7 += (field_4678.getCanvasWidth() - var3) / 2;
        }

        if (field_4685 === field_4683) {
            var8 = field_4678.getCanvasHeight() - var8 - var4;
        } else if (field_4685 === field_4682) {
            var8 += (field_4678.getCanvasHeight() + var4) / 2;
        }

        field_4678.method_786();
        field_4678.method_178(var7, var8, var7 + var3 - field_4696!.getWidth(), var8 + var4 - field_4696!.getWidth());
        MessageBox.#method_4276(var7, var8, var3, var4);
        (
            FontRenderer.method_774 as ((
                arg0: typeof field_4704,
                arg1: number,
                arg2: number,
                arg3: typeof field_4700,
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
                typeof FontRenderer.method_774
        )(
            field_4704,
            var7 + var6,
            var8 + var6,
            field_4700,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_529,
            TextAlignment.field_529,
            var2.method_769(),
            -1,
            (MessageBox.#field_4701 << 8) | 255,
            255,
            null,
            null
        );
        field_4678.field_844.method_601();
        field_4678.method_787();
    }
}

// 822 obf: bootstrap.bbe.t
let field_4703:
    | {
          // 822 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_4704: unknown = undefined;

// 822 obf: bootstrap.bbe.C
method_4275 = (): boolean => {
    let var1 = true;

    if (field_4694 === undefined || field_4694 === null) {
        const var2: unknown = field_4679.getFile(Js5Archive.JS5_SPRITES, field_4690, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_4694 = RAWDecoder.loadSprite(var2 as Packet);
            field_4695 = new (
                Texture2D as (new (arg0: typeof field_4678, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4678, field_4694.getWidth(), field_4694.getHeight(), field_4694.getRGBA(), false);
            field_4695.method_169();
        } else {
            var1 = false;
        }
    }
    if (field_4696 === undefined || field_4696 === null) {
        const var3: unknown = field_4679.getFile(Js5Archive.JS5_SPRITES, field_4691, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_4696 = RAWDecoder.loadSprite(var3 as Packet);
            field_4697 = new (
                Texture2D as (new (arg0: typeof field_4678, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4678, field_4696.getWidth(), field_4696.getHeight(), field_4696.getRGBA(), false);
            field_4697.method_169();
        } else {
            var1 = false;
        }
    }
    if (field_4698 === undefined || field_4698 === null) {
        const var4: unknown = field_4679.getFile(Js5Archive.JS5_SPRITES, field_4692, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_4698 = RAWDecoder.loadSprite(var4 as Packet);
            field_4699 = new (
                Texture2D as (new (arg0: typeof field_4678, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4678, field_4698.getWidth(), field_4698.getHeight(), field_4698.getRGBA(), false);
            field_4699.method_169();
        } else {
            var1 = false;
        }
    }
    if (field_4700 === undefined || field_4700 === null) {
        field_4700 = field_4680.method_783(field_4693);
        if (field_4700 === null) {
            var1 = false;
        }
    }
    return var1;
};
