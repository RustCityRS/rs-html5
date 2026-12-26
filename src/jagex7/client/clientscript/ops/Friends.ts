import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../../chat/ChatHistory';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';

// 783 obf: bootstrap.bbf.a
let method_5119: (arg0: { method_2488: () => void }) => void;
// 783 obf: bootstrap.bbf.e
let method_5120: (arg0: string) => number;

// 783 obf: bootstrap.bbf.b
let field_6577: {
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
    // 783 obf: bootstrap._clx
    field_2702: { method_2289: (arg0: (arg0: { method_2488: () => unknown }) => void) => void };
};
// 783 obf: bootstrap.bbf.d
let field_6578: {
    // 783 obf: bootstrap._syg
    method_3720: () => unknown;
    // 783 obf: bootstrap._syd
    field_3781: unknown;
    // 783 obf: bootstrap._sye
    field_3782: unknown;

    // 783 obf: bootstrap._sxj
    method_3709: () => number;
    // 783 obf: bootstrap._syf
    field_3783: unknown;

    // 783 obf: bootstrap._sxf
    method_3706: (
        arg0: number
    ) =>
        | { field_2586: unknown; field_3775: unknown }
        | { status: number }
        | { field_3265: number }
        | { field_3786: number }
        | { field_3787: unknown }
        | { field_3265: unknown }
        | { field_2586: unknown }
        | { field_3784: unknown }
        | { field_3785: unknown }
        | { field_3776: unknown }
        | { field_3777: unknown };

    // 783 obf: bootstrap._sxd
    method_3705: () => number;
    // 783 obf: bootstrap._sxl
    field_3779: number;

    // 783 obf: bootstrap._syr
    method_3723: (arg0: unknown, arg1: unknown) => unknown;

    // 783 obf: bootstrap._sxo
    method_2494: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 783 obf: bootstrap._sxw
    method_3715: (arg0: string) => unknown;

    // 783 obf: bootstrap._sxi
    method_3708: (arg0: number) => void;

    // 783 obf: bootstrap._syp
    method_3722: (arg0: unknown) => void;
};

// 783 obf: bootstrap.bbf.c
// 783 obf: bootstrap.bbf
export class Friends {
    private constructor() {}

    // 783 obf: bootstrap.bbf._bg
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
            // 783 obf: bootstrap._clx
            field_2702: { method_2289: (arg0: (arg0: { method_2488: () => unknown }) => void) => void };
        },
        arg1: {
            // 783 obf: bootstrap._syg
            method_3720: () => unknown;
            // 783 obf: bootstrap._syd
            field_3781: unknown;
            // 783 obf: bootstrap._sye
            field_3782: unknown;

            // 783 obf: bootstrap._sxj
            method_3709: () => number;
            // 783 obf: bootstrap._syf
            field_3783: unknown;

            // 783 obf: bootstrap._sxf
            method_3706: (
                arg0: number
            ) =>
                | { field_2586: unknown; field_3775: unknown }
                | { status: number }
                | { field_3265: number }
                | { field_3786: number }
                | { field_3787: unknown }
                | { field_3265: unknown }
                | { field_2586: unknown }
                | { field_3784: unknown }
                | { field_3785: unknown }
                | { field_3776: unknown }
                | { field_3777: unknown };

            // 783 obf: bootstrap._sxd
            method_3705: () => number;
            // 783 obf: bootstrap._sxl
            field_3779: number;

            // 783 obf: bootstrap._syr
            method_3723: (arg0: unknown, arg1: unknown) => unknown;

            // 783 obf: bootstrap._sxo
            method_2494: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 783 obf: bootstrap._sxw
            method_3715: (arg0: string) => unknown;

            // 783 obf: bootstrap._sxi
            method_3708: (arg0: number) => void;

            // 783 obf: bootstrap._syp
            method_3722: (arg0: unknown) => void;
        }
    ): void {
        field_6577 = arg0;
        field_6578 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rkd._bbq
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6578.method_3720() === field_6578.field_3781) {
        arg0.field_822[arg0.field_823++] = -2;
    } else if (field_6578.method_3720() === field_6578.field_3782) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = field_6578.method_3709();
    }
};

// 783 obf: bootstrap.bfl._rkf._bbq
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6578.method_3720() === field_6578.field_3783 && var1 < field_6578.method_3709()) {
        const var2 = field_6578.method_3706(var1);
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

// 783 obf: bootstrap.bfl._rkh._bbq
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rki._bbq
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3265: number }
            ).field_3265;
            return;
        }
    }
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rkm._bbq
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3786: number }
            ).field_3786;
            return;
        }
    }
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rkk._bbq
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._usu
        field_824: number[];
    }
) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_824[arg0.field_825++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3787: unknown }
            ).field_3787 as NonNullable<typeof arg0.field_824>[number];
            return;
        }
    }
    (arg0.field_824[arg0.field_825++] as NonNullable<typeof arg0.field_824>[number] | number) = 0;
};

// 783 obf: bootstrap.bfl._qot._bbq
ClientScriptOpCode.field_710.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823];
    const var3 = method_5120(var1);
    (
        field_6578.method_3706(var3) as (
            | { field_2586: unknown; field_3775: unknown }
            | { status: number }
            | { field_3265: number }
            | { field_3786: number }
            | { field_3787: unknown }
            | { field_3265: unknown }
            | { field_2586: unknown }
            | { field_3784: unknown }
            | { field_3785: unknown }
            | { field_3776: unknown }
            | { field_3777: unknown }
        ) & { field_3265: number }
    ).field_3265 = var2;
};

// 783 obf: bootstrap.bfl._qox._bbq
ClientScriptOpCode.field_711.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = 0;
    const var3 = field_6578.method_3705();
    if (var1 === undefined) {
        return;
    }
    if ((field_6578.method_3709 as number | typeof field_6578.method_3709) >= (field_6578.field_3779 as number | typeof field_6578.method_3709)) {
        field_6577.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_1913[field_6577.clientParameters.field_2271.value.id]
        );
        return;
    }
    const var4 = StringTools.method_412(var1, var3);
    if (field_6578.method_3723(field_6577.method_1744().getDisplayName(), var1)) {
        field_6577.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2026[field_6577.clientParameters.field_2271.value.id]
        );
        return;
    }
    if (field_6578.method_2494(var1)) {
        field_6577.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            var1.concat(LocalisedText.field_2023[field_6577.clientParameters.field_2271.value.id])
        );
        return;
    }
    if (field_6578.method_3715(var1)) {
        field_6577.field_2676.method_2498(
            ChatType.field_2894,
            0,
            '',
            '',
            '',
            LocalisedText.field_2029[field_6577.clientParameters.field_2271.value.id].concat(
                var1,
                LocalisedText.field_2030[field_6577.clientParameters.field_2271.value.id]
            )
        );
    }
    const var5 = field_6577.field_2649.method_2620();
    const var6 = var5.method_2172(ClientProt.field_2454);
    var6.packet.method_454(var1.length + 1);
    var6.packet.method_465(var1);
    var5.method_2173(var6);
};

// 783 obf: bootstrap.bfl._qoz._bbq
ClientScriptOpCode.field_712.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6578.method_3705();
    if (var1 === null) {
        return;
    }
    const var3 = StringTools.method_412(var1, var2);
    if (var3 === null) {
        return;
    }
    for (let var4 = 0; var4 < field_6578.method_3709(); var4++) {
        const var5 = field_6578.method_3706(var4);
        if (field_6578.method_3723(var1, (var5 as typeof var5 & { field_2586: unknown }).field_2586)) {
            field_6578.method_3708(var4);
            field_6578.method_3722(field_6577.field_1694.method_3577());
            field_6577.field_2702.method_2289(method_5119);
            const var6 = field_6577.field_2649.method_2620();
            const var7 = var6.method_2172(ClientProt.field_2453);
            var7.packet.method_454(var1.length + 1);
            var7.packet.method_465(var1);
            var6.method_2173(var7);
            return;
        }
    }
};

// 783 obf: bootstrap.bbf.a
method_5119 = (arg0): void => {
    arg0.method_2488();
};

// 783 obf: bootstrap.bfl._rko._bbq
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_824[--arg0.field_825];
    if (var1.indexOf(StringTools.method_418(0)) === 0 || var1.indexOf(StringTools.method_418(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_822[arg0.field_823++] = field_6578.method_2494(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rkq._bbq
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_824[arg0.field_825++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3784: string }
            ).field_3784;
            return;
        }
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rlj._bbq
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3785: number }
            ).field_3785;
            return;
        }
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rls._bbq
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3776: number }
            ).field_3776;
            return;
        }
    }
    arg0.field_824[arg0.field_825++] = '';
};

// 783 obf: bootstrap.bfl._rlt._bbq
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6578.method_3720() === field_6578.field_3783) {
        const var1 = arg0.field_822[--arg0.field_823];
        if (var1 < field_6578.method_3709()) {
            arg0.field_822[arg0.field_823++] = (
                field_6578.method_3706(var1) as (
                    | { field_2586: unknown; field_3775: unknown }
                    | { status: number }
                    | { field_3265: number }
                    | { field_3786: number }
                    | { field_3787: unknown }
                    | { field_3265: unknown }
                    | { field_2586: unknown }
                    | { field_3784: unknown }
                    | { field_3785: unknown }
                    | { field_3776: unknown }
                    | { field_3777: unknown }
                ) & { field_3777: number }
            ).field_3777;
            return;
        }
    }
    arg0.field_824[arg0.field_825++] = '';
};

// 783 obf: bootstrap.bfl._rlk._bbq
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_824[--arg0.field_825];
    if (var1.indexOf(StringTools.method_418(0)) === 0 || var1.indexOf(StringTools.method_418(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_822[arg0.field_823++] = method_5120(var1);
};

// 783 obf: bootstrap.bbf.e
method_5120 = (arg0: string): number => {
    for (let var1 = 0; var1 < field_6578.method_3709(); var1++) {
        if ((field_6578.method_3706(var1) as (| { field_2586: unknown; field_3775: unknown } | { status: number } | { field_3265: number } | { field_3786: number } | { field_3787: unknown } | { field_3265: unknown } | { field_2586: unknown } | { field_3784: unknown } | { field_3785: unknown } | { field_3776: unknown } | { field_3777: unknown }) & { field_2586: unknown }).field_2586 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 783 obf: bootstrap.bfl._qov._bbq
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    let var2 = arg0.field_824[arg0.field_825 + 1];
    const var3 = field_6577.field_2649.method_2620();
    const var4 = var3.method_2172(ClientProt.field_2445);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_454(
        (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1) +
            (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var2)
    );
    var4.packet.method_465(var2);
    var4.packet.method_465(var1);
    var3.method_2173(var4);
};
