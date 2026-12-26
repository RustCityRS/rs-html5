import type { Packet } from '../../../bytepacking/Packet';
import type { class_131 } from '../../../unidentified/class_131';
import type { class_70 } from '../../../unidentified/class_70';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 789 obf: bootstrap.bsx.A
let method_4289: () => boolean;

// 789 obf: bootstrap.bsx.x
let field_4744: {
    // 789 obf: bootstrap._lxa
    field_928: {
        method_925: (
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
        method_812: (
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
        method_926: (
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
        method_870: () => void;
    };

    // 789 obf: bootstrap._lxd
    getCanvasWidth: () => number;

    // 789 obf: bootstrap._lxf
    getCanvasHeight: () => number;

    // 789 obf: bootstrap._lxg
    method_927: () => void;

    // 789 obf: bootstrap._lxt
    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap._lxi
    method_928: () => void;
};
// 789 obf: bootstrap.bsx.v
let field_4745: {
    // 789 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 789 obf: bootstrap.bsx.G
let field_4746: {
    // 789 obf: bootstrap._yw
    method_924: (arg0: unknown) => { method_813: () => class_70 };
};
// 789 obf: bootstrap.bsx.f
const field_4747 = 0;
// 789 obf: bootstrap.bsx.a
const field_4748 = 1;
// 789 obf: bootstrap.bsx.e
const field_4749 = 2;
// 789 obf: bootstrap.bsx.C
let field_4750: number;
// 789 obf: bootstrap.bsx.F
let field_4751: number;
// 789 obf: bootstrap.bsx.o
let field_4752: number;
// 789 obf: bootstrap.bsx.g
let field_4753: number;
// 789 obf: bootstrap.bsx.r
let field_4754: number;
// 789 obf: bootstrap.bsx.d
let field_4755: number;
// 789 obf: bootstrap.bsx.q
let field_4756: unknown;
// 789 obf: bootstrap.bsx.B
let field_4757: unknown;
// 789 obf: bootstrap.bsx.H
let field_4758: unknown;
// 789 obf: bootstrap.bsx.b
let field_4759: unknown;
// 789 obf: bootstrap.bsx.j
let field_4760: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 789 obf: bootstrap.bsx.t
let field_4761: Texture2D;
// 789 obf: bootstrap.bsx.E
let field_4762: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 789 obf: bootstrap.bsx.u
let field_4763: Texture2D;
// 789 obf: bootstrap.bsx.n
let field_4764: ReturnType<typeof RAWDecoder.loadSprite> | null;
// 789 obf: bootstrap.bsx.h
let field_4765: Texture2D;
// 789 obf: bootstrap.bsx.s
let field_4766: ReturnType<typeof field_4746.method_924>;

// 789 obf: bootstrap.bsx.z
// 789 obf: bootstrap.bsx
export class MessageBox {
    // 789 obf: bootstrap.bsx.i
    static #field_4767: number;

    // 789 obf: bootstrap.bsx.k
    static #field_4768 = false;

    // 789 obf: bootstrap.bsx.D
    static #method_4290(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_4762!.getWidth();
        field_4744.field_928.method_925(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4765,
            false
        );
        field_4744.field_928.method_812(
            arg0,
            arg1,
            arg0 + field_4760!.getWidth(),
            arg1 + field_4760!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4761,
            false
        );
        field_4744.field_928.method_812(
            arg0 + arg2 - field_4760!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_4760!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_4761,
            false
        );
        field_4744.field_928.method_812(
            arg0,
            arg1 + arg3 - field_4760!.getHeight(),
            arg0 + field_4760!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_4761,
            false
        );
        field_4744.field_928.method_812(
            arg0 + arg2 - field_4760!.getWidth(),
            arg1 + arg3 - field_4760!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_4761,
            false
        );
        field_4744.field_928.method_925(
            arg0,
            arg1 + field_4760!.getHeight(),
            arg0 + var1,
            arg1 + field_4760!.getHeight() + arg3 - 2 * field_4760!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4763,
            false
        );
        field_4744.field_928.method_926(
            arg0 + field_4760!.getWidth(),
            arg1,
            arg0 + field_4760!.getWidth() + arg2 - 2 * field_4760!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4763,
            false,
            Math.PI / 2
        );
        field_4744.field_928.method_926(
            arg0 + arg2 - var1,
            arg1 + field_4760!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_4760!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4763,
            false,
            Math.PI
        );
        field_4744.field_928.method_926(
            arg0 + field_4760!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_4760!.getWidth() + arg2 - 2 * field_4760!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4763,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 789 obf: bootstrap.bsx._ggc
    static readonly field_929: { priority: number } = {
        // 789 obf: bootstrap.bsx.priority
        priority: 10
    };

    // 789 obf: bootstrap.bsx._gge
    static readonly field_930: { priority: number } = {
        // 789 obf: bootstrap.bsx.priority
        priority: 15
    };

    // 789 obf: bootstrap.bsx._ggg
    static readonly field_931: { priority: number } = {
        // 789 obf: bootstrap.bsx.priority
        priority: 20
    };

    // 789 obf: bootstrap.bsx._ggh
    static readonly field_932: { priority: number } = {
        // 789 obf: bootstrap.bsx.priority
        priority: 30
    };

    // 789 obf: bootstrap.bsx._ggi
    static readonly field_933: { priority: number } = {
        // 789 obf: bootstrap.bsx.priority
        priority: 4
    };

    // 789 obf: bootstrap.bsx._ggj
    static method_929(
        arg0: {
            // 789 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_4769 !== undefined && arg0.priority > (field_4769.priority as number)) {
            return;
        }
        field_4769 = arg0;
        field_4770 = arg1;
    }

    // 789 obf: bootstrap.bsx._ggl
    static method_930(arg0: unknown): void {
        if (field_4769 === arg0) {
            field_4769 = undefined;
            field_4770 = undefined;
        }
    }

    // 789 obf: bootstrap.bsx._etz
    static method_931(): unknown {
        return field_4770;
    }

    // 789 obf: bootstrap.bsx._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._lxa
            field_928: class_131;

            // 789 obf: bootstrap._lxd
            getCanvasWidth: () => number;

            // 789 obf: bootstrap._lxf
            getCanvasHeight: () => number;

            // 789 obf: bootstrap._lxg
            method_927: () => void;

            // 789 obf: bootstrap._lxt
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxi
            method_928: () => void;
        },
        arg1: {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 789 obf: bootstrap._yw
            method_924: (arg0: unknown) => { method_813: () => class_70 };
        }
    ): void {
        field_4744 = arg0;
        field_4745 = arg1;
        field_4746 = arg2;
    }

    // 789 obf: bootstrap.bsx._ggn
    static method_932(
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
        field_4750 = arg0;
        field_4751 = arg1;
        field_4752 = arg2;
        field_4753 = arg3;
        field_4754 = arg4;
        field_4755 = arg5;
        field_4756 = arg6;
        field_4757 = arg7;
        field_4758 = arg8;
        field_4760 = null;
        field_4762 = null;
        field_4764 = null;
        MessageBox.#field_4767 = arg9;
        field_4759 = arg10;
        method_4289();
        MessageBox.#field_4768 = true;
    }

    // 789 obf: bootstrap.bsx._ggo
    static readonly method_933: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4290;

    // 789 obf: bootstrap.bsx._it
    static mainDraw(): undefined {
        if (!MessageBox.#field_4768 || field_4770 === undefined || !method_4289()) {
            return;
        }
        const var1 = 250;
        const var2 = field_4766.method_813();
        let var3 = (
            FontRenderer.method_830 as ((arg0: typeof field_4770, arg1: number, arg2: typeof field_4766, arg3: null) => number) &
                typeof FontRenderer.method_830
        )(field_4770, var1, field_4766, null);
        let var4 = (
            FontRenderer.method_829 as ((
                arg0: typeof field_4770,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_4766,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_829
        )(field_4770, var1, var2.method_819(), field_4766, null);
        const var5 = field_4762!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_4754) {
            var3 = field_4754;
        }
        if (var4 < field_4755) {
            var4 = field_4755;
        }
        let var7 = field_4752;
        let var8 = field_4753;
        if (field_4750 === field_4749) {
            var7 += field_4744.getCanvasWidth() - var3;
        } else if (field_4750 === field_4748) {
            var7 += (field_4744.getCanvasWidth() - var3) / 2;
        }

        if (field_4751 === field_4749) {
            var8 = field_4744.getCanvasHeight() - var8 - var4;
        } else if (field_4751 === field_4748) {
            var8 += (field_4744.getCanvasHeight() + var4) / 2;
        }

        field_4744.method_927();
        field_4744.method_193(var7, var8, var7 + var3 - field_4762!.getWidth(), var8 + var4 - field_4762!.getWidth());
        MessageBox.#method_4290(var7, var8, var3, var4);
        (
            FontRenderer.method_825 as ((
                arg0: typeof field_4770,
                arg1: number,
                arg2: number,
                arg3: typeof field_4766,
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
                typeof FontRenderer.method_825
        )(
            field_4770,
            var7 + var6,
            var8 + var6,
            field_4766,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_579,
            TextAlignment.field_579,
            var2.method_819(),
            -1,
            (MessageBox.#field_4767 << 8) | 255,
            255,
            null,
            null
        );
        field_4744.field_928.method_870();
        field_4744.method_928();
    }
}

// 789 obf: bootstrap.bsx.c
let field_4769:
    | {
          // 789 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_4770: unknown = undefined;

// 789 obf: bootstrap.bsx.A
method_4289 = (): boolean => {
    let var1 = true;

    if (field_4760 === undefined || field_4760 === null) {
        const var2: unknown = field_4745.getFile(Js5Archive.JS5_SPRITES, field_4756, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_4760 = RAWDecoder.loadSprite(var2 as Packet);
            field_4761 = new (
                Texture2D as (new (
                    arg0: typeof field_4744,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4744, field_4760.getWidth(), field_4760.getHeight(), field_4760.getRGBA(), false);
            field_4761.method_182();
        } else {
            var1 = false;
        }
    }
    if (field_4762 === undefined || field_4762 === null) {
        const var3: unknown = field_4745.getFile(Js5Archive.JS5_SPRITES, field_4757, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_4762 = RAWDecoder.loadSprite(var3 as Packet);
            field_4763 = new (
                Texture2D as (new (
                    arg0: typeof field_4744,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4744, field_4762.getWidth(), field_4762.getHeight(), field_4762.getRGBA(), false);
            field_4763.method_182();
        } else {
            var1 = false;
        }
    }
    if (field_4764 === undefined || field_4764 === null) {
        const var4: unknown = field_4745.getFile(Js5Archive.JS5_SPRITES, field_4758, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_4764 = RAWDecoder.loadSprite(var4 as Packet);
            field_4765 = new (
                Texture2D as (new (
                    arg0: typeof field_4744,
                    arg1: number,
                    arg2: number,
                    arg3: ArrayBuffer | Uint8Array<ArrayBufferLike>,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4744, field_4764.getWidth(), field_4764.getHeight(), field_4764.getRGBA(), false);
            field_4765.method_182();
        } else {
            var1 = false;
        }
    }
    if (field_4766 === undefined || field_4766 === null) {
        field_4766 = field_4746.method_924(field_4759);
        if (field_4766 === null) {
            var1 = false;
        }
    }
    return var1;
};
