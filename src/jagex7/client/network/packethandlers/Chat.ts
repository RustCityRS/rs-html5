import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { class_61 } from '../../../unidentified/class_61';
import type { class_64 } from '../../../unidentified/class_64';
import type { class_96 } from '../../../unidentified/class_96';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.cv.a
let field_6068: {
    // 780 obf: bootstrap._cns
    field_3509: typeof class_96;
    // 780 obf: bootstrap._cmm
    field_1460: {
        method_1481: (arg0: unknown) => {
            method_3077: (arg0: string, arg1: number, arg2: number) => void;
            method_2995: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (arg0: number, arg1: unknown) => { method_773: (arg0: Packet) => string } | { method_773: (arg0: Packet) => unknown };
    };
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
    // 780 obf: bootstrap._cmc
    field_3137: { method_3412: (arg0: string) => unknown };

    // 780 obf: bootstrap._cjq
    method_1523: () => class_64;

    // 780 obf: bootstrap._cju
    method_3169: () => { method_3170: () => boolean };
    // 780 obf: bootstrap._clv
    field_3669: typeof class_61;
};
// 780 obf: bootstrap.cv.c
const field_6069 = 32768;
// 780 obf: bootstrap.cv.f
const field_6070 = 32767;

// 780 obf: bootstrap.cv.g
// 780 obf: bootstrap.cv
export class Chat_ {
    private constructor() {}

    // 780 obf: bootstrap.cv._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cns
        field_3509: typeof class_96;
        // 780 obf: bootstrap._cmm
        field_1460: {
            method_1481: (arg0: unknown) => {
                method_3077: (arg0: string, arg1: number, arg2: number) => void;
                method_2995: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_773: (arg0: { method_69: unknown; g1: unknown }) => string }
                | { method_773: (arg0: { method_315: unknown; method_69: unknown }) => unknown }
                | { method_773: (arg0: { g1: unknown; method_315: unknown; method_69: unknown; g3: unknown }) => unknown };
        };
        // 780 obf: bootstrap._clq
        field_3136: typeof ChatHistory;
        // 780 obf: bootstrap._cnl
        field_3123: typeof RS2ClientConsole;
        // 780 obf: bootstrap._cmc
        field_3137: { method_3412: (arg0: string) => unknown };

        // 780 obf: bootstrap._cjq
        method_1523: () => class_64;

        // 780 obf: bootstrap._cju
        method_3169: () => { method_3170: () => boolean };
        // 780 obf: bootstrap._clv
        field_3669: typeof class_61;
    }): void {
        field_6068 = arg0;
    }
}

// 780 obf: bootstrap.blh._fkr._beb
class_50.field_1652.method_1526 = (arg0, arg1) => {
    if (!field_6068.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.method_69();
    const var2 = field_6068.field_1460.method_1481(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_69();
    const var4 = (var3 & field_6069) !== 0;
    const var5 = arg0.g1();
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_6070;
        var7 = arg0.method_69();
        const var8 = field_6068.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_773(arg0) as string;
    } else {
        var6 = FontRenderer.method_250(field_6068.field_3509.method_1562(arg0));
    }
    var2.method_3077(var6.trim(), var3 >> 8, var3 & 255);
    if (var5 === 0) {
        field_6068.field_3136.method_3149(
            var4 ? ChatType.field_3489 : ChatType.field_3481,
            0,
            var2.method_2995(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    } else {
        field_6068.field_3136.method_3149(
            var4 ? ChatType.field_3489 : ChatType.field_3480,
            0,
            StringTools_.method_482(var5 - 1).concat(var2.method_2995(true)),
            StringTools_.method_482(var5 - 1).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    }
};

// 780 obf: bootstrap.blh._fdl._beb
class_50.field_1538.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_306();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_315();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_315();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_315();
    if (var1 === ChatType.field_3508) {
        field_6068.field_3123.method_3165(var6);
    } else if (var1 === ChatType.field_3507) {
        field_6068.field_3123.method_3166(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_6068.field_3137.method_3412(var5)) {
                return;
            }
        }
        field_6068.field_3136.method_3149(var1, var2, var4, var5, var4, var6);
    }
};

// 780 obf: bootstrap.blh._fel._beb
class_50.field_1555.method_1526 = (arg0: Packet, arg1): void => {
    field_6068.field_3136.method_3152(arg0.method_331());
    field_6068.field_3136.method_3153(arg0.method_331());
};
// 780 obf: bootstrap.cv.e
const field_6072 = 100;
// 780 obf: bootstrap.cv.d
let field_6073 = 0;
// 780 obf: bootstrap.cv.b
const field_6074: number[] = [];

// 780 obf: bootstrap.blh._fek._beb
class_50.field_1554.method_1526 = (arg0, arg1) => {
    if (!field_6068.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_315();
    }
    const var4 = arg0.method_69();
    const var5 = arg0.g3();
    const var6 = arg0.g1();
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_6074.length; var8++) {
        if (field_6074[var8] === var7) {
            return;
        }
    }
    if (var6 <= 1) {
        const var9 = field_6068.method_1523();
        if (var9 !== undefined && ((var9.method_3146() && !var9.method_3147()) || field_6068.method_3169().method_3170())) {
            return;
        }
        if (field_6068.field_3137.method_3412(var3)) {
            return;
        }
    }
    field_6074[field_6073] = var7;
    field_6073 = (field_6073 + 1) % field_6072;
    const var10 = FontRenderer.method_250(field_6068.field_3509.method_1562(arg0));
    if (var6 === 0) {
        field_6068.field_3136.method_3149(ChatType.field_3482, 0, var2, var3, var2, var10);
    } else {
        field_6068.field_3136.method_3149(
            ChatType.field_3486,
            0,
            StringTools_.method_482(var6 - 1).concat(var2),
            StringTools_.method_482(var6 - 1).concat(var3),
            var2,
            var10
        );
    }
};

// 780 obf: bootstrap.blh._ffh._beb
class_50.field_1570.method_1526 = (arg0, arg1) => {
    if (!field_6068.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.method_315();
    const var2 = FontRenderer.method_250(field_6068.field_3509.method_1562(arg0));
    field_6068.field_3136.method_3149(ChatType.field_3485, 0, var1, var1, var1, var2);
};

// 780 obf: bootstrap.blh._ffl._beb
class_50.field_1572.method_1526 = (arg0, arg1) => {
    if (!field_6068.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_315();
    }
    const var4 = arg0.method_315();
    const var5 = arg0.method_69();
    const var6 = arg0.g3();
    const var7 = arg0.g1();
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_6074.length; var9++) {
        if (field_6074[var9] === var8) {
            return;
        }
    }
    if (var7 <= 1) {
        const var10 = field_6068.method_1523();
        if (var10 !== undefined && ((var10.method_3146() && !var10.method_3147()) || field_6068.method_3169().method_3170())) {
            return;
        }
        if (field_6068.field_3137.method_3412(var3)) {
            return;
        }
    }
    field_6074[field_6073] = var8;
    field_6073 = (field_6073 + 1) % field_6072;
    const var11 = FontRenderer.method_250(field_6068.field_3509.method_1562(arg0));
    if (var7 === 0) {
        field_6068.field_3136.method_3149(ChatType.field_3487, 0, var2, var3, var2, var11, var4);
    } else {
        field_6068.field_3136.method_3149(
            ChatType.field_3487,
            0,
            StringTools_.method_482(var7 - 1).concat(var2),
            StringTools_.method_482(var7 - 1).concat(var3),
            var2,
            var11,
            var4
        );
    }
};

// 780 obf: bootstrap.blh._ffn._beb
class_50.field_1573.method_1526 = (arg0, arg1) => {
    if (!field_6068.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    const var3 = arg0.method_69();
    const var4 = arg0.g3();
    const var5 = arg0.g1();
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_6068.field_3669.method_3413() : field_6068.field_3669.method_3414();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6074.length; var8++) {
        if (field_6074[var8] === var6) {
            return;
        }
    }
    if (var5 <= 1) {
        const var9 = field_6068.method_1523();
        if (var9 !== undefined && ((var9.method_3146() && !var9.method_3147()) || field_6068.method_3169().method_3170())) {
            return;
        }
        if (field_6068.field_3137.method_3412(var2)) {
            return;
        }
    }
    field_6074[field_6073] = var6;
    field_6073 = (field_6073 + 1) % field_6072;
    const var10 = FontRenderer.method_250(field_6068.field_3509.method_1562(arg0));
    const var11 = var1 ? ChatType.field_3501 : ChatType.field_3504;
    if (var5 === 0) {
        field_6068.field_3136.method_3149(var11, 0, var2, var2, var2, var10, var7.method_2813());
    } else {
        field_6068.field_3136.method_3149(
            var11,
            0,
            StringTools_.method_482(var5 - 1).concat(var2),
            StringTools_.method_482(var5 - 1).concat(var2),
            var2,
            var10,
            var7.method_2813()
        );
    }
};

// 780 obf: bootstrap.blh._fgi._beb
class_50.field_1587.method_1526 = (arg0, arg1) => {
    const var1 = arg0.method_315();
    const var2 = arg0.method_69();
    const var3 = field_6068.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_773(arg0);
    field_6068.field_3136.method_3149(ChatType.field_3491, 0, var1, var1, var1, var4, undefined, var2);
};

// 780 obf: bootstrap.blh._fgj._beb
class_50.field_1588.method_1526 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_315();
    }
    const var4 = arg0.method_69();
    const var5 = arg0.g3();
    const var6 = arg0.g1();
    const var7 = arg0.method_69();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_6074.length; var9++) {
        if (field_6074[var9] === var8) {
            return;
        }
    }
    if (var6 <= 1 && field_6068.field_3137.method_3412(var3)) {
        return;
    }
    const var10 = field_6068.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var7);
    if (var10 === null) {
        return true;
    }
    field_6074[field_6073] = var8;
    field_6073 = (field_6073 + 1) % field_6072;
    const var11 = var10.method_773(arg0);
    if (var6 === 0) {
        field_6068.field_3136.method_3149(ChatType.field_3490, 0, var2, var3, var2, var11, undefined, var7);
    } else {
        field_6068.field_3136.method_3149(
            ChatType.field_3490,
            0,
            StringTools_.method_482(var6 - 1).concat(var2),
            StringTools_.method_482(var6 - 1).concat(var3),
            var2,
            var11,
            undefined,
            var7
        );
    }
};

// 780 obf: bootstrap.blh._fgk._beb
class_50.field_1589.method_1526 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_315();
    }
    const var4 = arg0.method_315();
    const var5 = arg0.method_69();
    const var6 = arg0.g3();
    const var7 = arg0.g1();
    const var8 = arg0.method_69();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_6074.length; var10++) {
        if (field_6074[var10] === var9) {
            return;
        }
    }
    if (var7 <= 1 && field_6068.field_3137.method_3412(var3)) {
        return;
    }
    const var11 = field_6068.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var8);
    if (var11 === null) {
        return true;
    }
    field_6074[field_6073] = var9;
    field_6073 = (field_6073 + 1) % field_6072;
    const var12 = var11.method_773(arg0);
    if (var7 === 0) {
        field_6068.field_3136.method_3149(ChatType.field_3492, 0, var2, var3, var2, var12, var4, var8);
    } else {
        field_6068.field_3136.method_3149(
            ChatType.field_3492,
            0,
            StringTools_.method_482(var7 - 1).concat(var2),
            StringTools_.method_482(var7 - 1).concat(var3),
            var2,
            var12,
            var4,
            var8
        );
    }
};

// 780 obf: bootstrap.blh._fgm._beb
class_50.field_1590.method_1526 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_315();
    const var3 = arg0.method_69();
    const var4 = arg0.g3();
    const var5 = arg0.g1();
    const var6 = arg0.method_69();
    const var7 = var1 ? field_6068.field_3669.method_3413() : field_6068.field_3669.method_3414();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_6074.length; var9++) {
        if (field_6074[var9] === var8) {
            return;
        }
    }
    if (var5 <= 1 && field_6068.field_3137.method_3412(var2)) {
        return;
    }
    const var10 = field_6068.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var6);
    if (var10 === null) {
        return true;
    }
    field_6074[field_6073] = var8;
    field_6073 = (field_6073 + 1) % field_6072;
    const var11 = var10.method_773(arg0);
    const var12 = var1 ? ChatType.field_3502 : ChatType.field_3505;
    const var13 = var7.method_2813();
    if (var5 === 0) {
        field_6068.field_3136.method_3149(var12, 0, var2, var2, var2, var11, var13, var6);
    } else {
        field_6068.field_3136.method_3149(
            var12,
            0,
            StringTools_.method_482(var5 - 1).concat(var2),
            StringTools_.method_482(var5 - 1).concat(var2),
            var2,
            var11,
            var13,
            var6
        );
    }
};
