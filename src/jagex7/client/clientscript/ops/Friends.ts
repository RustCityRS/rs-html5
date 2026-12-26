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
import { class_119 } from '../../../unidentified/class_119';
import { AddFriendReply } from '../../logic/social/AddFriendReply';

// 822 obf: bootstrap.biq.g
let method_4918: (arg0: unknown, arg1: unknown) => void;
// 822 obf: bootstrap.biq.e
let method_4919: (arg0?: string) => void;
// 822 obf: bootstrap.biq.b
let method_4920: (arg0: string) => void;
// 822 obf: bootstrap.biq.c
let method_4921: (arg0: { method_1849: () => void }) => void;
// 822 obf: bootstrap.biq.j
let method_4922: (arg0: {
    // 822 obf: bootstrap.indexOf
    indexOf: (arg0: unknown) => number;

    // 822 obf: bootstrap.slice
    slice: (arg0: number, arg1: number) => unknown;
    // 822 obf: bootstrap.length
    length: number;
}) => number;

// 822 obf: bootstrap.biq.h
let field_6291: {
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1901: () => unknown } | { getDisplayName: () => unknown };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._cnc
    field_1592: { method_2967: (arg0: (arg0: { method_1849: () => unknown }) => void) => void };
};
// 822 obf: bootstrap.biq.i
let field_6292: {
    // 822 obf: bootstrap._txb
    method_2648: () => unknown;
    // 822 obf: bootstrap._twx
    field_3100: unknown;
    // 822 obf: bootstrap._twy
    field_3101: unknown;

    // 822 obf: bootstrap._tvw
    method_3231: () => number;
    // 822 obf: bootstrap._txa
    field_3096: unknown;

    // 822 obf: bootstrap._tvr
    method_3228: (
        arg0: number
    ) =>
        | { field_1656: unknown; field_3097: unknown }
        | { status: number }
        | { field_2855: number }
        | { field_3465: number }
        | { field_3098: unknown }
        | { field_1656: unknown }
        | { field_3463: unknown }
        | { field_3464: unknown }
        | { field_3455: unknown }
        | { field_3456: unknown };

    // 822 obf: bootstrap._tvc
    method_2651: () => number;
    // 822 obf: bootstrap._tvy
    field_3458: number;

    // 822 obf: bootstrap._txk
    method_2652: (arg0: unknown, arg1: unknown) => unknown;

    // 822 obf: bootstrap._twe
    method_1854: (
        arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
    ) => unknown;

    // 822 obf: bootstrap._twq
    method_2653: (arg0: string) => unknown;

    // 822 obf: bootstrap._tvv
    method_3230: (arg0: number) => void;

    // 822 obf: bootstrap._txi
    method_2655: (arg0: unknown) => void;
};

// 822 obf: bootstrap.wt._scj._bcg
ClientScriptOpCode._friend_count.execute = (arg0: ClientScriptState): void => {
    if (field_6292.method_2648() === field_6292.field_3100) {
        arg0.field_2679[arg0.field_2680++] = -2;
    } else if (field_6292.method_2648() === field_6292.field_3101) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = field_6292.method_3231();
    }
};

// 822 obf: bootstrap.wt._sck._bcg
ClientScriptOpCode._friend_getname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6292.method_2648() === field_6292.field_3096 && var1 < field_6292.method_3231()) {
        const var2 = field_6292.method_3228(var1);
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

// 822 obf: bootstrap.wt._scm._bcg
ClientScriptOpCode._friend_getworld.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { status: number }
            ).status;
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sco._bcg
ClientScriptOpCode._friend_getrank.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_2855: number }
            ).field_2855;
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._scq._bcg
ClientScriptOpCode._friend_getworldflags.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3465: number }
            ).field_3465;
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._scp._bcg
ClientScriptOpCode._friend_getnotes.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._vuf
        field_2681: number[];
    }
) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2681[arg0.field_2682++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3098: unknown }
            ).field_3098 as NonNullable<typeof arg0.field_2681>[number];
            return;
        }
    }
    (arg0.field_2681[arg0.field_2682++] as NonNullable<typeof arg0.field_2681>[number] | number) = 0;
};

// 822 obf: bootstrap.wt._rhh._bcg
ClientScriptOpCode._friend_setrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680];
    method_4918(var1, var2);
};

// 822 obf: bootstrap.biq.g
method_4918 = (arg0: unknown, arg1: unknown): void => {
    const var1 = field_6291.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_1977);
    var2.packet.method_119(1 + (Packet.method_813 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_813)(arg0));
    (var2.packet as { method_825: (arg0: unknown) => void }).method_825(arg0);
    (var2.packet as { method_855: (arg0: unknown) => void }).method_855(arg1);
    var1.method_2088(var2);
};

// 822 obf: bootstrap.wt._rhj._bcg
ClientScriptOpCode._friend_add.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    method_4919(var1);
};

// 822 obf: bootstrap.biq.e
method_4919 = (arg0?: string) => {
    const var1 = 0;
    const var2 = field_6292.method_2651();
    if (arg0 === undefined) {
        return;
    }
    if (field_6292.method_3231() >= field_6292.field_3458) {
        const var3 = (
            field_6291.method_1809() as ({ method_1901: () => unknown } | { getDisplayName: () => unknown }) & {
                method_1901: () => unknown;
            }
        ).method_1901()
            ? LocalisedText.field_2395[field_6291.clientParameters.field_2564.value.id]
            : LocalisedText.field_2394[field_6291.clientParameters.field_2564.value.id];
        field_6291.field_1820.method_1861(ChatType.field_1762, 0, '', '', '', var3);
        field_6291.field_1819.method_3221({
            field_3102: AddFriendReply.field_3508.id,
            field_970: var3
        });
        return;
    }
    const var4 = StringTools.method_1429(arg0, var2);
    if (field_6292.method_2652((field_6291.method_1809() as ({ method_1901: () => unknown } | { getDisplayName: () => unknown }) & { getDisplayName: () => unknown; }).getDisplayName(), arg0)) {
        field_6291.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2511[field_6291.clientParameters.field_2564.value.id]
        );
        field_6291.field_1819.method_3221({
            field_3102: AddFriendReply.field_3089.id,
            field_970: LocalisedText.field_2511[field_6291.clientParameters.field_2564.value.id]
        });
        return;
    }
    if (field_6292.method_1854(arg0)) {
        field_6291.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            arg0.concat(LocalisedText.field_2507[field_6291.clientParameters.field_2564.value.id])
        );
        field_6291.field_1819.method_3221({
            field_3102: AddFriendReply.field_3090.id,
            field_970: arg0.concat(LocalisedText.field_2507[field_6291.clientParameters.field_2564.value.id])
        });
        return;
    }
    if (field_6292.method_2653(arg0)) {
        field_6291.field_1820.method_1861(
            ChatType.field_1762,
            0,
            '',
            '',
            '',
            LocalisedText.field_2514[field_6291.clientParameters.field_2564.value.id].concat(
                arg0,
                LocalisedText.field_2515[field_6291.clientParameters.field_2564.value.id]
            )
        );
        field_6291.field_1819.method_3221({
            field_3102: AddFriendReply.field_3509.id,
            field_970: LocalisedText.field_2514[field_6291.clientParameters.field_2564.value.id].concat(
                arg0,
                LocalisedText.field_2515[field_6291.clientParameters.field_2564.value.id]
            )
        });
        return;
    }
    const var5 = field_6291.field_2356.method_2343();
    const var6 = var5.method_2087(ClientProt.field_1988);
    var6.packet.method_119(arg0.length + 1);
    var6.packet.method_825(arg0);
    var5.method_2088(var6);
};

// 822 obf: bootstrap.wt._rhk._bcg
ClientScriptOpCode._friend_del.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    method_4920(var1);
};

// 822 obf: bootstrap.biq.b
method_4920 = (arg0: string) => {
    const var1 = field_6292.method_2651();
    if (arg0 === null) {
        field_6291.field_1819.method_3223({
            field_3102: class_119.field_2383.id,
            field_970: LocalisedText.field_2397[field_6291.clientParameters.field_2564.value.id]
        });
        return;
    }
    const var2 = StringTools.method_1429(arg0, var1);
    if (var2 === null) {
        field_6291.field_1819.method_3223({
            field_3102: class_119.field_2383.id,
            field_970: LocalisedText.field_2397[field_6291.clientParameters.field_2564.value.id]
        });
        return;
    }
    for (let var3 = 0; var3 < field_6292.method_3231(); var3++) {
        const var4 = field_6292.method_3228(var3);
        if (field_6292.method_2652(arg0, (var4 as typeof var4 & { field_1656: unknown }).field_1656)) {
            field_6292.method_3230(var3);
            field_6292.method_2655(field_6291.field_3103.method_2658());
            field_6291.field_1592.method_2967(method_4921);
            const var5 = field_6291.field_2356.method_2343();
            const var6 = var5.method_2087(ClientProt.field_1987);
            var6.packet.method_119(arg0.length + 1);
            var6.packet.method_825(arg0);
            var5.method_2088(var6);
            return;
        }
    }
    field_6291.field_1819.method_3223({
        field_3102: class_119.field_3095.id,
        field_970: LocalisedText.field_2397[field_6291.clientParameters.field_2564.value.id]
    });
};

// 822 obf: bootstrap.biq.c
method_4921 = (arg0): void => {
    arg0.method_1849();
};

// 822 obf: bootstrap.wt._scr._bcg
ClientScriptOpCode._friend_test.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2681[--arg0.field_2682];
    if (var1.indexOf(StringTools.method_1435(0)) === 0 || var1.indexOf(StringTools.method_1435(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2679[arg0.field_2680++] = field_6292.method_1854(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._sct._bcg
ClientScriptOpCode._friend_getworldname.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2681[arg0.field_2682++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3463: string }
            ).field_3463;
            return;
        }
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdn._bcg
ClientScriptOpCode._friend_platform.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3464: number }
            ).field_3464;
            return;
        }
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdw._bcg
ClientScriptOpCode._friend_is_referrer.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3455: number }
            ).field_3455;
            return;
        }
    }
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._sdy._bcg
ClientScriptOpCode._friend_is_referred.execute = (arg0: ClientScriptState) => {
    if (field_6292.method_2648() === field_6292.field_3096) {
        const var1 = arg0.field_2679[--arg0.field_2680];
        if (var1 < field_6292.method_3231()) {
            arg0.field_2679[arg0.field_2680++] = (
                field_6292.method_3228(var1) as (
                    | { field_1656: unknown; field_3097: unknown }
                    | { status: number }
                    | { field_2855: number }
                    | { field_3465: number }
                    | { field_3098: unknown }
                    | { field_1656: unknown }
                    | { field_3463: unknown }
                    | { field_3464: unknown }
                    | { field_3455: unknown }
                    | { field_3456: unknown }
                ) & { field_3456: number }
            ).field_3456;
            return;
        }
    }
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._sdo._bcg
ClientScriptOpCode._friend_getslotfromname.execute = (arg0: ClientScriptState): void => {
    let var1 = arg0.field_2681[--arg0.field_2682];
    if (var1.indexOf(StringTools.method_1435(0)) === 0 || var1.indexOf(StringTools.method_1435(1)) === 0) {
        var1 = var1.slice(7, var1.length);
    }
    arg0.field_2679[arg0.field_2680++] = (method_4922 as ((arg0: string) => number) & typeof method_4922)(var1);
};

// 822 obf: bootstrap.biq.j
method_4922 = (arg0): number => {
    for (let var1 = 0; var1 < field_6292.method_3231(); var1++) {
        if ((field_6292.method_3228(var1) as (| { field_1656: unknown; field_3097: unknown } | { status: number } | { field_2855: number } | { field_3465: number } | { field_3098: unknown } | { field_1656: unknown } | { field_3463: unknown } | { field_3464: unknown } | { field_3455: unknown } | { field_3456: unknown }) & { field_1656: unknown }).field_1656 == arg0) {
            return var1;
        }
    }
    return -1;
};

// 822 obf: bootstrap.biq.d
// 822 obf: bootstrap.biq
export class Friends {
    private constructor() {}

    // 822 obf: bootstrap.biq._bg
    // 822 obf: bootstrap.biq.a
    static method_1(
        arg0: {
            // 822 obf: bootstrap._clv
            field_2356: {
                method_2343: () => ServerConnection;
            };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1901: () => unknown } | { getDisplayName: () => unknown };
            // 822 obf: bootstrap.clientParameters
            clientParameters: { field_2564: { value: { id: number } } };
            // 822 obf: bootstrap._cly
            field_1820: typeof ChatHistory;
            // 822 obf: bootstrap._cmp
            field_1819: typeof RelationshipManager;
            // 822 obf: bootstrap._cmy
            field_3103: typeof class_120;
            // 822 obf: bootstrap._cnc
            field_1592: { method_2967: (arg0: (arg0: { method_1849: () => unknown }) => void) => void };
        },
        arg1: {
            // 822 obf: bootstrap._txb
            method_2648: () => unknown;
            // 822 obf: bootstrap._twx
            field_3100: unknown;
            // 822 obf: bootstrap._twy
            field_3101: unknown;

            // 822 obf: bootstrap._tvw
            method_3231: () => number;
            // 822 obf: bootstrap._txa
            field_3096: unknown;

            // 822 obf: bootstrap._tvr
            method_3228: (
                arg0: number
            ) =>
                | { field_1656: unknown; field_3097: unknown }
                | { status: number }
                | { field_2855: number }
                | { field_3465: number }
                | { field_3098: unknown }
                | { field_1656: unknown }
                | { field_3463: unknown }
                | { field_3464: unknown }
                | { field_3455: unknown }
                | { field_3456: unknown };

            // 822 obf: bootstrap._tvc
            method_2651: () => number;
            // 822 obf: bootstrap._tvy
            field_3458: number;

            // 822 obf: bootstrap._txk
            method_2652: (arg0: unknown, arg1: unknown) => unknown;

            // 822 obf: bootstrap._twe
            method_1854: (
                arg0: string | { indexOf: (arg0: unknown) => number; slice: (arg0: number, arg1: number) => unknown; length: number }
            ) => unknown;

            // 822 obf: bootstrap._twq
            method_2653: (arg0: string) => unknown;

            // 822 obf: bootstrap._tvv
            method_3230: (arg0: number) => void;

            // 822 obf: bootstrap._txi
            method_2655: (arg0: unknown) => void;
        }
    ): void {
        field_6291 = arg0;
        field_6292 = arg1;
    }

    // 822 obf: bootstrap.biq._cyx
    static readonly method_3414: (arg0: unknown, arg1: unknown) => void = method_4918;

    // 822 obf: bootstrap.biq._cyy
    static readonly method_3415: (arg0?: string) => void = method_4919;

    // 822 obf: bootstrap.biq._cza
    static readonly method_3416: (arg0: string) => void = method_4920;

    // 822 obf: bootstrap.biq._czc
    static readonly method_3417: (arg0: {
        // 822 obf: bootstrap.indexOf
        indexOf: (arg0: unknown) => number;

        // 822 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 822 obf: bootstrap.length
        length: number;
    }) => number = method_4922;
}

// 822 obf: bootstrap.wt._rhi._bcg
ClientScriptOpCode._friend_setnotes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    let var2 = arg0.field_2681[arg0.field_2682 + 1];
    const var3 = field_6291.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1978);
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
