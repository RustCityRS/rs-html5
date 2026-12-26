import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { class_1 } from '../../../unidentified/class_1';
import type { class_103 } from '../../../unidentified/class_103';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.byb.e
let field_6472: {
    // 783 obf: bootstrap._cnf
    field_3692: typeof class_103;
    // 783 obf: bootstrap._clx
    field_2702: {
        method_1748: (arg0: unknown) => {
            method_2485: (arg0: string, arg1: number, arg2: number) => void;
            method_2381: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: unknown
        ) => { method_1151: (arg0: Packet) => string } | { method_1151: (arg0: Packet) => unknown };
    };
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
    // 783 obf: bootstrap._cln
    field_2998: { method_3715: (arg0: string) => unknown };

    // 783 obf: bootstrap._cjd
    method_1744: () => class_1;

    // 783 obf: bootstrap._cji
    method_2649: () => { method_2707: () => boolean };
    // 783 obf: bootstrap._clh
    field_3226: typeof ClanManager;
};
// 783 obf: bootstrap.byb.b
const field_6473 = 32768;
// 783 obf: bootstrap.byb.d
const field_6474 = 32767;

// 783 obf: bootstrap.byb.f
// 783 obf: bootstrap.byb
export class Chat_ {
    private constructor() {}

    // 783 obf: bootstrap.byb._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cnf
        field_3692: typeof class_103;
        // 783 obf: bootstrap._clx
        field_2702: {
            method_1748: (arg0: unknown) => {
                method_2485: (arg0: string, arg1: number, arg2: number) => void;
                method_2381: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_1151: (arg0: { method_171: unknown; g1: unknown }) => string }
                | { method_1151: (arg0: { method_190: unknown; method_171: unknown }) => unknown }
                | { method_1151: (arg0: { g1: unknown; method_190: unknown; method_171: unknown; g3: unknown }) => unknown };
        };
        // 783 obf: bootstrap._cld
        field_2676: typeof ChatHistory;
        // 783 obf: bootstrap._cmw
        field_3050: typeof RS2ClientConsole;
        // 783 obf: bootstrap._cln
        field_2998: { method_3715: (arg0: string) => unknown };

        // 783 obf: bootstrap._cjd
        method_1744: () => class_1;

        // 783 obf: bootstrap._cji
        method_2649: () => { method_2707: () => boolean };
        // 783 obf: bootstrap._clh
        field_3226: typeof ClanManager;
    }): void {
        field_6472 = arg0;
    }
}

// 783 obf: bootstrap.gn._fks._bdr
class_110.field_2199.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.method_171();
    const var2 = field_6472.field_2702.method_1748(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_171();
    const var4 = (var3 & field_6473) !== 0;
    const var5 = arg0.g1();
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_6474;
        var7 = arg0.method_171();
        const var8 = field_6472.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_1151(arg0) as string;
    } else {
        var6 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    }
    var2.method_2485(var6.trim(), var3 >> 8, var3 & 255);
    if (var5 === 0) {
        field_6472.field_2676.method_2498(
            var4 ? ChatType.field_2900 : ChatType.field_2874,
            0,
            var2.method_2381(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    } else {
        field_6472.field_2676.method_2498(
            var4 ? ChatType.field_2900 : ChatType.field_2892,
            0,
            StringTools.method_418(var5 - 1).concat(var2.method_2381(true)),
            StringTools.method_418(var5 - 1).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    }
};

// 783 obf: bootstrap.gn._fdp._bdr
class_110.field_2070.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_473();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_190();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_190();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_190();
    if (var1 === ChatType.field_2919) {
        field_6472.field_3050.method_2261(var6);
    } else if (var1 === ChatType.field_2918) {
        field_6472.field_3050.method_2260(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_6472.field_2998.method_3715(var5)) {
                return;
            }
        }
        field_6472.field_2676.method_2498(var1, var2, var4, var5, var4, var6);
    }
};

// 783 obf: bootstrap.gn._fer._bdr
class_110.field_2087.method_1925 = (arg0, arg1): void => {
    field_6472.field_2676.method_3463(arg0.g1());
    field_6472.field_2676.method_3462(arg0.g1());
};
// 783 obf: bootstrap.byb.g
const field_6476 = 100;
// 783 obf: bootstrap.byb.c
let field_6477 = 0;
// 783 obf: bootstrap.byb.a
const field_6478: number[] = [];

// 783 obf: bootstrap.gn._fep._bdr
class_110.field_2086.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_190();
    }
    const var4 = arg0.method_171();
    const var5 = arg0.g3();
    const var6 = arg0.g1();
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_6478.length; var8++) {
        if (field_6478[var8] === var7) {
            return;
        }
    }
    if (var6 <= 1) {
        const var9 = field_6472.method_1744();
        if (var9 !== undefined && ((var9.method_2755() && !var9.method_2760()) || field_6472.method_2649().method_2707())) {
            return;
        }
        if (field_6472.field_2998.method_3715(var3)) {
            return;
        }
    }
    field_6478[field_6477] = var7;
    field_6477 = (field_6477 + 1) % field_6476;
    const var10 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    if (var6 === 0) {
        field_6472.field_2676.method_2498(ChatType.field_2893, 0, var2, var3, var2, var10);
    } else {
        field_6472.field_2676.method_2498(
            ChatType.field_2897,
            0,
            StringTools.method_418(var6 - 1).concat(var2),
            StringTools.method_418(var6 - 1).concat(var3),
            var2,
            var10
        );
    }
};

// 783 obf: bootstrap.gn._ffm._bdr
class_110.field_2102.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.method_190();
    const var2 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    field_6472.field_2676.method_2498(ChatType.field_2896, 0, var1, var1, var1, var2);
};

// 783 obf: bootstrap.gn._ffo._bdr
class_110.field_2104.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_190();
    }
    const var4 = arg0.method_190();
    const var5 = arg0.method_171();
    const var6 = arg0.g3();
    const var7 = arg0.g1();
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_6478.length; var9++) {
        if (field_6478[var9] === var8) {
            return;
        }
    }
    if (var7 <= 1) {
        const var10 = field_6472.method_1744();
        if (var10 !== undefined && ((var10.method_2755() && !var10.method_2760()) || field_6472.method_2649().method_2707())) {
            return;
        }
        if (field_6472.field_2998.method_3715(var3)) {
            return;
        }
    }
    field_6478[field_6477] = var8;
    field_6477 = (field_6477 + 1) % field_6476;
    const var11 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    if (var7 === 0) {
        field_6472.field_2676.method_2498(ChatType.field_2898, 0, var2, var3, var2, var11, var4);
    } else {
        field_6472.field_2676.method_2498(
            ChatType.field_2898,
            0,
            StringTools.method_418(var7 - 1).concat(var2),
            StringTools.method_418(var7 - 1).concat(var3),
            var2,
            var11,
            var4
        );
    }
};

// 783 obf: bootstrap.gn._ffq._bdr
class_110.field_2105.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    const var3 = arg0.method_171();
    const var4 = arg0.g3();
    const var5 = arg0.g1();
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_6472.field_3226.method_2943() : field_6472.field_3226.method_2944();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6478.length; var8++) {
        if (field_6478[var8] === var6) {
            return;
        }
    }
    if (var5 <= 1) {
        const var9 = field_6472.method_1744();
        if (var9 !== undefined && ((var9.method_2755() && !var9.method_2760()) || field_6472.method_2649().method_2707())) {
            return;
        }
        if (field_6472.field_2998.method_3715(var2)) {
            return;
        }
    }
    field_6478[field_6477] = var6;
    field_6477 = (field_6477 + 1) % field_6476;
    const var10 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    const var11 = var1 ? ChatType.field_2912 : ChatType.field_2915;
    if (var5 === 0) {
        field_6472.field_2676.method_2498(var11, 0, var2, var2, var2, var10, var7.method_2916());
    } else {
        field_6472.field_2676.method_2498(
            var11,
            0,
            StringTools.method_418(var5 - 1).concat(var2),
            StringTools.method_418(var5 - 1).concat(var2),
            var2,
            var10,
            var7.method_2916()
        );
    }
};

// 783 obf: bootstrap.gn._ffs._bdr
class_110.field_2106.method_1925 = (arg0, arg1) => {
    if (!field_6472.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_171();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_6472.field_3226.method_2943() : field_6472.field_3226.method_2944();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_6478.length; var6++) {
        if (field_6478[var6] === var4) {
            return;
        }
    }
    field_6478[field_6477] = var4;
    field_6477 = (field_6477 + 1) % field_6476;
    const var7 = FontRenderer.method_791(field_6472.field_3692.method_3791(arg0));
    const var8 = var1 ? ChatType.field_2914 : ChatType.field_2917;
    field_6472.field_2676.method_2498(var8, 0, '', '', '', var7, var5.method_2916());
};

// 783 obf: bootstrap.gn._fgo._bdr
class_110.field_2120.method_1925 = (arg0, arg1) => {
    const var1 = arg0.method_190();
    const var2 = arg0.method_171();
    const var3 = field_6472.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_1151(arg0);
    field_6472.field_2676.method_2498(ChatType.field_2902, 0, var1, var1, var1, var4, undefined, var2);
};

// 783 obf: bootstrap.gn._fgp._bdr
class_110.field_2121.method_1925 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_190();
    }
    const var4 = arg0.method_171();
    const var5 = arg0.g3();
    const var6 = arg0.g1();
    const var7 = arg0.method_171();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_6478.length; var9++) {
        if (field_6478[var9] === var8) {
            return;
        }
    }
    if (var6 <= 1 && field_6472.field_2998.method_3715(var3)) {
        return;
    }
    const var10 = field_6472.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var7);
    if (var10 === null) {
        return true;
    }
    field_6478[field_6477] = var8;
    field_6477 = (field_6477 + 1) % field_6476;
    const var11 = var10.method_1151(arg0);
    if (var6 === 0) {
        field_6472.field_2676.method_2498(ChatType.field_2901, 0, var2, var3, var2, var11, undefined, var7);
    } else {
        field_6472.field_2676.method_2498(
            ChatType.field_2901,
            0,
            StringTools.method_418(var6 - 1).concat(var2),
            StringTools.method_418(var6 - 1).concat(var3),
            var2,
            var11,
            undefined,
            var7
        );
    }
};

// 783 obf: bootstrap.gn._fgr._bdr
class_110.field_2122.method_1925 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_190();
    }
    const var4 = arg0.method_190();
    const var5 = arg0.method_171();
    const var6 = arg0.g3();
    const var7 = arg0.g1();
    const var8 = arg0.method_171();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_6478.length; var10++) {
        if (field_6478[var10] === var9) {
            return;
        }
    }
    if (var7 <= 1 && field_6472.field_2998.method_3715(var3)) {
        return;
    }
    const var11 = field_6472.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var8);
    if (var11 === null) {
        return true;
    }
    field_6478[field_6477] = var9;
    field_6477 = (field_6477 + 1) % field_6476;
    const var12 = var11.method_1151(arg0);
    if (var7 === 0) {
        field_6472.field_2676.method_2498(ChatType.field_2903, 0, var2, var3, var2, var12, var4, var8);
    } else {
        field_6472.field_2676.method_2498(
            ChatType.field_2903,
            0,
            StringTools.method_418(var7 - 1).concat(var2),
            StringTools.method_418(var7 - 1).concat(var3),
            var2,
            var12,
            var4,
            var8
        );
    }
};

// 783 obf: bootstrap.gn._fgt._bdr
class_110.field_2123.method_1925 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_190();
    const var3 = arg0.method_171();
    const var4 = arg0.g3();
    const var5 = arg0.g1();
    const var6 = arg0.method_171();
    const var7 = var1 ? field_6472.field_3226.method_2943() : field_6472.field_3226.method_2944();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_6478.length; var9++) {
        if (field_6478[var9] === var8) {
            return;
        }
    }
    if (var5 <= 1 && field_6472.field_2998.method_3715(var2)) {
        return;
    }
    const var10 = field_6472.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var6);
    if (var10 === null) {
        return true;
    }
    field_6478[field_6477] = var8;
    field_6477 = (field_6477 + 1) % field_6476;
    const var11 = var10.method_1151(arg0);
    const var12 = var1 ? ChatType.field_2913 : ChatType.field_2916;
    const var13 = var7.method_2916();
    if (var5 === 0) {
        field_6472.field_2676.method_2498(var12, 0, var2, var2, var2, var11, var13, var6);
    } else {
        field_6472.field_2676.method_2498(
            var12,
            0,
            StringTools.method_418(var5 - 1).concat(var2),
            StringTools.method_418(var5 - 1).concat(var2),
            var2,
            var11,
            var13,
            var6
        );
    }
};
