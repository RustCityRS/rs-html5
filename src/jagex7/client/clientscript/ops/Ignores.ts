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

// 854 obf: bootstrap.bdl.h
let method_5026: (arg0: string, arg1: boolean) => void;
// 854 obf: bootstrap.bdl.e
let method_5027: (arg0: string) => void;
// 854 obf: bootstrap.bdl.b
let method_5028: (arg0: string) => number;

// 854 obf: bootstrap.bdl.c
let field_6293: {
    // 854 obf: bootstrap._uks
    method_2781: () => unknown;
    // 854 obf: bootstrap._ukq
    field_3340: unknown;

    // 854 obf: bootstrap._ujy
    method_3368: () => number;

    // 854 obf: bootstrap._ujt
    method_3369: (
        arg0: unknown
    ) => { field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean };
    // 854 obf: bootstrap._uka
    field_3664: number;

    // 854 obf: bootstrap._uiv
    method_3306: () => number;

    // 854 obf: bootstrap._ulb
    method_3307: (arg0: unknown, arg1: unknown) => unknown;

    // 854 obf: bootstrap._ukg
    method_2338: (arg0: string) => unknown;

    // 854 obf: bootstrap._ujs
    method_3308: (arg0: string) => unknown;

    // 854 obf: bootstrap._ujx
    method_3370: (arg0: number) => void;

    // 854 obf: bootstrap._ula
    method_3310: () => void;
    // 854 obf: bootstrap._ukm
    field_3612: unknown;
    // 854 obf: bootstrap._uko
    field_3613: unknown;
};
// 854 obf: bootstrap.bdl.a
let field_6294: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_3311: () => unknown } | { getDisplayName: () => unknown };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
};

// 854 obf: bootstrap.zv._snn._bcb
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6293.method_2781() === field_6293.field_3340 && var1 < field_6293.method_3368()) {
        const var2 = field_6293.method_3369(var1);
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

// 854 obf: bootstrap.zv._snq._bcb
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2645[--arg0.field_2646];
    if (var1.indexOf(StringTools.method_998(0)) === 0 || var1.indexOf(StringTools.method_998(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2643[arg0.field_2644++] = method_5028(var1) !== -1 ? 1 : 0;
};

// 854 obf: bootstrap.zv._rrw._bcb
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    return method_5026(var1, false);
};

// 854 obf: bootstrap.zv._rsg._bcb
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    return method_5026(var1, true);
};

// 854 obf: bootstrap.bdl.h
method_5026 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6293.method_3368() >= field_6293.field_3664) {
        const var1 = (
            field_6294.method_2311() as ({ method_3311: () => unknown } | { getDisplayName: () => unknown }) & {
                method_3311: () => unknown;
            }
        ).method_3311()
            ? LocalisedText.field_2164[field_6294.clientParameters.field_2597.value.id]
            : LocalisedText.field_2163[field_6294.clientParameters.field_2597.value.id];
        field_6294.field_2900.addChat(ChatType.field_2867, 0, '', '', '', var1);
        field_6294.field_2899.method_3371({
            field_3622: AddIgnoreReply.field_3662.id,
            field_1098: var1
        });
        return;
    }
    const var2 = StringTools.method_992(arg0, field_6293.method_3306());
    if (var2 === null) {
        return;
    }
    if (field_6293.method_3307((field_6294.method_2311() as ({ method_3311: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6294.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            LocalisedText.field_2167[field_6294.clientParameters.field_2597.value.id]
        );
        field_6294.field_2899.method_3371({
            field_3622: AddIgnoreReply.field_3608.id,
            field_1098: LocalisedText.field_2167[field_6294.clientParameters.field_2597.value.id]
        });
        return;
    }
    if (field_6293.method_2338(arg0)) {
        field_6294.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2165[field_6294.clientParameters.field_2597.value.id])
        );
        field_6294.field_2899.method_3371({
            field_3622: AddIgnoreReply.field_3609.id,
            field_1098: arg0.concat(LocalisedText.field_2165[field_6294.clientParameters.field_2597.value.id])
        });
        return;
    }
    if (field_6293.method_3308(arg0)) {
        field_6294.field_2900.addChat(
            ChatType.field_2867,
            0,
            '',
            '',
            '',
            LocalisedText.field_2171[field_6294.clientParameters.field_2597.value.id].concat(
                arg0,
                LocalisedText.field_2172[field_6294.clientParameters.field_2597.value.id]
            )
        );
        field_6294.field_2899.method_3371({
            field_3622: AddIgnoreReply.field_3663.id,
            field_1098: LocalisedText.field_2171[field_6294.clientParameters.field_2597.value.id].concat(
                arg0,
                LocalisedText.field_2172[field_6294.clientParameters.field_2597.value.id]
            )
        });
        return;
    }
    const var3 = field_6294.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_3012);
    var4.packet.method_149(arg0.length + 2);
    var4.packet.method_159(arg0);
    var4.packet.method_149(arg1 ? 1 : 0);
    var3.method_2436(var4);
};

// 854 obf: bootstrap.zv._rry._bcb
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    method_5027(var1);
};

// 854 obf: bootstrap.bdl.e
method_5027 = (arg0: string) => {
    const var1 = field_6293.method_3306();
    if (arg0 === null) {
        field_6294.field_2899.method_3372({
            field_3622: RemoveIgnoreReply.field_2038.id,
            field_1098: LocalisedText.field_2054[field_6294.clientParameters.field_2597.value.id]
        });
        return;
    }
    const var2 = StringTools.method_992(arg0, var1);
    if (var2 === null) {
        field_6294.field_2899.method_3372({
            field_3622: RemoveIgnoreReply.field_2038.id,
            field_1098: LocalisedText.field_2054[field_6294.clientParameters.field_2597.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6293.method_3368(); var3++) {
        if (field_6293.method_3307(arg0, (field_6293.method_3369(var3) as ({ field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean }) & { field_59: unknown }).field_59)) {
            field_6293.method_3370(var3);
            field_6294.field_3351.method_3314();
            field_6293.method_3310();
            const var4 = field_6294.field_3052.getConnection();
            const var5 = var4.method_2435(ClientProt.field_3011);
            var5.packet.method_149(arg0.length + 1);
            var5.packet.method_159(arg0);
            var4.method_2436(var5);
            return;
        }
    }
    field_6294.field_2899.method_3372({
        field_3622: RemoveIgnoreReply.field_3605.id,
        field_1098: LocalisedText.field_2054[field_6294.clientParameters.field_2597.value.id]
    });
};

// 854 obf: bootstrap.bdl.d
// 854 obf: bootstrap.bdl
export class Ignores {
    private constructor() {}

    // 854 obf: bootstrap.bdl._bg
    // 854 obf: bootstrap.bdl.g
    static method_1(
        arg0: {
            // 854 obf: bootstrap._ckq
            method_2311: () => { method_3311: () => unknown } | { getDisplayName: () => unknown };
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2597: { value: { id: number } } };
            // 854 obf: bootstrap._cmr
            field_2900: typeof ChatHistory;
            // 854 obf: bootstrap._cnh
            field_2899: typeof RelationshipManager;
            // 854 obf: bootstrap._cmn
            field_3052: {
                getConnection: () => ServerConnection;
            };
            // 854 obf: bootstrap._cno
            field_3351: typeof TransmissionManager;
        },
        arg1: {
            // 854 obf: bootstrap._uks
            method_2781: () => unknown;
            // 854 obf: bootstrap._ukq
            field_3340: unknown;

            // 854 obf: bootstrap._ujy
            method_3368: () => number;

            // 854 obf: bootstrap._ujt
            method_3369: (
                arg0: unknown
            ) => { field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean };
            // 854 obf: bootstrap._uka
            field_3664: number;

            // 854 obf: bootstrap._uiv
            method_3306: () => number;

            // 854 obf: bootstrap._ulb
            method_3307: (arg0: unknown, arg1: unknown) => unknown;

            // 854 obf: bootstrap._ukg
            method_2338: (arg0: string) => unknown;

            // 854 obf: bootstrap._ujs
            method_3308: (arg0: string) => unknown;

            // 854 obf: bootstrap._ujx
            method_3370: (arg0: number) => void;

            // 854 obf: bootstrap._ula
            method_3310: () => void;
            // 854 obf: bootstrap._ukm
            field_3612: unknown;
            // 854 obf: bootstrap._uko
            field_3613: unknown;
        }
    ): void {
        field_6294 = arg0;
        field_6293 = arg1;
    }

    // 854 obf: bootstrap.bdl._qlj
    static readonly method_3373: (arg0: string, arg1: boolean) => void = method_5026;

    // 854 obf: bootstrap.bdl._qll
    static readonly method_3374: (arg0: string) => void = method_5027;
}

// 854 obf: bootstrap.zv._snl._bcb
ClientScriptOpCode._ignore_count.execute = (arg0: ClientScriptState): void => {
    if (field_6293.method_2781() === field_6293.field_3612) {
        arg0.field_2643[arg0.field_2644++] = -2;
    } else if (field_6293.method_2781() === field_6293.field_3613) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = field_6293.method_3368();
    }
};

// 854 obf: bootstrap.zv._sno._bcb
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._whs
        field_2645: number[];
    }
) => {
    if (field_6293.method_2781() === field_6293.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6293.method_3368()) {
            arg0.field_2645[arg0.field_2646++] = (
                field_6293.method_3369(var1) as (
                    { field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean }
                ) & {
                    field_3616: unknown;
                }
            ).field_3616 as NonNullable<typeof arg0.field_2645>[number];
            return;
        }
    }
    (arg0.field_2645[arg0.field_2646++] as NonNullable<typeof arg0.field_2645>[number] | number) = 0;
};

// 854 obf: bootstrap.zv._sob._bcb
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: boolean[];
    }
) => {
    if (field_6293.method_2781() === field_6293.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6293.method_3368()) {
            arg0.field_2643[arg0.field_2644++] = (
                field_6293.method_3369(var1) as (
                    { field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_2643>[number];
            return;
        }
    }
    (arg0.field_2643[arg0.field_2644++] as NonNullable<typeof arg0.field_2643>[number] | boolean) = false;
};

// 854 obf: bootstrap.zv._soe._bcb
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6293.method_2781() === field_6293.field_3340) {
        const var1 = arg0.field_2643[--arg0.field_2644];
        if (var1 < field_6293.method_3368()) {
            arg0.field_2645[arg0.field_2646++] = (
                field_6293.method_3369(var1) as (
                    { field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean }
                ) & {
                    field_59: string;
                }
            ).field_59;
            return;
        }
    }
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._sny._bcb
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2645[--arg0.field_2646];
    if (var1.indexOf(StringTools.method_998(0)) === 0 || var1.indexOf(StringTools.method_998(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2643[arg0.field_2644++] = method_5028(var1);
};

// 854 obf: bootstrap.bdl.b
method_5028 = (arg0: string): number => {
    const var1 = field_6293.method_3306();
    const var2 = StringTools.method_992(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6293.method_3368(); var3++) {
        if (field_6293.method_3307((field_6293.method_3369(var3) as ({ field_59: unknown; field_3614: unknown } | { field_59: unknown } | { field_3616: unknown } | { temp: boolean }) & { field_59: unknown }).field_59, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 854 obf: bootstrap.zv._rsa._bcb
ClientScriptOpCode._ignore_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    let var2 = arg0.field_2645[arg0.field_2646 + 1];
    const var3 = field_6294.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_3013);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_149(
        (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var1) +
            (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var2)
    );
    var4.packet.method_159(var1);
    var4.packet.method_159(var2);
    var3.method_2436(var4);
};
