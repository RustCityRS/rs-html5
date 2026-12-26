import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../../chat/ChatHistory';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { TransmissionManager } from '../../network/TransmissionManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { AddFriendReply } from '../../logic/social/AddFriendReply';
import { RemoveFriendReply } from '../../logic/social/RemoveFriendReply';

// 858 obf: bootstrap.jl.b
let method_3873: (arg0: unknown, arg1: number) => void;
// 858 obf: bootstrap.jl.j
let method_3874: (arg0?: string) => void;
// 858 obf: bootstrap.jl.i
let method_3875: (arg0: string) => void;
// 858 obf: bootstrap.jl.d
let method_3876: (arg0: { method_1966: () => void }) => void;
// 858 obf: bootstrap.jl.h
let method_3877: (arg0: {
    // 858 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 858 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 858 obf: bootstrap.length
    length: number;
}) => number;

// 858 obf: bootstrap.jl.a
let field_4521: {
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () => { isPlayerMember: () => unknown } | { getDisplayName: () => unknown };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._cod
    playerList: { iteratePlayers: (arg0: (arg0: { method_1966: () => unknown }) => void) => void };
};
// 858 obf: bootstrap.jl.g
let field_4522: {
    // 858 obf: bootstrap._ujh
    method_1672: () => unknown;
    // 858 obf: bootstrap._ujc
    field_1598: unknown;
    // 858 obf: bootstrap._uje
    field_1599: unknown;

    // 858 obf: bootstrap._uhz
    method_1660: () => number;
    // 858 obf: bootstrap._ujf
    field_1600: unknown;

    // 858 obf: bootstrap._uht
    method_1657: (
        arg0: number
    ) =>
        | { field_1587: unknown; field_1588: unknown }
        | { status: number }
        | { field_1787: number }
        | { field_2106: number }
        | { field_1601: unknown }
        | { field_1587: unknown }
        | { field_2107: unknown }
        | { field_2108: number }
        | { field_1589: number }
        | { field_1590: number };

    // 858 obf: bootstrap._uhc
    method_1646: () => number;
    // 858 obf: bootstrap._uib
    field_1592: number;

    // 858 obf: bootstrap._ujp
    method_1677: (arg0: unknown, arg1: unknown) => unknown;

    // 858 obf: bootstrap._uii
    method_1662: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 858 obf: bootstrap._uit
    method_1667: (arg0: string) => unknown;

    // 858 obf: bootstrap._uhx
    method_1659: (arg0: number) => void;

    // 858 obf: bootstrap._ujn
    method_1676: () => void;
};

// 858 obf: bootstrap.bli._slb._bcc
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_4522.method_1672() === field_4522.field_1598) {
        arg0.intStack[arg0.intStackPointer++] = -2;
    } else if (field_4522.method_1672() === field_4522.field_1599) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = field_4522.method_1660();
    }
};

// 858 obf: bootstrap.bli._slc._bcc
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4522.method_1672() === field_4522.field_1600 && var1 < field_4522.method_1660()) {
        const var2 = field_4522.method_1657(var1);
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { field_1587: string }).field_1587;
        if ((var2 as typeof var2 & { field_1588: unknown }).field_1588 !== null) {
            arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { field_1588: string }).field_1588;
        } else {
            arg0.objectStack[arg0.objectStackPointer++] = '';
        }
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._sle._bcc
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._slf._bcc
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_1787: number }
            ).field_1787;
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._sli._bcc
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_2106: number }
            ).field_2106;
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._slg._bcc
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.objectStack[arg0.objectStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_1601: unknown }
            ).field_1601 as NonNullable<typeof arg0.objectStack>[number];
            return;
        }
    }
    (arg0.objectStack[arg0.objectStackPointer++] as NonNullable<typeof arg0.objectStack>[number] | number) = 0;
};

// 858 obf: bootstrap.bli._rpr._bcc
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    method_3873(var1, var2);
};

// 858 obf: bootstrap.jl.b
method_3873 = (arg0: unknown, arg1: number): void => {
    const var1 = field_4521.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.FRIEND_SETRANK);
    var2.packet.p1(1 + (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0));
    var2.packet.p1_alt3(arg1);
    (var2.packet as { pjstr: (arg0: unknown) => void }).pjstr(arg0);
    var1.sendClientMessage(var2);
};

// 858 obf: bootstrap.bli._rpu._bcc
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    method_3874(var1);
};

// 858 obf: bootstrap.jl.j
method_3874 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_4522.method_1646();
    if (arg0 === undefined) {
        return;
    }
    if (field_4522.method_1660() >= field_4522.field_1592) {
        const var3 = (
            field_4521.getUserDetails() as ({ isPlayerMember: () => unknown } | { getDisplayName: () => unknown }) & {
                isPlayerMember: () => unknown;
            }
        ).isPlayerMember()
            ? LocalisedText._FRIENDS_LIST_FULL_MEMBERS[field_4521.clientParameters.LANG.value.id]
            : LocalisedText._FRIENDS_LIST_FULL[field_4521.clientParameters.LANG.value.id];
        field_4521.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', var3);
        field_4521.relationshipManager.method_1648({
            field_1928: AddFriendReply.field_1488.id,
            field_860: var3
        });
        return;
    }
    const var4 = StringTools.toBaseDisplayName(arg0, var2);
    if (field_4522.method_1677((field_4521.getUserDetails() as ({ isPlayerMember: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_4521.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._YOURSELF_FRIEND_LIST[field_4521.clientParameters.LANG.value.id]
        );
        field_4521.relationshipManager.method_1648({
            field_1928: AddFriendReply.field_1486.id,
            field_860: LocalisedText._YOURSELF_FRIEND_LIST[field_4521.clientParameters.LANG.value.id]
        });
        return;
    }
    if (field_4522.method_1662(arg0)) {
        field_4521.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText._FRIENDLISTDUPE[field_4521.clientParameters.LANG.value.id])
        );
        field_4521.relationshipManager.method_1648({
            field_1928: AddFriendReply.field_1487.id,
            field_860: arg0.concat(LocalisedText._FRIENDLISTDUPE[field_4521.clientParameters.LANG.value.id])
        });
        return;
    }
    if (field_4522.method_1667(arg0)) {
        field_4521.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._PLEASE_REMOVE_FRIEND[field_4521.clientParameters.LANG.value.id].concat(
                arg0,
                LocalisedText._FROM_IGNORE_LIST[field_4521.clientParameters.LANG.value.id]
            )
        );
        field_4521.relationshipManager.method_1648({
            field_1928: AddFriendReply.field_1489.id,
            field_860: LocalisedText._PLEASE_REMOVE_FRIEND[field_4521.clientParameters.LANG.value.id].concat(
                arg0,
                LocalisedText._FROM_IGNORE_LIST[field_4521.clientParameters.LANG.value.id]
            )
        });
        return;
    }
    const var5 = field_4521.connectionManager.getConnection();
    const var6 = var5.createGameMessage(ClientProt.FRIENDLIST_ADD);
    var6.packet.p1(arg0.length + 1);
    var6.packet.pjstr(arg0);
    var5.sendClientMessage(var6);
};

// 858 obf: bootstrap.bli._rpw._bcc
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    method_3875(var1);
};

// 858 obf: bootstrap.jl.i
method_3875 = (arg0: string) => {
    const var1 = field_4522.method_1646();
    if (arg0 === null) {
        field_4521.relationshipManager.method_1650({
            field_1928: RemoveFriendReply._INVALID_NAME.id,
            field_860: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[field_4521.clientParameters.LANG.value.id]
        });
        return;
    }
    const var2 = StringTools.toBaseDisplayName(arg0, var1);
    if (var2 === null) {
        field_4521.relationshipManager.method_1650({
            field_1928: RemoveFriendReply._INVALID_NAME.id,
            field_860: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[field_4521.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_4522.method_1660(); var3++) {
        const var4 = field_4522.method_1657(var3);
        if (field_4522.method_1677(arg0, (var4 as typeof var4 & { field_1587: unknown }).field_1587)) {
            field_4522.method_1659(var3);
            field_4521.transmissionManager.method_1678();
            field_4521.playerList.iteratePlayers(method_3876);
            field_4522.method_1676();
            const var5 = field_4521.connectionManager.getConnection();
            const var6 = var5.createGameMessage(ClientProt.FRIENDLIST_DEL);
            var6.packet.p1(arg0.length + 1);
            var6.packet.pjstr(arg0);
            var5.sendClientMessage(var6);
            return;
        }
    }
    field_4521.relationshipManager.method_1650({
        field_1928: RemoveFriendReply.field_1925.id,
        field_860: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[field_4521.clientParameters.LANG.value.id]
    });
};

// 858 obf: bootstrap.jl.d
method_3876 = (arg0): void => {
    arg0.method_1966();
};

// 858 obf: bootstrap.bli._slk._bcc
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1.indexOf(StringTools.method_951(0)) === 0 || var1.indexOf(StringTools.method_951(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.intStack[arg0.intStackPointer++] = field_4522.method_1662(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._slm._bcc
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.objectStack[arg0.objectStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_2107: string }
            ).field_2107;
            return;
        }
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._smm._bcc
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_2108: number }
            ).field_2108;
            return;
        }
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._smw._bcc
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_1589: number }
            ).field_1589;
            return;
        }
    }
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._smx._bcc
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_4522.method_1672() === field_4522.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4522.method_1660()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4522.method_1657(var1) as (
                    | { field_1587: unknown; field_1588: unknown }
                    | { status: number }
                    | { field_1787: number }
                    | { field_2106: number }
                    | { field_1601: unknown }
                    | { field_1587: unknown }
                    | { field_2107: unknown }
                    | { field_2108: number }
                    | { field_1589: number }
                    | { field_1590: number }
                ) & { field_1590: number }
            ).field_1590;
            return;
        }
    }
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._smo._bcc
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1.indexOf(StringTools.method_951(0)) === 0 || var1.indexOf(StringTools.method_951(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.intStack[arg0.intStackPointer++] = (method_3877 as ((arg0: string) => number) & typeof method_3877)(var1);
};

// 858 obf: bootstrap.jl.h
method_3877 = (arg0): number => {
    for (let var1 = 0; var1 < field_4522.method_1660(); var1++) {
        if ((field_4522.method_1657(var1) as (| { field_1587: unknown; field_1588: unknown } | { status: number } | { field_1787: number } | { field_2106: number } | { field_1601: unknown } | { field_1587: unknown } | { field_2107: unknown } | { field_2108: number } | { field_1589: number } | { field_1590: number }) & { field_1587: unknown }).field_1587 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 858 obf: bootstrap.jl.e
// 858 obf: bootstrap.jl
export class Friends {
    private constructor() {}

    // 858 obf: bootstrap.jl._bf
    // 858 obf: bootstrap.jl.c
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cnd
            connectionManager: {
                getConnection: () => ServerConnection;
            };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { isPlayerMember: () => unknown } | { getDisplayName: () => unknown };
            // 858 obf: bootstrap.clientParameters
            clientParameters: { LANG: { value: { id: number } } };
            // 858 obf: bootstrap._cnf
            chatHistory: typeof ChatHistory;
            // 858 obf: bootstrap._cnr
            relationshipManager: typeof RelationshipManager;
            // 858 obf: bootstrap._cob
            transmissionManager: typeof TransmissionManager;
            // 858 obf: bootstrap._cod
            playerList: { iteratePlayers: (arg0: (arg0: { method_1966: () => unknown }) => void) => void };
        },
        arg1: {
            // 858 obf: bootstrap._ujh
            method_1672: () => unknown;
            // 858 obf: bootstrap._ujc
            field_1598: unknown;
            // 858 obf: bootstrap._uje
            field_1599: unknown;

            // 858 obf: bootstrap._uhz
            method_1660: () => number;
            // 858 obf: bootstrap._ujf
            field_1600: unknown;

            // 858 obf: bootstrap._uht
            method_1657: (
                arg0: number
            ) =>
                | { field_1587: unknown; field_1588: unknown }
                | { status: number }
                | { field_1787: number }
                | { field_2106: number }
                | { field_1601: unknown }
                | { field_1587: unknown }
                | { field_2107: unknown }
                | { field_2108: number }
                | { field_1589: number }
                | { field_1590: number };

            // 858 obf: bootstrap._uhc
            method_1646: () => number;
            // 858 obf: bootstrap._uib
            field_1592: number;

            // 858 obf: bootstrap._ujp
            method_1677: (arg0: unknown, arg1: unknown) => unknown;

            // 858 obf: bootstrap._uii
            method_1662: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 858 obf: bootstrap._uit
            method_1667: (arg0: string) => unknown;

            // 858 obf: bootstrap._uhx
            method_1659: (arg0: number) => void;

            // 858 obf: bootstrap._ujn
            method_1676: () => void;
        }
    ): void {
        field_4521 = arg0;
        field_4522 = arg1;
    }

    // 858 obf: bootstrap.jl._czx
    static readonly method_2521: (arg0: unknown, arg1: number) => void = method_3873;

    // 858 obf: bootstrap.jl._czz
    static readonly method_2522: (arg0?: string) => void = method_3874;

    // 858 obf: bootstrap.jl._dab
    static readonly method_2523: (arg0: string) => void = method_3875;

    // 858 obf: bootstrap.jl._dad
    static readonly method_2524: (arg0: {
        // 858 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 858 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 858 obf: bootstrap.length
        length: number;
    }) => number = method_3877;
}

// 858 obf: bootstrap.bli._rpt._bcc
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    let var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    const var3 = field_4521.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.FRIEND_SETNOTES);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.p1(Packet.sizejstr(var1) + Packet.sizejstr(var2));
    var4.packet.pjstr(var2);
    var4.packet.pjstr(var1);
    var3.sendClientMessage(var4);
};
