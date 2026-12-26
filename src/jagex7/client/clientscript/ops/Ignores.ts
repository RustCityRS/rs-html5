import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { ChatHistory } from '../../chat/ChatHistory';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';

// 780 obf: bootstrap.yk.c
let method_5018: (arg0: string, arg1: boolean) => void;
// 780 obf: bootstrap.yk.b
let method_5019: (arg0: string) => number;

// 780 obf: bootstrap.yk.f
let field_6422: {
    // 780 obf: bootstrap._sxj
    method_3429: () => unknown;
    // 780 obf: bootstrap._sxe
    field_3752: unknown;

    // 780 obf: bootstrap._swt
    method_3424: () => number;
    // 780 obf: bootstrap._sxi
    field_3754: unknown;

    // 780 obf: bootstrap._swo
    method_3421: (
        arg0: unknown
    ) => { field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean };
    // 780 obf: bootstrap._swu
    field_3751: number;

    // 780 obf: bootstrap._swe
    method_3415: () => number;

    // 780 obf: bootstrap._sww
    method_3412: (arg0: string) => unknown;

    // 780 obf: bootstrap._swn
    method_3224: (arg0: string) => unknown;

    // 780 obf: bootstrap._sxr
    method_3432: (arg0: unknown, arg1: unknown) => unknown;

    // 780 obf: bootstrap._swr
    method_3423: (arg0: number) => void;

    // 780 obf: bootstrap._sxp
    method_3431: (arg0: unknown) => void;
    // 780 obf: bootstrap._sxg
    field_3753: unknown;
};
// 780 obf: bootstrap.yk.a
let field_6423: {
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
};

// 780 obf: bootstrap.yk.d
// 780 obf: bootstrap.yk
export class Ignores {
    private constructor() {}

    // 780 obf: bootstrap.yk._bi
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
        },
        arg1: {
            // 780 obf: bootstrap._sxj
            method_3429: () => unknown;
            // 780 obf: bootstrap._sxe
            field_3752: unknown;

            // 780 obf: bootstrap._swt
            method_3424: () => number;
            // 780 obf: bootstrap._sxi
            field_3754: unknown;

            // 780 obf: bootstrap._swo
            method_3421: (
                arg0: unknown
            ) => { field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean };
            // 780 obf: bootstrap._swu
            field_3751: number;

            // 780 obf: bootstrap._swe
            method_3415: () => number;

            // 780 obf: bootstrap._sww
            method_3412: (arg0: string) => unknown;

            // 780 obf: bootstrap._swn
            method_3224: (arg0: string) => unknown;

            // 780 obf: bootstrap._sxr
            method_3432: (arg0: unknown, arg1: unknown) => unknown;

            // 780 obf: bootstrap._swr
            method_3423: (arg0: number) => void;

            // 780 obf: bootstrap._sxp
            method_3431: (arg0: unknown) => void;
            // 780 obf: bootstrap._sxg
            field_3753: unknown;
        }
    ): void {
        field_6423 = arg0;
        field_6422 = arg1;
    }
}

// 780 obf: bootstrap.bfm._rkj._bce
ClientScriptOpCode.field_1952.execute = (arg0: ClientScriptState): void => {
    if (field_6422.method_3429() === field_6422.field_3752) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_6422.method_3424();
    }
};

// 780 obf: bootstrap.bfm._rkl._bce
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_6422.method_3429() === field_6422.field_3754 && var1 < field_6422.method_3424()) {
        const var2 = field_6422.method_3421(var1);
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

// 780 obf: bootstrap.bfm._rko._bce
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2000[--arg0.field_2001];
    if (var1.indexOf(StringTools_.method_482(0)) === 0 || var1.indexOf(StringTools_.method_482(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_1998[arg0.field_1999++] = method_5019(var1) !== -1 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qpc._bce
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    return method_5018(var1, false);
};

// 780 obf: bootstrap.bfm._qpk._bce
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    return method_5018(var1, true);
};

// 780 obf: bootstrap.yk.c
method_5018 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_6422.method_3424() >= field_6422.field_3751) {
        field_6423.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2503[field_6423.clientParameters.field_2010.value.id]
        );
        return;
    }
    const var1 = StringTools_.method_476(arg0, field_6422.method_3415());
    if (var1 === null) {
        return;
    }
    if (field_6422.method_3412(arg0)) {
        field_6423.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2504[field_6423.clientParameters.field_2010.value.id]
        );
        return;
    }
    if (field_6422.method_3224(arg0)) {
        field_6423.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2510[field_6423.clientParameters.field_2010.value.id].concat(
                arg0,
                LocalisedText.field_2511[field_6423.clientParameters.field_2010.value.id]
            )
        );
        return;
    }
    if (field_6422.method_3432(field_6423.method_1523().getDisplayName(), arg0)) {
        field_6423.field_3136.method_3149(
            ChatType.field_3483,
            0,
            '',
            '',
            '',
            LocalisedText.field_2506[field_6423.clientParameters.field_2010.value.id]
        );
        return;
    }
    const var2 = field_6423.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1810);
    var3.packet.method_286(arg0.length + 2);
    var3.packet.method_297(arg0);
    var3.packet.method_286(arg1 ? 1 : 0);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qpd._bce
ClientScriptOpCode.field_1891.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6422.method_3415();
    if (var1 === null) {
        return;
    }
    const var3 = StringTools_.method_476(var1, var2);
    if (var3 === null) {
        return;
    }
    for (let var4 = 0; var4 < field_6422.method_3424(); var4++) {
        if (field_6422.method_3432(var1, (field_6422.method_3421(var4) as ({ field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean }) & { field_3144: unknown }).field_3144)) {
            field_6422.method_3423(var4);
            field_6422.method_3431(field_6423.field_3094.method_2726());
            const var5 = field_6423.field_2013.method_1555();
            const var6 = var5.method_1557(ClientProt.field_1809);
            var6.packet.method_286(var1.length + 1);
            var6.packet.method_297(var1);
            var5.method_1558(var6);
            return;
        }
    }
};

// 780 obf: bootstrap.bfm._rkj._bce
ClientScriptOpCode.field_1952.execute = (arg0: ClientScriptState): void => {
    if (field_6422.method_3429() === field_6422.field_3752) {
        arg0.field_1998[arg0.field_1999++] = -2;
    } else if (field_6422.method_3429() === field_6422.field_3753) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_6422.method_3424();
    }
};

// 780 obf: bootstrap.bfm._rkm._bce
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._urk
        field_2000: number[];
    }
) => {
    if (field_6422.method_3429() === field_6422.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6422.method_3424()) {
            arg0.field_2000[arg0.field_2001++] = (
                field_6422.method_3421(var1) as (
                    { field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean }
                ) & {
                    field_3780: unknown;
                }
            ).field_3780 as NonNullable<typeof arg0.field_2000>[number];
            return;
        }
    }
    (arg0.field_2000[arg0.field_2001++] as NonNullable<typeof arg0.field_2000>[number] | number) = 0;
};

// 780 obf: bootstrap.bfm._rlc._bce
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: boolean[];
    }
) => {
    if (field_6422.method_3429() === field_6422.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6422.method_3424()) {
            arg0.field_1998[arg0.field_1999++] = (
                field_6422.method_3421(var1) as (
                    { field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_1998>[number];
            return;
        }
    }
    (arg0.field_1998[arg0.field_1999++] as NonNullable<typeof arg0.field_1998>[number] | boolean) = false;
};

// 780 obf: bootstrap.bfm._rlf._bce
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_6422.method_3429() === field_6422.field_3754) {
        const var1 = arg0.field_1998[--arg0.field_1999];
        if (var1 < field_6422.method_3424()) {
            arg0.field_2000[arg0.field_2001++] = (
                field_6422.method_3421(var1) as (
                    { field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean }
                ) & {
                    field_3144: string;
                }
            ).field_3144;
            return;
        }
    }
    arg0.field_2000[arg0.field_2001++] = '';
};

// 780 obf: bootstrap.bfm._rkz._bce
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2000[--arg0.field_2001];
    if (var1.indexOf(StringTools_.method_482(0)) === 0 || var1.indexOf(StringTools_.method_482(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_1998[arg0.field_1999++] = method_5019(var1);
};

// 780 obf: bootstrap.yk.b
method_5019 = (arg0: string): number => {
    const var1 = field_6422.method_3415();
    const var2 = StringTools_.method_476(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_6422.method_3424(); var3++) {
        if (field_6422.method_3432((field_6422.method_3421(var3) as ({ field_3144: unknown; field_3746: unknown } | { field_3144: unknown } | { field_3780: unknown } | { temp: boolean }) & { field_3144: unknown }).field_3144, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 780 obf: bootstrap.bfm._qpe._bce
ClientScriptOpCode.field_1892.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    let var2 = arg0.field_2000[arg0.field_2001 + 1];
    const var3 = field_6423.field_2013.method_1555();
    const var4 = var3.method_1557(ClientProt.field_1811);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_286(Packet.method_280(var1) + Packet.method_280(var2));
    var4.packet.method_297(var1);
    var4.packet.method_297(var2);
    var3.method_1558(var4);
};
