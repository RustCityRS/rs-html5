import type { Packet } from '../../../bytepacking/Packet';
import type { class_130 } from '../../../unidentified/class_130';
import type { class_65 } from '../../../unidentified/class_65';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 783 obf: bootstrap.rh.B
let method_4276: () => boolean;

// 783 obf: bootstrap.rh.z
let field_4769: {
    // 783 obf: bootstrap._lry
    field_215: {
        method_1145: (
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
        method_771: (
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
        method_1146: (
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
        method_1120: () => void;
    };

    // 783 obf: bootstrap._lsd
    getCanvasWidth: () => number;

    // 783 obf: bootstrap._lse
    getCanvasHeight: () => number;

    // 783 obf: bootstrap._lsg
    method_1147: () => void;

    // 783 obf: bootstrap._lsu
    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap._lsi
    method_1148: () => void;
};
// 783 obf: bootstrap.rh.v
let field_4770: {
    // 783 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 783 obf: bootstrap.rh.h
let field_4771: {
    // 783 obf: bootstrap._zb
    method_1144: (arg0: unknown) => { method_772: () => class_65 };
};
// 783 obf: bootstrap.rh.e
const field_4772 = 0;
// 783 obf: bootstrap.rh.a
const field_4773 = 1;
// 783 obf: bootstrap.rh.d
const field_4774 = 2;
// 783 obf: bootstrap.rh.D
let field_4775: number;
// 783 obf: bootstrap.rh.F
let field_4776: number;
// 783 obf: bootstrap.rh.u
let field_4777: number;
// 783 obf: bootstrap.rh.f
let field_4778: number;
// 783 obf: bootstrap.rh.q
let field_4779: number;
// 783 obf: bootstrap.rh.c
let field_4780: number;
// 783 obf: bootstrap.rh.o
let field_4781: unknown;
// 783 obf: bootstrap.rh.C
let field_4782: unknown;
// 783 obf: bootstrap.rh.H
let field_4783: unknown;
// 783 obf: bootstrap.rh.b
let field_4784: unknown;
// 783 obf: bootstrap.rh.j
let field_4785: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 783 obf: bootstrap.rh.s
let field_4786: Texture2D;
// 783 obf: bootstrap.rh.E
let field_4787: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 783 obf: bootstrap.rh.t
let field_4788: Texture2D;
// 783 obf: bootstrap.rh.n
let field_4789: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 783 obf: bootstrap.rh.g
let field_4790: Texture2D;
// 783 obf: bootstrap.rh.r
let field_4791: ReturnType<typeof field_4771.method_1144>;

// 783 obf: bootstrap.rh.y
// 783 obf: bootstrap.rh
export class MessageBox {
    // 783 obf: bootstrap.rh.i
    static #field_4792: number;

    // 783 obf: bootstrap.rh.k
    static #field_4793 = false;

    // 783 obf: bootstrap.rh.G
    static #method_4277(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_4787!.getWidth();
        field_4769.field_215.method_1145(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4790,
            false
        );
        field_4769.field_215.method_771(
            arg0,
            arg1,
            arg0 + field_4785!.getWidth(),
            arg1 + field_4785!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4786,
            false
        );
        field_4769.field_215.method_771(
            arg0 + arg2 - field_4785!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_4785!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_4786,
            false
        );
        field_4769.field_215.method_771(
            arg0,
            arg1 + arg3 - field_4785!.getHeight(),
            arg0 + field_4785!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_4786,
            false
        );
        field_4769.field_215.method_771(
            arg0 + arg2 - field_4785!.getWidth(),
            arg1 + arg3 - field_4785!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_4786,
            false
        );
        field_4769.field_215.method_1145(
            arg0,
            arg1 + field_4785!.getHeight(),
            arg0 + var1,
            arg1 + field_4785!.getHeight() + arg3 - 2 * field_4785!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4788,
            false
        );
        field_4769.field_215.method_1146(
            arg0 + field_4785!.getWidth(),
            arg1,
            arg0 + field_4785!.getWidth() + arg2 - 2 * field_4785!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4788,
            false,
            Math.PI / 2
        );
        field_4769.field_215.method_1146(
            arg0 + arg2 - var1,
            arg1 + field_4785!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_4785!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4788,
            false,
            Math.PI
        );
        field_4769.field_215.method_1146(
            arg0 + field_4785!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_4785!.getWidth() + arg2 - 2 * field_4785!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4788,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 783 obf: bootstrap.rh._gcy
    static readonly field_1269: { priority: number } = {
        // 783 obf: bootstrap.rh.priority
        priority: 10
    };

    // 783 obf: bootstrap.rh._gda
    static readonly field_1270: { priority: number } = {
        // 783 obf: bootstrap.rh.priority
        priority: 15
    };

    // 783 obf: bootstrap.rh._gdb
    static readonly field_1271: { priority: number } = {
        // 783 obf: bootstrap.rh.priority
        priority: 20
    };

    // 783 obf: bootstrap.rh._gdd
    static readonly field_1272: { priority: number } = {
        // 783 obf: bootstrap.rh.priority
        priority: 30
    };

    // 783 obf: bootstrap.rh._gde
    static readonly field_1273: { priority: number } = {
        // 783 obf: bootstrap.rh.priority
        priority: 4
    };

    // 783 obf: bootstrap.rh._gdf
    static method_1149(
        arg0: {
            // 783 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_4794 !== undefined && arg0.priority > (field_4794.priority as number)) {
            return;
        }
        field_4794 = arg0;
        field_4795 = arg1;
    }

    // 783 obf: bootstrap.rh._gdh
    static method_1150(arg0: unknown): void {
        if (field_4794 === arg0) {
            field_4794 = undefined;
            field_4795 = undefined;
        }
    }

    // 783 obf: bootstrap.rh._erk
    static method_1151(): unknown {
        return field_4795;
    }

    // 783 obf: bootstrap.rh._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._lry
            field_215: class_130;

            // 783 obf: bootstrap._lsd
            getCanvasWidth: () => number;

            // 783 obf: bootstrap._lse
            getCanvasHeight: () => number;

            // 783 obf: bootstrap._lsg
            method_1147: () => void;

            // 783 obf: bootstrap._lsu
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsi
            method_1148: () => void;
        },
        arg1: {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 783 obf: bootstrap._zb
            method_1144: (arg0: unknown) => { method_772: () => class_65 };
        }
    ): void {
        field_4769 = arg0;
        field_4770 = arg1;
        field_4771 = arg2;
    }

    // 783 obf: bootstrap.rh._gdi
    static method_1152(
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
        field_4775 = arg0;
        field_4776 = arg1;
        field_4777 = arg2;
        field_4778 = arg3;
        field_4779 = arg4;
        field_4780 = arg5;
        field_4781 = arg6;
        field_4782 = arg7;
        field_4783 = arg8;
        field_4785 = null;
        field_4787 = null;
        field_4789 = null;
        MessageBox.#field_4792 = arg9;
        field_4784 = arg10;
        method_4276();
        MessageBox.#field_4793 = true;
    }

    // 783 obf: bootstrap.rh._gdj
    static readonly method_1153: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4277;

    // 783 obf: bootstrap.rh._io
    static mainDraw(): undefined {
        if (!MessageBox.#field_4793 || field_4795 === undefined || !method_4276()) {
            return;
        }
        const var1 = 250;
        const var2 = field_4791.method_772();
        let var3 = (
            FontRenderer.method_790 as ((arg0: typeof field_4795, arg1: number, arg2: typeof field_4791, arg3: null) => number) &
                typeof FontRenderer.method_790
        )(field_4795, var1, field_4791, null);
        let var4 = (
            FontRenderer.method_789 as ((
                arg0: typeof field_4795,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_4791,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_789
        )(field_4795, var1, var2.method_778(), field_4791, null);
        const var5 = field_4787!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_4779) {
            var3 = field_4779;
        }
        if (var4 < field_4780) {
            var4 = field_4780;
        }
        let var7 = field_4777;
        let var8 = field_4778;
        if (field_4775 === field_4774) {
            var7 += field_4769.getCanvasWidth() - var3;
        } else if (field_4775 === field_4773) {
            var7 += (field_4769.getCanvasWidth() - var3) / 2;
        }

        if (field_4776 === field_4774) {
            var8 = field_4769.getCanvasHeight() - var8 - var4;
        } else if (field_4776 === field_4773) {
            var8 += (field_4769.getCanvasHeight() + var4) / 2;
        }

        field_4769.method_1147();
        field_4769.method_808(var7, var8, var7 + var3 - field_4787!.getWidth(), var8 + var4 - field_4787!.getWidth());
        MessageBox.#method_4277(var7, var8, var3, var4);
        (
            FontRenderer.method_785 as ((
                arg0: typeof field_4795,
                arg1: number,
                arg2: number,
                arg3: typeof field_4791,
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
                typeof FontRenderer.method_785
        )(
            field_4795,
            var7 + var6,
            var8 + var6,
            field_4791,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_967,
            TextAlignment.field_967,
            var2.method_778(),
            -1,
            (MessageBox.#field_4792 << 8) | 255,
            255,
            null,
            null
        );
        field_4769.field_215.method_1120();
        field_4769.method_1148();
    }
}

// 783 obf: bootstrap.rh.x
let field_4794:
    | {
          // 783 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_4795: unknown = undefined;

// 783 obf: bootstrap.rh.B
method_4276 = (): boolean => {
    let var1 = true;

    if (field_4785 === undefined || field_4785 === null) {
        const var2: unknown = field_4770.getFile(Js5Archive.JS5_SPRITES, field_4781, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_4785 = RAWDecoder.loadSprite(var2 as Packet);
            field_4786 = new (
                Texture2D as (new (
                    arg0: typeof field_4769,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4769, field_4785.getWidth(), field_4785.getHeight(), field_4785.getRGBA(), false);
            field_4786.method_184();
        } else {
            var1 = false;
        }
    }
    if (field_4787 === undefined || field_4787 === null) {
        const var3: unknown = field_4770.getFile(Js5Archive.JS5_SPRITES, field_4782, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_4787 = RAWDecoder.loadSprite(var3 as Packet);
            field_4788 = new (
                Texture2D as (new (
                    arg0: typeof field_4769,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4769, field_4787.getWidth(), field_4787.getHeight(), field_4787.getRGBA(), false);
            field_4788.method_184();
        } else {
            var1 = false;
        }
    }
    if (field_4789 === undefined || field_4789 === null) {
        const var4: unknown = field_4770.getFile(Js5Archive.JS5_SPRITES, field_4783, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_4789 = RAWDecoder.loadSprite(var4 as Packet);
            field_4790 = new (
                Texture2D as (new (
                    arg0: typeof field_4769,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4769, field_4789.getWidth(), field_4789.getHeight(), field_4789.getRGBA(), false);
            field_4790.method_184();
        } else {
            var1 = false;
        }
    }
    if (field_4791 === undefined || field_4791 === null) {
        field_4791 = field_4771.method_1144(field_4784);
        if (field_4791 === null) {
            var1 = false;
        }
    }
    return var1;
};
