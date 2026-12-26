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

// 854 obf: bootstrap.bgi.h
let method_5018: (arg0: unknown, arg1: unknown) => void;
// 854 obf: bootstrap.bgi.e
let method_5019: (arg0?: string) => void;
// 854 obf: bootstrap.bgi.d
let method_5020: (arg0: string) => void;
// 854 obf: bootstrap.bgi.b
let method_5021: (arg0: { method_3315: () => void }) => void;
// 854 obf: bootstrap.bgi.c
let method_5022: (arg0: {
    // 854 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 854 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 854 obf: bootstrap.length
    length: number;
}) => number;

// 854 obf: bootstrap.bgi.i
let field_6260: {
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_3311: () => unknown } | { getDisplayName: () => unknown };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._cns
    field_2342: { method_2120: (arg0: (arg0: { method_3315: () => unknown }) => void) => void };
};
// 854 obf: bootstrap.bgi.j
let field_6261: {
    // 854 obf: bootstrap._uks
    method_2781: () => unknown;
    // 854 obf: bootstrap._ukm
    field_3612: unknown;
    // 854 obf: bootstrap._uko
    field_3613: unknown;

    // 854 obf: bootstrap._ujm
    method_2782: () => number;
    // 854 obf: bootstrap._ukq
    field_3340: unknown;

    // 854 obf: bootstrap._ujj
    method_2783: (
        arg0: number
    ) =>
        | { field_59: unknown; field_3614: unknown }
        | { status: number }
        | { field_60: number }
        | { field_3615: number }
        | { field_3616: unknown }
        | { field_59: unknown }
        | { field_3617: unknown }
        | { field_3618: unknown }
        | { field_3619: unknown }
        | { field_3620: unknown };

    // 854 obf: bootstrap._uiv
    method_3306: () => number;
    // 854 obf: bootstrap._ujn
    field_3621: number;

    // 854 obf: bootstrap._ulb
    method_3307: (arg0: unknown, arg1: unknown) => unknown;

    // 854 obf: bootstrap._ujs
    method_3308: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 854 obf: bootstrap._ukg
    method_2338: (arg0: string) => unknown;

    // 854 obf: bootstrap._ujl
    method_3309: (arg0: number) => void;

    // 854 obf: bootstrap._ula
    method_3310: () => void;
};

// 854 obf: bootstrap.zv._smp._bcb
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6261.method_2781() === field_6261.field_3612) {
        arg0.field_2643[arg0.field_2644++] = -2;
    } else if (field_6261.method_2781() === field_6261.field_3613) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = field_6261.method_2782();
    }
};

// 854 obf: bootstrap.zv._smq._bcb
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6261.method_2781() === field_6261.field_3340 && var1 < field_6261.method_2782()) {
        const var2 = field_6261.method_2783(var1);
        arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { field_59: string }).field_59;
        if ((var2 as typeof var2 & { field_3614: unknown }).field_3614 !== null) {
            arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { field_3614: string }).field_3614;
        } else {
            arg0.field_2645[arg0.field_2646++] = '';
        }
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._smr._bcb
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._sms._bcb
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_60: number }
            ).field_60;
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._smu._bcb
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3615: number }
            ).field_3615;
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._smt._bcb
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._whs
        field_2645: number[];
    }
) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2645[arg0.field_2646++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3616: unknown }
            ).field_3616 as NonNullable<typeof arg0.field_2645>[number];
            return;
        }
    }
    (arg0.field_2645[arg0.field_2646++] as NonNullable<typeof arg0.field_2645>[number] | number) = 0;
};

// 854 obf: bootstrap.zv._rrp._bcb
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644];
    method_5018(var1, var2);
};

// 854 obf: bootstrap.bgi.h
method_5018 = (arg0: unknown, arg1: unknown): void => {
    const var1 = field_6260.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_3006);
    var2.packet.method_149(1 + (Packet.method_144 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_144)(arg0));
    (var2.packet as { method_149: (arg0: unknown) => void }).method_149(arg1);
    (var2.packet as { method_159: (arg0: unknown) => void }).method_159(arg0);
    var1.method_2436(var2);
};

// 854 obf: bootstrap.zv._rrt._bcb
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    method_5019(var1);
};

// 854 obf: bootstrap.bgi.e
method_5019 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_6261.method_3306();
    if (arg0 === undefined) {
        return;
    }
    if (field_6261.method_2782() >= field_6261.field_3621) {
        const var3 = (
            field_6260.method_2311() as ({ method_3311: () => unknown } | { getDisplayName: () => unknown }) & {
                method_3311: () => unknown;
            }
        ).method_3311()
            ? LocalisedText.field_2050[field_6260.clientParameters.field_2597.value.id]
            : LocalisedText.field_2049[field_6260.clientParameters.field_2597.value.id];
        field_6260.field_2900.addChat(ChatType.field_2867, 0, '', '', '', var3);
        field_6260.field_2899.method_3312({
            field_3622: AddFriendReply.field_3610.id,
            field_1098: var3
        });
        return;
    }
    const var4 = StringTools.method_992(arg0, var2);
    if (field_6261.method_3307((field_6260.method_2311() as ({ method_3311: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6260.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            LocalisedText.field_2166[field_6260.clientParameters.field_2597.value.id]
        );
        field_6260.field_2899.method_3312({
            field_3622: AddFriendReply.field_3608.id,
            field_1098: LocalisedText.field_2166[field_6260.clientParameters.field_2597.value.id]
        });
        return;
    }
    if (field_6261.method_3308(arg0)) {
        field_6260.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2162[field_6260.clientParameters.field_2597.value.id])
        );
        field_6260.field_2899.method_3312({
            field_3622: AddFriendReply.field_3609.id,
            field_1098: arg0.concat(LocalisedText.field_2162[field_6260.clientParameters.field_2597.value.id])
        });
        return;
    }
    if (field_6261.method_2338(arg0)) {
        field_6260.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            LocalisedText.field_2169[field_6260.clientParameters.field_2597.value.id].concat(
                arg0,
                LocalisedText.field_2170[field_6260.clientParameters.field_2597.value.id]
            )
        );
        field_6260.field_2899.method_3312({
            field_3622: AddFriendReply.field_3611.id,
            field_1098: LocalisedText.field_2169[field_6260.clientParameters.field_2597.value.id].concat(
                arg0,
                LocalisedText.field_2170[field_6260.clientParameters.field_2597.value.id]
            )
        });
        return;
    }
    const var5 = field_6260.field_3052.getConnection();
    const var6 = var5.method_2435(ClientProt.field_3016);
    var6.packet.method_149(arg0.length + 1);
    var6.packet.method_159(arg0);
    var5.method_2436(var6);
};

// 854 obf: bootstrap.zv._rrv._bcb
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    method_5020(var1);
};

// 854 obf: bootstrap.bgi.d
method_5020 = (arg0: string) => {
    const var1 = field_6261.method_3306();
    if (arg0 === null) {
        field_6260.field_2899.method_3313({
            field_3622: RemoveFriendReply.field_2038.id,
            field_1098: LocalisedText.field_2052[field_6260.clientParameters.field_2597.value.id]
        });
        return;
    }
    const var2 = StringTools.method_992(arg0, var1);
    if (var2 === null) {
        field_6260.field_2899.method_3313({
            field_3622: RemoveFriendReply.field_2038.id,
            field_1098: LocalisedText.field_2052[field_6260.clientParameters.field_2597.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6261.method_2782(); var3++) {
        const var4 = field_6261.method_2783(var3);
        if (field_6261.method_3307(arg0, (var4 as typeof var4 & { field_59: unknown }).field_59)) {
            field_6261.method_3309(var3);
            field_6260.field_3351.method_3314();
            field_6260.field_2342.method_2120(method_5021);
            field_6261.method_3310();
            const var5 = field_6260.field_3052.getConnection();
            const var6 = var5.method_2435(ClientProt.field_3015);
            var6.packet.method_149(arg0.length + 1);
            var6.packet.method_159(arg0);
            var5.method_2436(var6);
            return;
        }
    }
    field_6260.field_2899.method_3313({
        field_3622: RemoveFriendReply.field_3605.id,
        field_1098: LocalisedText.field_2052[field_6260.clientParameters.field_2597.value.id]
    });
};

// 854 obf: bootstrap.bgi.b
method_5021 = (arg0): void => {
    arg0.method_3315();
};

// 854 obf: bootstrap.zv._smv._bcb
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2645[--arg0.field_2646];
    if (var1.indexOf(StringTools.method_998(0)) === 0 || var1.indexOf(StringTools.method_998(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2643[arg0.field_2644++] = field_6261.method_3308(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._smx._bcb
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2645[arg0.field_2646++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3617: string }
            ).field_3617;
            return;
        }
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._snv._bcb
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3618: number }
            ).field_3618;
            return;
        }
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._sof._bcb
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3619: number }
            ).field_3619;
            return;
        }
    }
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._soh._bcb
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6261.method_2781() === field_6261.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6261.method_2782()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6261.method_2783(var1) as (
                    | { field_59: unknown; field_3614: unknown }
                    | { status: number }
                    | { field_60: number }
                    | { field_3615: number }
                    | { field_3616: unknown }
                    | { field_59: unknown }
                    | { field_3617: unknown }
                    | { field_3618: unknown }
                    | { field_3619: unknown }
                    | { field_3620: unknown }
                ) & { field_3620: number }
            ).field_3620;
            return;
        }
    }
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._snx._bcb
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2645[--arg0.field_2646];
    if (var1.indexOf(StringTools.method_998(0)) === 0 || var1.indexOf(StringTools.method_998(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2643[arg0.field_2644++] = (method_5022 as ((arg0: string) => number) & typeof method_5022)(var1);
};

// 854 obf: bootstrap.bgi.c
method_5022 = (arg0): number => {
    for (let var1 = 0; var1 < field_6261.method_2782(); var1++) {
        if ((field_6261.method_2783(var1) as (| { field_59: unknown; field_3614: unknown } | { status: number } | { field_60: number } | { field_3615: number } | { field_3616: unknown } | { field_59: unknown } | { field_3617: unknown } | { field_3618: unknown } | { field_3619: unknown } | { field_3620: unknown }) & { field_59: unknown }).field_59 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 854 obf: bootstrap.bgi.g
// 854 obf: bootstrap.bgi
export class Friends {
    private constructor() {}

    // 854 obf: bootstrap.bgi._bg
    // 854 obf: bootstrap.bgi.a
    static method_1(
        arg0: {
            // 854 obf: bootstrap._cmn
            field_3052: {
                getConnection: () => ServerConnection;
            };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_3311: () => unknown } | { getDisplayName: () => unknown };
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2597: { value: { id: number } } };
            // 854 obf: bootstrap._cmr
            field_2900: typeof ChatHistory;
            // 854 obf: bootstrap._cnh
            field_2899: typeof RelationshipManager;
            // 854 obf: bootstrap._cno
            field_3351: typeof TransmissionManager;
            // 854 obf: bootstrap._cns
            field_2342: { method_2120: (arg0: (arg0: { method_3315: () => unknown }) => void) => void };
        },
        arg1: {
            // 854 obf: bootstrap._uks
            method_2781: () => unknown;
            // 854 obf: bootstrap._ukm
            field_3612: unknown;
            // 854 obf: bootstrap._uko
            field_3613: unknown;

            // 854 obf: bootstrap._ujm
            method_2782: () => number;
            // 854 obf: bootstrap._ukq
            field_3340: unknown;

            // 854 obf: bootstrap._ujj
            method_2783: (
                arg0: number
            ) =>
                | { field_59: unknown; field_3614: unknown }
                | { status: number }
                | { field_60: number }
                | { field_3615: number }
                | { field_3616: unknown }
                | { field_59: unknown }
                | { field_3617: unknown }
                | { field_3618: unknown }
                | { field_3619: unknown }
                | { field_3620: unknown };

            // 854 obf: bootstrap._uiv
            method_3306: () => number;
            // 854 obf: bootstrap._ujn
            field_3621: number;

            // 854 obf: bootstrap._ulb
            method_3307: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: bootstrap._ujs
            method_3308: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 854 obf: bootstrap._ukg
            method_2338: (arg0: string) => unknown;

            // 854 obf: bootstrap._ujl
            method_3309: (arg0: number) => void;

            // 854 obf: bootstrap._ula
            method_3310: () => void;
        }
    ): void {
        field_6260 = arg0;
        field_6261 = arg1;
    }

    // 854 obf: bootstrap.bgi._czp
    static readonly method_3316: (arg0: unknown, arg1: unknown) => void = method_5018;

    // 854 obf: bootstrap.bgi._czr
    static readonly method_3317: (arg0?: string) => void = method_5019;

    // 854 obf: bootstrap.bgi._czs
    static readonly method_3318: (arg0: string) => void = method_5020;

    // 854 obf: bootstrap.bgi._czt
    static readonly method_3319: (arg0: {
        // 854 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 854 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 854 obf: bootstrap.length
        length: number;
    }) => number = method_5022;
}

// 854 obf: bootstrap.zv._rrr._bcb
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    let var2 = arg0.field_2645[arg0.field_2646 + 1];
    const var3 = field_6260.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_3007);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_149(
        (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var1) +
            (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var2)
    );
    var4.packet.method_159(var2);
    var4.packet.method_159(var1);
    var3.method_2436(var4);
};
