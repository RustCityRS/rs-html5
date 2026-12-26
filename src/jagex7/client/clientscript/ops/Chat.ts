import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { UserDetails } from '../../login/UserDetails';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { WordPack } from '../../../game/runetek5/compression/huffman/WordPack';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatPhrase } from '../../../game/runetek5/config/quickchatphrasetype/QuickChatPhrase';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';

// 858 obf: bootstrap.dh.m
let method_3966: (arg0: number) => void;
// 858 obf: bootstrap.dh.j
let method_3967: (arg0: string) => void;
// 858 obf: bootstrap.dh.b
let method_3968: (arg0: string) => { field_41: string; field_2142: number; field_2143: number };
// 858 obf: bootstrap.dh.g
let method_3969: (arg0: string, arg1: string) => void;
// 858 obf: bootstrap.dh.e
let method_3970: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 858 obf: bootstrap.dh.a
let field_4625: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };

    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        | { getPlayer: () => { method_1864: (arg0: unknown) => unknown } }
        | { method_1970: () => number; method_1979: () => boolean; method_1983: () => boolean };
    // 858 obf: bootstrap._cnf
    chatHistory: {
        addGameMessage: (arg0: unknown) => void;
        addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        getPublicChatFilter: () => number;
        getTradeChatFilter: () => number;
        setPublicChatFilter: (arg0: number) => void;
        setTradeChatFilter: (arg0: number) => void;
        method_1642: (
            arg0: number,
            arg1: number
        ) => {
            getID: () => number;
            method_32: () => number;
            getFlags: () => number;
            method_34: () => string | undefined;
            method_35: () => string | undefined;
            method_36: () => string | undefined;
            getClanName: () => string | undefined;
            method_37: () => number;
            method_38: () => string | undefined;
            method_39: () => unknown;
        };
        getMessage: (arg0: number) => {
            method_33: () => number;
            method_32: () => number;
            getFlags: () => number;
            method_34: () => string | undefined;
            method_35: () => string | undefined;
            method_36: () => string | undefined;
            getClanName: () => string | undefined;
            method_37: () => number;
            method_38: () => string | undefined;
            method_39: () => unknown;
        };
        getHistoryLength: (arg0: number) => number;
        getNextUID: (arg0: number) => number;
        getPrevUID: (arg0: number) => number;
    };
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap._cpz
    wordPack: typeof WordPack;

    // 858 obf: bootstrap._clu
    method_2186: () => { isMapQuickchat: () => boolean };
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (
            arg0: number,
            arg1: number
        ) =>
            | { method_2158: () => number }
            | { method_2169: (arg0: number) => number }
            | { method_2168: (arg0: number) => number }
            | { method_2166: () => unknown }
            | { method_2140: (arg0: number) => number }
            | { method_2171: () => number }
            | { method_2174: (arg0: number) => number }
            | { method_2167: (arg0: number) => number }
            | { method_2172: () => number }
            | { method_2173: (arg0: number) => number }
            | { method_2160: (arg0: number) => number }
            | { method_2161: () => number }
            | { method_2156: (arg0: number) => { id: unknown } }
            | { method_2156: (arg0: number) => { id: unknown }; method_2159: (arg0: number, arg1: number) => number }
            | { method_2163: () => unknown };
        getChatPhraseTypeList: () => { method_2594: () => unknown };
    };
    // 858 obf: bootstrap._bxj
    field_2141: typeof QuickChatManager;
};
// 858 obf: bootstrap.dh.h
let field_4626 = 0;

// 858 obf: bootstrap.bli._suv._bcc
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 858 obf: bootstrap._wmg
              method_1864: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_4625.getUserDetails();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 858 obf: bootstrap._wmg
                  method_1864: (arg0: boolean) => string;
              }
            | { method_1864: (arg0: unknown) => unknown }
            | {
                  // 858 obf: bootstrap._wmg
                  method_1864: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                getPlayer: () => {
                    // 858 obf: bootstrap._wmg
                    method_1864: (arg0: boolean) => string;
                };
            }
        ).getPlayer();
    }
    if (var2 !== undefined) {
        var1 = var2.method_1864(true);
    } else {
        var1 = '';
    }
    arg0.objectStack[arg0.objectStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._roa._bcc
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    field_4625.chatHistory.addGameMessage(var1);
};

// 858 obf: bootstrap.bli._ros._bcc
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1 === ChatType.CONSOLE) {
        field_4625.console.addMessage(var3);
    } else if (var1 === ChatType.CONSOLEAUTOFILL) {
        field_4625.console.method_2593(var3);
    } else {
        field_4625.chatHistory.addChat(var1, var2, '', '', '', var3);
    }
};

// 858 obf: bootstrap.bli._sup._bcc
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4625.chatHistory.getPublicChatFilter();
};

// 858 obf: bootstrap.bli._suw._bcc
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4625.chatHistory.getTradeChatFilter();
};

// 858 obf: bootstrap.bli._sut._bcc
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4625.relationshipManager.method_1674();
};

// 858 obf: bootstrap.bli._rqq._bcc
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    const var3 = arg0.intStack[--arg0.intStackPointer];
    field_4625.chatHistory.setPublicChatFilter(var3);
    field_4625.relationshipManager.setPrivateChatFilter(var2);
    field_4625.chatHistory.setTradeChatFilter(var1);
    const var4 = field_4625.connectionManager.getConnection();
    const var5 = var4.createGameMessage(ClientProt.SET_CHATFILTERSETTINGS);
    var5.packet.p1(var3);
    var5.packet.p1(var2);
    var5.packet.p1(var1);
    var4.sendClientMessage(var5);
};

// 858 obf: bootstrap.bli._suq._bcc
ClientScriptOpCode._chat_gethistory_bytypeandline.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.chatHistory.method_1642(var1, var2);
    if (var3 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = var3.getID();
        arg0.objectStack[arg0.objectStackPointer++] = TimeFormatter.method_2531(var3.method_32());
        arg0.intStack[arg0.intStackPointer++] = var3.getFlags();
        arg0.objectStack[arg0.objectStackPointer++] = (var3.method_34() !== undefined ? var3.method_34() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var3.method_35() !== undefined ? var3.method_35() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var3.method_36() !== undefined ? var3.method_36() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var3.getClanName() !== undefined ? var3.getClanName() : '') as string;
        arg0.intStack[arg0.intStackPointer++] = var3.method_37();
        arg0.objectStack[arg0.objectStackPointer++] = (var3.method_38() !== undefined ? var3.method_38() : '') as string;
        arg0.intStack[arg0.intStackPointer++] = var3.method_39() !== undefined ? (var3.method_39() as { serialID: number }).serialID : -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = -1;
    }
};

// 858 obf: bootstrap.bli._sur._bcc
ClientScriptOpCode._chat_gethistory_byuid.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 1;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = field_4625.chatHistory.getMessage(var1);
    if (var2 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = var2.method_33();
        arg0.objectStack[arg0.objectStackPointer++] = TimeFormatter.method_2531(var2.method_32());
        arg0.intStack[arg0.intStackPointer++] = var2.getFlags();
        arg0.objectStack[arg0.objectStackPointer++] = (var2.method_34() !== undefined ? var2.method_34() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var2.method_35() !== undefined ? var2.method_35() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var2.method_36() !== undefined ? var2.method_36() : '') as string;
        arg0.objectStack[arg0.objectStackPointer++] = (var2.getClanName() !== undefined ? var2.getClanName() : '') as string;
        arg0.intStack[arg0.intStackPointer++] = var2.method_37();
        arg0.objectStack[arg0.objectStackPointer++] = (var2.method_38() !== undefined ? var2.method_38() : '') as string;
        arg0.intStack[arg0.intStackPointer++] = var2.method_39() !== undefined ? (var2.method_39() as { serialID: number }).serialID : -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = -1;
    }
};

// 858 obf: bootstrap.bli._suy._bcc
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
    const var1 = arg0.intStack[arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4625.chatHistory.getHistoryLength(var1);
};

// 858 obf: bootstrap.bli._sva._bcc
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
    const var1 = arg0.intStack[arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4625.chatHistory.getNextUID(var1);
};

// 858 obf: bootstrap.bli._svc._bcc
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
    const var1 = arg0.intStack[arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4625.chatHistory.getPrevUID(var1);
};

// 858 obf: bootstrap.bli._rqs._bcc
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    method_3966(var1);
};

// 858 obf: bootstrap.dh.m
method_3966 = (arg0: number): void => {
    const var1 = field_4625.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.CHAT_SETMODE);
    var2.packet.p1(arg0);
    var1.sendClientMessage(var2);
};

// 858 obf: bootstrap.bli._rqu._bcc
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_4625.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    method_3967(var1);
};

// 858 obf: bootstrap.dh.j
method_3967 = (arg0: string) => {
    const var1 = field_4625.getUserDetails();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1970: () => number }).method_1970() === 0 && (((var1 as typeof var1 & { method_1979: () => unknown }).method_1979() && !(var1 as typeof var1 & { method_1983: () => unknown }).method_1983()) || field_4625.method_2186().isMapQuickchat())) {
        return;
    }
    const var2 = method_3968(arg0);
    arg0 = var2.field_41;
    const var3 = var2.field_2142;
    const var4 = var2.field_2143;
    const var5 = field_4625.connectionManager.getConnection();
    const var6 = var5.createGameMessage(ClientProt.MESSAGE_PUBLIC);
    var6.packet.p1(0);
    const var7 = var6.packet.getPos();
    var6.packet.p1(var3);
    var6.packet.p1(var4);
    field_4625.wordPack.encode$1(var6.packet, arg0);
    var6.packet.psize1(var6.packet.getPos() - var7);
    var5.sendClientMessage(var6);
};

// 858 obf: bootstrap.dh.k
const field_4627 = [
    LocalisedText._CHATCOL0[field_4626],
    LocalisedText._CHATCOL1[field_4626],
    LocalisedText._CHATCOL2[field_4626],
    LocalisedText._CHATCOL3[field_4626],
    LocalisedText._CHATCOL4[field_4626],
    LocalisedText._CHATCOL5[field_4626],
    LocalisedText._CHATCOL6[field_4626],
    LocalisedText._CHATCOL7[field_4626],
    LocalisedText._CHATCOL8[field_4626],
    LocalisedText._CHATCOL9[field_4626],
    LocalisedText._CHATCOL10[field_4626],
    LocalisedText._CHATCOL11[field_4626]
];
// 858 obf: bootstrap.dh.i
const field_4628 = [
    LocalisedText._CHATEFFECT1[field_4626],
    LocalisedText._CHATEFFECT2[field_4626],
    LocalisedText._CHATEFFECT3[field_4626],
    LocalisedText._CHATEFFECT4[field_4626],
    LocalisedText._CHATEFFECT5[field_4626]
];

// 858 obf: bootstrap.dh.b
method_3968 = (arg0: string) => {
    const var1 = {
        field_41: arg0,
        field_2142: 0,
        field_2143: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_4627.length; var6++) {
                if (var5 === field_4627[var6]) {
                    if (var1.field_2142 !== 0) {
                        return var1;
                    }
                    var1.field_2142 = var6;
                    var2 = var3 + 1;
                    var1.field_41 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_4628.length; var7++) {
                    if (var5 === field_4628[var7]) {
                        if (var1.field_2143 !== 0) {
                            return var1;
                        }
                        var1.field_2143 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_41 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_2143 !== 0 && var1.field_2142 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 858 obf: bootstrap.bli._rqw._bcc
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_4625.wordPack.ready()) {
        return true;
    }
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    method_3969(var2, var1);
};

// 858 obf: bootstrap.dh.g
method_3969 = (arg0: string, arg1: string) => {
    const var1 = field_4625.getUserDetails();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1970: () => number }).method_1970() === 0 && (((var1 as typeof var1 & { method_1979: () => unknown }).method_1979() && !(var1 as typeof var1 & { method_1983: () => unknown }).method_1983()) || field_4625.method_2186().isMapQuickchat())) {
        return;
    }
    const var2 = field_4625.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.MESSAGE_PRIVATE);
    var3.packet.p2(0);
    const var4 = var3.packet.getPos();
    var3.packet.pjstr(arg0);
    field_4625.wordPack.encode$1(var3.packet, arg1);
    var3.packet.psize2(var3.packet.getPos() - var4);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rqr._bcc
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    arg0.intStackPointer -= 2;
    const var3 = arg0.intStack[arg0.intStackPointer];
    const var4 = arg0.intStack[arg0.intStackPointer + 1];
    method_3970(var1, var2, var3, var4);
};

// 858 obf: bootstrap.dh.e
method_3970 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_4625.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.SEND_SNAPSHOT);
    var2.packet.p1(Packet.sizejstr(arg0) + 2 + Packet.sizejstr(arg1));
    var2.packet.pjstr(arg0);
    var2.packet.p1(arg2 - 1);
    var2.packet.p1(arg3);
    var2.packet.pjstr(arg1);
    var1.sendClientMessage(var2);
};

// 858 obf: bootstrap.dh.d
// 858 obf: bootstrap.dh
export class Chat {
    private constructor() {}

    // 858 obf: bootstrap.dh._bf
    // 858 obf: bootstrap.dh.c
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => { method_1864: (arg0: unknown) => unknown } } | UserDetails;
        // 858 obf: bootstrap._cnf
        chatHistory: {
            addGameMessage: (arg0: unknown) => void;
            addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            getPublicChatFilter: () => number;
            getTradeChatFilter: () => number;
            setPublicChatFilter: (arg0: number) => void;
            setTradeChatFilter: (arg0: number) => void;
            method_1642: (
                arg0: number,
                arg1: number
            ) => {
                getID: () => number;
                method_32: () => number;
                getFlags: () => number;
                method_34: () => string | undefined;
                method_35: () => string | undefined;
                method_36: () => string | undefined;
                getClanName: () => string | undefined;
                method_37: () => number;
                method_38: () => string | undefined;
                method_39: () => unknown;
            };
            getMessage: (arg0: number) => {
                method_33: () => number;
                method_32: () => number;
                getFlags: () => number;
                method_34: () => string | undefined;
                method_35: () => string | undefined;
                method_36: () => string | undefined;
                getClanName: () => string | undefined;
                method_37: () => number;
                method_38: () => string | undefined;
                method_39: () => unknown;
            };
            getHistoryLength: (arg0: number) => number;
            getNextUID: (arg0: number) => number;
            getPrevUID: (arg0: number) => number;
        };
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
        // 858 obf: bootstrap._cnr
        relationshipManager: typeof RelationshipManager;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
        // 858 obf: bootstrap._cpz
        wordPack: typeof WordPack;

        // 858 obf: bootstrap._clu
        method_2186: () => { isMapQuickchat: () => boolean };
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) =>
                | { method_2158: () => number }
                | { method_2169: (arg0: number) => number }
                | { method_2168: (arg0: number) => number }
                | { method_2166: () => unknown }
                | { method_2140: (arg0: number) => number }
                | { method_2171: () => number }
                | { method_2174: (arg0: number) => number }
                | { method_2167: (arg0: number) => number }
                | { method_2172: () => number }
                | { method_2173: (arg0: number) => number }
                | { method_2160: (arg0: number) => number }
                | { method_2161: () => number }
                | { method_2156: (arg0: number) => { id: unknown } }
                | { method_2156: (arg0: number) => { id: unknown }; method_2159: (arg0: number, arg1: number) => number }
                | { method_2163: () => unknown };
            getChatPhraseTypeList: () => { method_2594: () => unknown };
        };
        // 858 obf: bootstrap._bxj
        field_2141: typeof QuickChatManager;
    }): void {
        field_4625 = arg0;
        field_4626 = field_4625.clientParameters.LANG.value.id;
    }

    // 858 obf: bootstrap.dh._ujq
    static readonly method_2599: (arg0: number) => void = method_3966;

    // 858 obf: bootstrap.dh._ujr
    static readonly method_2600: (arg0: string) => void = method_3967;

    // 858 obf: bootstrap.dh._ujx
    static readonly method_2601: (arg0: string, arg1: string) => void = method_3969;

    // 858 obf: bootstrap.dh._ujz
    static readonly method_2602: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_3970;
}

// 858 obf: bootstrap.bli._rqy._bcc
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ukb
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.activeChatPhrase = (
        QuickChatPhrase as ((arg0: unknown) => ReturnType<NonNullable<typeof QuickChatPhrase>>) & typeof QuickChatPhrase
    )({
        field_1846: var1,
        field_1847: var2,
        field_1848: new Array<unknown>((var2 as typeof var2 & { method_2158: () => unknown }).method_2158())
    });
};

// 858 obf: bootstrap.bli._rra._bcc
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ukb
        activeChatPhrase: {
            method_2140: () => number;
            method_2141: () => {
                method_2164: (arg0: Packet, arg1: unknown) => void;
            };
            method_2142: () => unknown;
        };
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4625.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PRIVATE);
    var3.packet.p1(0);
    const var4 = var3.packet.getPos();
    var3.packet.pjstr(var1);
    var3.packet.p2(arg0.activeChatPhrase.method_2140());
    arg0.activeChatPhrase.method_2141().method_2164(var3.packet, arg0.activeChatPhrase.method_2142());
    var3.packet.psize1(var3.packet.getPos() - var4);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rqz._bcc
ClientScriptOpCode._activechatphrase_send.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ukb
        activeChatPhrase: {
            method_2140: () => number;
            method_2141: () => {
                method_2164: (arg0: Packet, arg1: unknown) => void;
            };
            method_2142: () => unknown;
        };
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PUBLIC);
    var3.packet.p1(0);
    const var4 = var3.packet.getPos();
    var3.packet.p1(var1);
    var3.packet.p2(arg0.activeChatPhrase.method_2140());
    arg0.activeChatPhrase.method_2141().method_2164(var3.packet, arg0.activeChatPhrase.method_2142());
    var3.packet.psize1(var3.packet.getPos() - var4);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rrc._bcc
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ukb
        activeChatPhrase: { setDynamicValue: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.activeChatPhrase.setDynamicValue(var1, var2);
};

// 858 obf: bootstrap.bli._rrd._bcc
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ukb
        activeChatPhrase: { setDynamicValue: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.activeChatPhrase.setDynamicValue(var1, var2);
};

// 858 obf: bootstrap.bli._svu._bcc
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var2 === -1) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
        if (var3 === null) {
            arg0.intStackPointer += 2;
            return true;
        }
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2169: (arg0: number) => number }).method_2169(var2);
    }
};

// 858 obf: bootstrap.bli._svs._bcc
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var2 === -1) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
        if (var3 === null) {
            arg0.intStackPointer += 2;
            return true;
        }
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2168: (arg0: number) => number }).method_2168(var2);
    }
};

// 858 obf: bootstrap.bli._svf._bcc
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { method_2166: () => string }).method_2166() as string;
};

// 858 obf: bootstrap.bli._svl._bcc
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2140: (arg0: number) => number }).method_2140(var2);
};

// 858 obf: bootstrap.bli._svk._bcc
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_2171: () => number }).method_2171();
};

// 858 obf: bootstrap.bli._svr._bcc
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2174: (arg0: number) => number }).method_2174(var2);
};

// 858 obf: bootstrap.bli._svi._bcc
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2167: (arg0: number) => number }).method_2167(var2);
};

// 858 obf: bootstrap.bli._svh._bcc
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_2172: () => number }).method_2172();
};

// 858 obf: bootstrap.bli._svq._bcc
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATCATTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2173: (arg0: number) => number }).method_2173(var2);
};

// 858 obf: bootstrap.bli._swa._bcc
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer] === 1;
    if (!field_4625.configProvider.getChatPhraseTypeList().method_2594()) {
        arg0.intStackPointer++;
        arg0.objectStackPointer++;
        return true;
    }
    field_4625.field_2141.method_2595(var1, var2);
    arg0.intStack[arg0.intStackPointer++] = field_4625.field_2141.method_2596();
};

// 858 obf: bootstrap.bli._swb._bcc
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4625.field_2141.method_2597();
};

// 858 obf: bootstrap.bli._rrf._bcc
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_4625.field_2141.method_2598();
};

// 858 obf: bootstrap.bli._svp._bcc
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2160: (arg0: number) => number }).method_2160(var2);
    if (var4 < 0) {
        throw new Error('1660 ');
    }
    arg0.intStack[arg0.intStackPointer++] = var4;
};

// 858 obf: bootstrap.bli._svo._bcc
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_2161: () => number }).method_2161();
};

// 858 obf: bootstrap.bli._svx._bcc
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2156: (arg0: number) => unknown }).method_2156(var2);
    if (var4 === undefined) {
        throw new Error('1661 ');
    }
    arg0.intStack[arg0.intStackPointer++] = (var4 as typeof var4 & { id: number }).id;
};

// 858 obf: bootstrap.bli._svv._bcc
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_2158: () => number }).method_2158();
};

// 858 obf: bootstrap.bli._svy._bcc
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_2156: (arg0: number) => unknown }).method_2156(var2);
    if (var5 === undefined) {
        throw new Error('1662 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1663 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.intStack[arg0.intStackPointer++] = (var4 as typeof var4 & { method_2159: (arg0: number, arg1: number) => number }).method_2159(
        var2,
        var3
    );
};

// 858 obf: bootstrap.bli._svm._bcc
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4625.configProvider.getConfigType(Js5ConfigGroup_.CHATPHRASETYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { method_2163: () => string }).method_2163() as string;
};

// 858 obf: bootstrap.bli._tqi._bcc
ClientScriptOpCode._emoji_add.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
};

// 858 obf: bootstrap.bli._tqj._bcc
ClientScriptOpCode._emoji_remove.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._tqk._bcc
ClientScriptOpCode._emoji_removeall.execute = (arg0?: ClientScriptState): void => {};

// 858 obf: bootstrap.bli._tqm._bcc
ClientScriptOpCode._emoji_substitute.execute = (arg0?: ClientScriptState): void => {};

// 858 obf: bootstrap.bli._tqn._bcc
ClientScriptOpCode._emoji_enable_auto_chatline.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};
