import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { UserDetails } from '../../login/UserDetails';
import type { WordPack } from '../../../game/runetek5/compression/huffman/WordPack';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatCrownType } from '../../../game/shared/framework/chat/ChatCrownType';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';

// 858 obf: bootstrap.bfz.a
let field_4862: {
    // 858 obf: bootstrap._cpz
    wordPack: typeof WordPack;
    // 858 obf: bootstrap._cod
    playerList: {
        getPlayer: (arg0: number) => {
            method_1860: () => unknown;
            method_1963: (arg0: string, arg1: number, arg2: number) => void;
            method_1864: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (arg0: number, arg1: number) => { method_909: (arg0: Packet) => string } | { method_909: (arg0: Packet) => unknown };
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () => UserDetails;

    // 858 obf: bootstrap._clu
    method_2186: () => { isMapQuickchat: () => boolean };
    // 858 obf: bootstrap._cnr
    relationshipManager: { method_1667: (arg0: unknown) => unknown };
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
    // 858 obf: bootstrap._cnj
    clanManager: typeof ClanManager;
    // 858 obf: bootstrap._cnl
    playerGroupManager: { method_2099: () => { getDisplayName: () => unknown } };
};
// 858 obf: bootstrap.bfz.d
const field_4863 = 32768;
// 858 obf: bootstrap.bfz.g
const field_4864 = 32767;

// 858 obf: bootstrap.bfz.h
// 858 obf: bootstrap.bfz
export class Chat_ {
    private constructor() {}

    // 858 obf: bootstrap.bfz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cpz
        wordPack: typeof WordPack;
        // 858 obf: bootstrap._cod
        playerList: {
            getPlayer: (arg0: number) => {
                method_1860: () => unknown;
                method_1963: (arg0: string, arg1: number, arg2: number) => void;
                method_1864: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) =>
                | { method_909: (arg0: { g2: unknown; g1: unknown }) => string }
                | { method_909: (arg0: { gjstr: unknown; g2: unknown }) => unknown }
                | { method_909: (arg0: { g1: unknown; gjstr: unknown; g2: unknown; g3: unknown }) => unknown }
                | { method_909: (arg0: { gjstr: unknown; g2: unknown; g3: unknown; g1: unknown }) => unknown };
        };

        // 858 obf: bootstrap._cll
        getUserDetails: () => UserDetails;

        // 858 obf: bootstrap._clu
        method_2186: () => { isMapQuickchat: () => boolean };
        // 858 obf: bootstrap._cnr
        relationshipManager: { method_1667: (arg0: unknown) => unknown };
        // 858 obf: bootstrap._cnf
        chatHistory: typeof ChatHistory;
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
        // 858 obf: bootstrap._cnj
        clanManager: typeof ClanManager;
        // 858 obf: bootstrap._cnl
        playerGroupManager: { method_2099: () => { getDisplayName: () => unknown } };
    }): void {
        field_4862 = arg0;
    }
}

// 858 obf: bootstrap.bih._fmx._bec
ServerProt.MESSAGE_PUBLIC.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.g2();
    const var2 = field_4862.playerList.getPlayer(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.g2();
    const var4 = (var3 & field_4863) !== 0;
    const var5 = ChatCrownType.getByID(arg0.g1());
    let var6: string;
    let var7: number | undefined;
    if (var4) {
        var3 &= field_4864;
        var7 = arg0.g2();
        const var8 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_909(arg0) as string;
    } else {
        var6 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    }
    if (var5!.field_2264) {
        const var9 = field_4862.getUserDetails();
        if (var9 !== undefined && ((var9.method_1979() && !var9.method_1983()) || field_4862.method_2186().isMapQuickchat())) {
            return;
        }
        if (field_4862.relationshipManager.method_1667(var2.method_1860())) {
            return;
        }
    }
    var2.method_1963(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_2263) {
        var10 = var4 ? ChatType.PUBLICQUICKCHAT : ChatType.MODCHAT;
    } else {
        var10 = var4 ? ChatType.PUBLICQUICKCHAT : ChatType.PUBLICCHAT;
    }
    if (var5!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var10,
            0,
            StringTools.method_951(var5!.field_2262).concat(var2.method_1864(true)),
            StringTools.method_951(var5!.field_2262).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    } else {
        field_4862.chatHistory.addChat(
            var10,
            0,
            var2.method_1864(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            var5,
            undefined,
            var7
        );
    }
};

// 858 obf: bootstrap.bih._ffn._bec
ServerProt.MESSAGE_GAME.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.gSmart1or2();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.gjstr();
        if ((var3 & 2) != 0) {
            var5 = arg0.gjstr();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.gjstr();
    if (var1 === ChatType.CONSOLE) {
        field_4862.console.addMessage(var6);
    } else if (var1 === ChatType.CONSOLEAUTOFILL) {
        field_4862.console.method_2593(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_4862.relationshipManager.method_1667(var5)) {
                return;
            }
        }
        field_4862.chatHistory.addChat(var1, var2, var4, var5, var4, var6);
    }
};

// 858 obf: bootstrap.bih._fgk._bec
ServerProt.CHAT_FILTER_SETTINGS.handler = (arg0: Packet, arg1): void => {
    field_4862.chatHistory.setPublicChatFilter(arg0.g1_alt1());
    field_4862.chatHistory.setTradeChatFilter(arg0.g1_alt2());
};
// 858 obf: bootstrap.bfz.b
const field_4866 = 100;
// 858 obf: bootstrap.bfz.e
let field_4867 = 0;
// 858 obf: bootstrap.bfz.c
const field_4868: number[] = [];

// 858 obf: bootstrap.bih._fgi._bec
ServerProt.MESSAGE_PRIVATE.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    let var3 = var2;
    if (var1) {
        var3 = arg0.gjstr();
    }
    const var4 = arg0.g2();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_4868.length; var8++) {
        if (field_4868[var8] === var7) {
            return;
        }
    }
    if (var6!.field_2264) {
        const var9 = field_4862.getUserDetails();
        if (var9 !== undefined && ((var9.method_1979() && !var9.method_1983()) || field_4862.method_2186().isMapQuickchat())) {
            return;
        }
        if (field_4862.relationshipManager.method_1667(var3)) {
            return;
        }
    }
    field_4868[field_4867] = var7;
    field_4867 = (field_4867 + 1) % field_4866;
    const var10 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    const var11 = var6!.field_2263 ? ChatType.MODPRIVATECHAT : ChatType.PRIVATECHAT;
    if (var6!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var11,
            0,
            StringTools.method_951(var6!.field_2262).concat(var2),
            StringTools.method_951(var6!.field_2262).concat(var3),
            var2,
            var10,
            var6
        );
    } else {
        field_4862.chatHistory.addChat(var11, 0, var2, var3, var2, var10, var6);
    }
};

// 858 obf: bootstrap.bih._fhi._bec
ServerProt.MESSAGE_PRIVATE_ECHO.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.gjstr();
    const var2 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    field_4862.chatHistory.addChat(ChatType.PRIVATECHATOUT, 0, var1, var1, var1, var2);
};

// 858 obf: bootstrap.bih._fhm._bec
ServerProt.MESSAGE_FRIENDCHANNEL.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    let var3 = var2;
    if (var1) {
        var3 = arg0.gjstr();
    }
    const var4 = arg0.gjstr();
    const var5 = arg0.g2();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_4868.length; var9++) {
        if (field_4868[var9] === var8) {
            return;
        }
    }
    if (var7!.field_2264) {
        const var10 = field_4862.getUserDetails();
        if (var10 !== undefined && ((var10.method_1979() && !var10.method_1983()) || field_4862.method_2186().isMapQuickchat())) {
            return;
        }
        if (field_4862.relationshipManager.method_1667(var3)) {
            return;
        }
    }
    field_4868[field_4867] = var8;
    field_4867 = (field_4867 + 1) % field_4866;
    const var11 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    if (var7!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            ChatType.FRIENDSCHAT,
            0,
            StringTools.method_951(var7!.field_2262).concat(var2),
            StringTools.method_951(var7!.field_2262).concat(var3),
            var2,
            var11,
            var7,
            var4
        );
    } else {
        field_4862.chatHistory.addChat(ChatType.FRIENDSCHAT, 0, var2, var3, var2, var11, var7, var4);
    }
};

// 858 obf: bootstrap.bih._fho._bec
ServerProt.MESSAGE_CLANCHANNEL.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    const var3 = arg0.g2();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_4862.clanManager.getAffinedClanChannel() : field_4862.clanManager.getListenedClanChannel();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_4868.length; var8++) {
        if (field_4868[var8] === var6) {
            return;
        }
    }
    if (var5!.field_2264) {
        const var9 = field_4862.getUserDetails();
        if (var9 !== undefined && ((var9.method_1979() && !var9.method_1983()) || field_4862.method_2186().isMapQuickchat())) {
            return;
        }
        if (field_4862.relationshipManager.method_1667(var2)) {
            return;
        }
    }
    field_4868[field_4867] = var6;
    field_4867 = (field_4867 + 1) % field_4866;
    const var10 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    const var11 = var1 ? ChatType.CLANCHAT : ChatType.CLANGUESTCHAT;
    if (var5!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var11,
            0,
            StringTools.method_951(var5!.field_2262).concat(var2),
            StringTools.method_951(var5!.field_2262).concat(var2),
            var2,
            var10,
            var5,
            var7.getClanName()
        );
    } else {
        field_4862.chatHistory.addChat(var11, 0, var2, var2, var2, var10, var5, var7.getClanName());
    }
};

// 858 obf: bootstrap.bih._fhp._bec
ServerProt.MESSAGE_CLANCHANNEL_SYSTEM.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.g2();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_4862.clanManager.getAffinedClanChannel() : field_4862.clanManager.getListenedClanChannel();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_4868.length; var6++) {
        if (field_4868[var6] === var4) {
            return;
        }
    }
    field_4868[field_4867] = var4;
    field_4867 = (field_4867 + 1) % field_4866;
    const var7 = field_4862.wordPack.method_2709(arg0);
    const var8 = var1 ? ChatType.CLANMESSAGE : ChatType.CLANGUESTMESSAGE;
    field_4862.chatHistory.addChat(var8, 0, '', '', '', var7, undefined, var5.getClanName());
};

// 858 obf: bootstrap.bih._fpo._bec
ServerProt.MESSAGE_PLAYER_GROUP.handler = (arg0, arg1) => {
    if (!field_4862.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.gjstr();
    const var2 = arg0.g2();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = var2 * Math.pow(2, 24) + var3;
    const var6 = arg0.g1() === 1;
    const var7 = field_4862.playerGroupManager.method_2099();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_4868.length; var8++) {
        if (field_4868[var8] === var5) {
            return;
        }
    }
    if (var4!.field_2264) {
        const var9 = field_4862.getUserDetails();
        if (var9 !== undefined && ((var9.method_1979() && !var9.method_1983()) || field_4862.method_2186().isMapQuickchat())) {
            return;
        }
        if (field_4862.relationshipManager.method_1667(var1)) {
            return;
        }
    }
    field_4868[field_4867] = var5;
    field_4867 = (field_4867 + 1) % field_4866;
    const var10 = FontRenderer.method_901(field_4862.wordPack.method_2709(arg0));
    const var11 = var6 ? ChatType.GROUPCHAT : ChatType.GROUPGUESTCHAT;
    if (var4!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var11,
            0,
            StringTools.method_951(var4!.field_2262).concat(var1),
            StringTools.method_951(var4!.field_2262).concat(var1),
            var1,
            var10,
            var4,
            var7.getDisplayName()
        );
    } else {
        field_4862.chatHistory.addChat(var11, 0, var1, var1, var1, var10, var4, var7.getDisplayName());
    }
};

// 858 obf: bootstrap.bih._fim._bec
ServerProt.MESSAGE_QUICKCHAT_PRIVATE_ECHO.handler = (arg0, arg1) => {
    const var1 = arg0.gjstr();
    const var2 = arg0.g2();
    const var3 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_909(arg0);
    field_4862.chatHistory.addChat(ChatType.PRIVATEQUICKCHATOUT, 0, var1, var1, var1, var4, undefined, undefined, var2);
};

// 858 obf: bootstrap.bih._fin._bec
ServerProt.MESSAGE_QUICKCHAT_PRIVATE.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    let var3 = var2;
    if (var1) {
        var3 = arg0.gjstr();
    }
    const var4 = arg0.g2();
    const var5 = arg0.g3();
    const var6 = ChatCrownType.getByID(arg0.g1());
    const var7 = arg0.g2();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_4868.length; var9++) {
        if (field_4868[var9] === var8) {
            return;
        }
    }
    if (var6!.field_2264 && field_4862.relationshipManager.method_1667(var3)) {
        return;
    }
    const var10 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var7);
    if (var10 === null) {
        return true;
    }
    field_4868[field_4867] = var8;
    field_4867 = (field_4867 + 1) % field_4866;
    const var11 = var10.method_909(arg0);
    if (var6!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            ChatType.PRIVATEQUICKCHAT,
            0,
            StringTools.method_951(var6!.field_2262).concat(var2),
            StringTools.method_951(var6!.field_2262).concat(var3),
            var2,
            var11,
            var6,
            undefined,
            var7
        );
    } else {
        field_4862.chatHistory.addChat(ChatType.PRIVATEQUICKCHAT, 0, var2, var3, var2, var11, var6, undefined, var7);
    }
};

// 858 obf: bootstrap.bih._fio._bec
ServerProt.MESSAGE_QUICKCHAT_FRIENDCHAT.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    let var3 = var2;
    if (var1) {
        var3 = arg0.gjstr();
    }
    const var4 = arg0.gjstr();
    const var5 = arg0.g2();
    const var6 = arg0.g3();
    const var7 = ChatCrownType.getByID(arg0.g1());
    const var8 = arg0.g2();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_4868.length; var10++) {
        if (field_4868[var10] === var9) {
            return;
        }
    }
    if (var7!.field_2264 && field_4862.relationshipManager.method_1667(var3)) {
        return;
    }
    const var11 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var8);
    if (var11 === null) {
        return true;
    }
    field_4868[field_4867] = var9;
    field_4867 = (field_4867 + 1) % field_4866;
    const var12 = var11.method_909(arg0);
    if (var7!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            ChatType.FRIENDSQUICKCHAT,
            0,
            StringTools.method_951(var7!.field_2262).concat(var2),
            StringTools.method_951(var7!.field_2262).concat(var3),
            var2,
            var12,
            var7,
            var4,
            var8
        );
    } else {
        field_4862.chatHistory.addChat(ChatType.FRIENDSQUICKCHAT, 0, var2, var3, var2, var12, var7, var4, var8);
    }
};

// 858 obf: bootstrap.bih._fip._bec
ServerProt.MESSAGE_QUICKCHAT_CLANCHANNEL.handler = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.gjstr();
    const var3 = arg0.g2();
    const var4 = arg0.g3();
    const var5 = ChatCrownType.getByID(arg0.g1());
    const var6 = arg0.g2();
    const var7 = var1 ? field_4862.clanManager.getAffinedClanChannel() : field_4862.clanManager.getListenedClanChannel();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_4868.length; var9++) {
        if (field_4868[var9] === var8) {
            return;
        }
    }
    if (var5!.field_2264 && field_4862.relationshipManager.method_1667(var2)) {
        return;
    }
    const var10 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var6);
    if (var10 === null) {
        return true;
    }
    field_4868[field_4867] = var8;
    field_4867 = (field_4867 + 1) % field_4866;
    const var11 = var10.method_909(arg0);
    const var12 = var1 ? ChatType.CLANQUICKCHAT : ChatType.CLANGUESTQUICKCHAT;
    const var13 = var7.getClanName();
    if (var5!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var12,
            0,
            StringTools.method_951(var5!.field_2262).concat(var2),
            StringTools.method_951(var5!.field_2262).concat(var2),
            var2,
            var11,
            var5,
            var13,
            var6
        );
    } else {
        field_4862.chatHistory.addChat(var12, 0, var2, var2, var2, var11, var5, var13, var6);
    }
};

// 858 obf: bootstrap.bih._fpp._bec
ServerProt.MESSAGE_QUICKCHAT_PLAYER_GROUP.handler = (arg0, arg1) => {
    const var1 = arg0.gjstr();
    const var2 = arg0.g2();
    const var3 = arg0.g3();
    const var4 = ChatCrownType.getByID(arg0.g1());
    const var5 = arg0.g1() === 1;
    const var6 = arg0.g2();
    const var7 = field_4862.playerGroupManager.method_2099();
    if (var7 === undefined) {
        return;
    }
    const var8 = var2 * Math.pow(2, 24) + var3;
    for (let var9 = 0; var9 < field_4868.length; var9++) {
        if (field_4868[var9] === var8) {
            return;
        }
    }
    if (var4!.field_2264 && field_4862.relationshipManager.method_1667(var1)) {
        return;
    }
    const var10 = field_4862.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var6);
    if (var10 === null) {
        return true;
    }
    field_4868[field_4867] = var8;
    field_4867 = (field_4867 + 1) % field_4866;
    const var11 = var10.method_909(arg0);
    const var12 = var5 ? ChatType.GROUPQUICKCHAT : ChatType.GROUPGUESTQUICKCHAT;
    if (var4!.field_2262 !== -1) {
        field_4862.chatHistory.addChat(
            var12,
            0,
            StringTools.method_951(var4!.field_2262).concat(var1),
            StringTools.method_951(var4!.field_2262).concat(var1),
            var1,
            var11,
            var4,
            var7.getDisplayName(),
            var6
        );
    } else {
        field_4862.chatHistory.addChat(var12, 0, var1, var1, var1, var11, var4, var7.getDisplayName(), var6);
    }
};
