import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_108 } from '../../../unidentified/class_108';
import type { ChatHistory } from '../../chat/ChatHistory';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_104 } from '../../../unidentified/class_104';
import { class_79 } from '../../../unidentified/class_79';

// 789 obf: bootstrap.bpo.h
let method_5139: (arg0: unknown, arg1: unknown) => void;
// 789 obf: bootstrap.bpo.f
let method_5140: (arg0?: string) => void;
// 789 obf: bootstrap.bpo.e
let method_5141: (arg0: string) => void;
// 789 obf: bootstrap.bpo.a
let method_5142: (arg0: { method_1819: () => void }) => void;
// 789 obf: bootstrap.bpo.d
let method_5143: (arg0: {
    // 789 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 789 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 789 obf: bootstrap.length
    length: number;
}) => number;

// 789 obf: bootstrap.bpo.g
let field_6491: {
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_2164: () => unknown } | { getDisplayName: () => unknown };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._cms
    field_1663: { method_3591: (arg0: (arg0: { method_1819: () => unknown }) => void) => void };
};
// 789 obf: bootstrap.bpo.c
let field_6492: {
    // 789 obf: bootstrap._tio
    method_3692: () => unknown;
    // 789 obf: bootstrap._tik
    field_4139: unknown;
    // 789 obf: bootstrap._tim
    field_4140: unknown;

    // 789 obf: bootstrap._thn
    method_3693: () => number;
    // 789 obf: bootstrap._tin
    field_3951: unknown;

    // 789 obf: bootstrap._thi
    method_3694: (
        arg0: number
    ) =>
        | { field_1709: unknown; field_4141: unknown }
        | { status: number }
        | { field_2727: number }
        | { field_4142: number }
        | { field_4143: unknown }
        | { field_1709: unknown }
        | { field_4051: unknown }
        | { field_4144: unknown }
        | { field_4145: unknown }
        | { field_4146: unknown };

    // 789 obf: bootstrap._tgr
    method_3859: () => number;
    // 789 obf: bootstrap._tho
    field_4147: number;

    // 789 obf: bootstrap._tiy
    method_3860: (arg0: unknown, arg1: unknown) => unknown;

    // 789 obf: bootstrap._ths
    method_1824: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 789 obf: bootstrap._tid
    method_3861: (arg0: string) => unknown;

    // 789 obf: bootstrap._thl
    method_3862: (arg0: number) => void;

    // 789 obf: bootstrap._tix
    method_3863: (arg0: unknown) => void;
};

// 789 obf: bootstrap.ww._rsb._bbn
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6492.method_3692() === field_6492.field_4139) {
        arg0.field_2153[arg0.field_2154++] = -2;
    } else if (field_6492.method_3692() === field_6492.field_4140) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6492.method_3693();
    }
};

// 789 obf: bootstrap.ww._rsd._bbn
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6492.method_3692() === field_6492.field_3951 && var1 < field_6492.method_3693()) {
        const var2 = field_6492.method_3694(var1);
        arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { field_1709: string }).field_1709;
        if ((var2 as typeof var2 & { field_4141: unknown }).field_4141 !== null) {
            arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { field_4141: string }).field_4141;
        } else {
            arg0.field_2155[arg0.field_2156++] = '';
        }
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rse._bbn
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rsg._bbn
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_2727: number }
            ).field_2727;
            return;
        }
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rsk._bbn
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4142: number }
            ).field_4142;
            return;
        }
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rsi._bbn
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._vey
        field_2155: number[];
    }
) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2155[arg0.field_2156++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4143: unknown }
            ).field_4143 as NonNullable<typeof arg0.field_2155>[number];
            return;
        }
    }
    (arg0.field_2155[arg0.field_2156++] as NonNullable<typeof arg0.field_2155>[number] | number) = 0;
};

// 789 obf: bootstrap.ww._qxf._bbn
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154];
    method_5139(var1, var2);
};

// 789 obf: bootstrap.bpo.h
method_5139 = (arg0: unknown, arg1: unknown): void => {
    const var1 = field_6491.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2326);
    var2.packet.method_187(1 + (Packet.method_273 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_273)(arg0));
    (var2.packet as { method_287: (arg0: unknown) => void }).method_287(arg0);
    (var2.packet as { method_187: (arg0: unknown) => void }).method_187(arg1);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qxi._bbn
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    method_5140(var1);
};

// 789 obf: bootstrap.bpo.f
method_5140 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_6492.method_3859();
    if (arg0 === undefined) {
        return;
    }
    if ((field_6492.method_3693 as number | typeof field_6492.method_3693) >= (field_6492.field_4147 as number | typeof field_6492.method_3693)) {
        const var3 = (
            field_6491.method_1784() as ({ method_2164: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2164: () => unknown;
            }
        ).method_2164()
            ? LocalisedText.field_2797[field_6491.clientParameters.field_2498.value.id]
            : LocalisedText.field_2796[field_6491.clientParameters.field_2498.value.id];
        field_6491.field_1816.method_1830(ChatType.field_1762, 0, '', '', '', var3);
        field_6491.field_1815.method_3580({
            field_3833: class_79.field_4032.id,
            field_788: var3
        });
        return;
    }
    const var4 = StringTools.method_1138(arg0, var2);
    if (field_6492.method_3860((field_6491.method_1784() as ({ method_2164: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6491.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2913[field_6491.clientParameters.field_2498.value.id]
        );
        field_6491.field_1815.method_3580({
            field_3833: class_79.field_3816.id,
            field_788: LocalisedText.field_2913[field_6491.clientParameters.field_2498.value.id]
        });
        return;
    }
    if (field_6492.method_1824(arg0)) {
        field_6491.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2909[field_6491.clientParameters.field_2498.value.id])
        );
        field_6491.field_1815.method_3580({
            field_3833: class_79.field_3817.id,
            field_788: arg0.concat(LocalisedText.field_2909[field_6491.clientParameters.field_2498.value.id])
        });
        return;
    }
    if (field_6492.method_3861(arg0)) {
        field_6491.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2916[field_6491.clientParameters.field_2498.value.id].concat(
                arg0,
                LocalisedText.field_2917[field_6491.clientParameters.field_2498.value.id]
            )
        );
        field_6491.field_1815.method_3580({
            field_3833: class_79.field_4033.id,
            field_788: LocalisedText.field_2916[field_6491.clientParameters.field_2498.value.id].concat(
                arg0,
                LocalisedText.field_2917[field_6491.clientParameters.field_2498.value.id]
            )
        });
        return;
    }
    const var5 = field_6491.field_2370.method_2081();
    const var6 = var5.method_2082(ClientProt.field_2337);
    var6.packet.method_187(arg0.length + 1);
    var6.packet.method_287(arg0);
    var5.method_2083(var6);
};

// 789 obf: bootstrap.ww._qxk._bbn
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    method_5141(var1);
};

// 789 obf: bootstrap.bpo.e
method_5141 = (arg0: string) => {
    const var1 = field_6492.method_3859();
    if (arg0 === null) {
        field_6491.field_1815.method_3581({
            field_3833: class_104.field_2785.id,
            field_788: LocalisedText.field_2799[field_6491.clientParameters.field_2498.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1138(arg0, var1);
    if (var2 === null) {
        field_6491.field_1815.method_3581({
            field_3833: class_104.field_2785.id,
            field_788: LocalisedText.field_2799[field_6491.clientParameters.field_2498.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6492.method_3693(); var3++) {
        const var4 = field_6492.method_3694(var3);
        if (field_6492.method_3860(arg0, (var4 as typeof var4 & { field_1709: unknown }).field_1709)) {
            field_6492.method_3862(var3);
            field_6492.method_3863(field_6491.field_2371.method_3481());
            field_6491.field_1663.method_3591(method_5142);
            const var5 = field_6491.field_2370.method_2081();
            const var6 = var5.method_2082(ClientProt.field_2336);
            var6.packet.method_187(arg0.length + 1);
            var6.packet.method_287(arg0);
            var5.method_2083(var6);
            return;
        }
    }
    field_6491.field_1815.method_3581({
        field_3833: class_104.field_3386.id,
        field_788: LocalisedText.field_2799[field_6491.clientParameters.field_2498.value.id]
    });
};

// 789 obf: bootstrap.bpo.a
method_5142 = (arg0): void => {
    arg0.method_1819();
};

// 789 obf: bootstrap.ww._rsm._bbn
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2155[--arg0.field_2156];
    if (var1.indexOf(StringTools.method_1144(0)) === 0 || var1.indexOf(StringTools.method_1144(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2153[arg0.field_2154++] = field_6492.method_1824(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._rso._bbn
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2155[arg0.field_2156++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4051: string }
            ).field_4051;
            return;
        }
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rtk._bbn
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4144: number }
            ).field_4144;
            return;
        }
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rtw._bbn
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4145: number }
            ).field_4145;
            return;
        }
    }
    arg0.field_2155[arg0.field_2156++] = '';
};

// 789 obf: bootstrap.ww._rtx._bbn
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6492.method_3692() === field_6492.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6492.method_3693()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6492.method_3694(var1) as (
                    | { field_1709: unknown; field_4141: unknown }
                    | { status: number }
                    | { field_2727: number }
                    | { field_4142: number }
                    | { field_4143: unknown }
                    | { field_1709: unknown }
                    | { field_4051: unknown }
                    | { field_4144: unknown }
                    | { field_4145: unknown }
                    | { field_4146: unknown }
                ) & { field_4146: number }
            ).field_4146;
            return;
        }
    }
    arg0.field_2155[arg0.field_2156++] = '';
};

// 789 obf: bootstrap.ww._rtm._bbn
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2155[--arg0.field_2156];
    if (var1.indexOf(StringTools.method_1144(0)) === 0 || var1.indexOf(StringTools.method_1144(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2153[arg0.field_2154++] = (method_5143 as ((arg0: string) => number) & typeof method_5143)(var1);
};

// 789 obf: bootstrap.bpo.d
method_5143 = (arg0): number => {
    for (let var1 = 0; var1 < field_6492.method_3693(); var1++) {
        if ((field_6492.method_3694(var1) as (| { field_1709: unknown; field_4141: unknown } | { status: number } | { field_2727: number } | { field_4142: number } | { field_4143: unknown } | { field_1709: unknown } | { field_4051: unknown } | { field_4144: unknown } | { field_4145: unknown } | { field_4146: unknown }) & { field_1709: unknown }).field_1709 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 789 obf: bootstrap.bpo.b
// 789 obf: bootstrap.bpo
export class Friends {
    private constructor() {}

    // 789 obf: bootstrap.bpo._bi
    // 789 obf: bootstrap.bpo.i
    static method_27(
        arg0: {
            // 789 obf: bootstrap._clq
            field_2370: {
                method_2081: () => ServerConnection;
            };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_2164: () => unknown } | { getDisplayName: () => unknown };
            // 789 obf: bootstrap.clientParameters
            clientParameters: { field_2498: { value: { id: number } } };
            // 789 obf: bootstrap._clt
            field_1816: typeof ChatHistory;
            // 789 obf: bootstrap._cmd
            field_1815: typeof RelationshipManager;
            // 789 obf: bootstrap._cmp
            field_2371: typeof class_108;
            // 789 obf: bootstrap._cms
            field_1663: { method_3591: (arg0: (arg0: { method_1819: () => unknown }) => void) => void };
        },
        arg1: {
            // 789 obf: bootstrap._tio
            method_3692: () => unknown;
            // 789 obf: bootstrap._tik
            field_4139: unknown;
            // 789 obf: bootstrap._tim
            field_4140: unknown;

            // 789 obf: bootstrap._thn
            method_3693: () => number;
            // 789 obf: bootstrap._tin
            field_3951: unknown;

            // 789 obf: bootstrap._thi
            method_3694: (
                arg0: number
            ) =>
                | { field_1709: unknown; field_4141: unknown }
                | { status: number }
                | { field_2727: number }
                | { field_4142: number }
                | { field_4143: unknown }
                | { field_1709: unknown }
                | { field_4051: unknown }
                | { field_4144: unknown }
                | { field_4145: unknown }
                | { field_4146: unknown };

            // 789 obf: bootstrap._tgr
            method_3859: () => number;
            // 789 obf: bootstrap._tho
            field_4147: number;

            // 789 obf: bootstrap._tiy
            method_3860: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: bootstrap._ths
            method_1824: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 789 obf: bootstrap._tid
            method_3861: (arg0: string) => unknown;

            // 789 obf: bootstrap._thl
            method_3862: (arg0: number) => void;

            // 789 obf: bootstrap._tix
            method_3863: (arg0: unknown) => void;
        }
    ): void {
        field_6491 = arg0;
        field_6492 = arg1;
    }

    // 789 obf: bootstrap.bpo._cym
    static readonly method_3864: (arg0: unknown, arg1: unknown) => void = method_5139;

    // 789 obf: bootstrap.bpo._cyo
    static readonly method_3865: (arg0?: string) => void = method_5140;

    // 789 obf: bootstrap.bpo._cyq
    static readonly method_3866: (arg0: string) => void = method_5141;

    // 789 obf: bootstrap.bpo._cyr
    static readonly method_3867: (arg0: {
        // 789 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 789 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 789 obf: bootstrap.length
        length: number;
    }) => number = method_5143;
}

// 789 obf: bootstrap.ww._qxh._bbn
ClientScriptOpCode.field_2059.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    let var2 = arg0.field_2155[arg0.field_2156 + 1];
    const var3 = field_6491.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2327);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_187(
        (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var1) +
            (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var2)
    );
    var4.packet.method_287(var1);
    var4.packet.method_287(var2);
    var3.method_2083(var4);
};
