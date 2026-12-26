import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_120 } from '../../../unidentified/class_120';
import type { ChatHistory } from '../../chat/ChatHistory';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_68 } from '../../../unidentified/class_68';
import { AddIgnoreReply } from '../../logic/social/AddIgnoreReply';

// 822 obf: bootstrap.gv.d
let method_4784: (arg0: string, arg1: boolean) => void;
// 822 obf: bootstrap.gv.a
let method_4785: (arg0: string) => void;
// 822 obf: bootstrap.gv.c
let method_4786: (arg0: string) => number;

// 822 obf: bootstrap.gv.g
let field_5911: {
    // 822 obf: bootstrap._txb
    method_2648: () => unknown;
    // 822 obf: bootstrap._txa
    field_3096: unknown;

    // 822 obf: bootstrap._twj
    method_2649: () => number;

    // 822 obf: bootstrap._twg
    method_2650: (
        arg0: unknown
    ) => { field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean };
    // 822 obf: bootstrap._twl
    field_3099: number;

    // 822 obf: bootstrap._tvc
    method_2651: () => number;

    // 822 obf: bootstrap._txk
    method_2652: (arg0: unknown, arg1: unknown) => unknown;

    // 822 obf: bootstrap._twq
    method_2653: (arg0: string) => unknown;

    // 822 obf: bootstrap._twe
    method_1854: (arg0: string) => unknown;

    // 822 obf: bootstrap._twi
    method_2654: (arg0: number) => void;

    // 822 obf: bootstrap._txi
    method_2655: (arg0: unknown) => void;
    // 822 obf: bootstrap._twx
    field_3100: unknown;
    // 822 obf: bootstrap._twy
    field_3101: unknown;
};
// 822 obf: bootstrap.gv.b
let field_5912: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1901: () => unknown } | { getDisplayName: () => unknown };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
};

// 822 obf: bootstrap.wt._sdf._bcg
ClientScriptOpCode._ignore_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_5911.method_2648() === field_5911.field_3096 && var1 < field_5911.method_2649()) {
        const var2 = field_5911.method_2650(var1);
        arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { field_1656: string }).field_1656;
        if ((var2 as typeof var2 & { field_3097: unknown }).field_3097 !== null) {
            arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { field_3097: string }).field_3097;
        } else {
            arg0.field_2681[arg0.field_2682++] = '';
        }
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdh._bcg
ClientScriptOpCode._ignore_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2681[--arg0.field_2682];
    if (var1.indexOf(StringTools.method_1435(0)) === 0 || var1.indexOf(StringTools.method_1435(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2679[arg0.field_2680++] = method_4786(var1) !== -1 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rhl._bcg
ClientScriptOpCode._ignore_add.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    return method_4784(var1, false);
};

// 822 obf: bootstrap.wt._rht._bcg
ClientScriptOpCode._ignore_add_temp.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    return method_4784(var1, true);
};

// 822 obf: bootstrap.gv.d
method_4784 = (arg0: string, arg1: boolean) => {
    if (arg0 === undefined) {
        return;
    }
    if (field_5911.method_2649() >= field_5911.field_3099) {
        const var1 = (
            field_5912.method_1809() as ({ method_1901: () => unknown } | { getDisplayName: () => unknown }) & {
                method_1901: () => unknown;
            }
        ).method_1901()
            ? LocalisedText.field_2509[field_5912.clientParameters.field_2564.value.id]
            : LocalisedText.field_2508[field_5912.clientParameters.field_2564.value.id];
        field_5912.field_1820.method_1861(ChatType.field_1762, 0, '', '', '', var1);
        field_5912.field_1819.method_2656({
            field_3102: AddIgnoreReply.field_3091.id,
            field_970: var1
        });
        return;
    }
    const var2 = StringTools.method_1429(arg0, field_5911.method_2651());
    if (var2 === null) {
        return;
    }
    if (field_5911.method_2652((field_5912.method_1809() as ({ method_1901: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_5912.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2512[field_5912.clientParameters.field_2564.value.id]
        );
        field_5912.field_1819.method_2656({
            field_3102: AddIgnoreReply.field_3089.id,
            field_970: LocalisedText.field_2512[field_5912.clientParameters.field_2564.value.id]
        });
        return;
    }
    if (field_5911.method_2653(arg0)) {
        field_5912.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2510[field_5912.clientParameters.field_2564.value.id])
        );
        field_5912.field_1819.method_2656({
            field_3102: AddIgnoreReply.field_3090.id,
            field_970: arg0.concat(LocalisedText.field_2510[field_5912.clientParameters.field_2564.value.id])
        });
        return;
    }
    if (field_5911.method_1854(arg0)) {
        field_5912.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2516[field_5912.clientParameters.field_2564.value.id].concat(
                arg0,
                LocalisedText.field_2517[field_5912.clientParameters.field_2564.value.id]
            )
        );
        field_5912.field_1819.method_2656({
            field_3102: AddIgnoreReply.field_3092.id,
            field_970: LocalisedText.field_2516[field_5912.clientParameters.field_2564.value.id].concat(
                arg0,
                LocalisedText.field_2517[field_5912.clientParameters.field_2564.value.id]
            )
        });
        return;
    }
    const var3 = field_5912.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1983);
    var4.packet.method_119(arg0.length + 2);
    var4.packet.method_825(arg0);
    var4.packet.method_119(arg1 ? 1 : 0);
    var3.method_2088(var4);
};

// 822 obf: bootstrap.wt._rhn._bcg
ClientScriptOpCode._ignore_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    method_4785(var1);
};

// 822 obf: bootstrap.gv.a
method_4785 = (arg0: string) => {
    const var1 = field_5911.method_2651();
    if (arg0 === null) {
        field_5912.field_1819.method_2657({
            field_3102: class_68.field_2383.id,
            field_970: LocalisedText.field_2399[field_5912.clientParameters.field_2564.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1429(arg0, var1);
    if (var2 === null) {
        field_5912.field_1819.method_2657({
            field_3102: class_68.field_2383.id,
            field_970: LocalisedText.field_2399[field_5912.clientParameters.field_2564.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_5911.method_2649(); var3++) {
        if (field_5911.method_2652(arg0, (field_5911.method_2650(var3) as ({ field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean }) & { field_1656: unknown }).field_1656)) {
            field_5911.method_2654(var3);
            field_5911.method_2655(field_5912.field_3103.method_2658());
            const var4 = field_5912.field_2356.method_2343();
            const var5 = var4.method_2087(ClientProt.field_1982);
            var5.packet.method_119(arg0.length + 1);
            var5.packet.method_825(arg0);
            var4.method_2088(var5);
            return;
        }
    }
    field_5912.field_1819.method_2657({
        field_3102: class_68.field_3095.id,
        field_970: LocalisedText.field_2399[field_5912.clientParameters.field_2564.value.id]
    });
};

// 822 obf: bootstrap.gv.e
// 822 obf: bootstrap.gv
export class Ignores {
    private constructor() {}

    // 822 obf: bootstrap.gv._bg
    // 822 obf: bootstrap.gv.h
    static method_1(
        arg0: {
            // 822 obf: bootstrap._cke
            method_1809: () => { method_1901: () => unknown } | { getDisplayName: () => unknown };
            // 822 obf: bootstrap.clientParameters
            clientParameters: { field_2564: { value: { id: number } } };
            // 822 obf: bootstrap._cly
            field_1820: typeof ChatHistory;
            // 822 obf: bootstrap._cmp
            field_1819: typeof RelationshipManager;
            // 822 obf: bootstrap._clv
            field_2356: {
                method_2343: () => ServerConnection;
            };
            // 822 obf: bootstrap._cmy
            field_3103: typeof class_120;
        },
        arg1: {
            // 822 obf: bootstrap._txb
            method_2648: () => unknown;
            // 822 obf: bootstrap._txa
            field_3096: unknown;

            // 822 obf: bootstrap._twj
            method_2649: () => number;

            // 822 obf: bootstrap._twg
            method_2650: (
                arg0: unknown
            ) => { field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean };
            // 822 obf: bootstrap._twl
            field_3099: number;

            // 822 obf: bootstrap._tvc
            method_2651: () => number;

            // 822 obf: bootstrap._txk
            method_2652: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: bootstrap._twq
            method_2653: (arg0: string) => unknown;

            // 822 obf: bootstrap._twe
            method_1854: (arg0: string) => unknown;

            // 822 obf: bootstrap._twi
            method_2654: (arg0: number) => void;

            // 822 obf: bootstrap._txi
            method_2655: (arg0: unknown) => void;
            // 822 obf: bootstrap._twx
            field_3100: unknown;
            // 822 obf: bootstrap._twy
            field_3101: unknown;
        }
    ): void {
        field_5912 = arg0;
        field_5911 = arg1;
    }

    // 822 obf: bootstrap.gv._qci
    static readonly method_2659: (arg0: string, arg1: boolean) => void = method_4784;

    // 822 obf: bootstrap.gv._qcj
    static readonly method_2660: (arg0: string) => void = method_4785;
}

// 822 obf: bootstrap.wt._sde._bcg
ClientScriptOpCode._ignore_count.execute = (arg0: ClientScriptState): void => {
    if (field_5911.method_2648() === field_5911.field_3100) {
        arg0.field_2679[arg0.field_2680++] = -2;
    } else if (field_5911.method_2648() === field_5911.field_3101) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = field_5911.method_2649();
    }
};

// 822 obf: bootstrap.wt._sdg._bcg
ClientScriptOpCode._ignore_getnotes.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._vuf
        field_2681: number[];
    }
) => {
    if (field_5911.method_2648() === field_5911.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_5911.method_2649()) {
            arg0.field_2681[arg0.field_2682++] = (
                field_5911.method_2650(var1) as (
                    { field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean }
                ) & {
                    field_3098: unknown;
                }
            ).field_3098 as NonNullable<typeof arg0.field_2681>[number];
            return;
        }
    }
    (arg0.field_2681[arg0.field_2682++] as NonNullable<typeof arg0.field_2681>[number] | number) = 0;
};

// 822 obf: bootstrap.wt._sdt._bcg
ClientScriptOpCode._ignore_is_temp.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: boolean[];
    }
) => {
    if (field_5911.method_2648() === field_5911.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_5911.method_2649()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_5911.method_2650(var1) as (
                    { field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean }
                ) & {
                    temp: unknown;
                }
            ).temp as NonNullable<typeof arg0.field_2679>[number];
            return;
        }
    }
    (arg0.field_2679[arg0.field_2680++] as NonNullable<typeof arg0.field_2679>[number] | boolean) = false;
};

// 822 obf: bootstrap.wt._sdv._bcg
ClientScriptOpCode._ignore_getname_unfiltered.execute = (arg0: ClientScriptState) => {
    if (field_5911.method_2648() === field_5911.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_5911.method_2649()) {
            arg0.field_2681[arg0.field_2682++] = (
                field_5911.method_2650(var1) as (
                    { field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean }
                ) & {
                    field_1656: string;
                }
            ).field_1656;
            return;
        }
    }
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._sdp._bcg
ClientScriptOpCode._ignore_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2681[--arg0.field_2682];
    if (var1.indexOf(StringTools.method_1435(0)) === 0 || var1.indexOf(StringTools.method_1435(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2679[arg0.field_2680++] = method_4786(var1);
};

// 822 obf: bootstrap.gv.c
method_4786 = (arg0: string): number => {
    const var1 = field_5911.method_2651();
    const var2 = StringTools.method_1429(arg0, var1);
    if (var2 === null) {
        return -1;
    }
    for (let var3 = 0; var3 < field_5911.method_2649(); var3++) {
        if (field_5911.method_2652((field_5911.method_2650(var3) as ({ field_1656: unknown; field_3097: unknown } | { field_1656: unknown } | { field_3098: unknown } | { temp: boolean }) & { field_1656: unknown }).field_1656, arg0)) {
            return var3;
        }
    }
    return -1;
};

// 822 obf: bootstrap.wt._rhp._bcg
ClientScriptOpCode._ignore_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    let var2 = arg0.field_2681[arg0.field_2682 + 1];
    const var3 = field_5912.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1984);
    if (var2.length > 30) {
        var2 = var2.substring(0, 30);
    }
    var4.packet.method_119(
        (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var1) +
            (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var2)
    );
    var4.packet.method_825(var2);
    var4.packet.method_825(var1);
    var3.method_2088(var4);
};
