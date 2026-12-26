import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { class_118 } from '../../../unidentified/class_118';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_120 } from '../../../unidentified/class_120';
import type { class_97 } from '../../../unidentified/class_97';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_159 } from '../../../unidentified/class_159';

// 789 obf: bootstrap.bp.i
let method_5124: (arg0: number) => void;
// 789 obf: bootstrap.bp.h
let method_5125: (arg0: string) => void;
// 789 obf: bootstrap.bp.a
let method_5126: (arg0: string) => { field_3527: string; field_4137: number; field_4138: number };
// 789 obf: bootstrap.bp.d
let method_5127: (arg0: string, arg1: string) => void;
// 789 obf: bootstrap.bp.c
let method_5128: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 789 obf: bootstrap.bp.f
let field_6474: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };

    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_1629: () => { method_1720: (arg0: unknown) => unknown } }
        | { method_1825: () => number; method_2148: () => boolean; method_2154: () => boolean };
    // 789 obf: bootstrap._clt
    field_1816: {
        method_3728: (arg0: unknown) => void;
        method_1830: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        method_1823: () => number;
        method_3726: () => number;
        method_3725: (arg0: number) => void;
        method_3727: (arg0: number) => void;
        method_3731: (arg0: number, arg1: number) => class_120;
        method_3732: (arg0: number) => class_120;
        method_3730: (arg0: number) => number;
        method_3734: (arg0: number) => number;
        method_3733: (arg0: number) => number;
    };
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
    // 789 obf: bootstrap._cor
    field_4136: typeof class_97;

    // 789 obf: bootstrap._ckg
    method_2755: () => { method_2199: () => boolean };
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (
            arg0: number,
            arg1: unknown
        ) =>
            | { method_3755: () => number }
            | { method_3599: (arg0: number) => number }
            | { method_3597: (arg0: number) => number }
            | { method_3595: () => unknown }
            | { method_3598: (arg0: unknown) => unknown }
            | { method_3601: () => unknown }
            | { method_3604: (arg0: unknown) => unknown }
            | { method_3596: (arg0: unknown) => unknown }
            | { method_3602: () => unknown }
            | { method_3603: (arg0: unknown) => unknown }
            | { method_3757: (arg0: number) => number }
            | { method_3758: () => unknown }
            | { method_3753: (arg0: number) => { id: unknown } }
            | { method_3755: () => unknown }
            | { method_3753: (arg0: number) => { id: unknown }; method_3756: (arg0: number, arg1: number) => number }
            | { method_3759: () => unknown };
        method_3670: () => { method_3762: () => unknown };
    };
    // 789 obf: bootstrap._bwp
    field_4020: typeof QuickChatManager;
};
// 789 obf: bootstrap.bp.j
let field_6475 = 0;

// 789 obf: bootstrap.ww._sbp._bbn
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 789 obf: bootstrap._vkc
              method_1720: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6474.method_1784();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 789 obf: bootstrap._vkc
                  method_1720: (arg0: boolean) => string;
              }
            | { method_1720: (arg0: unknown) => unknown }
            | {
                  // 789 obf: bootstrap._vkc
                  method_1720: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1629: () => {
                    // 789 obf: bootstrap._vkc
                    method_1720: (arg0: boolean) => string;
                };
            }
        ).method_1629();
    }
    if (var2 !== undefined) {
        var1 = var2.method_1720(true);
    } else {
        var1 = '';
    }
    arg0.field_2155[arg0.field_2156++] = var1;
};

// 789 obf: bootstrap.ww._qvi._bbn
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    field_6474.field_1816.method_3728(var1);
};

// 789 obf: bootstrap.ww._qwe._bbn
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2155[--arg0.field_2156];
    if (var1 === ChatType.field_1787) {
        field_6474.field_3249.method_3843(var3);
    } else if (var1 === ChatType.field_1786) {
        field_6474.field_3249.method_3844(var3);
    } else {
        field_6474.field_1816.method_1830(var1, var2, '', '', '', var3);
    }
};

// 789 obf: bootstrap.ww._sbj._bbn
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1816.method_1823();
};

// 789 obf: bootstrap.ww._sbq._bbn
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1816.method_3726();
};

// 789 obf: bootstrap.ww._sbo._bbn
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1815.method_3845();
};

// 789 obf: bootstrap.ww._qyd._bbn
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_2153[--arg0.field_2154];
    const var3 = arg0.field_2153[--arg0.field_2154];
    field_6474.field_1816.method_3725(var3);
    field_6474.field_1815.method_3846(var2);
    field_6474.field_1816.method_3727(var1);
    const var4 = field_6474.field_2370.method_2081();
    const var5 = var4.method_2082(ClientProt.field_2334);
    var5.packet.method_187(var3);
    var5.packet.method_187(var2);
    var5.packet.method_187(var1);
    var4.method_2083(var5);
};

// 789 obf: bootstrap.ww._sbl._bbn
ClientScriptOpCode.field_2124.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1816.method_3731(var1, var2);
    if (var3 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = var3.getID();
        arg0.field_2153[arg0.field_2154++] = var3.method_3169();
        arg0.field_2153[arg0.field_2154++] = var3.getFlags();
        arg0.field_2155[arg0.field_2156++] = (var3.method_3170() !== undefined ? var3.method_3170() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var3.method_3171() !== undefined ? var3.method_3171() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var3.method_3172() !== undefined ? var3.method_3172() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var3.method_2328() !== undefined ? var3.method_2328() : '') as string;
        arg0.field_2153[arg0.field_2154++] = var3.method_3173() as number;
        arg0.field_2155[arg0.field_2156++] = (var3.method_3174() !== undefined ? var3.method_3174() : '') as string;
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._sbn._bbn
ClientScriptOpCode.field_2125.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 1;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = field_6474.field_1816.method_3732(var1);
    if (var2 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = var2.method_1072();
        arg0.field_2153[arg0.field_2154++] = var2.method_3169();
        arg0.field_2153[arg0.field_2154++] = var2.getFlags();
        arg0.field_2155[arg0.field_2156++] = (var2.method_3170() !== undefined ? var2.method_3170() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var2.method_3171() !== undefined ? var2.method_3171() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var2.method_3172() !== undefined ? var2.method_3172() : '') as string;
        arg0.field_2155[arg0.field_2156++] = (var2.method_2328() !== undefined ? var2.method_2328() : '') as string;
        arg0.field_2153[arg0.field_2154++] = var2.method_3173() as number;
        arg0.field_2155[arg0.field_2156++] = (var2.method_3174() !== undefined ? var2.method_3174() : '') as string;
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._sbr._bbn
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
    const var1 = arg0.field_2153[arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1816.method_3730(var1);
};

// 789 obf: bootstrap.ww._sbs._bbn
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
    const var1 = arg0.field_2153[arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1816.method_3734(var1);
};

// 789 obf: bootstrap.ww._sbu._bbn
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
    const var1 = arg0.field_2153[arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6474.field_1816.method_3733(var1);
};

// 789 obf: bootstrap.ww._qyf._bbn
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    method_5124(var1);
};

// 789 obf: bootstrap.bp.i
method_5124 = (arg0: number): void => {
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2342);
    var2.packet.method_187(arg0);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qyh._bbn
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_6474.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.field_2155[--arg0.field_2156];
    method_5125(var1);
};

// 789 obf: bootstrap.bp.h
method_5125 = (arg0: string) => {
    const var1 = field_6474.method_1784();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1825: () => number }).method_1825() === 0 && (((var1 as typeof var1 & { method_2148: () => unknown }).method_2148() && !(var1 as typeof var1 & { method_2154: () => unknown }).method_2154()) || field_6474.method_2755().method_2199())) {
        return;
    }
    const var2 = method_5126(arg0);
    arg0 = var2.field_3527;
    const var3 = var2.field_4137;
    const var4 = var2.field_4138;
    const var5 = field_6474.field_2370.method_2081();
    const var6 = var5.method_2082(ClientProt.field_2339);
    var6.packet.method_187(0);
    const var7 = var6.packet.getPos();
    var6.packet.method_187(var3);
    var6.packet.method_187(var4);
    field_6474.field_4136.method_3847(var6.packet, arg0);
    var6.packet.method_290(var6.packet.getPos() - var7);
    var5.method_2083(var6);
};

// 789 obf: bootstrap.bp.g
const field_6476 = [
    LocalisedText.field_2920[field_6475],
    LocalisedText.field_2921[field_6475],
    LocalisedText.field_2922[field_6475],
    LocalisedText.field_2923[field_6475],
    LocalisedText.field_2924[field_6475],
    LocalisedText.field_2925[field_6475],
    LocalisedText.field_2926[field_6475],
    LocalisedText.field_2927[field_6475],
    LocalisedText.field_2928[field_6475],
    LocalisedText.field_2929[field_6475],
    LocalisedText.field_2930[field_6475],
    LocalisedText.field_2931[field_6475]
];
// 789 obf: bootstrap.bp.e
const field_6477 = [
    LocalisedText.field_2932[field_6475],
    LocalisedText.field_2933[field_6475],
    LocalisedText.field_2934[field_6475],
    LocalisedText.field_2935[field_6475],
    LocalisedText.field_2936[field_6475]
];

// 789 obf: bootstrap.bp.a
method_5126 = (arg0: string) => {
    const var1 = {
        field_3527: arg0,
        field_4137: 0,
        field_4138: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6476.length; var6++) {
                if (var5 === field_6476[var6]) {
                    if (var1.field_4137 !== 0) {
                        return var1;
                    }
                    var1.field_4137 = var6;
                    var2 = var3 + 1;
                    var1.field_3527 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6477.length; var7++) {
                    if (var5 === field_6477[var7]) {
                        if (var1.field_4138 !== 0) {
                            return var1;
                        }
                        var1.field_4138 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_3527 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_4138 !== 0 && var1.field_4137 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 789 obf: bootstrap.ww._qyi._bbn
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_6474.field_4136.ready()) {
        return true;
    }
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2155[--arg0.field_2156];
    method_5127(var2, var1);
};

// 789 obf: bootstrap.bp.d
method_5127 = (arg0: string, arg1: string) => {
    const var1 = field_6474.method_1784();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1825: () => number }).method_1825() === 0 && (((var1 as typeof var1 & { method_2148: () => unknown }).method_2148() && !(var1 as typeof var1 & { method_2154: () => unknown }).method_2154()) || field_6474.method_2755().method_2199())) {
        return;
    }
    const var2 = field_6474.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2335);
    var3.packet.method_186(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_287(arg0);
    field_6474.field_4136.method_3847(var3.packet, arg1);
    var3.packet.method_291(var3.packet.getPos() - var4);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qye._bbn
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    arg0.field_2154 -= 2;
    const var3 = arg0.field_2153[arg0.field_2154];
    const var4 = arg0.field_2153[arg0.field_2154 + 1];
    method_5128(var1, var2, var3, var4);
};

// 789 obf: bootstrap.bp.c
method_5128 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2329);
    var2.packet.method_187(
        (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg0) +
            2 +
            (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg1)
    );
    var2.packet.method_287(arg0);
    var2.packet.method_187(arg2 - 1);
    var2.packet.method_187(arg3);
    var2.packet.method_287(arg1);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.bp.b
// 789 obf: bootstrap.bp
export class Chat {
    private constructor() {}

    // 789 obf: bootstrap.bp._bi
    // 789 obf: bootstrap.bp.k
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } } };

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => { method_1720: (arg0: unknown) => unknown } } | class_118;
        // 789 obf: bootstrap._clt
        field_1816: {
            method_3728: (arg0: unknown) => void;
            method_1830: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            method_1823: () => number;
            method_3726: () => number;
            method_3725: (arg0: number) => void;
            method_3727: (arg0: number) => void;
            method_3731: (arg0: number, arg1: number) => class_120;
            method_3732: (arg0: number) => class_120;
            method_3730: (arg0: number) => number;
            method_3734: (arg0: number) => number;
            method_3733: (arg0: number) => number;
        };
        // 789 obf: bootstrap._cnw
        field_3249: typeof RS2ClientConsole;
        // 789 obf: bootstrap._cmd
        field_1815: typeof RelationshipManager;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => ServerConnection;
        };
        // 789 obf: bootstrap._cor
        field_4136: typeof class_97;

        // 789 obf: bootstrap._ckg
        method_2755: () => { method_2199: () => boolean };
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_3755: () => number }
                | { method_3599: (arg0: number) => number }
                | { method_3597: (arg0: number) => number }
                | { method_3595: () => unknown }
                | { method_3598: (arg0: unknown) => unknown }
                | { method_3601: () => unknown }
                | { method_3604: (arg0: unknown) => unknown }
                | { method_3596: (arg0: unknown) => unknown }
                | { method_3602: () => unknown }
                | { method_3603: (arg0: unknown) => unknown }
                | { method_3757: (arg0: number) => number }
                | { method_3758: () => unknown }
                | { method_3753: (arg0: number) => { id: unknown } }
                | { method_3755: () => unknown }
                | { method_3753: (arg0: number) => { id: unknown }; method_3756: (arg0: number, arg1: number) => number }
                | { method_3759: () => unknown };
            method_3670: () => { method_3762: () => unknown };
        };
        // 789 obf: bootstrap._bwp
        field_4020: typeof QuickChatManager;
    }): void {
        field_6474 = arg0;
        field_6475 = field_6474.clientParameters.field_2498.value.id;
    }

    // 789 obf: bootstrap.bp._tjl
    static readonly method_3848: (arg0: number) => void = method_5124;

    // 789 obf: bootstrap.bp._tjm
    static readonly method_3849: (arg0: string) => void = method_5125;

    // 789 obf: bootstrap.bp._tjr
    static readonly method_3850: (arg0: string, arg1: string) => void = method_5127;

    // 789 obf: bootstrap.bp._tjs
    static readonly method_3851: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_5128;
}

// 789 obf: bootstrap.ww._qyk._bbn
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tjt
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.activeChatPhrase = (class_159 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_159>>) & typeof class_159)({
        field_4133: var1,
        field_4134: var2,
        field_4135: new Array<unknown>((var2 as typeof var2 & { method_3755: () => unknown }).method_3755())
    });
};

// 789 obf: bootstrap.ww._qyn._bbn
ClientScriptOpCode.field_2062.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tjt
        activeChatPhrase: {
            method_3598: () => number;
            method_3840: () => {
                method_3760: (arg0: Packet, arg1: unknown) => void;
            };
            method_3841: () => unknown;
        };
    }
): void => {
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2320);
    var2.packet.method_187(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_187(1);
    var2.packet.method_186(arg0.activeChatPhrase.method_3598());
    arg0.activeChatPhrase.method_3840().method_3760(var2.packet, arg0.activeChatPhrase.method_3841());
    var2.packet.method_290(var2.packet.getPos() - var3);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qys._bbn
ClientScriptOpCode.field_2063.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tjt
        activeChatPhrase: {
            method_3598: () => number;
            method_3840: () => {
                method_3760: (arg0: Packet, arg1: unknown) => void;
            };
            method_3841: () => unknown;
        };
    }
): void => {
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2320);
    var2.packet.method_187(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_187(2);
    var2.packet.method_186(arg0.activeChatPhrase.method_3598());
    arg0.activeChatPhrase.method_3840().method_3760(var2.packet, arg0.activeChatPhrase.method_3841());
    var2.packet.method_290(var2.packet.getPos() - var3);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qyu._bbn
ClientScriptOpCode.field_2064.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tjt
        activeChatPhrase: {
            method_3598: () => number;
            method_3840: () => {
                method_3760: (arg0: Packet, arg1: unknown) => void;
            };
            method_3841: () => unknown;
        };
    }
): void => {
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2320);
    var2.packet.method_187(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_187(3);
    var2.packet.method_186(arg0.activeChatPhrase.method_3598());
    arg0.activeChatPhrase.method_3840().method_3760(var2.packet, arg0.activeChatPhrase.method_3841());
    var2.packet.method_290(var2.packet.getPos() - var3);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qym._bbn
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tjt
        activeChatPhrase: {
            method_3598: () => number;
            method_3840: () => {
                method_3760: (arg0: Packet, arg1: unknown) => void;
            };
            method_3841: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6474.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2319);
    var3.packet.method_187(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_287(var1);
    var3.packet.method_186(arg0.activeChatPhrase.method_3598());
    arg0.activeChatPhrase.method_3840().method_3760(var3.packet, arg0.activeChatPhrase.method_3841());
    var3.packet.method_290(var3.packet.getPos() - var4);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qyl._bbn
ClientScriptOpCode.field_2061.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tjt
        activeChatPhrase: {
            method_3598: () => number;
            method_3840: () => {
                method_3760: (arg0: Packet, arg1: unknown) => void;
            };
            method_3841: () => unknown;
        };
    }
): void => {
    const var1 = field_6474.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2320);
    var2.packet.method_187(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_187(0);
    var2.packet.method_186(arg0.activeChatPhrase.method_3598());
    arg0.activeChatPhrase.method_3840().method_3760(var2.packet, arg0.activeChatPhrase.method_3841());
    var2.packet.method_290(var2.packet.getPos() - var3);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._qyp._bbn
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tjt
        activeChatPhrase: { method_3842: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.activeChatPhrase.method_3842(var1, var2);
};

// 789 obf: bootstrap.ww._qyq._bbn
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tjt
        activeChatPhrase: { method_3842: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.activeChatPhrase.method_3842(var1, var2);
};

// 789 obf: bootstrap.ww._scq._bbn
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var2 === -1) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
        if (var3 === null) {
            arg0.field_2154 += 2;
            return true;
        }
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3599: (arg0: number) => number }).method_3599(var2);
    }
};

// 789 obf: bootstrap.ww._sco._bbn
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var2 === -1) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
        if (var3 === null) {
            arg0.field_2154 += 2;
            return true;
        }
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3597: (arg0: number) => number }).method_3597(var2);
    }
};

// 789 obf: bootstrap.ww._sbx._bbn
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { method_3595: () => string }).method_3595() as string;
};

// 789 obf: bootstrap.ww._scf._bbn
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3598: (arg0: number) => number }).method_3598(var2);
};

// 789 obf: bootstrap.ww._scd._bbn
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3601: () => number }).method_3601() as number;
};

// 789 obf: bootstrap.ww._scm._bbn
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3604: (arg0: number) => number }).method_3604(var2);
};

// 789 obf: bootstrap.ww._scb._bbn
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3596: (arg0: number) => number }).method_3596(var2);
};

// 789 obf: bootstrap.ww._sbz._bbn
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3602: () => number }).method_3602() as number;
};

// 789 obf: bootstrap.ww._scl._bbn
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_498.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3603: (arg0: number) => number }).method_3603(var2);
};

// 789 obf: bootstrap.ww._scx._bbn
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154] === 1;
    if (!field_6474.field_1523.method_3670().method_3762()) {
        arg0.field_2154++;
        arg0.field_2156++;
        return true;
    }
    field_6474.field_4020.method_3675(var1, var2);
    arg0.field_2153[arg0.field_2154++] = field_6474.field_4020.method_3674();
};

// 789 obf: bootstrap.ww._scy._bbn
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6474.field_4020.method_3672();
};

// 789 obf: bootstrap.ww._qyr._bbn
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6474.field_4020.method_3673();
};

// 789 obf: bootstrap.ww._scj._bbn
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3757: (arg0: number) => number }).method_3757(var2);
    if (var4 < 0) {
        throw new Error('1200 ');
    }
    arg0.field_2153[arg0.field_2154++] = var4;
};

// 789 obf: bootstrap.ww._sch._bbn
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3758: () => number }).method_3758() as number;
};

// 789 obf: bootstrap.ww._sct._bbn
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3753: (arg0: number) => unknown }).method_3753(var2);
    if (var4 === undefined) {
        throw new Error('1201 ');
    }
    arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { id: number }).id;
};

// 789 obf: bootstrap.ww._scr._bbn
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3755: () => number }).method_3755() as number;
};

// 789 obf: bootstrap.ww._scv._bbn
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_3753: (arg0: number) => unknown }).method_3753(var2);
    if (var5 === undefined) {
        throw new Error('1202 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1203 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { method_3756: (arg0: number, arg1: number) => number }).method_3756(
        var2,
        var3
    );
};

// 789 obf: bootstrap.ww._scg._bbn
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6474.field_1523.method_1493(Js5ConfigGroup_.field_497.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { method_3759: () => string }).method_3759() as string;
};
