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

// 831 obf: bootstrap.hs.i
let method_5119: (arg0: unknown, arg1: unknown) => void;
// 831 obf: bootstrap.hs.g
let method_5120: (arg0?: string) => void;
// 831 obf: bootstrap.hs.e
let method_5121: (arg0: string) => void;
// 831 obf: bootstrap.hs.b
let method_5122: (arg0: { method_1864: () => void }) => void;
// 831 obf: bootstrap.hs.d
let method_5123: (arg0: {
    // 831 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 831 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 831 obf: bootstrap.length
    length: number;
}) => number;

// 831 obf: bootstrap.hs.h
let field_6780: {
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };

    // 831 obf: bootstrap._clb
    method_1810: () => { method_2753: () => unknown } | { getDisplayName: () => unknown };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._cnv
    field_2178: { method_1899: (arg0: (arg0: { method_1864: () => unknown }) => void) => void };
};
// 831 obf: bootstrap.hs.j
let field_6781: {
    // 831 obf: bootstrap._uhu
    method_2102: () => unknown;
    // 831 obf: bootstrap._uhq
    field_2706: unknown;
    // 831 obf: bootstrap._uhr
    field_2707: unknown;

    // 831 obf: bootstrap._ugo
    method_2091: () => number;
    // 831 obf: bootstrap._uht
    field_2708: unknown;

    // 831 obf: bootstrap._ugi
    method_2088: (
        arg0: number
    ) =>
        | { field_2258: unknown; field_2693: unknown }
        | { status: number }
        | { field_3060: number }
        | { field_3612: number }
        | { field_2709: unknown }
        | { field_2258: unknown }
        | { field_3610: unknown }
        | { field_3611: unknown }
        | { field_2694: unknown }
        | { field_2695: unknown };

    // 831 obf: bootstrap._ufp
    method_2077: () => number;
    // 831 obf: bootstrap._ugp
    field_2700: number;

    // 831 obf: bootstrap._uie
    method_2107: (arg0: unknown, arg1: unknown) => unknown;

    // 831 obf: bootstrap._ugv
    method_1869: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 831 obf: bootstrap._uhj
    method_2097: (arg0: string) => unknown;

    // 831 obf: bootstrap._ugm
    method_2090: (arg0: number) => void;

    // 831 obf: bootstrap._uic
    method_2106: () => void;
};

// 831 obf: bootstrap.re._sli._bcq
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6781.method_2102() === field_6781.field_2706) {
        arg0.field_639[arg0.field_640++] = -2;
    } else if (field_6781.method_2102() === field_6781.field_2707) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = field_6781.method_2091();
    }
};

// 831 obf: bootstrap.re._slj._bcq
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6781.method_2102() === field_6781.field_2708 && var1 < field_6781.method_2091()) {
        const var2 = field_6781.method_2088(var1);
        arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { field_2258: string }).field_2258;
        if ((var2 as typeof var2 & { field_2693: unknown }).field_2693 !== null) {
            arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { field_2693: string }).field_2693;
        } else {
            arg0.field_641[arg0.field_642++] = '';
        }
    } else {
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._sll._bcq
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._sln._bcq
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_3060: number }
            ).field_3060;
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._slq._bcq
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_3612: number }
            ).field_3612;
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._slo._bcq
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._wei
        field_641: number[];
    }
) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_641[arg0.field_642++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_2709: unknown }
            ).field_2709 as NonNullable<typeof arg0.field_641>[number];
            return;
        }
    }
    (arg0.field_641[arg0.field_642++] as NonNullable<typeof arg0.field_641>[number] | number) = 0;
};

// 831 obf: bootstrap.re._rqa._bcq
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640];
    method_5119(var1, var2);
};

// 831 obf: bootstrap.hs.i
method_5119 = (arg0: unknown, arg1: unknown): void => {
    const var1 = field_6780.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3272);
    var2.packet.method_210(1 + (Packet.method_205 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_205)(arg0));
    (var2.packet as { method_221: (arg0: unknown) => void }).method_221(arg0);
    (var2.packet as { method_210: (arg0: unknown) => void }).method_210(arg1);
    var1.method_2385(var2);
};

// 831 obf: bootstrap.re._rqd._bcq
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    method_5120(var1);
};

// 831 obf: bootstrap.hs.g
method_5120 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_6781.method_2077();
    if (arg0 === undefined) {
        return;
    }
    if (field_6781.method_2091() >= field_6781.field_2700) {
        const var3 = (
            field_6780.method_1810() as ({ method_2753: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2753: () => unknown;
            }
        ).method_2753()
            ? LocalisedText.field_2538[field_6780.clientParameters.field_2699.value.id]
            : LocalisedText.field_2537[field_6780.clientParameters.field_2699.value.id];
        field_6780.field_2325.method_1874(ChatType.field_1576, 0, '', '', '', var3);
        field_6780.field_2324.method_2079({
            field_3317: AddFriendReply.field_4219.id,
            field_387: var3
        });
        return;
    }
    const var4 = StringTools.method_45(arg0, var2);
    if (field_6781.method_2107((field_6780.method_1810() as ({ method_2753: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6780.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            LocalisedText.field_2653[field_6780.clientParameters.field_2699.value.id]
        );
        field_6780.field_2324.method_2079({
            field_3317: AddFriendReply.field_3198.id,
            field_387: LocalisedText.field_2653[field_6780.clientParameters.field_2699.value.id]
        });
        return;
    }
    if (field_6781.method_1869(arg0)) {
        field_6780.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2649[field_6780.clientParameters.field_2699.value.id])
        );
        field_6780.field_2324.method_2079({
            field_3317: AddFriendReply.field_3199.id,
            field_387: arg0.concat(LocalisedText.field_2649[field_6780.clientParameters.field_2699.value.id])
        });
        return;
    }
    if (field_6781.method_2097(arg0)) {
        field_6780.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            LocalisedText.field_2656[field_6780.clientParameters.field_2699.value.id].concat(
                arg0,
                LocalisedText.field_2657[field_6780.clientParameters.field_2699.value.id]
            )
        );
        field_6780.field_2324.method_2079({
            field_3317: AddFriendReply.field_4220.id,
            field_387: LocalisedText.field_2656[field_6780.clientParameters.field_2699.value.id].concat(
                arg0,
                LocalisedText.field_2657[field_6780.clientParameters.field_2699.value.id]
            )
        });
        return;
    }
    const var5 = field_6780.field_3318.method_2754();
    const var6 = var5.method_2384(ClientProt.field_3282);
    var6.packet.method_210(arg0.length + 1);
    var6.packet.method_221(arg0);
    var5.method_2385(var6);
};

// 831 obf: bootstrap.re._rqf._bcq
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    method_5121(var1);
};

// 831 obf: bootstrap.hs.e
method_5121 = (arg0: string) => {
    const var1 = field_6781.method_2077();
    if (arg0 === null) {
        field_6780.field_2324.method_2081({
            field_3317: RemoveFriendReply.field_2487.id,
            field_387: LocalisedText.field_2540[field_6780.clientParameters.field_2699.value.id]
        });
        return;
    }
    const var2 = StringTools.method_45(arg0, var1);
    if (var2 === null) {
        field_6780.field_2324.method_2081({
            field_3317: RemoveFriendReply.field_2487.id,
            field_387: LocalisedText.field_2540[field_6780.clientParameters.field_2699.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6781.method_2091(); var3++) {
        const var4 = field_6781.method_2088(var3);
        if (field_6781.method_2107(arg0, (var4 as typeof var4 & { field_2258: unknown }).field_2258)) {
            field_6781.method_2090(var3);
            field_6780.field_2485.method_2108();
            field_6780.field_2178.method_1899(method_5122);
            field_6781.method_2106();
            const var5 = field_6780.field_3318.method_2754();
            const var6 = var5.method_2384(ClientProt.field_3281);
            var6.packet.method_210(arg0.length + 1);
            var6.packet.method_221(arg0);
            var5.method_2385(var6);
            return;
        }
    }
    field_6780.field_2324.method_2081({
        field_3317: RemoveFriendReply.field_2488.id,
        field_387: LocalisedText.field_2540[field_6780.clientParameters.field_2699.value.id]
    });
};

// 831 obf: bootstrap.hs.b
method_5122 = (arg0): void => {
    arg0.method_1864();
};

// 831 obf: bootstrap.re._slr._bcq
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_641[--arg0.field_642];
    if (var1.indexOf(StringTools.method_51(0)) === 0 || var1.indexOf(StringTools.method_51(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_639[arg0.field_640++] = field_6781.method_1869(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._slt._bcq
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_641[arg0.field_642++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_3610: string }
            ).field_3610;
            return;
        }
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._smt._bcq
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_3611: number }
            ).field_3611;
            return;
        }
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._snd._bcq
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_2694: number }
            ).field_2694;
            return;
        }
    }
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._snf._bcq
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6781.method_2102() === field_6781.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6781.method_2091()) {
            arg0.field_639[arg0.field_640++] = (
                field_6781.method_2088(var1) as (
                    | { field_2258: unknown; field_2693: unknown }
                    | { status: number }
                    | { field_3060: number }
                    | { field_3612: number }
                    | { field_2709: unknown }
                    | { field_2258: unknown }
                    | { field_3610: unknown }
                    | { field_3611: unknown }
                    | { field_2694: unknown }
                    | { field_2695: unknown }
                ) & { field_2695: number }
            ).field_2695;
            return;
        }
    }
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._smv._bcq
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_641[--arg0.field_642];
    if (var1.indexOf(StringTools.method_51(0)) === 0 || var1.indexOf(StringTools.method_51(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_639[arg0.field_640++] = (method_5123 as ((arg0: string) => number) & typeof method_5123)(var1);
};

// 831 obf: bootstrap.hs.d
method_5123 = (arg0): number => {
    for (let var1 = 0; var1 < field_6781.method_2091(); var1++) {
        if ((field_6781.method_2088(var1) as (| { field_2258: unknown; field_2693: unknown } | { status: number } | { field_3060: number } | { field_3612: number } | { field_2709: unknown } | { field_2258: unknown } | { field_3610: unknown } | { field_3611: unknown } | { field_2694: unknown } | { field_2695: unknown }) & { field_2258: unknown }).field_2258 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 831 obf: bootstrap.hs.c
// 831 obf: bootstrap.hs
export class Friends_ {
    private constructor() {}

    // 831 obf: bootstrap.hs._bg
    // 831 obf: bootstrap.hs.a
    static method_21(
        arg0: {
            // 831 obf: bootstrap._cms
            field_3318: {
                method_2754: () => ServerConnection;
            };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_2753: () => unknown } | { getDisplayName: () => unknown };
            // 831 obf: bootstrap.clientParameters
            clientParameters: { field_2699: { value: { id: number } } };
            // 831 obf: bootstrap._cmv
            field_2325: typeof ChatHistory;
            // 831 obf: bootstrap._cni
            field_2324: typeof RelationshipManager;
            // 831 obf: bootstrap._cnt
            field_2485: typeof TransmissionManager;
            // 831 obf: bootstrap._cnv
            field_2178: { method_1899: (arg0: (arg0: { method_1864: () => unknown }) => void) => void };
        },
        arg1: {
            // 831 obf: bootstrap._uhu
            method_2102: () => unknown;
            // 831 obf: bootstrap._uhq
            field_2706: unknown;
            // 831 obf: bootstrap._uhr
            field_2707: unknown;

            // 831 obf: bootstrap._ugo
            method_2091: () => number;
            // 831 obf: bootstrap._uht
            field_2708: unknown;

            // 831 obf: bootstrap._ugi
            method_2088: (
                arg0: number
            ) =>
                | { field_2258: unknown; field_2693: unknown }
                | { status: number }
                | { field_3060: number }
                | { field_3612: number }
                | { field_2709: unknown }
                | { field_2258: unknown }
                | { field_3610: unknown }
                | { field_3611: unknown }
                | { field_2694: unknown }
                | { field_2695: unknown };

            // 831 obf: bootstrap._ufp
            method_2077: () => number;
            // 831 obf: bootstrap._ugp
            field_2700: number;

            // 831 obf: bootstrap._uie
            method_2107: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: bootstrap._ugv
            method_1869: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 831 obf: bootstrap._uhj
            method_2097: (arg0: string) => unknown;

            // 831 obf: bootstrap._ugm
            method_2090: (arg0: number) => void;

            // 831 obf: bootstrap._uic
            method_2106: () => void;
        }
    ): void {
        field_6780 = arg0;
        field_6781 = arg1;
    }

    // 831 obf: bootstrap.hs._czh
    static readonly method_3897: (arg0: unknown, arg1: unknown) => void = method_5119;

    // 831 obf: bootstrap.hs._czj
    static readonly method_3898: (arg0?: string) => void = method_5120;

    // 831 obf: bootstrap.hs._czk
    static readonly method_3899: (arg0: string) => void = method_5121;

    // 831 obf: bootstrap.hs._czm
    static readonly method_3900: (arg0: {
        // 831 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 831 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 831 obf: bootstrap.length
        length: number;
    }) => number = method_5123;
}

// 831 obf: bootstrap.re._rqb._bcq
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    let var2 = arg0.field_641[arg0.field_642 + 1];
    const var3 = field_6780.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3273);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_210(
        (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var1) +
            (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var2)
    );
    var4.packet.method_221(var2);
    var4.packet.method_221(var1);
    var3.method_2385(var4);
};
