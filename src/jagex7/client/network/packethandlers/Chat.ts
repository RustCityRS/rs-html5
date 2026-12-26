import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { class_48 } from '../../../unidentified/class_48';
import type { class_133 } from '../../../unidentified/class_133';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatCrownType } from '../../../game/shared/framework/chat/ChatCrownType';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';

// 831 obf: bootstrap.bfw.b
let field_7036: {
    // 831 obf: bootstrap._cpz
    field_4238: typeof class_133;
    // 831 obf: bootstrap._cnv
    field_2178: {
        method_1690: (arg0: unknown) => {
            method_1742: () => unknown;
            method_1860: (arg0: string, arg1: number, arg2: number) => void;
            method_1746: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 831 obf: bootstrap._il
    field_1946: {
        method_1483: (
            arg0: number,
            arg1: unknown
        ) => { method_1409: (arg0: Packet) => string } | { method_1409: (arg0: Packet) => unknown };
    };

    // 831 obf: bootstrap._clb
    method_1810: () => class_48;

    // 831 obf: bootstrap._clh
    method_2711: () => { method_3804: () => boolean };
    // 831 obf: bootstrap._cni
    field_2324: { method_2097: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
    // 831 obf: bootstrap._cmz
    field_4143: typeof ClanManager;
    // 831 obf: bootstrap._cnc
    field_2816: { method_2364: () => { getDisplayName: () => unknown } };
};
// 831 obf: bootstrap.bfw.c
const field_7037 = 32768;
// 831 obf: bootstrap.bfw.g
const field_7038 = 32767;

// 831 obf: bootstrap.bfw.h
// 831 obf: bootstrap.bfw
export class Chat_ {
    private constructor() {}

    // 831 obf: bootstrap.bfw._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cpz
        field_4238: typeof class_133;
        // 831 obf: bootstrap._cnv
        field_2178: {
            method_1690: (arg0: unknown) => {
                method_1742: () => unknown;
                method_1860: (arg0: string, arg1: number, arg2: number) => void;
                method_1746: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_1409: (arg0: { method_226: unknown; g1: unknown }) => string }
                | { method_1409: (arg0: { method_241: unknown; method_226: unknown }) => unknown }
                | { method_1409: (arg0: { g1: unknown; method_241: unknown; method_226: unknown; g3: unknown }) => unknown }
                | { method_1409: (arg0: { method_241: unknown; method_226: unknown; g3: unknown; g1: unknown }) => unknown };
        };

        // 831 obf: bootstrap._clb
        method_1810: () => class_48;

        // 831 obf: bootstrap._clh
        method_2711: () => { method_3804: () => boolean };
        // 831 obf: bootstrap._cni
        field_2324: { method_2097: (arg0: unknown) => unknown };
        // 831 obf: bootstrap._cmv
        field_2325: typeof ChatHistory;
        // 831 obf: bootstrap._cpe
        field_4056: typeof RS2ClientConsole;
        // 831 obf: bootstrap._cmz
        field_4143: typeof ClanManager;
        // 831 obf: bootstrap._cnc
        field_2816: { method_2364: () => { getDisplayName: () => unknown } };
    }): void {
        field_7036 = arg0;
    }
}

// 831 obf: bootstrap.cbl._frc._bel
ServerProt.field_239.handler = (arg0, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.method_226();
    const var2 = field_7036.field_2178.method_1690(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_226();
    const var4 = (var3 & field_7037) !== 0;
    const var5 = ChatCrownType.getByID(arg0.g1());
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_7038;
        var7 = arg0.method_226();
        const var8 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_1409(arg0) as string;
    } else {
        var6 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    }
    if (var5!.field_4120) {
        const var9 = field_7036.method_1810();
        if (var9 !== undefined && ((var9.method_3128() && !var9.method_3134()) || field_7036.method_2711().method_3804())) {
            return;
        }
        if (field_7036.field_2324.method_2097(var2.method_1742())) {
            return;
        }
    }
    var2.method_1860(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_4119) {
        var10 = var4 ? ChatType.field_1582 : ChatType.field_1573;
    } else {
        var10 = var4 ? ChatType.field_1582 : ChatType.field_1574;
    }
    if (var5!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var10,
            0,
            StringTools.method_51(var5!.field_4118).concat(var2.method_1746(true)),
            StringTools.method_51(var5!.field_4118).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    } else {
        field_7036.field_2325.method_1874(
            var10,
            0,
            var2.method_1746(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    }
};

// 831 obf: bootstrap.cbl._fjj._bel
ServerProt.field_109.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_232();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_241();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_241();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_241();
    if (var1 === ChatType.field_1603) {
        field_7036.field_4056.method_3702(var6);
    } else if (var1 === ChatType.field_1602) {
        field_7036.field_4056.method_3701(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_7036.field_2324.method_2097(var5)) {
                return;
            }
        }
        field_7036.field_2325.method_1874(var1, var2, var4, var5, var4, var6);
    }
};

// 831 obf: bootstrap.cbl._fki._bel
ServerProt.field_126.handler = (arg0: Packet, arg1): void => {
    field_7036.field_2325.method_2064(arg0.method_259());
    field_7036.field_2325.method_2066(arg0.method_258());
};
// 831 obf: bootstrap.bfw.e
const field_7040 = 100;
// 831 obf: bootstrap.bfw.d
let field_7041 = 0;
// 831 obf: bootstrap.bfw.a
const field_7042: number[] = [];

// 831 obf: bootstrap.cbl._fkh._bel
ServerProt.field_125.handler = (arg0: Packet, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_241();
    }
    const var4 = arg0.method_226();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_7042.length; var8++) {
        if (field_7042[var8] === var7) {
            return;
        }
    }
    if (var6!.field_4120) {
        const var9 = field_7036.method_1810();
        if (var9 !== undefined && ((var9.method_3128() && !var9.method_3134()) || field_7036.method_2711().method_3804())) {
            return;
        }
        if (field_7036.field_2324.method_2097(var3)) {
            return;
        }
    }
    field_7042[field_7041] = var7;
    field_7041 = (field_7041 + 1) % field_7040;
    const var10 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    const var11 = var6!.field_4119 ? ChatType.field_1579 : ChatType.field_1575;
    if (var6!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var11,
            0,
            StringTools.method_51(var6!.field_4118).concat(var2),
            StringTools.method_51(var6!.field_4118).concat(var3),
            var2,
            var10
        );
    } else {
        field_7036.field_2325.method_1874(var11, 0, var2, var3, var2, var10);
    }
};

// 831 obf: bootstrap.cbl._flf._bel
ServerProt.field_142.handler = (arg0, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.method_241();
    const var2 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    field_7036.field_2325.method_1874(ChatType.field_1578, 0, var1, var1, var1, var2);
};

// 831 obf: bootstrap.cbl._flj._bel
ServerProt.field_144.handler = (arg0: Packet, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_241();
    }
    const var4 = arg0.method_241();
    const var5 = arg0.method_226();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_7042.length; var9++) {
        if (field_7042[var9] === var8) {
            return;
        }
    }
    if (var7!.field_4120) {
        const var10 = field_7036.method_1810();
        if (var10 !== undefined && ((var10.method_3128() && !var10.method_3134()) || field_7036.method_2711().method_3804())) {
            return;
        }
        if (field_7036.field_2324.method_2097(var3)) {
            return;
        }
    }
    field_7042[field_7041] = var8;
    field_7041 = (field_7041 + 1) % field_7040;
    const var11 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    if (var7!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            ChatType.field_1580,
            0,
            StringTools.method_51(var7!.field_4118).concat(var2),
            StringTools.method_51(var7!.field_4118).concat(var3),
            var2,
            var11,
            var4
        );
    } else {
        field_7036.field_2325.method_1874(ChatType.field_1580, 0, var2, var3, var2, var11, var4);
    }
};

// 831 obf: bootstrap.cbl._flk._bel
ServerProt.field_145.handler = (arg0: Packet, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    const var3 = arg0.method_226();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_7036.field_4143.method_2352() : field_7036.field_4143.method_3593();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_7042.length; var8++) {
        if (field_7042[var8] === var6) {
            return;
        }
    }
    if (var5!.field_4120) {
        const var9 = field_7036.method_1810();
        if (var9 !== undefined && ((var9.method_3128() && !var9.method_3134()) || field_7036.method_2711().method_3804())) {
            return;
        }
        if (field_7036.field_2324.method_2097(var2)) {
            return;
        }
    }
    field_7042[field_7041] = var6;
    field_7041 = (field_7041 + 1) % field_7040;
    const var10 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    const var11 = var1 ? ChatType.field_1596 : ChatType.field_1599;
    if (var5!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var11,
            0,
            StringTools.method_51(var5!.field_4118).concat(var2),
            StringTools.method_51(var5!.field_4118).concat(var2),
            var2,
            var10,
            var7.method_2059()
        );
    } else {
        field_7036.field_2325.method_1874(var11, 0, var2, var2, var2, var10, var7.method_2059());
    }
};

// 831 obf: bootstrap.cbl._flm._bel
ServerProt.field_146.handler = (arg0, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_226();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_7036.field_4143.method_2352() : field_7036.field_4143.method_3593();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_7042.length; var6++) {
        if (field_7042[var6] === var4) {
            return;
        }
    }
    field_7042[field_7041] = var4;
    field_7041 = (field_7041 + 1) % field_7040;
    const var7 = field_7036.field_4238.method_4002(arg0);
    const var8 = var1 ? ChatType.field_1598 : ChatType.field_1601;
    field_7036.field_2325.method_1874(var8, 0, '', '', '', var7, var5.method_2059());
};

// 831 obf: bootstrap.cbl._ftj._bel
ServerProt.field_280.handler = (arg0: Packet, arg1) => {
    if (!field_7036.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.method_241();
    const var2 = arg0.method_226();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = var2 * Math.pow(2, 24) + var3;
    const var6 = arg0.g1() === 1;
    const var7 = field_7036.field_2816.method_2364();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_7042.length; var8++) {
        if (field_7042[var8] === var5) {
            return;
        }
    }
    if (var4!.field_4120) {
        const var9 = field_7036.method_1810();
        if (var9 !== undefined && ((var9.method_3128() && !var9.method_3134()) || field_7036.method_2711().method_3804())) {
            return;
        }
        if (field_7036.field_2324.method_2097(var1)) {
            return;
        }
    }
    field_7042[field_7041] = var5;
    field_7041 = (field_7041 + 1) % field_7040;
    const var10 = FontRenderer.method_1403(field_7036.field_4238.method_4002(arg0));
    const var11 = var6 ? ChatType.field_1586 : ChatType.field_1588;
    if (var4!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var11,
            0,
            StringTools.method_51(var4!.field_4118).concat(var1),
            StringTools.method_51(var4!.field_4118).concat(var1),
            var1,
            var10,
            var7.getDisplayName()
        );
    } else {
        field_7036.field_2325.method_1874(var11, 0, var1, var1, var1, var10, var7.getDisplayName());
    }
};

// 831 obf: bootstrap.cbl._fml._bel
ServerProt.field_160.handler = (arg0, arg1) => {
    const var1 = arg0.method_241();
    const var2 = arg0.method_226();
    const var3 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_1409(arg0);
    field_7036.field_2325.method_1874(ChatType.field_1584, 0, var1, var1, var1, var4, undefined, var2);
};

// 831 obf: bootstrap.cbl._fmm._bel
ServerProt.field_161.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_241();
    }
    const var4 = arg0.method_226();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = arg0.method_226();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_7042.length; var9++) {
        if (field_7042[var9] === var8) {
            return;
        }
    }
    if (var6!.field_4120 && field_7036.field_2324.method_2097(var3)) {
        return;
    }
    const var10 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var7);
    if (var10 === null) {
        return true;
    }
    field_7042[field_7041] = var8;
    field_7041 = (field_7041 + 1) % field_7040;
    const var11 = var10.method_1409(arg0);
    if (var6!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            ChatType.field_1583,
            0,
            StringTools.method_51(var6!.field_4118).concat(var2),
            StringTools.method_51(var6!.field_4118).concat(var3),
            var2,
            var11,
            undefined,
            var7
        );
    } else {
        field_7036.field_2325.method_1874(ChatType.field_1583, 0, var2, var3, var2, var11, undefined, var7);
    }
};

// 831 obf: bootstrap.cbl._fmo._bel
ServerProt.field_162.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_241();
    }
    const var4 = arg0.method_241();
    const var5 = arg0.method_226();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = arg0.method_226();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_7042.length; var10++) {
        if (field_7042[var10] === var9) {
            return;
        }
    }
    if (var7!.field_4120 && field_7036.field_2324.method_2097(var3)) {
        return;
    }
    const var11 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var8);
    if (var11 === null) {
        return true;
    }
    field_7042[field_7041] = var9;
    field_7041 = (field_7041 + 1) % field_7040;
    const var12 = var11.method_1409(arg0);
    if (var7!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            ChatType.field_1585,
            0,
            StringTools.method_51(var7!.field_4118).concat(var2),
            StringTools.method_51(var7!.field_4118).concat(var3),
            var2,
            var12,
            var4,
            var8
        );
    } else {
        field_7036.field_2325.method_1874(ChatType.field_1585, 0, var2, var3, var2, var12, var4, var8);
    }
};

// 831 obf: bootstrap.cbl._fmq._bel
ServerProt.field_163.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_241();
    const var3 = arg0.method_226();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = arg0.method_226();
    const var7 = var1 ? field_7036.field_4143.method_2352() : field_7036.field_4143.method_3593();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_7042.length; var9++) {
        if (field_7042[var9] === var8) {
            return;
        }
    }
    if (var5!.field_4120 && field_7036.field_2324.method_2097(var2)) {
        return;
    }
    const var10 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var6);
    if (var10 === null) {
        return true;
    }
    field_7042[field_7041] = var8;
    field_7041 = (field_7041 + 1) % field_7040;
    const var11 = var10.method_1409(arg0);
    const var12 = var1 ? ChatType.field_1597 : ChatType.field_1600;
    const var13 = var7.method_2059();
    if (var5!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var12,
            0,
            StringTools.method_51(var5!.field_4118).concat(var2),
            StringTools.method_51(var5!.field_4118).concat(var2),
            var2,
            var11,
            var13,
            var6
        );
    } else {
        field_7036.field_2325.method_1874(var12, 0, var2, var2, var2, var11, var13, var6);
    }
};

// 831 obf: bootstrap.cbl._ftl._bel
ServerProt.field_281.handler = (arg0, arg1) => {
    const var1 = arg0.method_241();
    const var2 = arg0.method_226();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = arg0.g1() === 1;
    const var6 = arg0.method_226();
    const var7 = field_7036.field_2816.method_2364();
    if (var7 === undefined) {
        return;
    }
    const var8 = var2 * Math.pow(2, 24) + var3;
    for (let var9 = 0; var9 < field_7042.length; var9++) {
        if (field_7042[var9] === var8) {
            return;
        }
    }
    if (var4!.field_4120 && field_7036.field_2324.method_2097(var1)) {
        return;
    }
    const var10 = field_7036.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var6);
    if (var10 === null) {
        return true;
    }
    field_7042[field_7041] = var8;
    field_7041 = (field_7041 + 1) % field_7040;
    const var11 = var10.method_1409(arg0);
    const var12 = var5 ? ChatType.field_1587 : ChatType.field_1589;
    if (var4!.field_4118 !== -1) {
        field_7036.field_2325.method_1874(
            var12,
            0,
            StringTools.method_51(var4!.field_4118).concat(var1),
            StringTools.method_51(var4!.field_4118).concat(var1),
            var1,
            var11,
            var7.getDisplayName(),
            var6
        );
    } else {
        field_7036.field_2325.method_1874(var12, 0, var1, var1, var1, var11, var7.getDisplayName(), var6);
    }
};
