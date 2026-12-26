import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { UserDetails } from '../../login/UserDetails';
import type { class_8 } from '../../../unidentified/class_8';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatCrownType } from '../../../game/shared/framework/chat/ChatCrownType';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';

// 854 obf: bootstrap.bvs.a
let field_5843: {
    // 854 obf: bootstrap._cpp
    field_2898: typeof class_8;
    // 854 obf: bootstrap._cns
    field_2342: {
        method_2315: (arg0: unknown) => {
            method_2331: () => unknown;
            method_2332: (arg0: string, arg1: number, arg2: number) => void;
            method_2333: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: unknown
        ) => { method_1339: (arg0: Packet) => string } | { method_1339: (arg0: Packet) => unknown };
    };

    // 854 obf: bootstrap._ckq
    method_2311: () => UserDetails;

    // 854 obf: bootstrap._ckz
    method_2336: () => { method_2337: () => boolean };
    // 854 obf: bootstrap._cnh
    field_2899: { method_2338: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
    // 854 obf: bootstrap._cmw
    field_2902: typeof ClanManager;
    // 854 obf: bootstrap._cna
    field_2903: { method_2343: () => { getDisplayName: () => unknown } };
};
// 854 obf: bootstrap.bvs.c
const field_5844 = 32768;
// 854 obf: bootstrap.bvs.e
const field_5845 = 32767;

// 854 obf: bootstrap.bvs.g
// 854 obf: bootstrap.bvs
export class Chat {
    private constructor() {}

    // 854 obf: bootstrap.bvs._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cpp
        field_2898: typeof class_8;
        // 854 obf: bootstrap._cns
        field_2342: {
            method_2315: (arg0: unknown) => {
                method_2331: () => unknown;
                method_2332: (arg0: string, arg1: number, arg2: number) => void;
                method_2333: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_1339: (arg0: { method_112: unknown; g1: unknown }) => string }
                | { method_1339: (arg0: { method_111: unknown; method_112: unknown }) => unknown }
                | { method_1339: (arg0: { g1: unknown; method_111: unknown; method_112: unknown; g3: unknown }) => unknown }
                | { method_1339: (arg0: { method_111: unknown; method_112: unknown; g3: unknown; g1: unknown }) => unknown };
        };

        // 854 obf: bootstrap._ckq
        method_2311: () => UserDetails;

        // 854 obf: bootstrap._ckz
        method_2336: () => { method_2337: () => boolean };
        // 854 obf: bootstrap._cnh
        field_2899: { method_2338: (arg0: unknown) => unknown };
        // 854 obf: bootstrap._cmr
        field_2900: typeof ChatHistory;
        // 854 obf: bootstrap._cow
        field_2901: typeof RS2ClientConsole;
        // 854 obf: bootstrap._cmw
        field_2902: typeof ClanManager;
        // 854 obf: bootstrap._cna
        field_2903: { method_2343: () => { getDisplayName: () => unknown } };
    }): void {
        field_5843 = arg0;
    }
}

// 854 obf: bootstrap.vu._fnn._bds
ServerProt.field_2522.handler = (arg0, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.method_112();
    const var2 = field_5843.field_2342.method_2315(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_112();
    const var4 = (var3 & field_5844) !== 0;
    const var5 = ChatCrownType.getByID(arg0.g1());
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_5845;
        var7 = arg0.method_112();
        const var8 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_1339(arg0) as string;
    } else {
        var6 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    }
    if (var5!.field_2851) {
        const var9 = field_5843.method_2311();
        if (var9 !== undefined && ((var9.method_2334() && !var9.method_2335()) || field_5843.method_2336().method_2337())) {
            return;
        }
        if (field_5843.field_2899.method_2338(var2.method_2331())) {
            return;
        }
    }
    var2.method_2332(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_2850) {
        var10 = var4 ? ChatType.field_2873 : ChatType.field_2864;
    } else {
        var10 = var4 ? ChatType.field_2873 : ChatType.field_2865;
    }
    if (var5!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var10,
            0,
            StringTools.method_998(var5!.field_2849).concat(var2.method_2333(true)),
            StringTools.method_998(var5!.field_2849).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    } else {
        field_5843.field_2900.addChat(
            var10,
            0,
            var2.method_2333(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    }
};

// 854 obf: bootstrap.vu._fgi._bds
ServerProt.field_2394.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_167();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_111();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_111();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_111();
    if (var1 === ChatType.field_2896) {
        field_5843.field_2901.method_2339(var6);
    } else if (var1 === ChatType.field_2895) {
        field_5843.field_2901.method_2340(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_5843.field_2899.method_2338(var5)) {
                return;
            }
        }
        field_5843.field_2900.addChat(var1, var2, var4, var5, var4, var6);
    }
};

// 854 obf: bootstrap.vu._fhg._bds
ServerProt.field_2410.handler = (arg0: Packet, arg1): void => {
    field_5843.field_2900.setPublicChatFilter(arg0.g1());
    field_5843.field_2900.setTradeChatFilter(arg0.method_191());
};
// 854 obf: bootstrap.bvs.i
const field_5847 = 100;
// 854 obf: bootstrap.bvs.d
let field_5848 = 0;
// 854 obf: bootstrap.bvs.b
const field_5849: number[] = [];

// 854 obf: bootstrap.vu._fhe._bds
ServerProt.field_2409.handler = (arg0: Packet, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_111();
    }
    const var4 = arg0.method_112();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_5849.length; var8++) {
        if (field_5849[var8] === var7) {
            return;
        }
    }
    if (var6!.field_2851) {
        const var9 = field_5843.method_2311();
        if (var9 !== undefined && ((var9.method_2334() && !var9.method_2335()) || field_5843.method_2336().method_2337())) {
            return;
        }
        if (field_5843.field_2899.method_2338(var3)) {
            return;
        }
    }
    field_5849[field_5848] = var7;
    field_5848 = (field_5848 + 1) % field_5847;
    const var10 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    const var11 = var6!.field_2850 ? ChatType.field_2870 : ChatType.field_2866;
    if (var6!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var11,
            0,
            StringTools.method_998(var6!.field_2849).concat(var2),
            StringTools.method_998(var6!.field_2849).concat(var3),
            var2,
            var10,
            var6
        );
    } else {
        field_5843.field_2900.addChat(var11, 0, var2, var3, var2, var10, var6);
    }
};

// 854 obf: bootstrap.vu._fie._bds
ServerProt.field_2425.handler = (arg0, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.method_111();
    const var2 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    field_5843.field_2900.addChat(ChatType.field_2869, 0, var1, var1, var1, var2);
};

// 854 obf: bootstrap.vu._fii._bds
ServerProt.field_2427.handler = (arg0: Packet, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_111();
    }
    const var4 = arg0.method_111();
    const var5 = arg0.method_112();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_5849.length; var9++) {
        if (field_5849[var9] === var8) {
            return;
        }
    }
    if (var7!.field_2851) {
        const var10 = field_5843.method_2311();
        if (var10 !== undefined && ((var10.method_2334() && !var10.method_2335()) || field_5843.method_2336().method_2337())) {
            return;
        }
        if (field_5843.field_2899.method_2338(var3)) {
            return;
        }
    }
    field_5849[field_5848] = var8;
    field_5848 = (field_5848 + 1) % field_5847;
    const var11 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    if (var7!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            ChatType.field_2871,
            0,
            StringTools.method_998(var7!.field_2849).concat(var2),
            StringTools.method_998(var7!.field_2849).concat(var3),
            var2,
            var11,
            var7,
            var4
        );
    } else {
        field_5843.field_2900.addChat(ChatType.field_2871, 0, var2, var3, var2, var11, var7, var4);
    }
};

// 854 obf: bootstrap.vu._fij._bds
ServerProt.field_2428.handler = (arg0: Packet, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    const var3 = arg0.method_112();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_5843.field_2902.method_2341() : field_5843.field_2902.method_2342();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_5849.length; var8++) {
        if (field_5849[var8] === var6) {
            return;
        }
    }
    if (var5!.field_2851) {
        const var9 = field_5843.method_2311();
        if (var9 !== undefined && ((var9.method_2334() && !var9.method_2335()) || field_5843.method_2336().method_2337())) {
            return;
        }
        if (field_5843.field_2899.method_2338(var2)) {
            return;
        }
    }
    field_5849[field_5848] = var6;
    field_5848 = (field_5848 + 1) % field_5847;
    const var10 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    const var11 = var1 ? ChatType.field_2887 : ChatType.field_2890;
    if (var5!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var11,
            0,
            StringTools.method_998(var5!.field_2849).concat(var2),
            StringTools.method_998(var5!.field_2849).concat(var2),
            var2,
            var10,
            var5,
            var7.method_2344()
        );
    } else {
        field_5843.field_2900.addChat(var11, 0, var2, var2, var2, var10, var5, var7.method_2344());
    }
};

// 854 obf: bootstrap.vu._fil._bds
ServerProt.field_2429.handler = (arg0, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_112();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_5843.field_2902.method_2341() : field_5843.field_2902.method_2342();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_5849.length; var6++) {
        if (field_5849[var6] === var4) {
            return;
        }
    }
    field_5849[field_5848] = var4;
    field_5848 = (field_5848 + 1) % field_5847;
    const var7 = field_5843.field_2898.method_2330(arg0);
    const var8 = var1 ? ChatType.field_2889 : ChatType.field_2892;
    field_5843.field_2900.addChat(var8, 0, '', '', '', var7, undefined, var5.method_2344());
};

// 854 obf: bootstrap.vu._fqe._bds
ServerProt.field_2561.handler = (arg0: Packet, arg1) => {
    if (!field_5843.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.method_111();
    const var2 = arg0.method_112();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = var2 * Math.pow(2, 24) + var3;
    const var6 = arg0.g1() === 1;
    const var7 = field_5843.field_2903.method_2343();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_5849.length; var8++) {
        if (field_5849[var8] === var5) {
            return;
        }
    }
    if (var4!.field_2851) {
        const var9 = field_5843.method_2311();
        if (var9 !== undefined && ((var9.method_2334() && !var9.method_2335()) || field_5843.method_2336().method_2337())) {
            return;
        }
        if (field_5843.field_2899.method_2338(var1)) {
            return;
        }
    }
    field_5849[field_5848] = var5;
    field_5848 = (field_5848 + 1) % field_5847;
    const var10 = FontRenderer.method_1333(field_5843.field_2898.method_2330(arg0));
    const var11 = var6 ? ChatType.field_2877 : ChatType.field_2879;
    if (var4!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var11,
            0,
            StringTools.method_998(var4!.field_2849).concat(var1),
            StringTools.method_998(var4!.field_2849).concat(var1),
            var1,
            var10,
            var4,
            var7.getDisplayName()
        );
    } else {
        field_5843.field_2900.addChat(var11, 0, var1, var1, var1, var10, var4, var7.getDisplayName());
    }
};

// 854 obf: bootstrap.vu._fjg._bds
ServerProt.field_2443.handler = (arg0, arg1) => {
    const var1 = arg0.method_111();
    const var2 = arg0.method_112();
    const var3 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_1339(arg0);
    field_5843.field_2900.addChat(ChatType.field_2875, 0, var1, var1, var1, var4, undefined, undefined, var2);
};

// 854 obf: bootstrap.vu._fji._bds
ServerProt.field_2444.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_111();
    }
    const var4 = arg0.method_112();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = arg0.method_112();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_5849.length; var9++) {
        if (field_5849[var9] === var8) {
            return;
        }
    }
    if (var6!.field_2851 && field_5843.field_2899.method_2338(var3)) {
        return;
    }
    const var10 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var7);
    if (var10 === null) {
        return true;
    }
    field_5849[field_5848] = var8;
    field_5848 = (field_5848 + 1) % field_5847;
    const var11 = var10.method_1339(arg0);
    if (var6!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            ChatType.field_2874,
            0,
            StringTools.method_998(var6!.field_2849).concat(var2),
            StringTools.method_998(var6!.field_2849).concat(var3),
            var2,
            var11,
            var6,
            undefined,
            var7
        );
    } else {
        field_5843.field_2900.addChat(ChatType.field_2874, 0, var2, var3, var2, var11, var6, undefined, var7);
    }
};

// 854 obf: bootstrap.vu._fjj._bds
ServerProt.field_2445.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_111();
    }
    const var4 = arg0.method_111();
    const var5 = arg0.method_112();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = arg0.method_112();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_5849.length; var10++) {
        if (field_5849[var10] === var9) {
            return;
        }
    }
    if (var7!.field_2851 && field_5843.field_2899.method_2338(var3)) {
        return;
    }
    const var11 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var8);
    if (var11 === null) {
        return true;
    }
    field_5849[field_5848] = var9;
    field_5848 = (field_5848 + 1) % field_5847;
    const var12 = var11.method_1339(arg0);
    if (var7!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            ChatType.field_2876,
            0,
            StringTools.method_998(var7!.field_2849).concat(var2),
            StringTools.method_998(var7!.field_2849).concat(var3),
            var2,
            var12,
            var7,
            var4,
            var8
        );
    } else {
        field_5843.field_2900.addChat(ChatType.field_2876, 0, var2, var3, var2, var12, var7, var4, var8);
    }
};

// 854 obf: bootstrap.vu._fjk._bds
ServerProt.field_2446.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_111();
    const var3 = arg0.method_112();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = arg0.method_112();
    const var7 = var1 ? field_5843.field_2902.method_2341() : field_5843.field_2902.method_2342();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_5849.length; var9++) {
        if (field_5849[var9] === var8) {
            return;
        }
    }
    if (var5!.field_2851 && field_5843.field_2899.method_2338(var2)) {
        return;
    }
    const var10 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var6);
    if (var10 === null) {
        return true;
    }
    field_5849[field_5848] = var8;
    field_5848 = (field_5848 + 1) % field_5847;
    const var11 = var10.method_1339(arg0);
    const var12 = var1 ? ChatType.field_2888 : ChatType.field_2891;
    const var13 = var7.method_2344();
    if (var5!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var12,
            0,
            StringTools.method_998(var5!.field_2849).concat(var2),
            StringTools.method_998(var5!.field_2849).concat(var2),
            var2,
            var11,
            var5,
            var13,
            var6
        );
    } else {
        field_5843.field_2900.addChat(var12, 0, var2, var2, var2, var11, var5, var13, var6);
    }
};

// 854 obf: bootstrap.vu._fqf._bds
ServerProt.field_2562.handler = (arg0, arg1) => {
    const var1 = arg0.method_111();
    const var2 = arg0.method_112();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = arg0.g1() === 1;
    const var6 = arg0.method_112();
    const var7 = field_5843.field_2903.method_2343();
    if (var7 === undefined) {
        return;
    }
    const var8 = var2 * Math.pow(2, 24) + var3;
    for (let var9 = 0; var9 < field_5849.length; var9++) {
        if (field_5849[var9] === var8) {
            return;
        }
    }
    if (var4!.field_2851 && field_5843.field_2899.method_2338(var1)) {
        return;
    }
    const var10 = field_5843.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var6);
    if (var10 === null) {
        return true;
    }
    field_5849[field_5848] = var8;
    field_5848 = (field_5848 + 1) % field_5847;
    const var11 = var10.method_1339(arg0);
    const var12 = var5 ? ChatType.field_2878 : ChatType.field_2880;
    if (var4!.field_2849 !== -1) {
        field_5843.field_2900.addChat(
            var12,
            0,
            StringTools.method_998(var4!.field_2849).concat(var1),
            StringTools.method_998(var4!.field_2849).concat(var1),
            var1,
            var11,
            var4,
            var7.getDisplayName(),
            var6
        );
    } else {
        field_5843.field_2900.addChat(var12, 0, var1, var1, var1, var11, var4, var7.getDisplayName(), var6);
    }
};
