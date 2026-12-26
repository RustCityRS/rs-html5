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

// 831 obf: bootstrap.bcs.a
let method_4785: (arg0: string, arg1: boolean) => void;
// 831 obf: bootstrap.bcs.g
let method_4786: (arg0: string) => void;
// 831 obf: bootstrap.bcs.c
let method_4787: (arg0: string) => number;

// 831 obf: bootstrap.bcs.d
let field_6032: {
    // 831 obf: bootstrap._uhu
    method_2102: () => unknown;
    // 831 obf: bootstrap._uht
    field_2708: unknown;

    // 831 obf: bootstrap._uhb
    method_2096: () => number;

    // 831 obf: bootstrap._ugw
    method_2093: (
        arg0: unknown
    ) => { field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean };
    // 831 obf: bootstrap._uhd
    field_2703: number;

    // 831 obf: bootstrap._ufp
    method_2077: () => number;

    // 831 obf: bootstrap._uie
    method_2107: (arg0: unknown, arg1: unknown) => unknown;

    // 831 obf: bootstrap._uhj
    method_2097: (arg0: string) => unknown;

    // 831 obf: bootstrap._ugv
    method_1869: (arg0: string) => unknown;

    // 831 obf: bootstrap._ugz
    method_2095: (arg0: number) => void;

    // 831 obf: bootstrap._uic
    method_2106: () => void;
    // 831 obf: bootstrap._uhq
    field_2706: unknown;
    // 831 obf: bootstrap._uhr
    field_2707: unknown;
};
// 831 obf: bootstrap.bcs.b
let field_6033: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_2753: () => unknown } | { getDisplayName: () => unknown };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
};

// 831 obf: bootstrap.re._smi._bcq
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6032.method_2102() === field_6032.field_2708 && var1 < field_6032.method_2096()) {
        const var2 = field_6032.method_2093(var1);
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

// 831 obf: bootstrap.re._smm._bcq
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_641[--arg0.field_642];
    if (var1.indexOf(StringTools.method_51(0)) === 0 || var1.indexOf(StringTools.method_51(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_639[arg0.field_640++] = method_4787(var1) !== -1 ? 1 : 0;
};

// 831 obf: bootstrap.re._rqg._bcq
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    return method_4785(var1, false);
};

// 831 obf: bootstrap.re._rqp._bcq
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    return method_4785(var1, true);
};

// 831 obf: bootstrap.bcs.a
method_4785 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6032.method_2096() >= field_6032.field_2703) {
        const var1 = (
            field_6033.method_1810() as ({ method_2753: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2753: () => unknown;
            }
        ).method_2753()
            ? LocalisedText.field_2651[field_6033.clientParameters.field_2699.value.id]
            : LocalisedText.field_2650[field_6033.clientParameters.field_2699.value.id];
        field_6033.field_2325.method_1874(ChatType.field_1576, 0, '', '', '', var1);
        field_6033.field_2324.method_2083({
            field_3317: AddIgnoreReply.field_3200.id,
            field_387: var1
        });
        return;
    }
    const var2 = StringTools.method_45(arg0, field_6032.method_2077());
    if (var2 === null) {
        return;
    }
    if (field_6032.method_2107((field_6033.method_1810() as ({ method_2753: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6033.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            LocalisedText.field_2654[field_6033.clientParameters.field_2699.value.id]
        );
        field_6033.field_2324.method_2083({
            field_3317: AddIgnoreReply.field_3198.id,
            field_387: LocalisedText.field_2654[field_6033.clientParameters.field_2699.value.id]
        });
        return;
    }
    if (field_6032.method_2097(arg0)) {
        field_6033.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2652[field_6033.clientParameters.field_2699.value.id])
        );
        field_6033.field_2324.method_2083({
            field_3317: AddIgnoreReply.field_3199.id,
            field_387: arg0.concat(LocalisedText.field_2652[field_6033.clientParameters.field_2699.value.id])
        });
        return;
    }
    if (field_6032.method_1869(arg0)) {
        field_6033.field_2325.method_1874(
            ChatType.field_1576,
            0,
            '',
            '',
            '',
            LocalisedText.field_2658[field_6033.clientParameters.field_2699.value.id].concat(
                arg0,
                LocalisedText.field_2659[field_6033.clientParameters.field_2699.value.id]
            )
        );
        field_6033.field_2324.method_2083({
            field_3317: AddIgnoreReply.field_3201.id,
            field_387: LocalisedText.field_2658[field_6033.clientParameters.field_2699.value.id].concat(
                arg0,
                LocalisedText.field_2659[field_6033.clientParameters.field_2699.value.id]
            )
        });
        return;
    }
    const var3 = field_6033.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3278);
    var4.packet.method_210(arg0.length + 2);
    var4.packet.method_221(arg0);
    var4.packet.method_210(arg1 ? 1 : 0);
    var3.method_2385(var4);
};

// 831 obf: bootstrap.re._rqh._bcq
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    method_4786(var1);
};

// 831 obf: bootstrap.bcs.g
method_4786 = (arg0: string) => {
    const var1 = field_6032.method_2077();
    if (arg0 === null) {
        field_6033.field_2324.method_2085({
            field_3317: RemoveIgnoreReply.field_2487.id,
            field_387: LocalisedText.field_2542[field_6033.clientParameters.field_2699.value.id]
        });
        return;
    }
    const var2 = StringTools.method_45(arg0, var1);
    if (var2 === null) {
        field_6033.field_2324.method_2085({
            field_3317: RemoveIgnoreReply.field_2487.id,
            field_387: LocalisedText.field_2542[field_6033.clientParameters.field_2699.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6032.method_2096(); var3++) {
        if (field_6032.method_2107(arg0, (field_6032.method_2093(var3) as ({ field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean }) & { field_2258: unknown }).field_2258)) {
            field_6032.method_2095(var3);
            field_6033.field_2485.method_2108();
            field_6032.method_2106();
            const var4 = field_6033.field_3318.method_2754();
            const var5 = var4.method_2384(ClientProt.field_3277);
            var5.packet.method_210(arg0.length + 1);
            var5.packet.method_221(arg0);
            var4.method_2385(var5);
            return;
        }
    }
    field_6033.field_2324.method_2085({
        field_3317: RemoveIgnoreReply.field_2488.id,
        field_387: LocalisedText.field_2542[field_6033.clientParameters.field_2699.value.id]
    });
};

// 831 obf: bootstrap.bcs.e
// 831 obf: bootstrap.bcs
export class Ignores_ {
    private constructor() {}

    // 831 obf: bootstrap.bcs._bg
    // 831 obf: bootstrap.bcs.h
    static method_21(
        arg0: {
            // 831 obf: bootstrap._clb
            method_1810: () => { method_2753: () => unknown } | { getDisplayName: () => unknown };
            // 831 obf: bootstrap.clientParameters
            clientParameters: { field_2699: { value: { id: number } } };
            // 831 obf: bootstrap._cmv
            field_2325: typeof ChatHistory;
            // 831 obf: bootstrap._cni
            field_2324: typeof RelationshipManager;
            // 831 obf: bootstrap._cms
            field_3318: {
                method_2754: () => ServerConnection;
            };
            // 831 obf: bootstrap._cnt
            field_2485: typeof TransmissionManager;
        },
        arg1: {
            // 831 obf: bootstrap._uhu
            method_2102: () => unknown;
            // 831 obf: bootstrap._uht
            field_2708: unknown;

            // 831 obf: bootstrap._uhb
            method_2096: () => number;

            // 831 obf: bootstrap._ugw
            method_2093: (
                arg0: unknown
            ) => { field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean };
            // 831 obf: bootstrap._uhd
            field_2703: number;

            // 831 obf: bootstrap._ufp
            method_2077: () => number;

            // 831 obf: bootstrap._uie
            method_2107: (arg0: unknown, arg1: unknown) => unknown;

            // 831 obf: bootstrap._uhj
            method_2097: (arg0: string) => unknown;

            // 831 obf: bootstrap._ugv
            method_1869: (arg0: string) => unknown;

            // 831 obf: bootstrap._ugz
            method_2095: (arg0: number) => void;

            // 831 obf: bootstrap._uic
            method_2106: () => void;
            // 831 obf: bootstrap._uhq
            field_2706: unknown;
            // 831 obf: bootstrap._uhr
            field_2707: unknown;
        }
    ): void {
        field_6033 = arg0;
        field_6032 = arg1;
    }

    // 831 obf: bootstrap.bcs._qjp
    static readonly method_2755: (arg0: string, arg1: boolean) => void = method_4785;

    // 831 obf: bootstrap.bcs._qjr
    static readonly method_2756: (arg0: string) => void = method_4786;
}

// 831 obf: bootstrap.re._smh._bcq
ClientScriptOpCode._ignore_count.execute = (arg0: ClientScriptState): void => {
    if (field_6032.method_2102() === field_6032.field_2706) {
        arg0.field_639[arg0.field_640++] = -2;
    } else if (field_6032.method_2102() === field_6032.field_2707) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = field_6032.method_2096();
    }
};

// 831 obf: bootstrap.re._smk._bcq
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._wei
        field_641: number[];
    }
) => {
    if (field_6032.method_2102() === field_6032.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6032.method_2096()) {
            arg0.field_641[arg0.field_642++] = (
                field_6032.method_2093(var1) as (
                    { field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean }
                ) & {
                    field_2709: unknown;
                }
            ).field_2709 as NonNullable<typeof arg0.field_641>[number];
            return;
        }
    }
    (arg0.field_641[arg0.field_642++] as NonNullable<typeof arg0.field_641>[number] | number) = 0;
};

// 831 obf: bootstrap.re._smz._bcq
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: boolean[];
    }
) => {
    if (field_6032.method_2102() === field_6032.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6032.method_2096()) {
            arg0.field_639[arg0.field_640++] = (
                field_6032.method_2093(var1) as (
                    { field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_639>[number];
            return;
        }
    }
    (arg0.field_639[arg0.field_640++] as NonNullable<typeof arg0.field_639>[number] | boolean) = false;
};

// 831 obf: bootstrap.re._snc._bcq
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6032.method_2102() === field_6032.field_2708) {
        const var1 = arg0.field_639[--arg0.field_640];
        if (var1 < field_6032.method_2096()) {
            arg0.field_641[arg0.field_642++] = (
                field_6032.method_2093(var1) as (
                    { field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean }
                ) & {
                    field_2258: string;
                }
            ).field_2258;
            return;
        }
    }
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._smx._bcq
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_641[--arg0.field_642];
    if (var1.indexOf(StringTools.method_51(0)) === 0 || var1.indexOf(StringTools.method_51(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_639[arg0.field_640++] = method_4787(var1);
};

// 831 obf: bootstrap.bcs.c
method_4787 = (arg0: string): number => {
    const var1 = field_6032.method_2077();
    const var2 = StringTools.method_45(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6032.method_2096(); var3++) {
        if (field_6032.method_2107((field_6032.method_2093(var3) as ({ field_2258: unknown; field_2693: unknown } | { field_2258: unknown } | { field_2709: unknown } | { temp: boolean }) & { field_2258: unknown }).field_2258, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 831 obf: bootstrap.re._rqj._bcq
ClientScriptOpCode._ignore_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    let var2 = arg0.field_641[arg0.field_642 + 1];
    const var3 = field_6033.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3279);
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
