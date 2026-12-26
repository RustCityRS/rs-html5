import type { Packet } from '../../../bytepacking/Packet';
import type { class_104 } from '../../../unidentified/class_104';
import type { class_113 } from '../../../unidentified/class_113';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Js5Archive } from '../config/Js5Archive';

// 780 obf: bootstrap.wk.A
let method_4202: () => boolean;

// 780 obf: bootstrap.wk.x
let field_4639: {
    // 780 obf: bootstrap._lsp
    field_927: {
        method_766: (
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
        method_228: (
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
        method_767: (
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
        method_768: () => void;
    };

    // 780 obf: bootstrap._lst
    getCanvasWidth: () => number;

    // 780 obf: bootstrap._lsv
    getCanvasHeight: () => number;

    // 780 obf: bootstrap._lsx
    method_769: () => void;

    // 780 obf: bootstrap._lti
    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap._lsz
    method_770: () => void;
};
// 780 obf: bootstrap.wk.q
let field_4640: {
    // 780 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
};
// 780 obf: bootstrap.wk.a
let field_4641: {
    // 780 obf: bootstrap._zi
    method_765: (arg0: unknown) => { method_229: () => class_113 };
};
// 780 obf: bootstrap.wk.g
const field_4642 = 0;
// 780 obf: bootstrap.wk.c
const field_4643 = 1;
// 780 obf: bootstrap.wk.f
const field_4644 = 2;
// 780 obf: bootstrap.wk.C
let field_4645: number;
// 780 obf: bootstrap.wk.F
let field_4646: number;
// 780 obf: bootstrap.wk.i
let field_4647: number;
// 780 obf: bootstrap.wk.h
let field_4648: number;
// 780 obf: bootstrap.wk.s
let field_4649: number;
// 780 obf: bootstrap.wk.e
let field_4650: number;
// 780 obf: bootstrap.wk.r
let field_4651: unknown;
// 780 obf: bootstrap.wk.B
let field_4652: unknown;
// 780 obf: bootstrap.wk.G
let field_4653: unknown;
// 780 obf: bootstrap.wk.d
let field_4654: unknown;
// 780 obf: bootstrap.wk.m
let field_4655: {
    // 780 obf: bootstrap._ege
    getWidth: () => number;

    // 780 obf: bootstrap._egg
    getHeight: () => number;

    // 780 obf: bootstrap._bcn
    getRGBA: () => unknown;
} | null;
// 780 obf: bootstrap.wk.u
let field_4656: Texture2D;
// 780 obf: bootstrap.wk.E
let field_4657: {
    // 780 obf: bootstrap._ege
    getWidth: () => number;

    // 780 obf: bootstrap._egg
    getHeight: () => number;

    // 780 obf: bootstrap._bcn
    getRGBA: () => unknown;
} | null;
// 780 obf: bootstrap.wk.v
let field_4658: Texture2D;
// 780 obf: bootstrap.wk.p
let field_4659: {
    // 780 obf: bootstrap._ege
    getWidth: () => number;

    // 780 obf: bootstrap._egg
    getHeight: () => number;

    // 780 obf: bootstrap._bcn
    getRGBA: () => unknown;
} | null;
// 780 obf: bootstrap.wk.j
let field_4660: Texture2D;
// 780 obf: bootstrap.wk.t
let field_4661: ReturnType<typeof field_4641.method_765>;

// 780 obf: bootstrap.wk.z
// 780 obf: bootstrap.wk
export class MessageBox {
    // 780 obf: bootstrap.wk.k
    static #field_4662: number;

    // 780 obf: bootstrap.wk.n
    static #field_4663 = false;

    // 780 obf: bootstrap.wk.D
    static #method_4203(arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = field_4657!.getWidth();
        field_4639.field_927.method_766(
            arg0 + var1,
            arg1 + var1,
            arg0 + arg2 - var1 * 2,
            arg1 + arg3 - var1 * 2,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4660,
            false
        );
        field_4639.field_927.method_228(
            arg0,
            arg1,
            arg0 + field_4655!.getWidth(),
            arg1 + field_4655!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4656,
            false
        );
        field_4639.field_927.method_228(
            arg0 + arg2 - field_4655!.getWidth(),
            arg1,
            arg0 + arg2,
            arg1 + field_4655!.getHeight(),
            0xffffffff,
            1,
            0,
            0,
            1,
            field_4656,
            false
        );
        field_4639.field_927.method_228(
            arg0,
            arg1 + arg3 - field_4655!.getHeight(),
            arg0 + field_4655!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            1,
            1,
            0,
            field_4656,
            false
        );
        field_4639.field_927.method_228(
            arg0 + arg2 - field_4655!.getWidth(),
            arg1 + arg3 - field_4655!.getHeight(),
            arg0 + arg2,
            arg1 + arg3,
            0xffffffff,
            1,
            1,
            0,
            0,
            field_4656,
            false
        );
        field_4639.field_927.method_766(
            arg0,
            arg1 + field_4655!.getHeight(),
            arg0 + var1,
            arg1 + field_4655!.getHeight() + arg3 - 2 * field_4655!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4658,
            false
        );
        field_4639.field_927.method_767(
            arg0 + field_4655!.getWidth(),
            arg1,
            arg0 + field_4655!.getWidth() + arg2 - 2 * field_4655!.getWidth(),
            arg1 + var1,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4658,
            false,
            Math.PI / 2
        );
        field_4639.field_927.method_767(
            arg0 + arg2 - var1,
            arg1 + field_4655!.getHeight(),
            arg0 + arg2,
            arg1 + arg3 - field_4655!.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4658,
            false,
            Math.PI
        );
        field_4639.field_927.method_767(
            arg0 + field_4655!.getWidth(),
            arg1 + arg3 - var1,
            arg0 + field_4655!.getWidth() + arg2 - 2 * field_4655!.getWidth(),
            arg1 + arg3,
            0xffffffff,
            0,
            0,
            1,
            1,
            field_4658,
            false,
            (3 * Math.PI) / 2
        );
    }

    private constructor() {}

    // 780 obf: bootstrap.wk._gcy
    static readonly field_928: { priority: number } = {
        // 780 obf: bootstrap.wk.priority
        priority: 10
    };

    // 780 obf: bootstrap.wk._gda
    static readonly field_929: { priority: number } = {
        // 780 obf: bootstrap.wk.priority
        priority: 15
    };

    // 780 obf: bootstrap.wk._gdc
    static readonly field_930: { priority: number } = {
        // 780 obf: bootstrap.wk.priority
        priority: 20
    };

    // 780 obf: bootstrap.wk._gde
    static readonly field_931: { priority: number } = {
        // 780 obf: bootstrap.wk.priority
        priority: 30
    };

    // 780 obf: bootstrap.wk._gdf
    static readonly field_932: { priority: number } = {
        // 780 obf: bootstrap.wk.priority
        priority: 4
    };

    // 780 obf: bootstrap.wk._gdh
    static method_771(
        arg0: {
            // 780 obf: bootstrap.priority
            priority: number;
        },
        arg1: unknown
    ): undefined {
        if (field_4664 !== undefined && arg0.priority > (field_4664.priority as number)) {
            return;
        }
        field_4664 = arg0;
        field_4665 = arg1;
    }

    // 780 obf: bootstrap.wk._gdj
    static method_772(arg0: unknown): void {
        if (field_4664 === arg0) {
            field_4664 = undefined;
            field_4665 = undefined;
        }
    }

    // 780 obf: bootstrap.wk._esd
    static method_773(): unknown {
        return field_4665;
    }

    // 780 obf: bootstrap.wk._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._lsp
            field_927: class_104;

            // 780 obf: bootstrap._lst
            getCanvasWidth: () => number;

            // 780 obf: bootstrap._lsv
            getCanvasHeight: () => number;

            // 780 obf: bootstrap._lsx
            method_769: () => void;

            // 780 obf: bootstrap._lti
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._lsz
            method_770: () => void;
        },
        arg1: {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: {
            // 780 obf: bootstrap._zi
            method_765: (arg0: unknown) => { method_229: () => class_113 };
        }
    ): void {
        field_4639 = arg0;
        field_4640 = arg1;
        field_4641 = arg2;
    }

    // 780 obf: bootstrap.wk._gdl
    static method_774(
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
        field_4645 = arg0;
        field_4646 = arg1;
        field_4647 = arg2;
        field_4648 = arg3;
        field_4649 = arg4;
        field_4650 = arg5;
        field_4651 = arg6;
        field_4652 = arg7;
        field_4653 = arg8;
        field_4655 = null;
        field_4657 = null;
        field_4659 = null;
        MessageBox.#field_4662 = arg9;
        field_4654 = arg10;
        method_4202();
        MessageBox.#field_4663 = true;
    }

    // 780 obf: bootstrap.wk._gdn
    static readonly method_775: (arg0: number, arg1: number, arg2: number, arg3: number) => void = MessageBox.#method_4203;

    // 780 obf: bootstrap.wk._ij
    static mainDraw(): undefined {
        if (!MessageBox.#field_4663 || field_4665 === undefined || !method_4202()) {
            return;
        }
        const var1 = 250;
        const var2 = field_4661.method_229();
        let var3 = (
            FontRenderer.method_249 as ((arg0: typeof field_4665, arg1: number, arg2: typeof field_4661, arg3: null) => number) &
                typeof FontRenderer.method_249
        )(field_4665, var1, field_4661, null);
        let var4 = (
            FontRenderer.method_248 as ((
                arg0: typeof field_4665,
                arg1: number,
                arg2: unknown,
                arg3: typeof field_4661,
                arg4: null
            ) => number) &
                typeof FontRenderer.method_248
        )(field_4665, var1, var2.method_235(), field_4661, null);
        const var5 = field_4657!.getWidth();
        const var6 = var5 + 4;
        var3 += var6 * 2;
        var4 += var6 * 2;
        if (var3 < field_4649) {
            var3 = field_4649;
        }
        if (var4 < field_4650) {
            var4 = field_4650;
        }
        let var7 = field_4647;
        let var8 = field_4648;
        if (field_4645 === field_4644) {
            var7 += field_4639.getCanvasWidth() - var3;
        } else if (field_4645 === field_4643) {
            var7 += (field_4639.getCanvasWidth() - var3) / 2;
        }

        if (field_4646 === field_4644) {
            var8 = field_4639.getCanvasHeight() - var8 - var4;
        } else if (field_4646 === field_4643) {
            var8 += (field_4639.getCanvasHeight() + var4) / 2;
        }

        field_4639.method_769();
        field_4639.method_750(var7, var8, var7 + var3 - field_4657!.getWidth(), var8 + var4 - field_4657!.getWidth());
        MessageBox.#method_4203(var7, var8, var3, var4);
        (
            FontRenderer.method_244 as ((
                arg0: typeof field_4665,
                arg1: number,
                arg2: number,
                arg3: typeof field_4661,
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
                typeof FontRenderer.method_244
        )(
            field_4665,
            var7 + var6,
            var8 + var6,
            field_4661,
            var3 - var6 * 2,
            var4 - var6 * 2,
            TextAlignment.field_458,
            TextAlignment.field_458,
            var2.method_235(),
            -1,
            (MessageBox.#field_4662 << 8) | 255,
            255,
            null,
            null
        );
        field_4639.field_927.method_768();
        field_4639.method_770();
    }
}

// 780 obf: bootstrap.wk.b
let field_4664:
    | {
          // 780 obf: bootstrap.priority
          priority: unknown;
      }
    | undefined = undefined;
let field_4665: unknown = undefined;

// 780 obf: bootstrap.wk.A
method_4202 = (): boolean => {
    let var1 = true;

    if (field_4655 === undefined || field_4655 === null) {
        const var2: unknown = field_4640.getFile(Js5Archive.JS5_SPRITES, field_4651, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var2 !== null && var2 !== undefined) {
            field_4655 = RAWDecoder.loadSprite(var2 as Packet);
            field_4656 = new (
                Texture2D as (new (arg0: typeof field_4639, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4639, field_4655.getWidth(), field_4655.getHeight(), field_4655.getRGBA(), false);
            field_4656.method_617();
        } else {
            var1 = false;
        }
    }
    if (field_4657 === undefined || field_4657 === null) {
        const var3: unknown = field_4640.getFile(Js5Archive.JS5_SPRITES, field_4652, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var3 !== null && var3 !== undefined) {
            field_4657 = RAWDecoder.loadSprite(var3 as Packet);
            field_4658 = new (
                Texture2D as (new (arg0: typeof field_4639, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4639, field_4657.getWidth(), field_4657.getHeight(), field_4657.getRGBA(), false);
            field_4658.method_617();
        } else {
            var1 = false;
        }
    }
    if (field_4659 === undefined || field_4659 === null) {
        const var4: unknown = field_4640.getFile(Js5Archive.JS5_SPRITES, field_4653, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var4 !== null && var4 !== undefined) {
            field_4659 = RAWDecoder.loadSprite(var4 as Packet);
            field_4660 = new (
                Texture2D as (new (arg0: typeof field_4639, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => Texture2D) &
                    typeof Texture2D
            )(field_4639, field_4659.getWidth(), field_4659.getHeight(), field_4659.getRGBA(), false);
            field_4660.method_617();
        } else {
            var1 = false;
        }
    }
    if (field_4661 === undefined || field_4661 === null) {
        field_4661 = field_4641.method_765(field_4654);
        if (field_4661 === null) {
            var1 = false;
        }
    }
    return var1;
};
