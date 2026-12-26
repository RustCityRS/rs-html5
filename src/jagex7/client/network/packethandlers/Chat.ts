import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { UserDetails } from '../../login/UserDetails';
import type { class_85 } from '../../../unidentified/class_85';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatCrownType } from '../../../game/shared/framework/chat/ChatCrownType';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';

// 855 obf: bootstrap.bip.b
let field_6291: {
    // 855 obf: bootstrap._cow
    field_3646: typeof class_85;
    // 855 obf: bootstrap._cmw
    field_1583: {
        method_1150: (arg0: unknown) => {
            method_1166: () => unknown;
            method_3077: (arg0: string, arg1: number, arg2: number) => void;
            method_1339: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: unknown
        ) => { method_1144: (arg0: Packet) => string } | { method_1144: (arg0: Packet) => unknown };
    };

    // 855 obf: bootstrap._cka
    method_1149: () => UserDetails;

    // 855 obf: bootstrap._ckj
    method_2481: () => { method_2484: () => boolean };
    // 855 obf: bootstrap._cmj
    field_2749: { method_2462: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
    // 855 obf: bootstrap._cmb
    field_3647: typeof ClanManager;
    // 855 obf: bootstrap._cmd
    field_3648: { method_3615: () => { getDisplayName: () => unknown } };
};
// 855 obf: bootstrap.bip.c
const field_6292 = 32768;
// 855 obf: bootstrap.bip.e
const field_6293 = 32767;

// 855 obf: bootstrap.bip.g
// 855 obf: bootstrap.bip
export class Chat {
    private constructor() {}

    // 855 obf: bootstrap.bip._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cow
        field_3646: typeof class_85;
        // 855 obf: bootstrap._cmw
        field_1583: {
            method_1150: (arg0: unknown) => {
                method_1166: () => unknown;
                method_3077: (arg0: string, arg1: number, arg2: number) => void;
                method_1339: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_1144: (arg0: { method_142: unknown; g1: unknown }) => string }
                | { method_1144: (arg0: { method_661: unknown; method_142: unknown }) => unknown }
                | { method_1144: (arg0: { g1: unknown; method_661: unknown; method_142: unknown; g3: unknown }) => unknown }
                | { method_1144: (arg0: { method_661: unknown; method_142: unknown; g3: unknown; g1: unknown }) => unknown };
        };

        // 855 obf: bootstrap._cka
        method_1149: () => UserDetails;

        // 855 obf: bootstrap._ckj
        method_2481: () => { method_2484: () => boolean };
        // 855 obf: bootstrap._cmj
        field_2749: { method_2462: (arg0: unknown) => unknown };
        // 855 obf: bootstrap._clw
        field_3325: typeof ChatHistory;
        // 855 obf: bootstrap._cny
        field_1578: typeof RS2ClientConsole;
        // 855 obf: bootstrap._cmb
        field_3647: typeof ClanManager;
        // 855 obf: bootstrap._cmd
        field_3648: { method_3615: () => { getDisplayName: () => unknown } };
    }): void {
        field_6291 = arg0;
    }
}

// 855 obf: bootstrap.zs._fnh._bdo
ServerProt.field_1521.handler = (arg0, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.method_142();
    const var2 = field_6291.field_1583.method_1150(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_142();
    const var4 = (var3 & field_6292) !== 0;
    const var5 = ChatCrownType.getByID(arg0.g1());
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_6293;
        var7 = arg0.method_142();
        const var8 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_1144(arg0) as string;
    } else {
        var6 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    }
    if (var5!.field_3070) {
        const var9 = field_6291.method_1149();
        if (var9 !== undefined && ((var9.method_2490() && !var9.method_2491()) || field_6291.method_2481().method_2484())) {
            return;
        }
        if (field_6291.field_2749.method_2462(var2.method_1166())) {
            return;
        }
    }
    var2.method_3077(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_3069) {
        var10 = var4 ? ChatType.field_2709 : ChatType.field_2700;
    } else {
        var10 = var4 ? ChatType.field_2709 : ChatType.field_2701;
    }
    if (var5!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var10,
            0,
            StringTools.method_1521(var5!.field_3068).concat(var2.method_1339(true)),
            StringTools.method_1521(var5!.field_3068).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    } else {
        field_6291.field_3325.addChat(
            var10,
            0,
            var2.method_1339(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    }
};

// 855 obf: bootstrap.zs._ffq._bdo
ServerProt.field_2504.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_652();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_661();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_661();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_661();
    if (var1 === ChatType.field_2732) {
        field_6291.field_1578.method_3613(var6);
    } else if (var1 === ChatType.field_2731) {
        field_6291.field_1578.method_3614(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_6291.field_2749.method_2462(var5)) {
                return;
            }
        }
        field_6291.field_3325.addChat(var1, var2, var4, var5, var4, var6);
    }
};

// 855 obf: bootstrap.zs._fgm._bdo
ServerProt.field_2519.handler = (arg0: Packet, arg1): void => {
    field_6291.field_3325.method_2432(arg0.method_679());
    field_6291.field_3325.method_2430(arg0.method_678());
};
// 855 obf: bootstrap.bip.h
const field_6295 = 100;
// 855 obf: bootstrap.bip.d
let field_6296 = 0;
// 855 obf: bootstrap.bip.a
const field_6297: number[] = [];

// 855 obf: bootstrap.zs._fgl._bdo
ServerProt.field_1517.handler = (arg0: Packet, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_661();
    }
    const var4 = arg0.method_142();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_6297.length; var8++) {
        if (field_6297[var8] === var7) {
            return;
        }
    }
    if (var6!.field_3070) {
        const var9 = field_6291.method_1149();
        if (var9 !== undefined && ((var9.method_2490() && !var9.method_2491()) || field_6291.method_2481().method_2484())) {
            return;
        }
        if (field_6291.field_2749.method_2462(var3)) {
            return;
        }
    }
    field_6297[field_6296] = var7;
    field_6296 = (field_6296 + 1) % field_6295;
    const var10 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    const var11 = var6!.field_3069 ? ChatType.field_2706 : ChatType.field_2702;
    if (var6!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var11,
            0,
            StringTools.method_1521(var6!.field_3068).concat(var2),
            StringTools.method_1521(var6!.field_3068).concat(var3),
            var2,
            var10,
            var6
        );
    } else {
        field_6291.field_3325.addChat(var11, 0, var2, var3, var2, var10, var6);
    }
};

// 855 obf: bootstrap.zs._fhm._bdo
ServerProt.field_2534.handler = (arg0, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.method_661();
    const var2 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    field_6291.field_3325.addChat(ChatType.field_2705, 0, var1, var1, var1, var2);
};

// 855 obf: bootstrap.zs._fhp._bdo
ServerProt.field_2536.handler = (arg0: Packet, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_661();
    }
    const var4 = arg0.method_661();
    const var5 = arg0.method_142();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_6297.length; var9++) {
        if (field_6297[var9] === var8) {
            return;
        }
    }
    if (var7!.field_3070) {
        const var10 = field_6291.method_1149();
        if (var10 !== undefined && ((var10.method_2490() && !var10.method_2491()) || field_6291.method_2481().method_2484())) {
            return;
        }
        if (field_6291.field_2749.method_2462(var3)) {
            return;
        }
    }
    field_6297[field_6296] = var8;
    field_6296 = (field_6296 + 1) % field_6295;
    const var11 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    if (var7!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            ChatType.field_2707,
            0,
            StringTools.method_1521(var7!.field_3068).concat(var2),
            StringTools.method_1521(var7!.field_3068).concat(var3),
            var2,
            var11,
            var7,
            var4
        );
    } else {
        field_6291.field_3325.addChat(ChatType.field_2707, 0, var2, var3, var2, var11, var7, var4);
    }
};

// 855 obf: bootstrap.zs._fhr._bdo
ServerProt.field_2537.handler = (arg0: Packet, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    const var3 = arg0.method_142();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_6291.field_3647.method_3512() : field_6291.field_3647.method_3516();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6297.length; var8++) {
        if (field_6297[var8] === var6) {
            return;
        }
    }
    if (var5!.field_3070) {
        const var9 = field_6291.method_1149();
        if (var9 !== undefined && ((var9.method_2490() && !var9.method_2491()) || field_6291.method_2481().method_2484())) {
            return;
        }
        if (field_6291.field_2749.method_2462(var2)) {
            return;
        }
    }
    field_6297[field_6296] = var6;
    field_6296 = (field_6296 + 1) % field_6295;
    const var10 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    const var11 = var1 ? ChatType.field_2723 : ChatType.field_2726;
    if (var5!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var11,
            0,
            StringTools.method_1521(var5!.field_3068).concat(var2),
            StringTools.method_1521(var5!.field_3068).concat(var2),
            var2,
            var10,
            var5,
            var7.method_2424()
        );
    } else {
        field_6291.field_3325.addChat(var11, 0, var2, var2, var2, var10, var5, var7.method_2424());
    }
};

// 855 obf: bootstrap.zs._fhs._bdo
ServerProt.field_2538.handler = (arg0, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_142();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_6291.field_3647.method_3512() : field_6291.field_3647.method_3516();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_6297.length; var6++) {
        if (field_6297[var6] === var4) {
            return;
        }
    }
    field_6297[field_6296] = var4;
    field_6296 = (field_6296 + 1) % field_6295;
    const var7 = field_6291.field_3646.method_3612(arg0);
    const var8 = var1 ? ChatType.field_2725 : ChatType.field_2728;
    field_6291.field_3325.addChat(var8, 0, '', '', '', var7, undefined, var5.method_2424());
};

// 855 obf: bootstrap.zs._fpu._bdo
ServerProt.field_2667.handler = (arg0: Packet, arg1) => {
    if (!field_6291.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.method_661();
    const var2 = arg0.method_142();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = var2 * Math.pow(2, 24) + var3;
    const var6 = arg0.g1() === 1;
    const var7 = field_6291.field_3648.method_3615();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6297.length; var8++) {
        if (field_6297[var8] === var5) {
            return;
        }
    }
    if (var4!.field_3070) {
        const var9 = field_6291.method_1149();
        if (var9 !== undefined && ((var9.method_2490() && !var9.method_2491()) || field_6291.method_2481().method_2484())) {
            return;
        }
        if (field_6291.field_2749.method_2462(var1)) {
            return;
        }
    }
    field_6297[field_6296] = var5;
    field_6296 = (field_6296 + 1) % field_6295;
    const var10 = FontRenderer.method_1195(field_6291.field_3646.method_3612(arg0));
    const var11 = var6 ? ChatType.field_2713 : ChatType.field_2715;
    if (var4!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var11,
            0,
            StringTools.method_1521(var4!.field_3068).concat(var1),
            StringTools.method_1521(var4!.field_3068).concat(var1),
            var1,
            var10,
            var4,
            var7.getDisplayName()
        );
    } else {
        field_6291.field_3325.addChat(var11, 0, var1, var1, var1, var10, var4, var7.getDisplayName());
    }
};

// 855 obf: bootstrap.zs._fin._bdo
ServerProt.field_2552.handler = (arg0, arg1) => {
    const var1 = arg0.method_661();
    const var2 = arg0.method_142();
    const var3 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_1144(arg0);
    field_6291.field_3325.addChat(ChatType.field_2711, 0, var1, var1, var1, var4, undefined, undefined, var2);
};

// 855 obf: bootstrap.zs._fio._bdo
ServerProt.field_1501.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_661();
    }
    const var4 = arg0.method_142();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = arg0.method_142();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_6297.length; var9++) {
        if (field_6297[var9] === var8) {
            return;
        }
    }
    if (var6!.field_3070 && field_6291.field_2749.method_2462(var3)) {
        return;
    }
    const var10 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var7);
    if (var10 === null) {
        return true;
    }
    field_6297[field_6296] = var8;
    field_6296 = (field_6296 + 1) % field_6295;
    const var11 = var10.method_1144(arg0);
    if (var6!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            ChatType.field_2710,
            0,
            StringTools.method_1521(var6!.field_3068).concat(var2),
            StringTools.method_1521(var6!.field_3068).concat(var3),
            var2,
            var11,
            var6,
            undefined,
            var7
        );
    } else {
        field_6291.field_3325.addChat(ChatType.field_2710, 0, var2, var3, var2, var11, var6, undefined, var7);
    }
};

// 855 obf: bootstrap.zs._fiq._bdo
ServerProt.field_2553.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_661();
    }
    const var4 = arg0.method_661();
    const var5 = arg0.method_142();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = arg0.method_142();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_6297.length; var10++) {
        if (field_6297[var10] === var9) {
            return;
        }
    }
    if (var7!.field_3070 && field_6291.field_2749.method_2462(var3)) {
        return;
    }
    const var11 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var8);
    if (var11 === null) {
        return true;
    }
    field_6297[field_6296] = var9;
    field_6296 = (field_6296 + 1) % field_6295;
    const var12 = var11.method_1144(arg0);
    if (var7!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            ChatType.field_2712,
            0,
            StringTools.method_1521(var7!.field_3068).concat(var2),
            StringTools.method_1521(var7!.field_3068).concat(var3),
            var2,
            var12,
            var7,
            var4,
            var8
        );
    } else {
        field_6291.field_3325.addChat(ChatType.field_2712, 0, var2, var3, var2, var12, var7, var4, var8);
    }
};

// 855 obf: bootstrap.zs._fir._bdo
ServerProt.field_2554.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_661();
    const var3 = arg0.method_142();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = arg0.method_142();
    const var7 = var1 ? field_6291.field_3647.method_3512() : field_6291.field_3647.method_3516();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_6297.length; var9++) {
        if (field_6297[var9] === var8) {
            return;
        }
    }
    if (var5!.field_3070 && field_6291.field_2749.method_2462(var2)) {
        return;
    }
    const var10 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var6);
    if (var10 === null) {
        return true;
    }
    field_6297[field_6296] = var8;
    field_6296 = (field_6296 + 1) % field_6295;
    const var11 = var10.method_1144(arg0);
    const var12 = var1 ? ChatType.field_2724 : ChatType.field_2727;
    const var13 = var7.method_2424();
    if (var5!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var12,
            0,
            StringTools.method_1521(var5!.field_3068).concat(var2),
            StringTools.method_1521(var5!.field_3068).concat(var2),
            var2,
            var11,
            var5,
            var13,
            var6
        );
    } else {
        field_6291.field_3325.addChat(var12, 0, var2, var2, var2, var11, var5, var13, var6);
    }
};

// 855 obf: bootstrap.zs._fpv._bdo
ServerProt.field_2668.handler = (arg0, arg1) => {
    const var1 = arg0.method_661();
    const var2 = arg0.method_142();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = arg0.g1() === 1;
    const var6 = arg0.method_142();
    const var7 = field_6291.field_3648.method_3615();
    if (var7 === undefined) {
        return;
    }
    const var8 = var2 * Math.pow(2, 24) + var3;
    for (let var9 = 0; var9 < field_6297.length; var9++) {
        if (field_6297[var9] === var8) {
            return;
        }
    }
    if (var4!.field_3070 && field_6291.field_2749.method_2462(var1)) {
        return;
    }
    const var10 = field_6291.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var6);
    if (var10 === null) {
        return true;
    }
    field_6297[field_6296] = var8;
    field_6296 = (field_6296 + 1) % field_6295;
    const var11 = var10.method_1144(arg0);
    const var12 = var5 ? ChatType.field_2714 : ChatType.field_2716;
    if (var4!.field_3068 !== -1) {
        field_6291.field_3325.addChat(
            var12,
            0,
            StringTools.method_1521(var4!.field_3068).concat(var1),
            StringTools.method_1521(var4!.field_3068).concat(var1),
            var1,
            var11,
            var4,
            var7.getDisplayName(),
            var6
        );
    } else {
        field_6291.field_3325.addChat(var12, 0, var1, var1, var1, var11, var4, var7.getDisplayName(), var6);
    }
};
