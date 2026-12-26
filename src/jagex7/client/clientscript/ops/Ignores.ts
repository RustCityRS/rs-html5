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
import { AddIgnoreReply } from '../../logic/social/AddIgnoreReply';
import { RemoveIgnoreReply } from '../../logic/social/RemoveIgnoreReply';

// 858 obf: bootstrap.um.e
let method_3748: (arg0: string, arg1: boolean) => void;
// 858 obf: bootstrap.um.c
let method_3749: (arg0: string) => void;
// 858 obf: bootstrap.um.b
let method_3750: (arg0: string) => number;

// 858 obf: bootstrap.um.g
let field_4260: {
    // 858 obf: bootstrap._ujh
    method_1672: () => unknown;
    // 858 obf: bootstrap._ujf
    field_1600: unknown;

    // 858 obf: bootstrap._uin
    method_1666: () => number;

    // 858 obf: bootstrap._uij
    method_1663: (
        arg0: number | boolean
    ) => { field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown };
    // 858 obf: bootstrap._uio
    field_1595: number;

    // 858 obf: bootstrap._uhc
    method_1646: () => number;

    // 858 obf: bootstrap._ujp
    method_1677: (arg0: unknown, arg1: unknown) => unknown;

    // 858 obf: bootstrap._uit
    method_1667: (arg0: string) => unknown;

    // 858 obf: bootstrap._uii
    method_1662: (arg0: string) => unknown;

    // 858 obf: bootstrap._uim
    method_1665: (arg0: number) => void;

    // 858 obf: bootstrap._ujn
    method_1676: () => void;
    // 858 obf: bootstrap._ujc
    field_1598: unknown;
    // 858 obf: bootstrap._uje
    field_1599: unknown;
};
// 858 obf: bootstrap.um.a
let field_4261: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { isPlayerMember: () => unknown } | { getDisplayName: () => unknown };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
};

// 858 obf: bootstrap.bli._smd._bcc
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4260.method_1672() === field_4260.field_1600 && var1 < field_4260.method_1666()) {
        const var2 = field_4260.method_1663(var1);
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

// 858 obf: bootstrap.bli._smg._bcc
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1.indexOf(StringTools.method_951(0)) === 0 || var1.indexOf(StringTools.method_951(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.intStack[arg0.intStackPointer++] = method_3750(var1) !== -1 ? 1 : 0;
};

// 858 obf: bootstrap.bli._rpy._bcc
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    return method_3748(var1, false);
};

// 858 obf: bootstrap.bli._rqj._bcc
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    return method_3748(var1, true);
};

// 858 obf: bootstrap.um.e
method_3748 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_4260.method_1666() >= field_4260.field_1595) {
        const var1 = (
            field_4261.getUserDetails() as ({ isPlayerMember: () => unknown } | { getDisplayName: () => unknown }) & {
                isPlayerMember: () => unknown;
            }
        ).isPlayerMember()
            ? LocalisedText._IGNORELISTFULL_MEMBERS[field_4261.clientParameters.LANG.value.id]
            : LocalisedText._IGNORE_LIST_FULL[field_4261.clientParameters.LANG.value.id];
        field_4261.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', var1);
        field_4261.relationshipManager.method_1652({
            field_1928: AddIgnoreReply.field_1926.id,
            field_860: var1
        });
        return;
    }
    const var2 = StringTools.toBaseDisplayName(arg0, field_4260.method_1646());
    if (var2 === null) {
        return;
    }
    if (field_4260.method_1677((field_4261.getUserDetails() as ({ isPlayerMember: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_4261.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._YOURSELF_IGNORE_LIST[field_4261.clientParameters.LANG.value.id]
        );
        field_4261.relationshipManager.method_1652({
            field_1928: AddIgnoreReply.field_1486.id,
            field_860: LocalisedText._YOURSELF_IGNORE_LIST[field_4261.clientParameters.LANG.value.id]
        });
        return;
    }
    if (field_4260.method_1667(arg0)) {
        field_4261.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText._ALREADY_ON_IGNORE_LIST[field_4261.clientParameters.LANG.value.id])
        );
        field_4261.relationshipManager.method_1652({
            field_1928: AddIgnoreReply.field_1487.id,
            field_860: arg0.concat(LocalisedText._ALREADY_ON_IGNORE_LIST[field_4261.clientParameters.LANG.value.id])
        });
        return;
    }
    if (field_4260.method_1662(arg0)) {
        field_4261.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._PLEASE_REMOVE_PREFIX[field_4261.clientParameters.LANG.value.id].concat(
                arg0,
                LocalisedText._FROM_FRIENDS_LIST[field_4261.clientParameters.LANG.value.id]
            )
        );
        field_4261.relationshipManager.method_1652({
            field_1928: AddIgnoreReply.field_1927.id,
            field_860: LocalisedText._PLEASE_REMOVE_PREFIX[field_4261.clientParameters.LANG.value.id].concat(
                arg0,
                LocalisedText._FROM_FRIENDS_LIST[field_4261.clientParameters.LANG.value.id]
            )
        });
        return;
    }
    const var3 = field_4261.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.IGNORELIST_ADD);
    var4.packet.p1(arg0.length + 2);
    var4.packet.pjstr(arg0);
    var4.packet.p1(arg1 ? 1 : 0);
    var3.sendClientMessage(var4);
};

// 858 obf: bootstrap.bli._rqa._bcc
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    method_3749(var1);
};

// 858 obf: bootstrap.um.c
method_3749 = (arg0: string) => {
    const var1 = field_4260.method_1646();
    if (arg0 === null) {
        field_4261.relationshipManager.method_1654({
            field_1928: RemoveIgnoreReply._INVALID_NAME.id,
            field_860: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[field_4261.clientParameters.LANG.value.id]
        });
        return;
    }
    const var2 = StringTools.toBaseDisplayName(arg0, var1);
    if (var2 === null) {
        field_4261.relationshipManager.method_1654({
            field_1928: RemoveIgnoreReply._INVALID_NAME.id,
            field_860: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[field_4261.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_4260.method_1666(); var3++) {
        if (field_4260.method_1677(arg0, (field_4260.method_1663(var3) as ({ field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown }) & { field_1587: unknown }).field_1587)) {
            field_4260.method_1665(var3);
            field_4261.transmissionManager.method_1678();
            field_4260.method_1676();
            const var4 = field_4261.connectionManager.getConnection();
            const var5 = var4.createGameMessage(ClientProt.IGNORELIST_DEL);
            var5.packet.p1(arg0.length + 1);
            var5.packet.pjstr(arg0);
            var4.sendClientMessage(var5);
            return;
        }
    }
    field_4261.relationshipManager.method_1654({
        field_1928: RemoveIgnoreReply.field_1925.id,
        field_860: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[field_4261.clientParameters.LANG.value.id]
    });
};

// 858 obf: bootstrap.um.d
// 858 obf: bootstrap.um
export class Ignores_ {
    private constructor() {}

    // 858 obf: bootstrap.um._bf
    // 858 obf: bootstrap.um.h
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cll
            getUserDetails: () => { isPlayerMember: () => unknown } | { getDisplayName: () => unknown };
            // 858 obf: bootstrap.clientParameters
            clientParameters: { LANG: { value: { id: number } } };
            // 858 obf: bootstrap._cnf
            chatHistory: typeof ChatHistory;
            // 858 obf: bootstrap._cnr
            relationshipManager: typeof RelationshipManager;
            // 858 obf: bootstrap._cnd
            connectionManager: {
                getConnection: () => ServerConnection;
            };
            // 858 obf: bootstrap._cob
            transmissionManager: typeof TransmissionManager;
        },
        arg1: {
            // 858 obf: bootstrap._ujh
            method_1672: () => unknown;
            // 858 obf: bootstrap._ujf
            field_1600: unknown;

            // 858 obf: bootstrap._uin
            method_1666: () => number;

            // 858 obf: bootstrap._uij
            method_1663: (
                arg0: number | boolean
            ) => { field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown };
            // 858 obf: bootstrap._uio
            field_1595: number;

            // 858 obf: bootstrap._uhc
            method_1646: () => number;

            // 858 obf: bootstrap._ujp
            method_1677: (arg0: unknown, arg1: unknown) => unknown;

            // 858 obf: bootstrap._uit
            method_1667: (arg0: string) => unknown;

            // 858 obf: bootstrap._uii
            method_1662: (arg0: string) => unknown;

            // 858 obf: bootstrap._uim
            method_1665: (arg0: number) => void;

            // 858 obf: bootstrap._ujn
            method_1676: () => void;
            // 858 obf: bootstrap._ujc
            field_1598: unknown;
            // 858 obf: bootstrap._uje
            field_1599: unknown;
        }
    ): void {
        field_4261 = arg0;
        field_4260 = arg1;
    }

    // 858 obf: bootstrap.um._qkk
    static readonly method_2220: (arg0: string, arg1: boolean) => void = method_3748;

    // 858 obf: bootstrap.um._qkl
    static readonly method_2221: (arg0: string) => void = method_3749;
}

// 858 obf: bootstrap.bli._smb._bcc
ClientScriptOpCode._ignore_count.execute = (arg0: ClientScriptState): void => {
    if (field_4260.method_1672() === field_4260.field_1598) {
        arg0.intStack[arg0.intStackPointer++] = -2;
    } else if (field_4260.method_1672() === field_4260.field_1599) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = field_4260.method_1666();
    }
};

// 858 obf: bootstrap.bli._smf._bcc
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
) => {
    if (field_4260.method_1672() === field_4260.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4260.method_1666()) {
            arg0.objectStack[arg0.objectStackPointer++] = (
                field_4260.method_1663(var1) as (
                    { field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown }
                ) & {
                    field_1601: unknown;
                }
            ).field_1601 as NonNullable<typeof arg0.objectStack>[number];
            return;
        }
    }
    (arg0.objectStack[arg0.objectStackPointer++] as NonNullable<typeof arg0.objectStack>[number] | number) = 0;
};

// 858 obf: bootstrap.bli._sms._bcc
ClientScriptOpCode._ignore_is_temp.execute = (arg0: ClientScriptState) => {
    if (field_4260.method_1672() === field_4260.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4260.method_1666()) {
            arg0.intStack[arg0.intStackPointer++] = (
                field_4260.method_1663(var1) as (
                    { field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown }
                ) & {
                    temp: number;
                }
            ).temp;
            return;
        }
    }
    (arg0.intStack[arg0.intStackPointer++] as number | boolean) = false;
};

// 858 obf: bootstrap.bli._smu._bcc
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_4260.method_1672() === field_4260.field_1600) {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        if (var1 < field_4260.method_1666()) {
            arg0.objectStack[arg0.objectStackPointer++] = (
                field_4260.method_1663(var1) as (
                    { field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown }
                ) & {
                    field_1587: string;
                }
            ).field_1587;
            return;
        }
    }
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._smp._bcc
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1.indexOf(StringTools.method_951(0)) === 0 || var1.indexOf(StringTools.method_951(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.intStack[arg0.intStackPointer++] = method_3750(var1);
};

// 858 obf: bootstrap.um.b
method_3750 = (arg0: string): number => {
    const var1 = field_4260.method_1646();
    const var2 = StringTools.toBaseDisplayName(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_4260.method_1666(); var3++) {
        if (field_4260.method_1677((field_4260.method_1663(var3) as ({ field_1587: unknown; field_1588: unknown } | { field_1587: unknown } | { field_1601: unknown } | { temp: unknown }) & { field_1587: unknown }).field_1587, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 858 obf: bootstrap.bli._rqc._bcc
ClientScriptOpCode._ignore_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    let var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    const var3 = field_4261.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.IGNORE_SETNOTES);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.p1(Packet.sizejstr(var1) + Packet.sizejstr(var2));
    var4.packet.pjstr(var2);
    var4.packet.pjstr(var1);
    var3.sendClientMessage(var4);
};
