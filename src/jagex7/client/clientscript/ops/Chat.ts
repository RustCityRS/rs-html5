import type { class_64 } from '../../../unidentified/class_64';
import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_96 } from '../../../unidentified/class_96';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_17 } from '../../../unidentified/class_17';

// 780 obf: bootstrap.zv.b
let method_4638: (arg0: string) => { field_3510: string; field_3511: number; field_3512: number };

// 780 obf: bootstrap.zv.c
let field_5850: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };

    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_1481: () => { method_2995: (arg0: unknown) => unknown } }
        | { method_2680: () => number; method_3146: () => boolean; method_3147: () => boolean };
    // 780 obf: bootstrap._clq
    field_3136: {
        method_3148: (arg0: string) => void;
        method_3149: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: string) => void;
        method_3150: () => number;
        method_3151: () => number;
        method_3152: (arg0: number) => void;
        method_3153: (arg0: number) => void;
        method_3154: (
            arg0: number,
            arg1: number
        ) => {
            getID: () => number;
            method_3155: () => number;
            getFlags: () => number;
            method_3156: () => string | undefined;
            method_3157: () => string | undefined;
            method_3158: () => string | undefined;
            method_2813: () => string | undefined;
            method_3159: () => number;
            method_3160: () => string | undefined;
        };
        method_3161: (arg0: number) => {
            method_1099: () => number;
            method_3155: () => number;
            getFlags: () => number;
            method_3156: () => string | undefined;
            method_3157: () => string | undefined;
            method_3158: () => string | undefined;
            method_2813: () => string | undefined;
            method_3159: () => number;
            method_3160: () => string | undefined;
        };
        method_3162: (arg0: number) => number;
        method_3163: (arg0: number) => number;
        method_3164: (arg0: number) => number;
    };
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
    // 780 obf: bootstrap._cmc
    field_3137: typeof RelationshipManager;
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
    // 780 obf: bootstrap._cns
    field_3509: typeof class_96;

    // 780 obf: bootstrap._cju
    method_3169: () => { method_3170: () => boolean };
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: number
        ) =>
            | { method_1852: () => number }
            | { method_1813: (arg0: number) => number }
            | { method_1811: (arg0: number) => number }
            | { method_1809: () => unknown }
            | { method_1812: (arg0: unknown) => unknown }
            | { method_1815: () => unknown }
            | { method_1818: (arg0: unknown) => unknown }
            | { method_1810: (arg0: unknown) => unknown }
            | { method_1816: () => unknown }
            | { method_1817: (arg0: unknown) => unknown }
            | { method_1854: (arg0: number) => number }
            | { method_1855: () => unknown }
            | { method_1850: (arg0: number) => { id: unknown } }
            | { method_1852: () => unknown }
            | { method_1850: (arg0: number) => { id: unknown }; method_1853: (arg0: number, arg1: number) => number }
            | { method_1856: () => unknown };
        method_2260: () => { method_1859: () => unknown };
    };
    // 780 obf: bootstrap._bwj
    field_2357: typeof QuickChatManager;
};
// 780 obf: bootstrap.zv.e
let field_5851 = 0;

// 780 obf: bootstrap.zv.f
// 780 obf: bootstrap.zv
export class Chat {
    private constructor() {}

    // 780 obf: bootstrap.zv._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } } };

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1481: () => { method_2995: (arg0: unknown) => unknown } } | class_64;
        // 780 obf: bootstrap._clq
        field_3136: {
            method_3148: (arg0: string) => void;
            method_3149: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: string) => void;
            method_3150: () => number;
            method_3151: () => number;
            method_3152: (arg0: number) => void;
            method_3153: (arg0: number) => void;
            method_3154: (
                arg0: number,
                arg1: number
            ) => {
                getID: () => number;
                method_3155: () => number;
                getFlags: () => number;
                method_3156: () => string | undefined;
                method_3157: () => string | undefined;
                method_3158: () => string | undefined;
                method_2813: () => string | undefined;
                method_3159: () => number;
                method_3160: () => string | undefined;
            };
            method_3161: (arg0: number) => {
                method_1099: () => number;
                method_3155: () => number;
                getFlags: () => number;
                method_3156: () => string | undefined;
                method_3157: () => string | undefined;
                method_3158: () => string | undefined;
                method_2813: () => string | undefined;
                method_3159: () => number;
                method_3160: () => string | undefined;
            };
            method_3162: (arg0: number) => number;
            method_3163: (arg0: number) => number;
            method_3164: (arg0: number) => number;
        };
        // 780 obf: bootstrap._cnl
        field_3123: typeof RS2ClientConsole;
        // 780 obf: bootstrap._cmc
        field_3137: typeof RelationshipManager;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => ServerConnection;
        };
        // 780 obf: bootstrap._cns
        field_3509: typeof class_96;

        // 780 obf: bootstrap._cju
        method_3169: () => { method_3170: () => boolean };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: number
            ) =>
                | { method_1852: () => number }
                | { method_1813: (arg0: number) => number }
                | { method_1811: (arg0: number) => number }
                | { method_1809: () => unknown }
                | { method_1812: (arg0: unknown) => unknown }
                | { method_1815: () => unknown }
                | { method_1818: (arg0: unknown) => unknown }
                | { method_1810: (arg0: unknown) => unknown }
                | { method_1816: () => unknown }
                | { method_1817: (arg0: unknown) => unknown }
                | { method_1854: (arg0: number) => number }
                | { method_1855: () => unknown }
                | { method_1850: (arg0: number) => { id: unknown } }
                | { method_1852: () => unknown }
                | { method_1850: (arg0: number) => { id: unknown }; method_1853: (arg0: number, arg1: number) => number }
                | { method_1856: () => unknown };
            method_2260: () => { method_1859: () => unknown };
        };
        // 780 obf: bootstrap._bwj
        field_2357: typeof QuickChatManager;
    }): void {
        field_5850 = arg0;
        field_5851 = field_5850.clientParameters.field_2010.value.id;
    }
}

// 780 obf: bootstrap.bfm._rrz._bce
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 780 obf: bootstrap._uwk
              method_2995: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_5850.method_1523();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 780 obf: bootstrap._uwk
                  method_2995: (arg0: boolean) => string;
              }
            | { method_2995: (arg0: unknown) => unknown }
            | {
                  // 780 obf: bootstrap._uwk
                  method_2995: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1481: () => {
                    // 780 obf: bootstrap._uwk
                    method_2995: (arg0: boolean) => string;
                };
            }
        ).method_1481();
    }
    if (var2 !== undefined) {
        var1 = var2.method_2995(true);
    } else {
        var1 = '';
    }
    arg0.field_2000[arg0.field_2001++] = var1;
};

// 780 obf: bootstrap.bfm._qnf._bce
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    field_5850.field_3136.method_3148(var1);
};

// 780 obf: bootstrap.bfm._qny._bce
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_2000[--arg0.field_2001];
    if (var1 === ChatType.field_3508) {
        field_5850.field_3123.method_3165(var3);
    } else if (var1 === ChatType.field_3507) {
        field_5850.field_3123.method_3166(var3);
    } else {
        field_5850.field_3136.method_3149(var1, var2, '', '', '', var3);
    }
};

// 780 obf: bootstrap.bfm._rrv._bce
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3136.method_3150();
};

// 780 obf: bootstrap.bfm._rsa._bce
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3136.method_3151();
};

// 780 obf: bootstrap.bfm._rry._bce
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3137.method_3167();
};

// 780 obf: bootstrap.bfm._qpq._bce
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_1998[--arg0.field_1999];
    const var3 = arg0.field_1998[--arg0.field_1999];
    field_5850.field_3136.method_3152(var3);
    field_5850.field_3137.method_3168(var2);
    field_5850.field_3136.method_3153(var1);
    const var4 = field_5850.field_2013.method_1555();
    const var5 = var4.method_1557(ClientProt.field_1812);
    var5.packet.method_286(var3);
    var5.packet.method_286(var2);
    var5.packet.method_286(var1);
    var4.method_1558(var5);
};

// 780 obf: bootstrap.bfm._rrw._bce
ClientScriptOpCode.field_1972.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_3136.method_3154(var1, var2);
    if (var3 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = var3.getID();
        arg0.field_1998[arg0.field_1999++] = var3.method_3155();
        arg0.field_1998[arg0.field_1999++] = var3.getFlags();
        arg0.field_2000[arg0.field_2001++] = (var3.method_3156() !== undefined ? var3.method_3156() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var3.method_3157() !== undefined ? var3.method_3157() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var3.method_3158() !== undefined ? var3.method_3158() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var3.method_2813() !== undefined ? var3.method_2813() : '') as string;
        arg0.field_1998[arg0.field_1999++] = var3.method_3159();
        arg0.field_2000[arg0.field_2001++] = (var3.method_3160() !== undefined ? var3.method_3160() : '') as string;
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rrx._bce
ClientScriptOpCode.field_1973.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 1;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = field_5850.field_3136.method_3161(var1);
    if (var2 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = var2.method_1099();
        arg0.field_1998[arg0.field_1999++] = var2.method_3155();
        arg0.field_1998[arg0.field_1999++] = var2.getFlags();
        arg0.field_2000[arg0.field_2001++] = (var2.method_3156() !== undefined ? var2.method_3156() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var2.method_3157() !== undefined ? var2.method_3157() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var2.method_3158() !== undefined ? var2.method_3158() : '') as string;
        arg0.field_2000[arg0.field_2001++] = (var2.method_2813() !== undefined ? var2.method_2813() : '') as string;
        arg0.field_1998[arg0.field_1999++] = var2.method_3159();
        arg0.field_2000[arg0.field_2001++] = (var2.method_3160() !== undefined ? var2.method_3160() : '') as string;
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rsb._bce
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
    const var1 = arg0.field_1998[arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3136.method_3162(var1);
};

// 780 obf: bootstrap.bfm._rsd._bce
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
    const var1 = arg0.field_1998[arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3136.method_3163(var1);
};

// 780 obf: bootstrap.bfm._rse._bce
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
    const var1 = arg0.field_1998[arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_5850.field_3136.method_3164(var1);
};

// 780 obf: bootstrap.bfm._qpu._bce
ClientScriptOpCode.field_1895.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1818);
    var3.packet.method_286(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qpv._bce
ClientScriptOpCode.field_1896.execute = (arg0: ClientScriptState) => {
    if (!field_5850.field_3509.ready()) {
        return true;
    }
    let var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_5850.method_1523();
    if (var2 !== undefined && (var2 as typeof var2 & { method_2680: () => number }).method_2680() === 0 && (((var2 as typeof var2 & { method_3146: () => unknown }).method_3146() && !(var2 as typeof var2 & { method_3147: () => unknown }).method_3147()) || field_5850.method_3169().method_3170())) {
        return;
    }
    const var3 = method_4638(var1);
    var1 = var3.field_3510;
    const var4 = var3.field_3511;
    const var5 = var3.field_3512;
    const var6 = field_5850.field_2013.method_1555();
    const var7 = var6.method_1557(ClientProt.field_1652);
    var7.packet.method_286(0);
    const var8 = var7.packet.getPos();
    var7.packet.method_286(var4);
    var7.packet.method_286(var5);
    field_5850.field_3509.method_1561(var7.packet, var1);
    var7.packet.method_300(var7.packet.getPos() - var8);
    var6.method_1558(var7);
};
// 780 obf: bootstrap.zv.d
const field_5853 = [
    LocalisedText.field_2512[field_5851],
    LocalisedText.field_2513[field_5851],
    LocalisedText.field_2514[field_5851],
    LocalisedText.field_2515[field_5851],
    LocalisedText.field_2516[field_5851],
    LocalisedText.field_2517[field_5851],
    LocalisedText.field_2518[field_5851],
    LocalisedText.field_2519[field_5851],
    LocalisedText.field_2520[field_5851],
    LocalisedText.field_2521[field_5851],
    LocalisedText.field_2522[field_5851],
    LocalisedText.field_2523[field_5851]
];
// 780 obf: bootstrap.zv.a
const field_5854 = [
    LocalisedText.field_2524[field_5851],
    LocalisedText.field_2525[field_5851],
    LocalisedText.field_2526[field_5851],
    LocalisedText.field_2527[field_5851],
    LocalisedText.field_2528[field_5851]
];

// 780 obf: bootstrap.zv.b
method_4638 = (arg0: string) => {
    const var1 = {
        field_3510: arg0,
        field_3511: 0,
        field_3512: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_5853.length; var6++) {
                if (var5 === field_5853[var6]) {
                    if (var1.field_3511 !== 0) {
                        return var1;
                    }
                    var1.field_3511 = var6;
                    var2 = var3 + 1;
                    var1.field_3510 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_5854.length; var7++) {
                    if (var5 === field_5854[var7]) {
                        if (var1.field_3512 !== 0) {
                            return var1;
                        }
                        var1.field_3512 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_3510 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_3512 !== 0 && var1.field_3511 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 780 obf: bootstrap.bfm._qpw._bce
ClientScriptOpCode.field_1897.execute = (arg0: ClientScriptState) => {
    if (!field_5850.field_3509.ready()) {
        return true;
    }
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_2000[--arg0.field_2001];
    const var3 = field_5850.method_1523();
    if (var3 !== undefined && (var3 as typeof var3 & { method_2680: () => number }).method_2680() === 0 && (((var3 as typeof var3 & { method_3146: () => unknown }).method_3146() && !(var3 as typeof var3 & { method_3147: () => unknown }).method_3147()) || field_5850.method_3169().method_3170())) {
        return;
    }
    const var4 = field_5850.field_2013.method_1555();
    const var5 = var4.method_1557(ClientProt.field_1554);
    var5.packet.method_288(0);
    const var6 = var5.packet.getPos();
    var5.packet.method_297(var2);
    field_5850.field_3509.method_1561(var5.packet, var1);
    var5.packet.method_301(var5.packet.getPos() - var6);
    var4.method_1558(var5);
};

// 780 obf: bootstrap.bfm._qps._bce
ClientScriptOpCode.field_1894.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    let var2 = arg0.field_2000[arg0.field_2001 + 1];
    arg0.field_1999 -= 2;
    const var3 = arg0.field_1998[arg0.field_1999];
    const var4 = arg0.field_1998[arg0.field_1999 + 1];
    if (var2 === undefined) {
        var2 = '';
    }
    if (var2.length > 80) {
        var2 = var2.substring(0, 80);
    }
    const var5 = field_5850.field_2013.method_1555();
    const var6 = var5.method_1557(ClientProt.field_1807);
    var6.packet.method_286(Packet.method_280(var1) + 2 + Packet.method_280(var2));
    var6.packet.method_297(var1);
    var6.packet.method_286(var3 - 1);
    var6.packet.method_286(var4);
    var6.packet.method_297(var2);
    var5.method_1558(var6);
};

// 780 obf: bootstrap.bfm._qpx._bce
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._syj
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.activeChatPhrase = (class_17 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_17>>) & typeof class_17)({
        field_3476: var1,
        field_3477: var2,
        field_3478: new Array<unknown>((var2 as typeof var2 & { method_1852: () => unknown }).method_1852())
    });
};

// 780 obf: bootstrap.bfm._qqa._bce
ClientScriptOpCode.field_1899.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._syj
        activeChatPhrase: {
            method_1812: () => number;
            method_3143: () => {
                method_1857: (arg0: Packet, arg1: unknown) => void;
            };
            method_3144: () => unknown;
        };
    }
): void => {
    const var1 = field_5850.field_2013.method_1555();
    const var2 = var1.method_1557(ClientProt.field_1798);
    var2.packet.method_286(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_286(1);
    var2.packet.method_288(arg0.activeChatPhrase.method_1812());
    arg0.activeChatPhrase.method_3143().method_1857(var2.packet, arg0.activeChatPhrase.method_3144());
    var2.packet.method_300(var2.packet.getPos() - var3);
    var1.method_1558(var2);
};

// 780 obf: bootstrap.bfm._qqg._bce
ClientScriptOpCode.field_1900.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._syj
        activeChatPhrase: {
            method_1812: () => number;
            method_3143: () => {
                method_1857: (arg0: Packet, arg1: unknown) => void;
            };
            method_3144: () => unknown;
        };
    }
): void => {
    const var1 = field_5850.field_2013.method_1555();
    const var2 = var1.method_1557(ClientProt.field_1798);
    var2.packet.method_286(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_286(2);
    var2.packet.method_288(arg0.activeChatPhrase.method_1812());
    arg0.activeChatPhrase.method_3143().method_1857(var2.packet, arg0.activeChatPhrase.method_3144());
    var2.packet.method_300(var2.packet.getPos() - var3);
    var1.method_1558(var2);
};

// 780 obf: bootstrap.bfm._qqh._bce
ClientScriptOpCode.field_1901.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._syj
        activeChatPhrase: {
            method_1812: () => number;
            method_3143: () => {
                method_1857: (arg0: Packet, arg1: unknown) => void;
            };
            method_3144: () => unknown;
        };
    }
): void => {
    const var1 = field_5850.field_2013.method_1555();
    const var2 = var1.method_1557(ClientProt.field_1798);
    var2.packet.method_286(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_286(3);
    var2.packet.method_288(arg0.activeChatPhrase.method_1812());
    arg0.activeChatPhrase.method_3143().method_1857(var2.packet, arg0.activeChatPhrase.method_3144());
    var2.packet.method_300(var2.packet.getPos() - var3);
    var1.method_1558(var2);
};

// 780 obf: bootstrap.bfm._qpz._bce
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._syj
        activeChatPhrase: {
            method_1812: () => number;
            method_3143: () => {
                method_1857: (arg0: Packet, arg1: unknown) => void;
            };
            method_3144: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_5850.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1588);
    var3.packet.method_286(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_297(var1);
    var3.packet.method_288(arg0.activeChatPhrase.method_1812());
    arg0.activeChatPhrase.method_3143().method_1857(var3.packet, arg0.activeChatPhrase.method_3144());
    var3.packet.method_300(var3.packet.getPos() - var4);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qpy._bce
ClientScriptOpCode.field_1898.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._syj
        activeChatPhrase: {
            method_1812: () => number;
            method_3143: () => {
                method_1857: (arg0: Packet, arg1: unknown) => void;
            };
            method_3144: () => unknown;
        };
    }
): void => {
    const var1 = field_5850.field_2013.method_1555();
    const var2 = var1.method_1557(ClientProt.field_1798);
    var2.packet.method_286(0);
    const var3 = var2.packet.getPos();
    var2.packet.method_286(0);
    var2.packet.method_288(arg0.activeChatPhrase.method_1812());
    arg0.activeChatPhrase.method_3143().method_1857(var2.packet, arg0.activeChatPhrase.method_3144());
    var2.packet.method_300(var2.packet.getPos() - var3);
    var1.method_1558(var2);
};

// 780 obf: bootstrap.bfm._qqc._bce
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._syj
        activeChatPhrase: { method_3145: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.activeChatPhrase.method_3145(var1, var2);
};

// 780 obf: bootstrap.bfm._qqe._bce
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._syj
        activeChatPhrase: { method_3145: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.activeChatPhrase.method_3145(var1, var2);
};

// 780 obf: bootstrap.bfm._rsy._bce
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var2 === -1) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
        if (var3 === null) {
            arg0.field_1999 += 2;
            return true;
        }
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1813: (arg0: number) => number }).method_1813(var2);
    }
};

// 780 obf: bootstrap.bfm._rsw._bce
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var2 === -1) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
        if (var3 === null) {
            arg0.field_1999 += 2;
            return true;
        }
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1811: (arg0: number) => number }).method_1811(var2);
    }
};

// 780 obf: bootstrap.bfm._rsh._bce
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { method_1809: () => string }).method_1809() as string;
};

// 780 obf: bootstrap.bfm._rsm._bce
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1812: (arg0: number) => number }).method_1812(var2);
};

// 780 obf: bootstrap.bfm._rsk._bce
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_1815: () => number }).method_1815() as number;
};

// 780 obf: bootstrap.bfm._rsu._bce
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1818: (arg0: number) => number }).method_1818(var2);
};

// 780 obf: bootstrap.bfm._rsj._bce
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1810: (arg0: number) => number }).method_1810(var2);
};

// 780 obf: bootstrap.bfm._rsi._bce
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_1816: () => number }).method_1816() as number;
};

// 780 obf: bootstrap.bfm._rss._bce
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_345.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_1817: (arg0: number) => number }).method_1817(var2);
};

// 780 obf: bootstrap.bfm._rte._bce
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999] === 1;
    if (!field_5850.field_1427.method_2260().method_1859()) {
        arg0.field_1999++;
        arg0.field_2001++;
        return true;
    }
    field_5850.field_2357.method_3171(var1, var2);
    arg0.field_1998[arg0.field_1999++] = field_5850.field_2357.method_3172();
};

// 780 obf: bootstrap.bfm._rtf._bce
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5850.field_2357.method_3173();
};

// 780 obf: bootstrap.bfm._qqf._bce
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_5850.field_2357.method_3174();
};

// 780 obf: bootstrap.bfm._rsq._bce
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_1854: (arg0: number) => number }).method_1854(var2);
    if (var4 < 0) {
        throw new Error('1374 ');
    }
    arg0.field_1998[arg0.field_1999++] = var4;
};

// 780 obf: bootstrap.bfm._rso._bce
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_1855: () => number }).method_1855() as number;
};

// 780 obf: bootstrap.bfm._rtb._bce
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_1850: (arg0: number) => unknown }).method_1850(var2);
    if (var4 === undefined) {
        throw new Error('1375 ');
    }
    arg0.field_1998[arg0.field_1999++] = (var4 as typeof var4 & { id: number }).id;
};

// 780 obf: bootstrap.bfm._rsz._bce
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_1852: () => number }).method_1852() as number;
};

// 780 obf: bootstrap.bfm._rtc._bce
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_1850: (arg0: number) => unknown }).method_1850(var2);
    if (var5 === undefined) {
        throw new Error('1376 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1377 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_1998[arg0.field_1999++] = (var4 as typeof var4 & { method_1853: (arg0: number, arg1: number) => number }).method_1853(
        var2,
        var3
    );
};

// 780 obf: bootstrap.bfm._rsn._bce
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5850.field_1427.method_1446(Js5ConfigGroup_.field_344.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { method_1856: () => string }).method_1856() as string;
};
