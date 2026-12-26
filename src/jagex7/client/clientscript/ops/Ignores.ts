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

// 855 obf: bootstrap.blh.g
let method_5072: (arg0: string, arg1: boolean) => void;
// 855 obf: bootstrap.blh.e
let method_5073: (arg0: string) => void;
// 855 obf: bootstrap.blh.c
let method_5074: (arg0: string) => number;

// 855 obf: bootstrap.blh.a
let field_6497: {
    // 855 obf: bootstrap._uks
    method_2467: () => unknown;
    // 855 obf: bootstrap._ukq
    field_2748: unknown;

    // 855 obf: bootstrap._ujw
    method_2461: () => number;

    // 855 obf: bootstrap._ujs
    method_2458: (
        arg0: unknown
    ) => { field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean };
    // 855 obf: bootstrap._ujx
    field_2743: number;

    // 855 obf: bootstrap._uiq
    method_2441: () => number;

    // 855 obf: bootstrap._ulb
    method_2473: (arg0: unknown, arg1: unknown) => unknown;

    // 855 obf: bootstrap._ukd
    method_2462: (arg0: string) => unknown;

    // 855 obf: bootstrap._ujr
    method_2457: (arg0: string) => unknown;

    // 855 obf: bootstrap._ujv
    method_2460: (arg0: number) => void;

    // 855 obf: bootstrap._ula
    method_2472: () => void;
    // 855 obf: bootstrap._ukm
    field_2746: unknown;
    // 855 obf: bootstrap._uko
    field_2747: unknown;
};
// 855 obf: bootstrap.blh.b
let field_6498: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_2489: () => unknown } | { getDisplayName: () => unknown };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
};

// 855 obf: bootstrap.cbk._snd._bbz
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6497.method_2467() === field_6497.field_2748 && var1 < field_6497.method_2461()) {
        const var2 = field_6497.method_2458(var1);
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

// 855 obf: bootstrap.cbk._sng._bbz
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2760[--arg0.field_2761];
    if (var1.indexOf(StringTools.method_1521(0)) === 0 || var1.indexOf(StringTools.method_1521(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2758[arg0.field_2759++] = method_5074(var1) !== -1 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rre._bbz
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    return method_5072(var1, false);
};

// 855 obf: bootstrap.cbk._rro._bbz
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    return method_5072(var1, true);
};

// 855 obf: bootstrap.blh.g
method_5072 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6497.method_2461() >= field_6497.field_2743) {
        const var1 = (
            field_6498.method_1149() as ({ method_2489: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2489: () => unknown;
            }
        ).method_2489()
            ? LocalisedText.field_1283[field_6498.clientParameters.field_1633.value.id]
            : LocalisedText.field_1282[field_6498.clientParameters.field_1633.value.id];
        field_6498.field_3325.addChat(ChatType.field_2703, 0, '', '', '', var1);
        field_6498.field_2749.method_2447({
            field_3586: AddIgnoreReply.field_3857.id,
            field_581: var1
        });
        return;
    }
    const var2 = StringTools.method_1515(arg0, field_6497.method_2441());
    if (var2 === null) {
        return;
    }
    if (field_6497.method_2473((field_6498.method_1149() as ({ method_2489: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6498.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            LocalisedText.field_1286[field_6498.clientParameters.field_1633.value.id]
        );
        field_6498.field_2749.method_2447({
            field_3586: AddIgnoreReply.field_3579.id,
            field_581: LocalisedText.field_1286[field_6498.clientParameters.field_1633.value.id]
        });
        return;
    }
    if (field_6497.method_2462(arg0)) {
        field_6498.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_1284[field_6498.clientParameters.field_1633.value.id])
        );
        field_6498.field_2749.method_2447({
            field_3586: AddIgnoreReply.field_3580.id,
            field_581: arg0.concat(LocalisedText.field_1284[field_6498.clientParameters.field_1633.value.id])
        });
        return;
    }
    if (field_6497.method_2457(arg0)) {
        field_6498.field_3325.addChat(
            ChatType.field_2703,
            0,
            '',
            '',
            '',
            LocalisedText.field_1290[field_6498.clientParameters.field_1633.value.id].concat(
                arg0,
                LocalisedText.field_1291[field_6498.clientParameters.field_1633.value.id]
            )
        );
        field_6498.field_2749.method_2447({
            field_3586: AddIgnoreReply.field_3858.id,
            field_581: LocalisedText.field_1290[field_6498.clientParameters.field_1633.value.id].concat(
                arg0,
                LocalisedText.field_1291[field_6498.clientParameters.field_1633.value.id]
            )
        });
        return;
    }
    const var3 = field_6498.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1514);
    var4.packet.method_179(arg0.length + 2);
    var4.packet.method_643(arg0);
    var4.packet.method_179(arg1 ? 1 : 0);
    var3.method_1156(var4);
};

// 855 obf: bootstrap.cbk._rrg._bbz
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    method_5073(var1);
};

// 855 obf: bootstrap.blh.e
method_5073 = (arg0: string) => {
    const var1 = field_6497.method_2441();
    if (arg0 === null) {
        field_6498.field_2749.method_2449({
            field_3586: RemoveIgnoreReply.field_1157.id,
            field_581: LocalisedText.field_1173[field_6498.clientParameters.field_1633.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1515(arg0, var1);
    if (var2 === null) {
        field_6498.field_2749.method_2449({
            field_3586: RemoveIgnoreReply.field_1157.id,
            field_581: LocalisedText.field_1173[field_6498.clientParameters.field_1633.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6497.method_2461(); var3++) {
        if (field_6497.method_2473(arg0, (field_6497.method_2458(var3) as ({ field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean }) & { field_2734: unknown }).field_2734)) {
            field_6497.method_2460(var3);
            field_6498.field_2489.method_2474();
            field_6497.method_2472();
            const var4 = field_6498.field_1579.method_1256();
            const var5 = var4.method_1157(ClientProt.field_1513);
            var5.packet.method_179(arg0.length + 1);
            var5.packet.method_643(arg0);
            var4.method_1156(var5);
            return;
        }
    }
    field_6498.field_2749.method_2449({
        field_3586: RemoveIgnoreReply.field_3585.id,
        field_581: LocalisedText.field_1173[field_6498.clientParameters.field_1633.value.id]
    });
};

// 855 obf: bootstrap.blh.d
// 855 obf: bootstrap.blh
export class Ignores_ {
    private constructor() {}

    // 855 obf: bootstrap.blh._bg
    // 855 obf: bootstrap.blh.h
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cka
            method_1149: () => { method_2489: () => unknown } | { getDisplayName: () => unknown };
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_1633: { value: { id: number } } };
            // 855 obf: bootstrap._clw
            field_3325: typeof ChatHistory;
            // 855 obf: bootstrap._cmj
            field_2749: typeof RelationshipManager;
            // 855 obf: bootstrap._clt
            field_1579: {
                method_1256: () => ServerConnection;
            };
            // 855 obf: bootstrap._cmt
            field_2489: typeof TransmissionManager;
        },
        arg1: {
            // 855 obf: bootstrap._uks
            method_2467: () => unknown;
            // 855 obf: bootstrap._ukq
            field_2748: unknown;

            // 855 obf: bootstrap._ujw
            method_2461: () => number;

            // 855 obf: bootstrap._ujs
            method_2458: (
                arg0: unknown
            ) => { field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean };
            // 855 obf: bootstrap._ujx
            field_2743: number;

            // 855 obf: bootstrap._uiq
            method_2441: () => number;

            // 855 obf: bootstrap._ulb
            method_2473: (arg0: unknown, arg1: unknown) => unknown;

            // 855 obf: bootstrap._ukd
            method_2462: (arg0: string) => unknown;

            // 855 obf: bootstrap._ujr
            method_2457: (arg0: string) => unknown;

            // 855 obf: bootstrap._ujv
            method_2460: (arg0: number) => void;

            // 855 obf: bootstrap._ula
            method_2472: () => void;
            // 855 obf: bootstrap._ukm
            field_2746: unknown;
            // 855 obf: bootstrap._uko
            field_2747: unknown;
        }
    ): void {
        field_6498 = arg0;
        field_6497 = arg1;
    }

    // 855 obf: bootstrap.blh._qlk
    static readonly method_3743: (arg0: string, arg1: boolean) => void = method_5072;

    // 855 obf: bootstrap.blh._qlm
    static readonly method_3744: (arg0: string) => void = method_5073;
}

// 855 obf: bootstrap.cbk._snb._bbz
ClientScriptOpCode._ignore_count.execute = (arg0: ClientScriptState): void => {
    if (field_6497.method_2467() === field_6497.field_2746) {
        arg0.field_2758[arg0.field_2759++] = -2;
    } else if (field_6497.method_2467() === field_6497.field_2747) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = field_6497.method_2461();
    }
};

// 855 obf: bootstrap.cbk._sne._bbz
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._whf
        field_2760: number[];
    }
) => {
    if (field_6497.method_2467() === field_6497.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6497.method_2461()) {
            arg0.field_2760[arg0.field_2761++] = (
                field_6497.method_2458(var1) as (
                    { field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean }
                ) & {
                    field_2754: unknown;
                }
            ).field_2754 as NonNullable<typeof arg0.field_2760>[number];
            return;
        }
    }
    (arg0.field_2760[arg0.field_2761++] as NonNullable<typeof arg0.field_2760>[number] | number) = 0;
};

// 855 obf: bootstrap.cbk._snt._bbz
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: boolean[];
    }
) => {
    if (field_6497.method_2467() === field_6497.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6497.method_2461()) {
            arg0.field_2758[arg0.field_2759++] = (
                field_6497.method_2458(var1) as (
                    { field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_2758>[number];
            return;
        }
    }
    (arg0.field_2758[arg0.field_2759++] as NonNullable<typeof arg0.field_2758>[number] | boolean) = false;
};

// 855 obf: bootstrap.cbk._snw._bbz
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6497.method_2467() === field_6497.field_2748) {
        const var1 = arg0.field_2758[--arg0.field_2759];
        if (var1 < field_6497.method_2461()) {
            arg0.field_2760[arg0.field_2761++] = (
                field_6497.method_2458(var1) as (
                    { field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean }
                ) & {
                    field_2734: string;
                }
            ).field_2734;
            return;
        }
    }
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._snq._bbz
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2760[--arg0.field_2761];
    if (var1.indexOf(StringTools.method_1521(0)) === 0 || var1.indexOf(StringTools.method_1521(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2758[arg0.field_2759++] = method_5074(var1);
};

// 855 obf: bootstrap.blh.c
method_5074 = (arg0: string): number => {
    const var1 = field_6497.method_2441();
    const var2 = StringTools.method_1515(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6497.method_2461(); var3++) {
        if (field_6497.method_2473((field_6497.method_2458(var3) as ({ field_2734: unknown; field_2735: unknown } | { field_2734: unknown } | { field_2754: unknown } | { temp: boolean }) & { field_2734: unknown }).field_2734, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 855 obf: bootstrap.cbk._rrh._bbz
ClientScriptOpCode._ignore_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    let var2 = arg0.field_2760[arg0.field_2761 + 1];
    const var3 = field_6498.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1515);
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
