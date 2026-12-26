import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { class_118 } from '../../../unidentified/class_118';
import type { class_97 } from '../../../unidentified/class_97';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_139 } from '../../../unidentified/class_139';
import { class_12 } from '../../../unidentified/class_12';

// 789 obf: bootstrap.sh.e
let field_6906: {
    // 789 obf: bootstrap._cor
    field_4136: typeof class_97;
    // 789 obf: bootstrap._cms
    field_1663: {
        method_1629: (arg0: unknown) => {
            method_1716: () => unknown;
            method_1815: (arg0: string, arg1: number, arg2: number) => void;
            method_1720: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (arg0: number, arg1: unknown) => { method_931: (arg0: Packet) => string } | { method_931: (arg0: Packet) => unknown };
    };

    // 789 obf: bootstrap._ckb
    method_1784: () => class_118;

    // 789 obf: bootstrap._ckg
    method_2755: () => { method_2199: () => boolean };
    // 789 obf: bootstrap._cmd
    field_1815: { method_3861: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
    // 789 obf: bootstrap._clx
    field_2514: typeof ClanManager;
};
// 789 obf: bootstrap.sh.b
const field_6907 = 32768;
// 789 obf: bootstrap.sh.d
const field_6908 = 32767;

// 789 obf: bootstrap.sh.f
// 789 obf: bootstrap.sh
export class Chat_ {
    private constructor() {}

    // 789 obf: bootstrap.sh._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cor
        field_4136: typeof class_97;
        // 789 obf: bootstrap._cms
        field_1663: {
            method_1629: (arg0: unknown) => {
                method_1716: () => unknown;
                method_1815: (arg0: string, arg1: number, arg2: number) => void;
                method_1720: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_931: (arg0: { method_46: unknown; g1: unknown }) => string }
                | { method_931: (arg0: { method_305: unknown; method_46: unknown }) => unknown }
                | { method_931: (arg0: { g1: unknown; method_305: unknown; method_46: unknown; g3: unknown }) => unknown };
        };

        // 789 obf: bootstrap._ckb
        method_1784: () => class_118;

        // 789 obf: bootstrap._ckg
        method_2755: () => { method_2199: () => boolean };
        // 789 obf: bootstrap._cmd
        field_1815: { method_3861: (arg0: unknown) => unknown };
        // 789 obf: bootstrap._clt
        field_1816: typeof ChatHistory;
        // 789 obf: bootstrap._cnw
        field_3249: typeof RS2ClientConsole;
        // 789 obf: bootstrap._clx
        field_2514: typeof ClanManager;
    }): void {
        field_6906 = arg0;
    }
}

// 789 obf: bootstrap.ia._fmz._bdk
class_139.field_2339.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.method_46();
    const var2 = field_6906.field_1663.method_1629(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_46();
    const var4 = (var3 & field_6907) !== 0;
    const var5 = class_12.getByID(arg0.g1());
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_6908;
        var7 = arg0.method_46();
        const var8 = field_6906.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_931(arg0) as string;
    } else {
        var6 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    }
    if (var5!.field_4174) {
        const var9 = field_6906.method_1784();
        if (var9 !== undefined && ((var9.method_2148() && !var9.method_2154()) || field_6906.method_2755().method_2199())) {
            return;
        }
        if (field_6906.field_1815.method_3861(var2.method_1716())) {
            return;
        }
    }
    var2.method_1815(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_4173) {
        var10 = var4 ? ChatType.field_1768 : ChatType.field_1760;
    } else {
        var10 = var4 ? ChatType.field_1768 : ChatType.field_1747;
    }
    if (var5!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            var10,
            0,
            StringTools.method_1144(var5!.field_4172).concat(var2.method_1720(true)),
            StringTools.method_1144(var5!.field_4172).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    } else {
        field_6906.field_1816.method_1830(
            var10,
            0,
            var2.method_1720(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    }
};

// 789 obf: bootstrap.ia._ffl._bdk
class_139.field_2540.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_296();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_305();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_305();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_305();
    if (var1 === ChatType.field_1787) {
        field_6906.field_3249.method_3843(var6);
    } else if (var1 === ChatType.field_1786) {
        field_6906.field_3249.method_3844(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_6906.field_1815.method_3861(var5)) {
                return;
            }
        }
        field_6906.field_1816.method_1830(var1, var2, var4, var5, var4, var6);
    }
};

// 789 obf: bootstrap.ia._fgl._bdk
class_139.field_2556.method_2309 = (arg0: Packet, arg1): void => {
    field_6906.field_1816.method_3727(arg0.method_322());
    field_6906.field_1816.method_3725(arg0.method_322());
};
// 789 obf: bootstrap.sh.h
const field_6910 = 100;
// 789 obf: bootstrap.sh.c
let field_6911 = 0;
// 789 obf: bootstrap.sh.a
const field_6912: number[] = [];

// 789 obf: bootstrap.ia._fgj._bdk
class_139.field_2335.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_305();
    }
    const var4 = arg0.method_46();
    const var5 = arg0.g3();
    const var6 = class_12.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_6912.length; var8++) {
        if (field_6912[var8] === var7) {
            return;
        }
    }
    if (var6!.field_4174) {
        const var9 = field_6906.method_1784();
        if (var9 !== undefined && ((var9.method_2148() && !var9.method_2154()) || field_6906.method_2755().method_2199())) {
            return;
        }
        if (field_6906.field_1815.method_3861(var3)) {
            return;
        }
    }
    field_6912[field_6911] = var7;
    field_6911 = (field_6911 + 1) % field_6910;
    const var10 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    const var11 = var6!.field_4173 ? ChatType.field_1765 : ChatType.field_1761;
    if (var6!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            var11,
            0,
            StringTools.method_1144(var6!.field_4172).concat(var2),
            StringTools.method_1144(var6!.field_4172).concat(var3),
            var2,
            var10
        );
    } else {
        field_6906.field_1816.method_1830(var11, 0, var2, var3, var2, var10);
    }
};

// 789 obf: bootstrap.ia._fhj._bdk
class_139.field_2571.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.method_305();
    const var2 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    field_6906.field_1816.method_1830(ChatType.field_1764, 0, var1, var1, var1, var2);
};

// 789 obf: bootstrap.ia._fhm._bdk
class_139.field_2573.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_305();
    }
    const var4 = arg0.method_305();
    const var5 = arg0.method_46();
    const var6 = arg0.g3();
    const var7 = class_12.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_6912.length; var9++) {
        if (field_6912[var9] === var8) {
            return;
        }
    }
    if (var7!.field_4174) {
        const var10 = field_6906.method_1784();
        if (var10 !== undefined && ((var10.method_2148() && !var10.method_2154()) || field_6906.method_2755().method_2199())) {
            return;
        }
        if (field_6906.field_1815.method_3861(var3)) {
            return;
        }
    }
    field_6912[field_6911] = var8;
    field_6911 = (field_6911 + 1) % field_6910;
    const var11 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    if (var7!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            ChatType.field_1766,
            0,
            StringTools.method_1144(var7!.field_4172).concat(var2),
            StringTools.method_1144(var7!.field_4172).concat(var3),
            var2,
            var11,
            var4
        );
    } else {
        field_6906.field_1816.method_1830(ChatType.field_1766, 0, var2, var3, var2, var11, var4);
    }
};

// 789 obf: bootstrap.ia._fho._bdk
class_139.field_2574.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    const var3 = arg0.method_46();
    const var4 = arg0.g3();
    const var5 = class_12.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_6906.field_2514.method_2364() : field_6906.field_2514.method_2368();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6912.length; var8++) {
        if (field_6912[var8] === var6) {
            return;
        }
    }
    if (var5!.field_4174) {
        const var9 = field_6906.method_1784();
        if (var9 !== undefined && ((var9.method_2148() && !var9.method_2154()) || field_6906.method_2755().method_2199())) {
            return;
        }
        if (field_6906.field_1815.method_3861(var2)) {
            return;
        }
    }
    field_6912[field_6911] = var6;
    field_6911 = (field_6911 + 1) % field_6910;
    const var10 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    const var11 = var1 ? ChatType.field_1780 : ChatType.field_1783;
    if (var5!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            var11,
            0,
            StringTools.method_1144(var5!.field_4172).concat(var2),
            StringTools.method_1144(var5!.field_4172).concat(var2),
            var2,
            var10,
            var7.method_2328()
        );
    } else {
        field_6906.field_1816.method_1830(var11, 0, var2, var2, var2, var10, var7.method_2328());
    }
};

// 789 obf: bootstrap.ia._fhp._bdk
class_139.field_2575.method_2309 = (arg0, arg1) => {
    if (!field_6906.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_46();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_6906.field_2514.method_2364() : field_6906.field_2514.method_2368();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_6912.length; var6++) {
        if (field_6912[var6] === var4) {
            return;
        }
    }
    field_6912[field_6911] = var4;
    field_6911 = (field_6911 + 1) % field_6910;
    const var7 = FontRenderer.method_831(field_6906.field_4136.method_3898(arg0));
    const var8 = var1 ? ChatType.field_1782 : ChatType.field_1785;
    field_6906.field_1816.method_1830(var8, 0, '', '', '', var7, var5.method_2328());
};

// 789 obf: bootstrap.ia._fin._bdk
class_139.field_2589.method_2309 = (arg0, arg1) => {
    const var1 = arg0.method_305();
    const var2 = arg0.method_46();
    const var3 = field_6906.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_931(arg0);
    field_6906.field_1816.method_1830(ChatType.field_1770, 0, var1, var1, var1, var4, undefined, var2);
};

// 789 obf: bootstrap.ia._fip._bdk
class_139.field_2319.method_2309 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_305();
    }
    const var4 = arg0.method_46();
    const var5 = arg0.g3();
    const var6 = class_12.getByID(arg0.g1());
    const var7 = arg0.method_46();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_6912.length; var9++) {
        if (field_6912[var9] === var8) {
            return;
        }
    }
    if (var6!.field_4174 && field_6906.field_1815.method_3861(var3)) {
        return;
    }
    const var10 = field_6906.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var7);
    if (var10 === null) {
        return true;
    }
    field_6912[field_6911] = var8;
    field_6911 = (field_6911 + 1) % field_6910;
    const var11 = var10.method_931(arg0);
    if (var6!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            ChatType.field_1769,
            0,
            StringTools.method_1144(var6!.field_4172).concat(var2),
            StringTools.method_1144(var6!.field_4172).concat(var3),
            var2,
            var11,
            undefined,
            var7
        );
    } else {
        field_6906.field_1816.method_1830(ChatType.field_1769, 0, var2, var3, var2, var11, undefined, var7);
    }
};

// 789 obf: bootstrap.ia._fiq._bdk
class_139.field_2590.method_2309 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_305();
    }
    const var4 = arg0.method_305();
    const var5 = arg0.method_46();
    const var6 = arg0.g3();
    const var7 = class_12.getByID(arg0.g1());
    const var8 = arg0.method_46();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_6912.length; var10++) {
        if (field_6912[var10] === var9) {
            return;
        }
    }
    if (var7!.field_4174 && field_6906.field_1815.method_3861(var3)) {
        return;
    }
    const var11 = field_6906.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var8);
    if (var11 === null) {
        return true;
    }
    field_6912[field_6911] = var9;
    field_6911 = (field_6911 + 1) % field_6910;
    const var12 = var11.method_931(arg0);
    if (var7!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            ChatType.field_1771,
            0,
            StringTools.method_1144(var7!.field_4172).concat(var2),
            StringTools.method_1144(var7!.field_4172).concat(var3),
            var2,
            var12,
            var4,
            var8
        );
    } else {
        field_6906.field_1816.method_1830(ChatType.field_1771, 0, var2, var3, var2, var12, var4, var8);
    }
};

// 789 obf: bootstrap.ia._fir._bdk
class_139.field_2591.method_2309 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_305();
    const var3 = arg0.method_46();
    const var4 = arg0.g3();
    const var5 = class_12.getByID(arg0.g1());
    const var6 = arg0.method_46();
    const var7 = var1 ? field_6906.field_2514.method_2364() : field_6906.field_2514.method_2368();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_6912.length; var9++) {
        if (field_6912[var9] === var8) {
            return;
        }
    }
    if (var5!.field_4174 && field_6906.field_1815.method_3861(var2)) {
        return;
    }
    const var10 = field_6906.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var6);
    if (var10 === null) {
        return true;
    }
    field_6912[field_6911] = var8;
    field_6911 = (field_6911 + 1) % field_6910;
    const var11 = var10.method_931(arg0);
    const var12 = var1 ? ChatType.field_1781 : ChatType.field_1784;
    const var13 = var7.method_2328();
    if (var5!.field_4172 !== -1) {
        field_6906.field_1816.method_1830(
            var12,
            0,
            StringTools.method_1144(var5!.field_4172).concat(var2),
            StringTools.method_1144(var5!.field_4172).concat(var2),
            var2,
            var11,
            var13,
            var6
        );
    } else {
        field_6906.field_1816.method_1830(var12, 0, var2, var2, var2, var11, var13, var6);
    }
};
