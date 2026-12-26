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

// 855 obf: bootstrap.baq.j
let method_4907: (arg0: unknown, arg1: unknown) => void;
// 855 obf: bootstrap.baq.i
let method_4908: (arg0?: string) => void;
// 855 obf: bootstrap.baq.g
let method_4909: (arg0: string) => void;
// 855 obf: bootstrap.baq.b
let method_4910: (arg0: { method_2476: () => void }) => void;
// 855 obf: bootstrap.baq.e
let method_4911: (arg0: {
    // 855 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 855 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 855 obf: bootstrap.length
    length: number;
}) => number;

// 855 obf: bootstrap.baq.h
let field_6187: {
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };

    // 855 obf: bootstrap._cka
    method_1149: () => { method_2489: () => unknown } | { getDisplayName: () => unknown };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._cmw
    field_1583: { method_2475: (arg0: (arg0: { method_2476: () => unknown }) => void) => void };
};
// 855 obf: bootstrap.baq.c
let field_6188: {
    // 855 obf: bootstrap._uks
    method_2467: () => unknown;
    // 855 obf: bootstrap._ukm
    field_2746: unknown;
    // 855 obf: bootstrap._uko
    field_2747: unknown;

    // 855 obf: bootstrap._ujk
    method_2455: () => number;
    // 855 obf: bootstrap._ukq
    field_2748: unknown;

    // 855 obf: bootstrap._uje
    method_2452: (
        arg0: number
    ) =>
        | { field_2734: unknown; field_2735: unknown }
        | { status: number }
        | { field_2751: number }
        | { field_2753: number }
        | { field_2754: unknown }
        | { field_2734: unknown }
        | { field_2750: unknown }
        | { field_2752: unknown }
        | { field_2736: unknown }
        | { field_2737: unknown };

    // 855 obf: bootstrap._uiq
    method_2441: () => number;
    // 855 obf: bootstrap._ujl
    field_2740: number;

    // 855 obf: bootstrap._ulb
    method_2473: (arg0: unknown, arg1: unknown) => unknown;

    // 855 obf: bootstrap._ujr
    method_2457: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 855 obf: bootstrap._ukd
    method_2462: (arg0: string) => unknown;

    // 855 obf: bootstrap._uji
    method_2454: (arg0: number) => void;

    // 855 obf: bootstrap._ula
    method_2472: () => void;
};

// 855 obf: bootstrap.cbk._sme._bbz
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6188.method_2467() === field_6188.field_2746) {
        arg0.field_2758[arg0.field_2759++] = -2;
    } else if (field_6188.method_2467() === field_6188.field_2747) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = field_6188.method_2455();
    }
};

// 855 obf: bootstrap.cbk._smf._bbz
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6188.method_2467() === field_6188.field_2748 && var1 < field_6188.method_2455()) {
        const var2 = field_6188.method_2452(var1);
        arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { field_2734: string }).field_2734;
        if ((var2 as typeof var2 & { field_2735: unknown }).field_2735 !== null) {
            arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { field_2735: string }).field_2735;
        } else {
            arg0.field_2760[arg0.field_2761++] = '';
        }
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._smg._bbz
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._smi._bbz
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2751: number }
            ).field_2751;
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._sml._bbz
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2753: number }
            ).field_2753;
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._smj._bbz
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._whf
        field_2760: number[];
    }
) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2760[arg0.field_2761++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2754: unknown }
            ).field_2754 as NonNullable<typeof arg0.field_2760>[number];
            return;
        }
    }
    (arg0.field_2760[arg0.field_2761++] as NonNullable<typeof arg0.field_2760>[number] | number) = 0;
};

// 855 obf: bootstrap.cbk._rqz._bbz
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759];
    method_4907(var1, var2);
};

// 855 obf: bootstrap.baq.j
method_4907 = (arg0: unknown, arg1: unknown): void => {
    const var1 = field_6187.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1508);
    var2.packet.method_179(1 + (Packet.method_630 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_630)(arg0));
    (var2.packet as { method_675: (arg0: unknown) => void }).method_675(arg1);
    (var2.packet as { method_643: (arg0: unknown) => void }).method_643(arg0);
    var1.method_1156(var2);
};

// 855 obf: bootstrap.cbk._rrb._bbz
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    method_4908(var1);
};

// 855 obf: bootstrap.baq.i
method_4908 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_6188.method_2441();
    if (arg0 === undefined) {
        return;
    }
    if (field_6188.method_2455() >= field_6188.field_2740) {
        const var3 = (
            field_6187.method_1149() as ({ method_2489: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2489: () => unknown;
            }
        ).method_2489()
            ? LocalisedText.field_1169[field_6187.clientParameters.field_1633.value.id]
            : LocalisedText.field_1168[field_6187.clientParameters.field_1633.value.id];
        field_6187.field_3325.addChat(ChatType.field_2703, 0, '', '', '', var3);
        field_6187.field_2749.method_2443({
            field_3586: AddFriendReply.field_3581.id,
            field_581: var3
        });
        return;
    }
    const var4 = StringTools.method_1515(arg0, var2);
    if (field_6188.method_2473((field_6187.method_1149() as ({ method_2489: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6187.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            LocalisedText.field_1285[field_6187.clientParameters.field_1633.value.id]
        );
        field_6187.field_2749.method_2443({
            field_3586: AddFriendReply.field_3579.id,
            field_581: LocalisedText.field_1285[field_6187.clientParameters.field_1633.value.id]
        });
        return;
    }
    if (field_6188.method_2457(arg0)) {
        field_6187.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_1281[field_6187.clientParameters.field_1633.value.id])
        );
        field_6187.field_2749.method_2443({
            field_3586: AddFriendReply.field_3580.id,
            field_581: arg0.concat(LocalisedText.field_1281[field_6187.clientParameters.field_1633.value.id])
        });
        return;
    }
    if (field_6188.method_2462(arg0)) {
        field_6187.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            LocalisedText.field_1288[field_6187.clientParameters.field_1633.value.id].concat(
                arg0,
                LocalisedText.field_1289[field_6187.clientParameters.field_1633.value.id]
            )
        );
        field_6187.field_2749.method_2443({
            field_3586: AddFriendReply.field_3582.id,
            field_581: LocalisedText.field_1288[field_6187.clientParameters.field_1633.value.id].concat(
                arg0,
                LocalisedText.field_1289[field_6187.clientParameters.field_1633.value.id]
            )
        });
        return;
    }
    const var5 = field_6187.field_1579.method_1256();
    const var6 = var5.method_1157(ClientProt.field_1519);
    var6.packet.method_179(arg0.length + 1);
    var6.packet.method_643(arg0);
    var5.method_1156(var6);
};

// 855 obf: bootstrap.cbk._rrd._bbz
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    method_4909(var1);
};

// 855 obf: bootstrap.baq.g
method_4909 = (arg0: string) => {
    const var1 = field_6188.method_2441();
    if (arg0 === null) {
        field_6187.field_2749.method_2445({
            field_3586: RemoveFriendReply.field_1157.id,
            field_581: LocalisedText.field_1171[field_6187.clientParameters.field_1633.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1515(arg0, var1);
    if (var2 === null) {
        field_6187.field_2749.method_2445({
            field_3586: RemoveFriendReply.field_1157.id,
            field_581: LocalisedText.field_1171[field_6187.clientParameters.field_1633.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6188.method_2455(); var3++) {
        const var4 = field_6188.method_2452(var3);
        if (field_6188.method_2473(arg0, (var4 as typeof var4 & { field_2734: unknown }).field_2734)) {
            field_6188.method_2454(var3);
            field_6187.field_2489.method_2474();
            field_6187.field_1583.method_2475(method_4910);
            field_6188.method_2472();
            const var5 = field_6187.field_1579.method_1256();
            const var6 = var5.method_1157(ClientProt.field_1518);
            var6.packet.method_179(arg0.length + 1);
            var6.packet.method_643(arg0);
            var5.method_1156(var6);
            return;
        }
    }
    field_6187.field_2749.method_2445({
        field_3586: RemoveFriendReply.field_3585.id,
        field_581: LocalisedText.field_1171[field_6187.clientParameters.field_1633.value.id]
    });
};

// 855 obf: bootstrap.baq.b
method_4910 = (arg0): void => {
    arg0.method_2476();
};

// 855 obf: bootstrap.cbk._smn._bbz
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2760[--arg0.field_2761];
    if (var1.indexOf(StringTools.method_1521(0)) === 0 || var1.indexOf(StringTools.method_1521(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2758[arg0.field_2759++] = field_6188.method_2457(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._smo._bbz
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2760[arg0.field_2761++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2750: string }
            ).field_2750;
            return;
        }
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._snm._bbz
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2752: number }
            ).field_2752;
            return;
        }
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._sny._bbz
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2736: number }
            ).field_2736;
            return;
        }
    }
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._soa._bbz
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6188.method_2467() === field_6188.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6188.method_2455()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6188.method_2452(var1) as (
                    | { field_2734: unknown; field_2735: unknown }
                    | { status: number }
                    | { field_2751: number }
                    | { field_2753: number }
                    | { field_2754: unknown }
                    | { field_2734: unknown }
                    | { field_2750: unknown }
                    | { field_2752: unknown }
                    | { field_2736: unknown }
                    | { field_2737: unknown }
                ) & { field_2737: number }
            ).field_2737;
            return;
        }
    }
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._sno._bbz
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2760[--arg0.field_2761];
    if (var1.indexOf(StringTools.method_1521(0)) === 0 || var1.indexOf(StringTools.method_1521(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2758[arg0.field_2759++] = (method_4911 as ((arg0: string) => number) & typeof method_4911)(var1);
};

// 855 obf: bootstrap.baq.e
method_4911 = (arg0): number => {
    for (let var1 = 0; var1 < field_6188.method_2455(); var1++) {
        if ((field_6188.method_2452(var1) as (| { field_2734: unknown; field_2735: unknown } | { status: number } | { field_2751: number } | { field_2753: number } | { field_2754: unknown } | { field_2734: unknown } | { field_2750: unknown } | { field_2752: unknown } | { field_2736: unknown } | { field_2737: unknown }) & { field_2734: unknown }).field_2734 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 855 obf: bootstrap.baq.d
// 855 obf: bootstrap.baq
export class Friends_ {
    private constructor() {}

    // 855 obf: bootstrap.baq._bg
    // 855 obf: bootstrap.baq.a
    static method_1(
        arg0: {
            // 855 obf: bootstrap._clt
            field_1579: {
                method_1256: () => ServerConnection;
            };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_2489: () => unknown } | { getDisplayName: () => unknown };
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_1633: { value: { id: number } } };
            // 855 obf: bootstrap._clw
            field_3325: typeof ChatHistory;
            // 855 obf: bootstrap._cmj
            field_2749: typeof RelationshipManager;
            // 855 obf: bootstrap._cmt
            field_2489: typeof TransmissionManager;
            // 855 obf: bootstrap._cmw
            field_1583: { method_2475: (arg0: (arg0: { method_2476: () => unknown }) => void) => void };
        },
        arg1: {
            // 855 obf: bootstrap._uks
            method_2467: () => unknown;
            // 855 obf: bootstrap._ukm
            field_2746: unknown;
            // 855 obf: bootstrap._uko
            field_2747: unknown;

            // 855 obf: bootstrap._ujk
            method_2455: () => number;
            // 855 obf: bootstrap._ukq
            field_2748: unknown;

            // 855 obf: bootstrap._uje
            method_2452: (
                arg0: number
            ) =>
                | { field_2734: unknown; field_2735: unknown }
                | { status: number }
                | { field_2751: number }
                | { field_2753: number }
                | { field_2754: unknown }
                | { field_2734: unknown }
                | { field_2750: unknown }
                | { field_2752: unknown }
                | { field_2736: unknown }
                | { field_2737: unknown };

            // 855 obf: bootstrap._uiq
            method_2441: () => number;
            // 855 obf: bootstrap._ujl
            field_2740: number;

            // 855 obf: bootstrap._ulb
            method_2473: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: bootstrap._ujr
            method_2457: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 855 obf: bootstrap._ukd
            method_2462: (arg0: string) => unknown;

            // 855 obf: bootstrap._uji
            method_2454: (arg0: number) => void;

            // 855 obf: bootstrap._ula
            method_2472: () => void;
        }
    ): void {
        field_6187 = arg0;
        field_6188 = arg1;
    }

    // 855 obf: bootstrap.baq._czg
    static readonly method_3494: (arg0: unknown, arg1: unknown) => void = method_4907;

    // 855 obf: bootstrap.baq._czi
    static readonly method_3495: (arg0?: string) => void = method_4908;

    // 855 obf: bootstrap.baq._czk
    static readonly method_3496: (arg0: string) => void = method_4909;

    // 855 obf: bootstrap.baq._czm
    static readonly method_3497: (arg0: {
        // 855 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 855 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 855 obf: bootstrap.length
        length: number;
    }) => number = method_4911;
}

// 855 obf: bootstrap.cbk._rra._bbz
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    let var2 = arg0.field_2760[arg0.field_2761 + 1];
    const var3 = field_6187.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1509);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_179(
        (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var1) +
            (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var2)
    );
    var4.packet.method_643(var1);
    var4.packet.method_643(var2);
    var3.method_1156(var4);
};
