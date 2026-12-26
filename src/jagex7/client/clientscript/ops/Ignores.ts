import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../../chat/ChatHistory';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';

// 783 obf: bootstrap.bsj.b
let method_5117: (arg0: string, arg1: boolean) => void;
// 783 obf: bootstrap.bsj.a
let method_5118: (arg0: string) => number;

// 783 obf: bootstrap.bsj.e
let field_6566: {
    // 783 obf: bootstrap._syg
    method_3720: () => unknown;
    // 783 obf: bootstrap._syd
    field_3781: unknown;

    // 783 obf: bootstrap._sxt
    method_3714: () => number;
    // 783 obf: bootstrap._syf
    field_3783: unknown;

    // 783 obf: bootstrap._sxp
    method_3711: (
        arg0: unknown
    ) => { field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean };
    // 783 obf: bootstrap._sxv
    field_3780: number;

    // 783 obf: bootstrap._sxd
    method_3705: () => number;

    // 783 obf: bootstrap._sxw
    method_3715: (arg0: string) => unknown;

    // 783 obf: bootstrap._sxo
    method_2494: (arg0: string) => unknown;

    // 783 obf: bootstrap._syr
    method_3723: (arg0: unknown, arg1: unknown) => unknown;

    // 783 obf: bootstrap._sxs
    method_3713: (arg0: number) => void;

    // 783 obf: bootstrap._syp
    method_3722: (arg0: unknown) => void;
    // 783 obf: bootstrap._sye
    field_3782: unknown;
};
// 783 obf: bootstrap.bsj.c
let field_6567: {
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };

    // 783 obf: bootstrap._cjd
    method_1744: () => { getDisplayName: () => unknown };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3577: () => unknown };
};

// 783 obf: bootstrap.bsj.d
// 783 obf: bootstrap.bsj
export class Ignores {
    private constructor() {}

    // 783 obf: bootstrap.bsj._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._cld
            field_2676: typeof ChatHistory;
            // 783 obf: bootstrap.clientParameters
            clientParameters: { field_2271: { value: { id: number } } };

            // 783 obf: bootstrap._cjd
            method_1744: () => { getDisplayName: () => unknown };
            // 783 obf: bootstrap._clb
            field_2649: {
                method_2620: () => ServerConnection;
            };
            // 783 obf: bootstrap._ckj
            field_1694: { method_3577: () => unknown };
        },
        arg1: {
            // 783 obf: bootstrap._syg
            method_3720: () => unknown;
            // 783 obf: bootstrap._syd
            field_3781: unknown;

            // 783 obf: bootstrap._sxt
            method_3714: () => number;
            // 783 obf: bootstrap._syf
            field_3783: unknown;

            // 783 obf: bootstrap._sxp
            method_3711: (
                arg0: unknown
            ) => { field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean };
            // 783 obf: bootstrap._sxv
            field_3780: number;

            // 783 obf: bootstrap._sxd
            method_3705: () => number;

            // 783 obf: bootstrap._sxw
            method_3715: (arg0: string) => unknown;

            // 783 obf: bootstrap._sxo
            method_2494: (arg0: string) => unknown;

            // 783 obf: bootstrap._syr
            method_3723: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: bootstrap._sxs
            method_3713: (arg0: number) => void;

            // 783 obf: bootstrap._syp
            method_3722: (arg0: unknown) => void;
            // 783 obf: bootstrap._sye
            field_3782: unknown;
        }
    ): void {
        field_6567 = arg0;
        field_6566 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rlb._bbq
ClientScriptOpCode.field_774.execute = (arg0: ClientScriptState): void => {
    if (field_6566.method_3720() === field_6566.field_3781) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = field_6566.method_3714();
    }
};

// 783 obf: bootstrap.bfl._rlc._bbq
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6566.method_3720() === field_6566.field_3783 && var1 < field_6566.method_3714()) {
        const var2 = field_6566.method_3711(var1);
        arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { field_2586: string }).field_2586;
        if ((var2 as typeof var2 & { field_3775: unknown }).field_3775 !== null) {
            arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { field_3775: string }).field_3775;
        } else {
            arg0.field_824[arg0.field_825++] = '';
        }
    } else {
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rlf._bbq
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_824[--arg0.field_825];
    if (var1.indexOf(StringTools.method_418(0)) === 0 || var1.indexOf(StringTools.method_418(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_822[arg0.field_823++] = method_5118(var1) !== -1 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qpb._bbq
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    return method_5117(var1, false);
};

// 783 obf: bootstrap.bfl._qpk._bbq
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    return method_5117(var1, true);
};

// 783 obf: bootstrap.bsj.b
method_5117 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6566.method_3714() >= field_6566.field_3780) {
        field_6567.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2024[field_6567.clientParameters.field_2271.value.id]
        );
        return;
    }
    const var1 = StringTools.method_412(arg0, field_6566.method_3705());
    if (var1 === null) {
        return;
    }
    if (field_6566.method_3715(arg0)) {
        field_6567.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2025[field_6567.clientParameters.field_2271.value.id]
        );
        return;
    }
    if (field_6566.method_2494(arg0)) {
        field_6567.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2031[field_6567.clientParameters.field_2271.value.id].concat(
                arg0,
                LocalisedText.field_2032[field_6567.clientParameters.field_2271.value.id]
            )
        );
        return;
    }
    if (field_6566.method_3723(field_6567.method_1744().getDisplayName(), arg0)) {
        field_6567.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2027[field_6567.clientParameters.field_2271.value.id]
        );
        return;
    }
    const var2 = field_6567.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2450);
    var3.packet.method_454(arg0.length + 2);
    var3.packet.method_465(arg0);
    var3.packet.method_454(arg1 ? 1 : 0);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qpc._bbq
ClientScriptOpCode.field_713.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6566.method_3705();
    if (var1 === null) {
        return;
    }
    const var3 = StringTools.method_412(var1, var2);
    if (var3 === null) {
        return;
    }
    for (let var4 = 0; var4 < field_6566.method_3714(); var4++) {
        if (field_6566.method_3723(var1, (field_6566.method_3711(var4) as ({ field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean }) & { field_2586: unknown }).field_2586)) {
            field_6566.method_3713(var4);
            field_6566.method_3722(field_6567.field_1694.method_3577());
            const var5 = field_6567.field_2649.method_2620();
            const var6 = var5.method_2172(ClientProt.field_2449);
            var6.packet.method_454(var1.length + 1);
            var6.packet.method_465(var1);
            var5.method_2173(var6);
            return;
        }
    }
};

// 783 obf: bootstrap.bfl._rlb._bbq
ClientScriptOpCode.field_774.execute = (arg0: ClientScriptState): void => {
    if (field_6566.method_3720() === field_6566.field_3781) {
        arg0.field_822[arg0.field_823++] = -2;
    } else if (field_6566.method_3720() === field_6566.field_3782) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = field_6566.method_3714();
    }
};

// 783 obf: bootstrap.bfl._rld._bbq
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._usu
        field_824: number[];
    }
) => {
    if (field_6566.method_3720() === field_6566.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6566.method_3714()) {
            arg0.field_824[arg0.field_825++] = (
                field_6566.method_3711(var1) as (
                    { field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean }
                ) & {
                    field_3787: unknown;
                }
            ).field_3787 as NonNullable<typeof arg0.field_824>[number];
            return;
        }
    }
    (arg0.field_824[arg0.field_825++] as NonNullable<typeof arg0.field_824>[number] | number) = 0;
};

// 783 obf: bootstrap.bfl._rlp._bbq
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: boolean[];
    }
) => {
    if (field_6566.method_3720() === field_6566.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6566.method_3714()) {
            arg0.field_822[arg0.field_823++] = (
                field_6566.method_3711(var1) as (
                    { field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_822>[number];
            return;
        }
    }
    (arg0.field_822[arg0.field_823++] as NonNullable<typeof arg0.field_822>[number] | boolean) = false;
};

// 783 obf: bootstrap.bfl._rlr._bbq
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6566.method_3720() === field_6566.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6566.method_3714()) {
            arg0.field_824[arg0.field_825++] = (
                field_6566.method_3711(var1) as (
                    { field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean }
                ) & {
                    field_2586: string;
                }
            ).field_2586;
            return;
        }
    }
    arg0.field_824[arg0.field_825++] = '';
};

// 783 obf: bootstrap.bfl._rll._bbq
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_824[--arg0.field_825];
    if (var1.indexOf(StringTools.method_418(0)) === 0 || var1.indexOf(StringTools.method_418(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_822[arg0.field_823++] = method_5118(var1);
};

// 783 obf: bootstrap.bsj.a
method_5118 = (arg0: string): number => {
    const var1 = field_6566.method_3705();
    const var2 = StringTools.method_412(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6566.method_3714(); var3++) {
        if (field_6566.method_3723((field_6566.method_3711(var3) as ({ field_2586: unknown; field_3775: unknown } | { field_2586: unknown } | { field_3787: unknown } | { temp: boolean }) & { field_2586: unknown }).field_2586, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 783 obf: bootstrap.bfl._qpe._bbq
ClientScriptOpCode.field_714.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    let var2 = arg0.field_824[arg0.field_825 + 1];
    const var3 = field_6567.field_2649.method_2620();
    const var4 = var3.method_2172(ClientProt.field_2451);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_454(
        (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1) +
            (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var2)
    );
    var4.packet.method_465(var1);
    var4.packet.method_465(var2);
    var3.method_2173(var4);
};
