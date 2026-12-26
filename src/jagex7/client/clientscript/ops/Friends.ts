import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../../chat/ChatHistory';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';

// 780 obf: bootstrap.blq.b
let method_5021: (arg0: { method_3220: () => void }) => void;
// 780 obf: bootstrap.blq.e
let method_5022: (arg0: string) => number;

// 780 obf: bootstrap.blq.a
let field_6434: {
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };

    // 780 obf: bootstrap._cjq
    method_1523: () => { getDisplayName: () => unknown };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
    // 780 obf: bootstrap._cku
    field_3094: { method_2726: () => unknown };
    // 780 obf: bootstrap._cmm
    field_1460: { method_3086: (arg0: (arg0: { method_3220: () => unknown }) => void) => void };
};
// 780 obf: bootstrap.blq.f
let field_6435: {
    // 780 obf: bootstrap._sxj
    method_3429: () => unknown;
    // 780 obf: bootstrap._sxe
    field_3752: unknown;
    // 780 obf: bootstrap._sxg
    field_3753: unknown;

    // 780 obf: bootstrap._swj
    method_3419: () => number;
    // 780 obf: bootstrap._sxi
    field_3754: unknown;

    // 780 obf: bootstrap._swg
    method_3416: (
        arg0: number
    ) =>
        | { field_3144: unknown; field_3746: unknown }
        | { status: number }
        | { field_3145: number }
        | { field_3783: number }
        | { field_3780: unknown }
        | { field_3145: unknown }
        | { field_3144: unknown }
        | { field_3781: unknown }
        | { field_3782: unknown }
        | { field_3747: unknown }
        | { field_3748: unknown };

    // 780 obf: bootstrap._swe
    method_3415: () => number;
    // 780 obf: bootstrap._swl
    field_3750: number;

    // 780 obf: bootstrap._sxr
    method_3432: (arg0: unknown, arg1: unknown) => unknown;

    // 780 obf: bootstrap._swn
    method_3224: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 780 obf: bootstrap._sww
    method_3412: (arg0: string) => unknown;

    // 780 obf: bootstrap._swi
    method_3418: (arg0: number) => void;

    // 780 obf: bootstrap._sxp
    method_3431: (arg0: unknown) => void;
};

// 780 obf: bootstrap.blq.c
// 780 obf: bootstrap.blq
export class Friends {
    private constructor() {}

    // 780 obf: bootstrap.blq._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._clq
            field_3136: typeof ChatHistory;
            // 780 obf: bootstrap.clientParameters
            clientParameters: { field_2010: { value: { id: number } } };

            // 780 obf: bootstrap._cjq
            method_1523: () => { getDisplayName: () => unknown };
            // 780 obf: bootstrap._clm
            field_2013: {
                method_1555: () => ServerConnection;
            };
            // 780 obf: bootstrap._cku
            field_3094: { method_2726: () => unknown };
            // 780 obf: bootstrap._cmm
            field_1460: { method_3086: (arg0: (arg0: { method_3220: () => unknown }) => void) => void };
        },
        arg1: {
            // 780 obf: bootstrap._sxj
            method_3429: () => unknown;
            // 780 obf: bootstrap._sxe
            field_3752: unknown;
            // 780 obf: bootstrap._sxg
            field_3753: unknown;

            // 780 obf: bootstrap._swj
            method_3419: () => number;
            // 780 obf: bootstrap._sxi
            field_3754: unknown;

            // 780 obf: bootstrap._swg
            method_3416: (
                arg0: number
            ) =>
                | { field_3144: unknown; field_3746: unknown }
                | { status: number }
                | { field_3145: number }
                | { field_3783: number }
                | { field_3780: unknown }
                | { field_3145: unknown }
                | { field_3144: unknown }
                | { field_3781: unknown }
                | { field_3782: unknown }
                | { field_3747: unknown }
                | { field_3748: unknown };

            // 780 obf: bootstrap._swe
            method_3415: () => number;
            // 780 obf: bootstrap._swl
            field_3750: number;

            // 780 obf: bootstrap._sxr
            method_3432: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: bootstrap._swn
            method_3224: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 780 obf: bootstrap._sww
            method_3412: (arg0: string) => unknown;

            // 780 obf: bootstrap._swi
            method_3418: (arg0: number) => void;

            // 780 obf: bootstrap._sxp
            method_3431: (arg0: unknown) => void;
        }
    ): void {
        field_6434 = arg0;
        field_6435 = arg1;
    }
}

// 780 obf: bootstrap.bfm._rjk._bce
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6435.method_3429() === field_6435.field_3752) {
        arg0.field_1998[arg0.field_1999++] = -2;
    } else if (field_6435.method_3429() === field_6435.field_3753) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_6435.method_3419();
    }
};

// 780 obf: bootstrap.bfm._rjm._bce
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_6435.method_3429() === field_6435.field_3754 && var1 < field_6435.method_3419()) {
        const var2 = field_6435.method_3416(var1);
        arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { field_3144: string }).field_3144;
        if ((var2 as typeof var2 & { field_3746: unknown }).field_3746 !== null) {
            arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { field_3746: string }).field_3746;
        } else {
            arg0.field_2000[arg0.field_2001++] = '';
        }
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rjo._bce
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rjq._bce
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3145: number }
            ).field_3145;
            return;
        }
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rjs._bce
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3783: number }
            ).field_3783;
            return;
        }
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rjr._bce
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._urk
        field_2000: number[];
    }
) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_2000[arg0.field_2001++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3780: unknown }
            ).field_3780 as NonNullable<typeof arg0.field_2000>[number];
            return;
        }
    }
    (arg0.field_2000[arg0.field_2001++] as NonNullable<typeof arg0.field_2000>[number] | number) = 0;
};

// 780 obf: bootstrap.bfm._qow._bce
ClientScriptOpCode.field_1888.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999];
    const var3 = method_5022(var1);
    (
        field_6435.method_3416(var3) as (
            | { field_3144: unknown; field_3746: unknown }
            | { status: number }
            | { field_3145: number }
            | { field_3783: number }
            | { field_3780: unknown }
            | { field_3145: unknown }
            | { field_3144: unknown }
            | { field_3781: unknown }
            | { field_3782: unknown }
            | { field_3747: unknown }
            | { field_3748: unknown }
        ) & { field_3145: number }
    ).field_3145 = var2;
};

// 780 obf: bootstrap.bfm._qoz._bce
ClientScriptOpCode.field_1889.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = 0;
    const var3 = field_6435.method_3415();
    if (var1 === undefined) {
        return;
    }
    if ((field_6435.method_3419 as number | typeof field_6435.method_3419) >= (field_6435.field_3750 as number | typeof field_6435.method_3419)) {
        field_6434.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2393[field_6434.clientParameters.field_2010.value.id]
        );
        return;
    }
    const var4 = StringTools_.method_476(var1, var3);
    if (field_6435.method_3432(field_6434.method_1523().getDisplayName(), var1)) {
        field_6434.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2505[field_6434.clientParameters.field_2010.value.id]
        );
        return;
    }
    if (field_6435.method_3224(var1)) {
        field_6434.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            var1.concat(LocalisedText.field_2502[field_6434.clientParameters.field_2010.value.id])
        );
        return;
    }
    if (field_6435.method_3412(var1)) {
        field_6434.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2508[field_6434.clientParameters.field_2010.value.id].concat(
                var1,
                LocalisedText.field_2509[field_6434.clientParameters.field_2010.value.id]
            )
        );
    }
    const var5 = field_6434.field_2013.method_1555();
    const var6 = var5.method_1557(ClientProt.field_1814);
    var6.packet.method_286(var1.length + 1);
    var6.packet.method_297(var1);
    var5.method_1558(var6);
};

// 780 obf: bootstrap.bfm._qpb._bce
ClientScriptOpCode.field_1890.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6435.method_3415();
    if (var1 === null) {
        return;
    }
    const var3 = StringTools_.method_476(var1, var2);
    if (var3 === null) {
        return;
    }
    for (let var4 = 0; var4 < field_6435.method_3419(); var4++) {
        const var5 = field_6435.method_3416(var4);
        if (field_6435.method_3432(var1, (var5 as typeof var5 & { field_3144: unknown }).field_3144)) {
            field_6435.method_3418(var4);
            field_6435.method_3431(field_6434.field_3094.method_2726());
            field_6434.field_1460.method_3086(method_5021);
            const var6 = field_6434.field_2013.method_1555();
            const var7 = var6.method_1557(ClientProt.field_1813);
            var7.packet.method_286(var1.length + 1);
            var7.packet.method_297(var1);
            var6.method_1558(var7);
            return;
        }
    }
};

// 780 obf: bootstrap.blq.b
method_5021 = (arg0): void => {
    arg0.method_3220();
};

// 780 obf: bootstrap.bfm._rju._bce
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2000[--arg0.field_2001];
    if (var1.indexOf(StringTools_.method_482(0)) === 0 || var1.indexOf(StringTools_.method_482(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_1998[arg0.field_1999++] = field_6435.method_3224(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rjw._bce
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_2000[arg0.field_2001++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3781: string }
            ).field_3781;
            return;
        }
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rkv._bce
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3782: number }
            ).field_3782;
            return;
        }
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rlg._bce
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3747: number }
            ).field_3747;
            return;
        }
    }
    arg0.field_2000[arg0.field_2001++] = '';
};

// 780 obf: bootstrap.bfm._rlh._bce
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6435.method_3429() === field_6435.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6435.method_3419()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6435.method_3416(var1) as (
                    | { field_3144: unknown; field_3746: unknown }
                    | { status: number }
                    | { field_3145: number }
                    | { field_3783: number }
                    | { field_3780: unknown }
                    | { field_3145: unknown }
                    | { field_3144: unknown }
                    | { field_3781: unknown }
                    | { field_3782: unknown }
                    | { field_3747: unknown }
                    | { field_3748: unknown }
                ) & { field_3748: number }
            ).field_3748;
            return;
        }
    }
    arg0.field_2000[arg0.field_2001++] = '';
};

// 780 obf: bootstrap.bfm._rkx._bce
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2000[--arg0.field_2001];
    if (var1.indexOf(StringTools_.method_482(0)) === 0 || var1.indexOf(StringTools_.method_482(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_1998[arg0.field_1999++] = method_5022(var1);
};

// 780 obf: bootstrap.blq.e
method_5022 = (arg0: string): number => {
    for (let var1 = 0; var1 < field_6435.method_3419(); var1++) {
        if ((field_6435.method_3416(var1) as (| { field_3144: unknown; field_3746: unknown } | { status: number } | { field_3145: number } | { field_3783: number } | { field_3780: unknown } | { field_3145: unknown } | { field_3144: unknown } | { field_3781: unknown } | { field_3782: unknown } | { field_3747: unknown } | { field_3748: unknown }) & { field_3144: unknown }).field_3144 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 780 obf: bootstrap.bfm._qoy._bce
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    let var2 = arg0.field_2000[arg0.field_2001 + 1];
    const var3 = field_6434.field_2013.method_1555();
    const var4 = var3.method_1557(ClientProt.field_1805);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_286(Packet.method_280(var1) + Packet.method_280(var2));
    var4.packet.method_297(var2);
    var4.packet.method_297(var1);
    var3.method_1558(var4);
};
