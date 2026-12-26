import type { class_1 } from '../../../unidentified/class_1';
import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_103 } from '../../../unidentified/class_103';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_158 } from '../../../unidentified/class_158';

// 783 obf: bootstrap.wn.b
let method_4839: (arg0: string) => { field_3641: string; field_3694: number; field_3695: number };

// 783 obf: bootstrap.wn.d
let field_6029: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };

    // 783 obf: bootstrap._cjd
    method_1744: () =>
        | { method_1748: () => { method_2381: (arg0: unknown) => unknown } }
        | { method_2249: () => number; method_2755: () => boolean; method_2760: () => boolean };
    // 783 obf: bootstrap._cld
    field_2676: {
        method_2248: (arg0: string) => void;
        method_2498: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: string) => void;
        method_2493: () => number;
        method_3461: () => number;
        method_3462: (arg0: number) => void;
        method_3463: (arg0: number) => void;
        method_3464: (
            arg0: number,
            arg1: number
        ) => {
            getID: () => number;
            method_3359: () => number;
            getFlags: () => number;
            method_3360: () => string | undefined;
            method_3361: () => string | undefined;
            method_3362: () => string | undefined;
            method_2916: () => string | undefined;
            method_3363: () => number;
            method_3364: () => string | undefined;
        };
        method_3465: (arg0: number) => {
            method_199: () => number;
            method_3359: () => number;
            getFlags: () => number;
            method_3360: () => string | undefined;
            method_3361: () => string | undefined;
            method_3362: () => string | undefined;
            method_2916: () => string | undefined;
            method_3363: () => number;
            method_3364: () => string | undefined;
        };
        method_3466: (arg0: number) => number;
        method_3467: (arg0: number) => number;
        method_3468: (arg0: number) => number;
    };
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
    // 783 obf: bootstrap._cln
    field_2998: typeof RelationshipManager;
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
    // 783 obf: bootstrap._cnf
    field_3692: typeof class_103;

    // 783 obf: bootstrap._cji
    method_2649: () => { method_2707: () => boolean };
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: number
        ) =>
            | { method_3472: () => number }
            | { method_3473: (arg0: number) => number }
            | { method_3474: (arg0: number) => number }
            | { method_3475: () => unknown }
            | { method_3447: (arg0: unknown) => unknown }
            | { method_3476: () => unknown }
            | { method_3477: (arg0: unknown) => unknown }
            | { method_3478: (arg0: unknown) => unknown }
            | { method_3479: () => unknown }
            | { method_3480: (arg0: unknown) => unknown }
            | { method_3481: (arg0: number) => number }
            | { method_3482: () => unknown }
            | { method_3483: (arg0: number) => { id: unknown } }
            | { method_3472: () => unknown }
            | { method_3483: (arg0: number) => { id: unknown }; method_3484: (arg0: number, arg1: number) => number }
            | { method_3485: () => unknown };
        method_3486: () => { method_3487: () => unknown };
    };
    // 783 obf: bootstrap._bwe
    field_3693: typeof QuickChatManager;
};
// 783 obf: bootstrap.wn.f
let field_6030 = 0;

// 783 obf: bootstrap.wn.e
// 783 obf: bootstrap.wn
export class Chat {
    private constructor() {}

    // 783 obf: bootstrap.wn._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } } };

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => { method_2381: (arg0: unknown) => unknown } } | class_1;
        // 783 obf: bootstrap._cld
        field_2676: {
            method_2248: (arg0: string) => void;
            method_2498: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: string) => void;
            method_2493: () => number;
            method_3461: () => number;
            method_3462: (arg0: number) => void;
            method_3463: (arg0: number) => void;
            method_3464: (
                arg0: number,
                arg1: number
            ) => {
                getID: () => number;
                method_3359: () => number;
                getFlags: () => number;
                method_3360: () => string | undefined;
                method_3361: () => string | undefined;
                method_3362: () => string | undefined;
                method_2916: () => string | undefined;
                method_3363: () => number;
                method_3364: () => string | undefined;
            };
            method_3465: (arg0: number) => {
                method_199: () => number;
                method_3359: () => number;
                getFlags: () => number;
                method_3360: () => string | undefined;
                method_3361: () => string | undefined;
                method_3362: () => string | undefined;
                method_2916: () => string | undefined;
                method_3363: () => number;
                method_3364: () => string | undefined;
            };
            method_3466: (arg0: number) => number;
            method_3467: (arg0: number) => number;
            method_3468: (arg0: number) => number;
        };
        // 783 obf: bootstrap._cmw
        field_3050: typeof RS2ClientConsole;
        // 783 obf: bootstrap._cln
        field_2998: typeof RelationshipManager;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => ServerConnection;
        };
        // 783 obf: bootstrap._cnf
        field_3692: typeof class_103;

        // 783 obf: bootstrap._cji
        method_2649: () => { method_2707: () => boolean };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: number
            ) =>
                | { method_3472: () => number }
                | { method_3473: (arg0: number) => number }
                | { method_3474: (arg0: number) => number }
                | { method_3475: () => unknown }
                | { method_3447: (arg0: unknown) => unknown }
                | { method_3476: () => unknown }
                | { method_3477: (arg0: unknown) => unknown }
                | { method_3478: (arg0: unknown) => unknown }
                | { method_3479: () => unknown }
                | { method_3480: (arg0: unknown) => unknown }
                | { method_3481: (arg0: number) => number }
                | { method_3482: () => unknown }
                | { method_3483: (arg0: number) => { id: unknown } }
                | { method_3472: () => unknown }
                | { method_3483: (arg0: number) => { id: unknown }; method_3484: (arg0: number, arg1: number) => number }
                | { method_3485: () => unknown };
            method_3486: () => { method_3487: () => unknown };
        };
        // 783 obf: bootstrap._bwe
        field_3693: typeof QuickChatManager;
    }): void {
        field_6029 = arg0;
        field_6030 = field_6029.clientParameters.field_2271.value.id;
    }
}

// 783 obf: bootstrap.bfl._rso._bbq
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 783 obf: bootstrap._uxp
              method_2381: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6029.method_1744();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 783 obf: bootstrap._uxp
                  method_2381: (arg0: boolean) => string;
              }
            | { method_2381: (arg0: unknown) => unknown }
            | {
                  // 783 obf: bootstrap._uxp
                  method_2381: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1748: () => {
                    // 783 obf: bootstrap._uxp
                    method_2381: (arg0: boolean) => string;
                };
            }
        ).method_1748();
    }
    if (var2 !== undefined) {
        var1 = var2.method_2381(true);
    } else {
        var1 = '';
    }
    arg0.field_824[arg0.field_825++] = var1;
};

// 783 obf: bootstrap.bfl._qmt._bbq
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    field_6029.field_2676.method_2248(var1);
};

// 783 obf: bootstrap.bfl._qnq._bbq
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_824[--arg0.field_825];
    if (var1 === ChatType.field_2919) {
        field_6029.field_3050.method_2261(var3);
    } else if (var1 === ChatType.field_2918) {
        field_6029.field_3050.method_2260(var3);
    } else {
        field_6029.field_2676.method_2498(var1, var2, '', '', '', var3);
    }
};

// 783 obf: bootstrap.bfl._rsi._bbq
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6029.field_2676.method_2493();
};

// 783 obf: bootstrap.bfl._rsq._bbq
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6029.field_2676.method_3461();
};

// 783 obf: bootstrap.bfl._rsn._bbq
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6029.field_2998.method_3469();
};

// 783 obf: bootstrap.bfl._qpr._bbq
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_822[--arg0.field_823];
    const var3 = arg0.field_822[--arg0.field_823];
    field_6029.field_2676.method_3462(var3);
    field_6029.field_2998.method_3470(var2);
    field_6029.field_2676.method_3463(var1);
    const var4 = field_6029.field_2649.method_2620();
    const var5 = var4.method_2172(ClientProt.field_2452);
    var5.packet.method_454(var3);
    var5.packet.method_454(var2);
    var5.packet.method_454(var1);
    var4.method_2173(var5);
};

// 783 obf: bootstrap.bfl._rsk._bbq
ClientScriptOpCode.field_794.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2676.method_3464(var1, var2);
    if (var3 !== undefined) {
        arg0.field_822[arg0.field_823++] = var3.getID();
        arg0.field_822[arg0.field_823++] = var3.method_3359();
        arg0.field_822[arg0.field_823++] = var3.getFlags();
        arg0.field_824[arg0.field_825++] = (var3.method_3360() !== undefined ? var3.method_3360() : '') as string;
        arg0.field_824[arg0.field_825++] = (var3.method_3361() !== undefined ? var3.method_3361() : '') as string;
        arg0.field_824[arg0.field_825++] = (var3.method_3362() !== undefined ? var3.method_3362() : '') as string;
        arg0.field_824[arg0.field_825++] = (var3.method_2916() !== undefined ? var3.method_2916() : '') as string;
        arg0.field_822[arg0.field_823++] = var3.method_3363();
        arg0.field_824[arg0.field_825++] = (var3.method_3364() !== undefined ? var3.method_3364() : '') as string;
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rsm._bbq
ClientScriptOpCode.field_795.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 1;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = field_6029.field_2676.method_3465(var1);
    if (var2 !== undefined) {
        arg0.field_822[arg0.field_823++] = var2.method_199();
        arg0.field_822[arg0.field_823++] = var2.method_3359();
        arg0.field_822[arg0.field_823++] = var2.getFlags();
        arg0.field_824[arg0.field_825++] = (var2.method_3360() !== undefined ? var2.method_3360() : '') as string;
        arg0.field_824[arg0.field_825++] = (var2.method_3361() !== undefined ? var2.method_3361() : '') as string;
        arg0.field_824[arg0.field_825++] = (var2.method_3362() !== undefined ? var2.method_3362() : '') as string;
        arg0.field_824[arg0.field_825++] = (var2.method_2916() !== undefined ? var2.method_2916() : '') as string;
        arg0.field_822[arg0.field_823++] = var2.method_3363();
        arg0.field_824[arg0.field_825++] = (var2.method_3364() !== undefined ? var2.method_3364() : '') as string;
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rss._bbq
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
    const var1 = arg0.field_822[arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6029.field_2676.method_3466(var1);
};

// 783 obf: bootstrap.bfl._rsu._bbq
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
    const var1 = arg0.field_822[arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6029.field_2676.method_3467(var1);
};

// 783 obf: bootstrap.bfl._rsw._bbq
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
    const var1 = arg0.field_822[arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6029.field_2676.method_3468(var1);
};

// 783 obf: bootstrap.bfl._qpv._bbq
ClientScriptOpCode.field_717.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2458);
    var3.packet.method_454(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qpw._bbq
ClientScriptOpCode.field_718.execute = (arg0: ClientScriptState) => {
    if (!field_6029.field_3692.ready()) {
        return true;
    }
    let var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6029.method_1744();
    if (var2 !== undefined && (var2 as typeof var2 & { method_2249: () => number }).method_2249() === 0 && (((var2 as typeof var2 & { method_2755: () => unknown }).method_2755() && !(var2 as typeof var2 & { method_2760: () => unknown }).method_2760()) || field_6029.method_2649().method_2707())) {
        return;
    }
    const var3 = method_4839(var1);
    var1 = var3.field_3641;
    const var4 = var3.field_3694;
    const var5 = var3.field_3695;
    const var6 = field_6029.field_2649.method_2620();
    const var7 = var6.method_2172(ClientProt.field_2199);
    var7.packet.method_454(0);
    const var8 = var7.packet.getPos();
    var7.packet.method_454(var4);
    var7.packet.method_454(var5);
    field_6029.field_3692.method_3471(var7.packet, var1);
    var7.packet.method_468(var7.packet.getPos() - var8);
    var6.method_2173(var7);
};
// 783 obf: bootstrap.wn.c
const field_6032 = [
    LocalisedText.field_2033[field_6030],
    LocalisedText.field_2034[field_6030],
    LocalisedText.field_2035[field_6030],
    LocalisedText.field_2036[field_6030],
    LocalisedText.field_2037[field_6030],
    LocalisedText.field_2038[field_6030],
    LocalisedText.field_2039[field_6030],
    LocalisedText.field_2040[field_6030],
    LocalisedText.field_2041[field_6030],
    LocalisedText.field_2042[field_6030],
    LocalisedText.field_2043[field_6030],
    LocalisedText.field_2044[field_6030]
];
// 783 obf: bootstrap.wn.a
const field_6033 = [
    LocalisedText.field_2045[field_6030],
    LocalisedText.field_2046[field_6030],
    LocalisedText.field_2047[field_6030],
    LocalisedText.field_2048[field_6030],
    LocalisedText.field_2049[field_6030]
];

// 783 obf: bootstrap.wn.b
method_4839 = (arg0: string) => {
    const var1 = {
        field_3641: arg0,
        field_3694: 0,
        field_3695: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6032.length; var6++) {
                if (var5 === field_6032[var6]) {
                    if (var1.field_3694 !== 0) {
                        return var1;
                    }
                    var1.field_3694 = var6;
                    var2 = var3 + 1;
                    var1.field_3641 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6033.length; var7++) {
                    if (var5 === field_6033[var7]) {
                        if (var1.field_3695 !== 0) {
                            return var1;
                        }
                        var1.field_3695 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_3641 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_3695 !== 0 && var1.field_3694 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 783 obf: bootstrap.bfl._qpx._bbq
ClientScriptOpCode.field_719.execute = (arg0: ClientScriptState) => {
    if (!field_6029.field_3692.ready()) {
        return true;
    }
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_824[--arg0.field_825];
    const var3 = field_6029.method_1744();
    if (var3 !== undefined && (var3 as typeof var3 & { method_2249: () => number }).method_2249() === 0 && (((var3 as typeof var3 & { method_2755: () => unknown }).method_2755() && !(var3 as typeof var3 & { method_2760: () => unknown }).method_2760()) || field_6029.method_2649().method_2707())) {
        return;
    }
    const var4 = field_6029.field_2649.method_2620();
    const var5 = var4.method_2172(ClientProt.field_2086);
    var5.packet.method_456(0);
    const var6 = var5.packet.getPos();
    var5.packet.method_465(var2);
    field_6029.field_3692.method_3471(var5.packet, var1);
    var5.packet.method_469(var5.packet.getPos() - var6);
    var4.method_2173(var5);
};

// 783 obf: bootstrap.bfl._qpt._bbq
ClientScriptOpCode.field_716.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    let var2 = arg0.field_824[arg0.field_825 + 1];
    arg0.field_823 -= 2;
    const var3 = arg0.field_822[arg0.field_823];
    const var4 = arg0.field_822[arg0.field_823 + 1];
    if (var2 === undefined) {
        var2 = '';
    }
    if (var2.length > 80) {
        var2 = var2.substring(0, 80);
    }
    const var5 = field_6029.field_2649.method_2620();
    const var6 = var5.method_2172(ClientProt.field_2447);
    var6.packet.method_454(
        (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1) +
            2 +
            (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var2)
    );
    var6.packet.method_465(var1);
    var6.packet.method_454(var3 - 1);
    var6.packet.method_454(var4);
    var6.packet.method_465(var2);
    var5.method_2173(var6);
};

// 783 obf: bootstrap.bfl._qpy._bbq
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sze
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.activeChatPhrase = (class_158 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_158>>) & typeof class_158)({
        field_3687: var1,
        field_3688: var2,
        field_3689: new Array<unknown>((var2 as typeof var2 & { method_3472: () => unknown }).method_3472())
    });
};

// 783 obf: bootstrap.bfl._qqd._bbq
ClientScriptOpCode.field_721.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sze
        activeChatPhrase: {
            method_3447: () => number;
            method_3448: () => {
                method_3492: (arg0: Packet, arg1: unknown) => void;
            };
            method_3449: () => unknown;
        };
    }
): void => {
    const var1 = field_6029.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2438);
    var2.packet.method_454(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_454(1);
    var2.packet.method_456(arg0.activeChatPhrase.method_3447());
    arg0.activeChatPhrase.method_3448().method_3492(var2.packet, arg0.activeChatPhrase.method_3449());
    var2.packet.method_468(var2.packet.getPos() - var3);
    var1.method_2173(var2);
};

// 783 obf: bootstrap.bfl._qqj._bbq
ClientScriptOpCode.field_722.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sze
        activeChatPhrase: {
            method_3447: () => number;
            method_3448: () => {
                method_3492: (arg0: Packet, arg1: unknown) => void;
            };
            method_3449: () => unknown;
        };
    }
): void => {
    const var1 = field_6029.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2438);
    var2.packet.method_454(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_454(2);
    var2.packet.method_456(arg0.activeChatPhrase.method_3447());
    arg0.activeChatPhrase.method_3448().method_3492(var2.packet, arg0.activeChatPhrase.method_3449());
    var2.packet.method_468(var2.packet.getPos() - var3);
    var1.method_2173(var2);
};

// 783 obf: bootstrap.bfl._qql._bbq
ClientScriptOpCode.field_723.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sze
        activeChatPhrase: {
            method_3447: () => number;
            method_3448: () => {
                method_3492: (arg0: Packet, arg1: unknown) => void;
            };
            method_3449: () => unknown;
        };
    }
): void => {
    const var1 = field_6029.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2438);
    var2.packet.method_454(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_454(3);
    var2.packet.method_456(arg0.activeChatPhrase.method_3447());
    arg0.activeChatPhrase.method_3448().method_3492(var2.packet, arg0.activeChatPhrase.method_3449());
    var2.packet.method_468(var2.packet.getPos() - var3);
    var1.method_2173(var2);
};

// 783 obf: bootstrap.bfl._qqc._bbq
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sze
        activeChatPhrase: {
            method_3447: () => number;
            method_3448: () => {
                method_3492: (arg0: Packet, arg1: unknown) => void;
            };
            method_3449: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6029.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2121);
    var3.packet.method_454(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_465(var1);
    var3.packet.method_456(arg0.activeChatPhrase.method_3447());
    arg0.activeChatPhrase.method_3448().method_3492(var3.packet, arg0.activeChatPhrase.method_3449());
    var3.packet.method_468(var3.packet.getPos() - var4);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qqa._bbq
ClientScriptOpCode.field_720.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sze
        activeChatPhrase: {
            method_3447: () => number;
            method_3448: () => {
                method_3492: (arg0: Packet, arg1: unknown) => void;
            };
            method_3449: () => unknown;
        };
    }
): void => {
    const var1 = field_6029.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2438);
    var2.packet.method_454(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_454(0);
    var2.packet.method_456(arg0.activeChatPhrase.method_3447());
    arg0.activeChatPhrase.method_3448().method_3492(var2.packet, arg0.activeChatPhrase.method_3449());
    var2.packet.method_468(var2.packet.getPos() - var3);
    var1.method_2173(var2);
};

// 783 obf: bootstrap.bfl._qqf._bbq
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sze
        activeChatPhrase: { method_3450: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.activeChatPhrase.method_3450(var1, var2);
};

// 783 obf: bootstrap.bfl._qqg._bbq
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sze
        activeChatPhrase: { method_3450: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.activeChatPhrase.method_3450(var1, var2);
};

// 783 obf: bootstrap.bfl._rto._bbq
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var2 === -1) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
        if (var3 === null) {
            arg0.field_823 += 2;
            return true;
        }
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3473: (arg0: number) => number }).method_3473(var2);
    }
};

// 783 obf: bootstrap.bfl._rtn._bbq
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var2 === -1) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
        if (var3 === null) {
            arg0.field_823 += 2;
            return true;
        }
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3474: (arg0: number) => number }).method_3474(var2);
    }
};

// 783 obf: bootstrap.bfl._rsz._bbq
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { method_3475: () => string }).method_3475() as string;
};

// 783 obf: bootstrap.bfl._rte._bbq
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3447: (arg0: number) => number }).method_3447(var2);
};

// 783 obf: bootstrap.bfl._rtd._bbq
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3476: () => number }).method_3476() as number;
};

// 783 obf: bootstrap.bfl._rtl._bbq
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3477: (arg0: number) => number }).method_3477(var2);
};

// 783 obf: bootstrap.bfl._rtc._bbq
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3478: (arg0: number) => number }).method_3478(var2);
};

// 783 obf: bootstrap.bfl._rta._bbq
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3479: () => number }).method_3479() as number;
};

// 783 obf: bootstrap.bfl._rtj._bbq
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1134.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_3480: (arg0: number) => number }).method_3480(var2);
};

// 783 obf: bootstrap.bfl._rtu._bbq
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823] === 1;
    if (!field_6029.field_2052.method_3486().method_3487()) {
        arg0.field_823++;
        arg0.field_825++;
        return true;
    }
    field_6029.field_3693.method_3488(var1, var2);
    arg0.field_822[arg0.field_823++] = field_6029.field_3693.method_3489();
};

// 783 obf: bootstrap.bfl._rtw._bbq
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6029.field_3693.method_3490();
};

// 783 obf: bootstrap.bfl._qqh._bbq
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6029.field_3693.method_3491();
};

// 783 obf: bootstrap.bfl._rti._bbq
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3481: (arg0: number) => number }).method_3481(var2);
    if (var4 < 0) {
        throw new Error('1659 ');
    }
    arg0.field_822[arg0.field_823++] = var4;
};

// 783 obf: bootstrap.bfl._rth._bbq
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3482: () => number }).method_3482() as number;
};

// 783 obf: bootstrap.bfl._rtr._bbq
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3483: (arg0: number) => unknown }).method_3483(var2);
    if (var4 === undefined) {
        throw new Error('1660 ');
    }
    arg0.field_822[arg0.field_823++] = (var4 as typeof var4 & { id: number }).id;
};

// 783 obf: bootstrap.bfl._rtq._bbq
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3472: () => number }).method_3472() as number;
};

// 783 obf: bootstrap.bfl._rtt._bbq
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_3483: (arg0: number) => unknown }).method_3483(var2);
    if (var5 === undefined) {
        throw new Error('1661 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1662 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_822[arg0.field_823++] = (var4 as typeof var4 & { method_3484: (arg0: number, arg1: number) => number }).method_3484(
        var2,
        var3
    );
};

// 783 obf: bootstrap.bfl._rtf._bbq
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6029.field_2052.method_2019(Js5ConfigGroup_.field_1133.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { method_3485: () => string }).method_3485() as string;
};
