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
import { class_93 } from '../../../unidentified/class_93';
import { AddIgnoreReply } from '../../logic/social/AddIgnoreReply';

// 789 obf: bootstrap.bix.e
let method_5148: (arg0: string, arg1: boolean) => void;
// 789 obf: bootstrap.bix.b
let method_5149: (arg0: string) => void;
// 789 obf: bootstrap.bix.a
let method_5150: (arg0: string) => number;

// 789 obf: bootstrap.bix.g
let field_6510: {
    // 789 obf: bootstrap._tio
    method_3692: () => unknown;
    // 789 obf: bootstrap._tik
    field_4139: unknown;

    // 789 obf: bootstrap._thz
    method_3868: () => number;
    // 789 obf: bootstrap._tin
    field_3951: unknown;

    // 789 obf: bootstrap._thu
    method_3869: (
        arg0: unknown
    ) => { field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean };
    // 789 obf: bootstrap._tib
    field_4148: number;

    // 789 obf: bootstrap._tgr
    method_3859: () => number;

    // 789 obf: bootstrap._tiy
    method_3860: (arg0: unknown, arg1: unknown) => unknown;

    // 789 obf: bootstrap._tid
    method_3861: (arg0: string) => unknown;

    // 789 obf: bootstrap._ths
    method_1824: (arg0: string) => unknown;

    // 789 obf: bootstrap._thx
    method_3870: (arg0: number) => void;

    // 789 obf: bootstrap._tix
    method_3863: (arg0: unknown) => void;
    // 789 obf: bootstrap._tim
    field_4140: unknown;
};
// 789 obf: bootstrap.bix.c
let field_6511: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_2164: () => unknown } | { getDisplayName: () => unknown };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
};

// 789 obf: bootstrap.ww._rsz._bbn
ClientScriptOpCode.field_2113.execute = (arg0: ClientScriptState): void => {
    if (field_6510.method_3692() === field_6510.field_4139) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6510.method_3868();
    }
};

// 789 obf: bootstrap.ww._rta._bbn
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6510.method_3692() === field_6510.field_3951 && var1 < field_6510.method_3868()) {
        const var2 = field_6510.method_3869(var1);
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

// 789 obf: bootstrap.ww._rte._bbn
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2155[--arg0.field_2156];
    if (var1.indexOf(StringTools.method_1144(0)) === 0 || var1.indexOf(StringTools.method_1144(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2153[arg0.field_2154++] = method_5150(var1) !== -1 ? 1 : 0;
};

// 789 obf: bootstrap.ww._qxl._bbn
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    return method_5148(var1, false);
};

// 789 obf: bootstrap.ww._qxu._bbn
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    return method_5148(var1, true);
};

// 789 obf: bootstrap.bix.e
method_5148 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6510.method_3868() >= field_6510.field_4148) {
        const var1 = (
            field_6511.method_1784() as ({ method_2164: () => unknown } | { getDisplayName: () => unknown }) & {
                method_2164: () => unknown;
            }
        ).method_2164()
            ? LocalisedText.field_2911[field_6511.clientParameters.field_2498.value.id]
            : LocalisedText.field_2910[field_6511.clientParameters.field_2498.value.id];
        field_6511.field_1816.method_1830(ChatType.field_1762, 0, '', '', '', var1);
        field_6511.field_1815.method_3582({
            field_3833: AddIgnoreReply.field_3818.id,
            field_788: var1
        });
        return;
    }
    const var2 = StringTools.method_1138(arg0, field_6510.method_3859());
    if (var2 === null) {
        return;
    }
    if (field_6510.method_3860((field_6511.method_1784() as ({ method_2164: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6511.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2914[field_6511.clientParameters.field_2498.value.id]
        );
        field_6511.field_1815.method_3582({
            field_3833: AddIgnoreReply.field_3816.id,
            field_788: LocalisedText.field_2914[field_6511.clientParameters.field_2498.value.id]
        });
        return;
    }
    if (field_6510.method_3861(arg0)) {
        field_6511.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2912[field_6511.clientParameters.field_2498.value.id])
        );
        field_6511.field_1815.method_3582({
            field_3833: AddIgnoreReply.field_3817.id,
            field_788: arg0.concat(LocalisedText.field_2912[field_6511.clientParameters.field_2498.value.id])
        });
        return;
    }
    if (field_6510.method_1824(arg0)) {
        field_6511.field_1816.method_1830(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2918[field_6511.clientParameters.field_2498.value.id].concat(
                arg0,
                LocalisedText.field_2919[field_6511.clientParameters.field_2498.value.id]
            )
        );
        field_6511.field_1815.method_3582({
            field_3833: AddIgnoreReply.field_3819.id,
            field_788: LocalisedText.field_2918[field_6511.clientParameters.field_2498.value.id].concat(
                arg0,
                LocalisedText.field_2919[field_6511.clientParameters.field_2498.value.id]
            )
        });
        return;
    }
    const var3 = field_6511.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2332);
    var4.packet.method_187(arg0.length + 2);
    var4.packet.method_287(arg0);
    var4.packet.method_187(arg1 ? 1 : 0);
    var3.method_2083(var4);
};

// 789 obf: bootstrap.ww._qxm._bbn
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    method_5149(var1);
};

// 789 obf: bootstrap.bix.b
method_5149 = (arg0: string) => {
    const var1 = field_6510.method_3859();
    if (arg0 === null) {
        field_6511.field_1815.method_3583({
            field_3833: class_93.field_2785.id,
            field_788: LocalisedText.field_2801[field_6511.clientParameters.field_2498.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1138(arg0, var1);
    if (var2 === null) {
        field_6511.field_1815.method_3583({
            field_3833: class_93.field_2785.id,
            field_788: LocalisedText.field_2801[field_6511.clientParameters.field_2498.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6510.method_3868(); var3++) {
        if (field_6510.method_3860(arg0, (field_6510.method_3869(var3) as ({ field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean }) & { field_1709: unknown }).field_1709)) {
            field_6510.method_3870(var3);
            field_6510.method_3863(field_6511.field_2371.method_3481());
            const var4 = field_6511.field_2370.method_2081();
            const var5 = var4.method_2082(ClientProt.field_2331);
            var5.packet.method_187(arg0.length + 1);
            var5.packet.method_287(arg0);
            var4.method_2083(var5);
            return;
        }
    }
    field_6511.field_1815.method_3583({
        field_3833: class_93.field_3386.id,
        field_788: LocalisedText.field_2801[field_6511.clientParameters.field_2498.value.id]
    });
};

// 789 obf: bootstrap.bix.d
// 789 obf: bootstrap.bix
export class Ignores {
    private constructor() {}

    // 789 obf: bootstrap.bix._bi
    // 789 obf: bootstrap.bix.f
    static method_27(
        arg0: {
            // 789 obf: bootstrap._ckb
            method_1784: () => { method_2164: () => unknown } | { getDisplayName: () => unknown };
            // 789 obf: bootstrap.clientParameters
            clientParameters: { field_2498: { value: { id: number } } };
            // 789 obf: bootstrap._clt
            field_1816: typeof ChatHistory;
            // 789 obf: bootstrap._cmd
            field_1815: typeof RelationshipManager;
            // 789 obf: bootstrap._clq
            field_2370: {
                method_2081: () => ServerConnection;
            };
            // 789 obf: bootstrap._cmp
            field_2371: typeof class_108;
        },
        arg1: {
            // 789 obf: bootstrap._tio
            method_3692: () => unknown;
            // 789 obf: bootstrap._tik
            field_4139: unknown;

            // 789 obf: bootstrap._thz
            method_3868: () => number;
            // 789 obf: bootstrap._tin
            field_3951: unknown;

            // 789 obf: bootstrap._thu
            method_3869: (
                arg0: unknown
            ) => { field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean };
            // 789 obf: bootstrap._tib
            field_4148: number;

            // 789 obf: bootstrap._tgr
            method_3859: () => number;

            // 789 obf: bootstrap._tiy
            method_3860: (arg0: unknown, arg1: unknown) => unknown;

            // 789 obf: bootstrap._tid
            method_3861: (arg0: string) => unknown;

            // 789 obf: bootstrap._ths
            method_1824: (arg0: string) => unknown;

            // 789 obf: bootstrap._thx
            method_3870: (arg0: number) => void;

            // 789 obf: bootstrap._tix
            method_3863: (arg0: unknown) => void;
            // 789 obf: bootstrap._tim
            field_4140: unknown;
        }
    ): void {
        field_6511 = arg0;
        field_6510 = arg1;
    }

    // 789 obf: bootstrap.bix._ptk
    static readonly method_3871: (arg0: string, arg1: boolean) => void = method_5148;

    // 789 obf: bootstrap.bix._ptl
    static readonly method_3872: (arg0: string) => void = method_5149;
}

// 789 obf: bootstrap.ww._rsz._bbn
ClientScriptOpCode.field_2113.execute = (arg0: ClientScriptState): void => {
    if (field_6510.method_3692() === field_6510.field_4139) {
        arg0.field_2153[arg0.field_2154++] = -2;
    } else if (field_6510.method_3692() === field_6510.field_4140) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6510.method_3868();
    }
};

// 789 obf: bootstrap.ww._rtc._bbn
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._vey
        field_2155: number[];
    }
) => {
    if (field_6510.method_3692() === field_6510.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6510.method_3868()) {
            arg0.field_2155[arg0.field_2156++] = (
                field_6510.method_3869(var1) as (
                    { field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean }
                ) & {
                    field_4143: unknown;
                }
            ).field_4143 as NonNullable<typeof arg0.field_2155>[number];
            return;
        }
    }
    (arg0.field_2155[arg0.field_2156++] as NonNullable<typeof arg0.field_2155>[number] | number) = 0;
};

// 789 obf: bootstrap.ww._rtr._bbn
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: boolean[];
    }
) => {
    if (field_6510.method_3692() === field_6510.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6510.method_3868()) {
            arg0.field_2153[arg0.field_2154++] = (
                field_6510.method_3869(var1) as (
                    { field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_2153>[number];
            return;
        }
    }
    (arg0.field_2153[arg0.field_2154++] as NonNullable<typeof arg0.field_2153>[number] | boolean) = false;
};

// 789 obf: bootstrap.ww._rtu._bbn
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6510.method_3692() === field_6510.field_3951) {
        const var1 = arg0.field_2153[--arg0.field_2154];
        if (var1 < field_6510.method_3868()) {
            arg0.field_2155[arg0.field_2156++] = (
                field_6510.method_3869(var1) as (
                    { field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean }
                ) & {
                    field_1709: string;
                }
            ).field_1709;
            return;
        }
    }
    arg0.field_2155[arg0.field_2156++] = '';
};

// 789 obf: bootstrap.ww._rto._bbn
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2155[--arg0.field_2156];
    if (var1.indexOf(StringTools.method_1144(0)) === 0 || var1.indexOf(StringTools.method_1144(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2153[arg0.field_2154++] = method_5150(var1);
};

// 789 obf: bootstrap.bix.a
method_5150 = (arg0: string): number => {
    const var1 = field_6510.method_3859();
    const var2 = StringTools.method_1138(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6510.method_3868(); var3++) {
        if (field_6510.method_3860((field_6510.method_3869(var3) as ({ field_1709: unknown; field_4141: unknown } | { field_1709: unknown } | { field_4143: unknown } | { temp: boolean }) & { field_1709: unknown }).field_1709, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 789 obf: bootstrap.ww._qxo._bbn
ClientScriptOpCode.field_2060.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    let var2 = arg0.field_2155[arg0.field_2156 + 1];
    const var3 = field_6511.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2333);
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
