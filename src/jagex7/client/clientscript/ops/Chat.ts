import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { class_9 } from '../../../unidentified/class_9';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_18 } from '../../../unidentified/class_18';
import type { class_55 } from '../../../unidentified/class_55';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_70 } from '../../../unidentified/class_70';

// 822 obf: bootstrap.bmw.e
let method_5096: (arg0: number) => void;
// 822 obf: bootstrap.bmw.c
let method_5097: (arg0: string) => void;
// 822 obf: bootstrap.bmw.b
let method_5098: (arg0: string) => { field_50: string; field_4088: number; field_4089: number };
// 822 obf: bootstrap.bmw.m
let method_5099: (arg0: string, arg1: string) => void;
// 822 obf: bootstrap.bmw.j
let method_5100: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 822 obf: bootstrap.bmw.g
let field_6676: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };

    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1608: () => { method_1745: (arg0: unknown) => unknown } }
        | { method_1855: () => number; method_1885: () => boolean; method_1891: () => boolean };
    // 822 obf: bootstrap._cly
    field_1820: {
        method_2166: (arg0: unknown) => void;
        method_1861: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        method_1853: () => number;
        method_2252: () => number;
        method_2251: (arg0: number) => void;
        method_2253: (arg0: number) => void;
        method_2258: (arg0: number, arg1: number) => class_18;
        method_2259: (arg0: number) => class_18;
        method_2257: (arg0: number) => number;
        method_2261: (arg0: number) => number;
        method_2260: (arg0: number) => number;
    };
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
    // 822 obf: bootstrap._cph
    field_3506: typeof class_55;

    // 822 obf: bootstrap._cko
    method_2314: () => { method_2662: () => boolean };
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1505: (
            arg0: number,
            arg1: unknown
        ) =>
            | { method_3734: () => number }
            | { method_3747: (arg0: number) => number }
            | { method_3746: (arg0: number) => number }
            | { method_3744: () => unknown }
            | { method_3381: (arg0: unknown) => unknown }
            | { method_3749: () => unknown }
            | { method_3752: (arg0: unknown) => unknown }
            | { method_3745: (arg0: unknown) => unknown }
            | { method_3750: () => unknown }
            | { method_3751: (arg0: unknown) => unknown }
            | { method_3736: (arg0: number) => number }
            | { method_3737: () => unknown }
            | { method_3732: (arg0: number) => { id: unknown } }
            | { method_3734: () => unknown }
            | { method_3732: (arg0: number) => { id: unknown }; method_3735: (arg0: number, arg1: number) => number }
            | { method_3739: () => unknown };
        method_3919: () => { method_3920: () => unknown };
    };
    // 822 obf: bootstrap._bwo
    field_4087: typeof QuickChatManager;
};
// 822 obf: bootstrap.bmw.h
let field_6677 = 0;

// 822 obf: bootstrap.wt._slo._bcg
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 822 obf: bootstrap._vzf
              method_1745: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6676.method_1809();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 822 obf: bootstrap._vzf
                  method_1745: (arg0: boolean) => string;
              }
            | { method_1745: (arg0: unknown) => unknown }
            | {
                  // 822 obf: bootstrap._vzf
                  method_1745: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1608: () => {
                    // 822 obf: bootstrap._vzf
                    method_1745: (arg0: boolean) => string;
                };
            }
        ).method_1608();
    }
    if (var2 !== undefined) {
        var1 = var2.method_1745(true);
    } else {
        var1 = '';
    }
    arg0.field_2681[arg0.field_2682++] = var1;
};

// 822 obf: bootstrap.wt._rfn._bcg
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    field_6676.field_1820.method_2166(var1);
};

// 822 obf: bootstrap.wt._rgi._bcg
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2681[--arg0.field_2682];
    if (var1 === ChatType.field_1789) {
        field_6676.field_3352.method_2179(var3);
    } else if (var1 === ChatType.field_1788) {
        field_6676.field_3352.method_2178(var3);
    } else {
        field_6676.field_1820.method_1861(var1, var2, '', '', '', var3);
    }
};

// 822 obf: bootstrap.wt._sli._bcg
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1820.method_1853();
};

// 822 obf: bootstrap.wt._slq._bcg
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1820.method_2252();
};

// 822 obf: bootstrap.wt._slm._bcg
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1819.method_3239();
};

// 822 obf: bootstrap.wt._rid._bcg
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_2679[--arg0.field_2680];
    const var3 = arg0.field_2679[--arg0.field_2680];
    field_6676.field_1820.method_2251(var3);
    field_6676.field_1819.method_3240(var2);
    field_6676.field_1820.method_2253(var1);
    const var4 = field_6676.field_2356.method_2343();
    const var5 = var4.method_2087(ClientProt.field_1985);
    var5.packet.method_119(var3);
    var5.packet.method_119(var2);
    var5.packet.method_119(var1);
    var4.method_2088(var5);
};

// 822 obf: bootstrap.wt._slj._bcg
ClientScriptOpCode.field_2653.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1820.method_2258(var1, var2);
    if (var3 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = var3.getID();
        arg0.field_2679[arg0.field_2680++] = var3.method_23();
        arg0.field_2679[arg0.field_2680++] = var3.getFlags();
        arg0.field_2681[arg0.field_2682++] = (var3.method_25() !== undefined ? var3.method_25() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var3.method_26() !== undefined ? var3.method_26() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var3.method_27() !== undefined ? var3.method_27() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var3.method_28() !== undefined ? var3.method_28() : '') as string;
        arg0.field_2679[arg0.field_2680++] = var3.method_29() as number;
        arg0.field_2681[arg0.field_2682++] = (var3.method_30() !== undefined ? var3.method_30() : '') as string;
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sll._bcg
ClientScriptOpCode.field_2654.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 1;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = field_6676.field_1820.method_2259(var1);
    if (var2 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = var2.method_24();
        arg0.field_2679[arg0.field_2680++] = var2.method_23();
        arg0.field_2679[arg0.field_2680++] = var2.getFlags();
        arg0.field_2681[arg0.field_2682++] = (var2.method_25() !== undefined ? var2.method_25() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var2.method_26() !== undefined ? var2.method_26() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var2.method_27() !== undefined ? var2.method_27() : '') as string;
        arg0.field_2681[arg0.field_2682++] = (var2.method_28() !== undefined ? var2.method_28() : '') as string;
        arg0.field_2679[arg0.field_2680++] = var2.method_29() as number;
        arg0.field_2681[arg0.field_2682++] = (var2.method_30() !== undefined ? var2.method_30() : '') as string;
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._slr._bcg
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
    const var1 = arg0.field_2679[arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1820.method_2257(var1);
};

// 822 obf: bootstrap.wt._sls._bcg
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
    const var1 = arg0.field_2679[arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1820.method_2261(var1);
};

// 822 obf: bootstrap.wt._slt._bcg
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
    const var1 = arg0.field_2679[arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6676.field_1820.method_2260(var1);
};

// 822 obf: bootstrap.wt._rig._bcg
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    method_5096(var1);
};

// 822 obf: bootstrap.bmw.e
method_5096 = (arg0: number): void => {
    const var1 = field_6676.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_1993);
    var2.packet.method_119(arg0);
    var1.method_2088(var2);
};

// 822 obf: bootstrap.wt._rii._bcg
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_6676.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.field_2681[--arg0.field_2682];
    method_5097(var1);
};

// 822 obf: bootstrap.bmw.c
method_5097 = (arg0: string) => {
    const var1 = field_6676.method_1809();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1855: () => number }).method_1855() === 0 && (((var1 as typeof var1 & { method_1885: () => unknown }).method_1885() && !(var1 as typeof var1 & { method_1891: () => unknown }).method_1891()) || field_6676.method_2314().method_2662())) {
        return;
    }
    const var2 = method_5098(arg0);
    arg0 = var2.field_50;
    const var3 = var2.field_4088;
    const var4 = var2.field_4089;
    const var5 = field_6676.field_2356.method_2343();
    const var6 = var5.method_2087(ClientProt.field_1990);
    var6.packet.method_119(0);
    const var7 = var6.packet.getPos();
    var6.packet.method_119(var3);
    var6.packet.method_119(var4);
    field_6676.field_3506.method_3918(var6.packet, arg0);
    var6.packet.method_827(var6.packet.getPos() - var7);
    var5.method_2088(var6);
};

// 822 obf: bootstrap.bmw.k
const field_6678 = [
    LocalisedText.field_2518[field_6677],
    LocalisedText.field_2519[field_6677],
    LocalisedText.field_2520[field_6677],
    LocalisedText.field_2521[field_6677],
    LocalisedText.field_2522[field_6677],
    LocalisedText.field_2523[field_6677],
    LocalisedText.field_2524[field_6677],
    LocalisedText.field_2525[field_6677],
    LocalisedText.field_2526[field_6677],
    LocalisedText.field_2527[field_6677],
    LocalisedText.field_2528[field_6677],
    LocalisedText.field_2529[field_6677]
];
// 822 obf: bootstrap.bmw.i
const field_6679 = [
    LocalisedText.field_2530[field_6677],
    LocalisedText.field_2531[field_6677],
    LocalisedText.field_2532[field_6677],
    LocalisedText.field_2533[field_6677],
    LocalisedText.field_2534[field_6677]
];

// 822 obf: bootstrap.bmw.b
method_5098 = (arg0: string) => {
    const var1 = {
        field_50: arg0,
        field_4088: 0,
        field_4089: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6678.length; var6++) {
                if (var5 === field_6678[var6]) {
                    if (var1.field_4088 !== 0) {
                        return var1;
                    }
                    var1.field_4088 = var6;
                    var2 = var3 + 1;
                    var1.field_50 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6679.length; var7++) {
                    if (var5 === field_6679[var7]) {
                        if (var1.field_4089 !== 0) {
                            return var1;
                        }
                        var1.field_4089 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_50 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_4089 !== 0 && var1.field_4088 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 822 obf: bootstrap.wt._rik._bcg
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_6676.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2681[--arg0.field_2682];
    method_5099(var2, var1);
};

// 822 obf: bootstrap.bmw.m
method_5099 = (arg0: string, arg1: string) => {
    const var1 = field_6676.method_1809();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1855: () => number }).method_1855() === 0 && (((var1 as typeof var1 & { method_1885: () => unknown }).method_1885() && !(var1 as typeof var1 & { method_1891: () => unknown }).method_1891()) || field_6676.method_2314().method_2662())) {
        return;
    }
    const var2 = field_6676.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1986);
    var3.packet.method_118(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_825(arg0);
    field_6676.field_3506.method_3918(var3.packet, arg1);
    var3.packet.method_828(var3.packet.getPos() - var4);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rif._bcg
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    arg0.field_2680 -= 2;
    const var3 = arg0.field_2679[arg0.field_2680];
    const var4 = arg0.field_2679[arg0.field_2680 + 1];
    method_5100(var1, var2, var3, var4);
};

// 822 obf: bootstrap.bmw.j
method_5100 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_6676.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_1980);
    var2.packet.method_119(
        (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg0) +
            2 +
            (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg1)
    );
    var2.packet.method_825(arg0);
    var2.packet.method_119(arg2 - 1);
    var2.packet.method_119(arg3);
    var2.packet.method_825(arg1);
    var1.method_2088(var2);
};

// 822 obf: bootstrap.bmw.d
// 822 obf: bootstrap.bmw
export class Chat_ {
    private constructor() {}

    // 822 obf: bootstrap.bmw._bg
    // 822 obf: bootstrap.bmw.a
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => { method_1745: (arg0: unknown) => unknown } } | class_9;
        // 822 obf: bootstrap._cly
        field_1820: {
            method_2166: (arg0: unknown) => void;
            method_1861: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            method_1853: () => number;
            method_2252: () => number;
            method_2251: (arg0: number) => void;
            method_2253: (arg0: number) => void;
            method_2258: (arg0: number, arg1: number) => class_18;
            method_2259: (arg0: number) => class_18;
            method_2257: (arg0: number) => number;
            method_2261: (arg0: number) => number;
            method_2260: (arg0: number) => number;
        };
        // 822 obf: bootstrap._coi
        field_3352: typeof RS2ClientConsole;
        // 822 obf: bootstrap._cmp
        field_1819: typeof RelationshipManager;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => ServerConnection;
        };
        // 822 obf: bootstrap._cph
        field_3506: typeof class_55;

        // 822 obf: bootstrap._cko
        method_2314: () => { method_2662: () => boolean };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_3734: () => number }
                | { method_3747: (arg0: number) => number }
                | { method_3746: (arg0: number) => number }
                | { method_3744: () => unknown }
                | { method_3381: (arg0: unknown) => unknown }
                | { method_3749: () => unknown }
                | { method_3752: (arg0: unknown) => unknown }
                | { method_3745: (arg0: unknown) => unknown }
                | { method_3750: () => unknown }
                | { method_3751: (arg0: unknown) => unknown }
                | { method_3736: (arg0: number) => number }
                | { method_3737: () => unknown }
                | { method_3732: (arg0: number) => { id: unknown } }
                | { method_3734: () => unknown }
                | { method_3732: (arg0: number) => { id: unknown }; method_3735: (arg0: number, arg1: number) => number }
                | { method_3739: () => unknown };
            method_3919: () => { method_3920: () => unknown };
        };
        // 822 obf: bootstrap._bwo
        field_4087: typeof QuickChatManager;
    }): void {
        field_6676 = arg0;
        field_6677 = field_6676.clientParameters.field_2564.value.id;
    }

    // 822 obf: bootstrap.bmw._txy
    static readonly method_3925: (arg0: number) => void = method_5096;

    // 822 obf: bootstrap.bmw._tya
    static readonly method_3926: (arg0: string) => void = method_5097;

    // 822 obf: bootstrap.bmw._tyf
    static readonly method_3927: (arg0: string, arg1: string) => void = method_5099;

    // 822 obf: bootstrap.bmw._tyh
    static readonly method_3928: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_5100;
}

// 822 obf: bootstrap.wt._ril._bcg
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tyi
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.activeChatPhrase = (class_70 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_70>>) & typeof class_70)({
        field_3488: var1,
        field_3489: var2,
        field_3490: new Array<unknown>((var2 as typeof var2 & { method_3734: () => unknown }).method_3734())
    });
};

// 822 obf: bootstrap.wt._rio._bcg
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tyi
        activeChatPhrase: {
            method_3381: () => number;
            method_3382: () => {
                method_3740: (arg0: Packet, arg1: unknown) => void;
            };
            method_3383: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6676.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1970);
    var3.packet.method_119(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_825(var1);
    var3.packet.method_118(arg0.activeChatPhrase.method_3381());
    arg0.activeChatPhrase.method_3382().method_3740(var3.packet, arg0.activeChatPhrase.method_3383());
    var3.packet.method_827(var3.packet.getPos() - var4);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rim._bcg
ClientScriptOpCode._activechatphrase_send.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tyi
        activeChatPhrase: {
            method_3381: () => number;
            method_3382: () => {
                method_3740: (arg0: Packet, arg1: unknown) => void;
            };
            method_3383: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_2356.method_2343();
    const var3 = var2.method_2087(ClientProt.field_1971);
    var3.packet.method_119(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_119(var1);
    var3.packet.method_118(arg0.activeChatPhrase.method_3381());
    arg0.activeChatPhrase.method_3382().method_3740(var3.packet, arg0.activeChatPhrase.method_3383());
    var3.packet.method_827(var3.packet.getPos() - var4);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._riq._bcg
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tyi
        activeChatPhrase: { method_3384: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.activeChatPhrase.method_3384(var1, var2);
};

// 822 obf: bootstrap.wt._rir._bcg
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tyi
        activeChatPhrase: { method_3384: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.activeChatPhrase.method_3384(var1, var2);
};

// 822 obf: bootstrap.wt._sml._bcg
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var2 === -1) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
        if (var3 === null) {
            arg0.field_2680 += 2;
            return true;
        }
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3747: (arg0: number) => number }).method_3747(var2);
    }
};

// 822 obf: bootstrap.wt._smk._bcg
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var2 === -1) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
        if (var3 === null) {
            arg0.field_2680 += 2;
            return true;
        }
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3746: (arg0: number) => number }).method_3746(var2);
    }
};

// 822 obf: bootstrap.wt._slw._bcg
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { method_3744: () => string }).method_3744() as string;
};

// 822 obf: bootstrap.wt._sma._bcg
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3381: (arg0: number) => number }).method_3381(var2);
};

// 822 obf: bootstrap.wt._slz._bcg
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3749: () => number }).method_3749() as number;
};

// 822 obf: bootstrap.wt._smi._bcg
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3752: (arg0: number) => number }).method_3752(var2);
};

// 822 obf: bootstrap.wt._sly._bcg
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3745: (arg0: number) => number }).method_3745(var2);
};

// 822 obf: bootstrap.wt._slx._bcg
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3750: () => number }).method_3750() as number;
};

// 822 obf: bootstrap.wt._smg._bcg
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_632.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3751: (arg0: number) => number }).method_3751(var2);
};

// 822 obf: bootstrap.wt._smq._bcg
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680] === 1;
    if (!field_6676.field_1488.method_3919().method_3920()) {
        arg0.field_2680++;
        arg0.field_2682++;
        return true;
    }
    field_6676.field_4087.method_3921(var1, var2);
    arg0.field_2679[arg0.field_2680++] = field_6676.field_4087.method_3922();
};

// 822 obf: bootstrap.wt._sms._bcg
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6676.field_4087.method_3923();
};

// 822 obf: bootstrap.wt._ris._bcg
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6676.field_4087.method_3924();
};

// 822 obf: bootstrap.wt._smf._bcg
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3736: (arg0: number) => number }).method_3736(var2);
    if (var4 < 0) {
        throw new Error('1517 ');
    }
    arg0.field_2679[arg0.field_2680++] = var4;
};

// 822 obf: bootstrap.wt._smd._bcg
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3737: () => number }).method_3737() as number;
};

// 822 obf: bootstrap.wt._smo._bcg
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3732: (arg0: number) => unknown }).method_3732(var2);
    if (var4 === undefined) {
        throw new Error('1518 ');
    }
    arg0.field_2679[arg0.field_2680++] = (var4 as typeof var4 & { id: number }).id;
};

// 822 obf: bootstrap.wt._smm._bcg
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3734: () => number }).method_3734() as number;
};

// 822 obf: bootstrap.wt._smp._bcg
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_3732: (arg0: number) => unknown }).method_3732(var2);
    if (var5 === undefined) {
        throw new Error('1519 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1520 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_2679[arg0.field_2680++] = (var4 as typeof var4 & { method_3735: (arg0: number, arg1: number) => number }).method_3735(
        var2,
        var3
    );
};

// 822 obf: bootstrap.wt._smb._bcg
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6676.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { method_3739: () => string }).method_3739() as string;
};
