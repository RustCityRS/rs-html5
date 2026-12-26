import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { class_48 } from '../../../unidentified/class_48';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_99 } from '../../../unidentified/class_99';
import type { class_133 } from '../../../unidentified/class_133';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_34 } from '../../../unidentified/class_34';

// 831 obf: bootstrap.bzi.e
let method_5215: (arg0: number) => void;
// 831 obf: bootstrap.bzi.c
let method_5216: (arg0: string) => void;
// 831 obf: bootstrap.bzi.b
let method_5217: (arg0: string) => { field_2692: string; field_4239: number; field_4240: number };
// 831 obf: bootstrap.bzi.m
let method_5218: (arg0: string, arg1: string) => void;
// 831 obf: bootstrap.bzi.k
let method_5219: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 831 obf: bootstrap.bzi.h
let field_6911: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };

    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_1690: () => { method_1746: (arg0: unknown) => unknown } }
        | { method_1870: () => number; method_3128: () => boolean; method_3134: () => boolean };
    // 831 obf: bootstrap._cmv
    field_2325: {
        method_2067: (arg0: unknown) => void;
        method_1874: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        method_1868: () => number;
        method_2065: () => number;
        method_2064: (arg0: number) => void;
        method_2066: (arg0: number) => void;
        method_2070: (arg0: number, arg1: number) => class_99;
        method_2071: (arg0: number) => class_99;
        method_2069: (arg0: number) => number;
        method_2073: (arg0: number) => number;
        method_2072: (arg0: number) => number;
    };
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
    // 831 obf: bootstrap._cpz
    field_4238: typeof class_133;

    // 831 obf: bootstrap._clh
    method_2711: () => { method_3804: () => boolean };
    // 831 obf: bootstrap._il
    field_1946: {
        method_1483: (
            arg0: number,
            arg1: unknown
        ) =>
            | { method_2492: () => number }
            | { method_1977: (arg0: number) => number }
            | { method_1975: (arg0: number) => number }
            | { method_1973: () => unknown }
            | { method_1976: (arg0: unknown) => unknown }
            | { method_1979: () => unknown }
            | { method_1982: (arg0: unknown) => unknown }
            | { method_1974: (arg0: unknown) => unknown }
            | { method_1980: () => unknown }
            | { method_1981: (arg0: unknown) => unknown }
            | { method_2494: (arg0: number) => number }
            | { method_2495: () => unknown }
            | { method_2490: (arg0: number) => { id: unknown } }
            | { method_2492: () => unknown }
            | { method_2490: (arg0: number) => { id: unknown }; method_2493: (arg0: number, arg1: number) => number }
            | { method_2496: () => unknown };
        method_3799: () => { method_2499: () => unknown };
    };
    // 831 obf: bootstrap._bxf
    field_2964: typeof QuickChatManager;
};
// 831 obf: bootstrap.bzi.d
let field_6912 = 0;

// 831 obf: bootstrap.re._suy._bcq
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 831 obf: bootstrap._wjk
              method_1746: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6911.method_1810();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 831 obf: bootstrap._wjk
                  method_1746: (arg0: boolean) => string;
              }
            | { method_1746: (arg0: unknown) => unknown }
            | {
                  // 831 obf: bootstrap._wjk
                  method_1746: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1690: () => {
                    // 831 obf: bootstrap._wjk
                    method_1746: (arg0: boolean) => string;
                };
            }
        ).method_1690();
    }
    if (var2 !== undefined) {
        var1 = var2.method_1746(true);
    } else {
        var1 = '';
    }
    arg0.field_641[arg0.field_642++] = var1;
};

// 831 obf: bootstrap.re._roe._bcq
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    field_6911.field_2325.method_2067(var1);
};

// 831 obf: bootstrap.re._rpc._bcq
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_641[--arg0.field_642];
    if (var1 === ChatType.field_1603) {
        field_6911.field_4056.method_3702(var3);
    } else if (var1 === ChatType.field_1602) {
        field_6911.field_4056.method_3701(var3);
    } else {
        field_6911.field_2325.method_1874(var1, var2, '', '', '', var3);
    }
};

// 831 obf: bootstrap.re._sur._bcq
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6911.field_2325.method_1868();
};

// 831 obf: bootstrap.re._suz._bcq
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6911.field_2325.method_2065();
};

// 831 obf: bootstrap.re._suw._bcq
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6911.field_2324.method_2104();
};

// 831 obf: bootstrap.re._rqw._bcq
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_639[--arg0.field_640];
    const var3 = arg0.field_639[--arg0.field_640];
    field_6911.field_2325.method_2064(var3);
    field_6911.field_2324.setPrivateChatFilter(var2);
    field_6911.field_2325.method_2066(var1);
    const var4 = field_6911.field_3318.method_2754();
    const var5 = var4.method_2384(ClientProt.field_3280);
    var5.packet.method_210(var3);
    var5.packet.method_210(var2);
    var5.packet.method_210(var1);
    var4.method_2385(var5);
};

// 831 obf: bootstrap.re._sus._bcq
ClientScriptOpCode.field_612.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_2325.method_2070(var1, var2);
    if (var3 !== undefined) {
        arg0.field_639[arg0.field_640++] = var3.getID();
        arg0.field_639[arg0.field_640++] = var3.method_2055();
        arg0.field_639[arg0.field_640++] = var3.getFlags();
        arg0.field_641[arg0.field_642++] = (var3.method_2056() !== undefined ? var3.method_2056() : '') as string;
        arg0.field_641[arg0.field_642++] = (var3.method_2057() !== undefined ? var3.method_2057() : '') as string;
        arg0.field_641[arg0.field_642++] = (var3.method_2058() !== undefined ? var3.method_2058() : '') as string;
        arg0.field_641[arg0.field_642++] = (var3.method_2059() !== undefined ? var3.method_2059() : '') as string;
        arg0.field_639[arg0.field_640++] = var3.method_2060() as number;
        arg0.field_641[arg0.field_642++] = (var3.method_2061() !== undefined ? var3.method_2061() : '') as string;
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._suu._bcq
ClientScriptOpCode.field_613.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 1;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = field_6911.field_2325.method_2071(var1);
    if (var2 !== undefined) {
        arg0.field_639[arg0.field_640++] = var2.method_1163();
        arg0.field_639[arg0.field_640++] = var2.method_2055();
        arg0.field_639[arg0.field_640++] = var2.getFlags();
        arg0.field_641[arg0.field_642++] = (var2.method_2056() !== undefined ? var2.method_2056() : '') as string;
        arg0.field_641[arg0.field_642++] = (var2.method_2057() !== undefined ? var2.method_2057() : '') as string;
        arg0.field_641[arg0.field_642++] = (var2.method_2058() !== undefined ? var2.method_2058() : '') as string;
        arg0.field_641[arg0.field_642++] = (var2.method_2059() !== undefined ? var2.method_2059() : '') as string;
        arg0.field_639[arg0.field_640++] = var2.method_2060() as number;
        arg0.field_641[arg0.field_642++] = (var2.method_2061() !== undefined ? var2.method_2061() : '') as string;
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._svb._bcq
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
    const var1 = arg0.field_639[arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6911.field_2325.method_2069(var1);
};

// 831 obf: bootstrap.re._svd._bcq
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
    const var1 = arg0.field_639[arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6911.field_2325.method_2073(var1);
};

// 831 obf: bootstrap.re._svf._bcq
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
    const var1 = arg0.field_639[arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6911.field_2325.method_2072(var1);
};

// 831 obf: bootstrap.re._rra._bcq
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    method_5215(var1);
};

// 831 obf: bootstrap.bzi.e
method_5215 = (arg0: number): void => {
    const var1 = field_6911.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3287);
    var2.packet.method_210(arg0);
    var1.method_2385(var2);
};

// 831 obf: bootstrap.re._rrc._bcq
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_6911.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.field_641[--arg0.field_642];
    method_5216(var1);
};

// 831 obf: bootstrap.bzi.c
method_5216 = (arg0: string) => {
    const var1 = field_6911.method_1810();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1870: () => number }).method_1870() === 0 && (((var1 as typeof var1 & { method_3128: () => unknown }).method_3128() && !(var1 as typeof var1 & { method_3134: () => unknown }).method_3134()) || field_6911.method_2711().method_3804())) {
        return;
    }
    const var2 = method_5217(arg0);
    arg0 = var2.field_2692;
    const var3 = var2.field_4239;
    const var4 = var2.field_4240;
    const var5 = field_6911.field_3318.method_2754();
    const var6 = var5.method_2384(ClientProt.field_239);
    var6.packet.method_210(0);
    const var7 = var6.packet.getPos();
    var6.packet.method_210(var3);
    var6.packet.method_210(var4);
    field_6911.field_4238.method_3968(var6.packet, arg0);
    var6.packet.method_223(var6.packet.getPos() - var7);
    var5.method_2385(var6);
};

// 831 obf: bootstrap.bzi.j
const field_6913 = [
    LocalisedText.field_2660[field_6912],
    LocalisedText.field_2661[field_6912],
    LocalisedText.field_2662[field_6912],
    LocalisedText.field_2663[field_6912],
    LocalisedText.field_2664[field_6912],
    LocalisedText.field_2665[field_6912],
    LocalisedText.field_2666[field_6912],
    LocalisedText.field_2667[field_6912],
    LocalisedText.field_2668[field_6912],
    LocalisedText.field_2669[field_6912],
    LocalisedText.field_2670[field_6912],
    LocalisedText.field_2671[field_6912]
];
// 831 obf: bootstrap.bzi.i
const field_6914 = [
    LocalisedText.field_2672[field_6912],
    LocalisedText.field_2673[field_6912],
    LocalisedText.field_2674[field_6912],
    LocalisedText.field_2675[field_6912],
    LocalisedText.field_2676[field_6912]
];

// 831 obf: bootstrap.bzi.b
method_5217 = (arg0: string) => {
    const var1 = {
        field_2692: arg0,
        field_4239: 0,
        field_4240: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6913.length; var6++) {
                if (var5 === field_6913[var6]) {
                    if (var1.field_4239 !== 0) {
                        return var1;
                    }
                    var1.field_4239 = var6;
                    var2 = var3 + 1;
                    var1.field_2692 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6914.length; var7++) {
                    if (var5 === field_6914[var7]) {
                        if (var1.field_4240 !== 0) {
                            return var1;
                        }
                        var1.field_4240 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_2692 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_4240 !== 0 && var1.field_4239 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 831 obf: bootstrap.re._rre._bcq
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_6911.field_4238.ready()) {
        return true;
    }
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_641[--arg0.field_642];
    method_5218(var2, var1);
};

// 831 obf: bootstrap.bzi.m
method_5218 = (arg0: string, arg1: string) => {
    const var1 = field_6911.method_1810();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1870: () => number }).method_1870() === 0 && (((var1 as typeof var1 & { method_3128: () => unknown }).method_3128() && !(var1 as typeof var1 & { method_3134: () => unknown }).method_3134()) || field_6911.method_2711().method_3804())) {
        return;
    }
    const var2 = field_6911.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_125);
    var3.packet.method_212(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_221(arg0);
    field_6911.field_4238.method_3968(var3.packet, arg1);
    var3.packet.method_224(var3.packet.getPos() - var4);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rqy._bcq
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    arg0.field_640 -= 2;
    const var3 = arg0.field_639[arg0.field_640];
    const var4 = arg0.field_639[arg0.field_640 + 1];
    method_5219(var1, var2, var3, var4);
};

// 831 obf: bootstrap.bzi.k
method_5219 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_6911.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3275);
    var2.packet.method_210(
        (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg0) +
            2 +
            (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg1)
    );
    var2.packet.method_221(arg0);
    var2.packet.method_210(arg2 - 1);
    var2.packet.method_210(arg3);
    var2.packet.method_221(arg1);
    var1.method_2385(var2);
};

// 831 obf: bootstrap.bzi.g
// 831 obf: bootstrap.bzi
export class Chat {
    private constructor() {}

    // 831 obf: bootstrap.bzi._bg
    // 831 obf: bootstrap.bzi.a
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => { method_1746: (arg0: unknown) => unknown } } | class_48;
        // 831 obf: bootstrap._cmv
        field_2325: {
            method_2067: (arg0: unknown) => void;
            method_1874: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            method_1868: () => number;
            method_2065: () => number;
            method_2064: (arg0: number) => void;
            method_2066: (arg0: number) => void;
            method_2070: (arg0: number, arg1: number) => class_99;
            method_2071: (arg0: number) => class_99;
            method_2069: (arg0: number) => number;
            method_2073: (arg0: number) => number;
            method_2072: (arg0: number) => number;
        };
        // 831 obf: bootstrap._cpe
        field_4056: typeof RS2ClientConsole;
        // 831 obf: bootstrap._cni
        field_2324: typeof RelationshipManager;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
        // 831 obf: bootstrap._cpz
        field_4238: typeof class_133;

        // 831 obf: bootstrap._clh
        method_2711: () => { method_3804: () => boolean };
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_2492: () => number }
                | { method_1977: (arg0: number) => number }
                | { method_1975: (arg0: number) => number }
                | { method_1973: () => unknown }
                | { method_1976: (arg0: unknown) => unknown }
                | { method_1979: () => unknown }
                | { method_1982: (arg0: unknown) => unknown }
                | { method_1974: (arg0: unknown) => unknown }
                | { method_1980: () => unknown }
                | { method_1981: (arg0: unknown) => unknown }
                | { method_2494: (arg0: number) => number }
                | { method_2495: () => unknown }
                | { method_2490: (arg0: number) => { id: unknown } }
                | { method_2492: () => unknown }
                | { method_2490: (arg0: number) => { id: unknown }; method_2493: (arg0: number, arg1: number) => number }
                | { method_2496: () => unknown };
            method_3799: () => { method_2499: () => unknown };
        };
        // 831 obf: bootstrap._bxf
        field_2964: typeof QuickChatManager;
    }): void {
        field_6911 = arg0;
        field_6912 = field_6911.clientParameters.field_2699.value.id;
    }

    // 831 obf: bootstrap.bzi._uip
    static readonly method_3969: (arg0: number) => void = method_5215;

    // 831 obf: bootstrap.bzi._uir
    static readonly method_3970: (arg0: string) => void = method_5216;

    // 831 obf: bootstrap.bzi._uiw
    static readonly method_3971: (arg0: string, arg1: string) => void = method_5218;

    // 831 obf: bootstrap.bzi._uix
    static readonly method_3972: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_5219;
}

// 831 obf: bootstrap.re._rrg._bcq
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uiy
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.activeChatPhrase = (class_34 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_34>>) & typeof class_34)({
        field_2974: var1,
        field_2975: var2,
        field_2976: new Array<unknown>((var2 as typeof var2 & { method_2492: () => unknown }).method_2492())
    });
};

// 831 obf: bootstrap.re._rri._bcq
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uiy
        activeChatPhrase: {
            method_1976: () => number;
            method_2501: () => {
                method_2497: (arg0: Packet, arg1: unknown) => void;
            };
            method_2502: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_6911.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_161);
    var3.packet.method_210(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_221(var1);
    var3.packet.method_212(arg0.activeChatPhrase.method_1976());
    arg0.activeChatPhrase.method_2501().method_2497(var3.packet, arg0.activeChatPhrase.method_2502());
    var3.packet.method_223(var3.packet.getPos() - var4);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rrh._bcq
ClientScriptOpCode._activechatphrase_send.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uiy
        activeChatPhrase: {
            method_1976: () => number;
            method_2501: () => {
                method_2497: (arg0: Packet, arg1: unknown) => void;
            };
            method_2502: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_3318.method_2754();
    const var3 = var2.method_2384(ClientProt.field_3266);
    var3.packet.method_210(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_210(var1);
    var3.packet.method_212(arg0.activeChatPhrase.method_1976());
    arg0.activeChatPhrase.method_2501().method_2497(var3.packet, arg0.activeChatPhrase.method_2502());
    var3.packet.method_223(var3.packet.getPos() - var4);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rrj._bcq
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uiy
        activeChatPhrase: { method_2503: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.activeChatPhrase.method_2503(var1, var2);
};

// 831 obf: bootstrap.re._rrk._bcq
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uiy
        activeChatPhrase: { method_2503: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.activeChatPhrase.method_2503(var1, var2);
};

// 831 obf: bootstrap.re._svy._bcq
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var2 === -1) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
        if (var3 === null) {
            arg0.field_640 += 2;
            return true;
        }
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1977: (arg0: number) => number }).method_1977(var2);
    }
};

// 831 obf: bootstrap.re._svw._bcq
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var2 === -1) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
        if (var3 === null) {
            arg0.field_640 += 2;
            return true;
        }
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1975: (arg0: number) => number }).method_1975(var2);
    }
};

// 831 obf: bootstrap.re._svi._bcq
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { method_1973: () => string }).method_1973() as string;
};

// 831 obf: bootstrap.re._svn._bcq
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1976: (arg0: number) => number }).method_1976(var2);
};

// 831 obf: bootstrap.re._svm._bcq
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_1979: () => number }).method_1979() as number;
};

// 831 obf: bootstrap.re._svu._bcq
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1982: (arg0: number) => number }).method_1982(var2);
};

// 831 obf: bootstrap.re._svl._bcq
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1974: (arg0: number) => number }).method_1974(var2);
};

// 831 obf: bootstrap.re._svk._bcq
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_1980: () => number }).method_1980() as number;
};

// 831 obf: bootstrap.re._svt._bcq
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1285.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_1981: (arg0: number) => number }).method_1981(var2);
};

// 831 obf: bootstrap.re._swg._bcq
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640] === 1;
    if (!field_6911.field_1946.method_3799().method_2499()) {
        arg0.field_640++;
        arg0.field_642++;
        return true;
    }
    field_6911.field_2964.method_3803(var1, var2);
    arg0.field_639[arg0.field_640++] = field_6911.field_2964.method_3802();
};

// 831 obf: bootstrap.re._swi._bcq
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6911.field_2964.method_3800();
};

// 831 obf: bootstrap.re._rrm._bcq
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6911.field_2964.method_3801();
};

// 831 obf: bootstrap.re._svs._bcq
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2494: (arg0: number) => number }).method_2494(var2);
    if (var4 < 0) {
        throw new Error('779 ');
    }
    arg0.field_639[arg0.field_640++] = var4;
};

// 831 obf: bootstrap.re._svr._bcq
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2495: () => number }).method_2495() as number;
};

// 831 obf: bootstrap.re._swc._bcq
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2490: (arg0: number) => unknown }).method_2490(var2);
    if (var4 === undefined) {
        throw new Error('780 ');
    }
    arg0.field_639[arg0.field_640++] = (var4 as typeof var4 & { id: number }).id;
};

// 831 obf: bootstrap.re._swa._bcq
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2492: () => number }).method_2492() as number;
};

// 831 obf: bootstrap.re._swe._bcq
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_2490: (arg0: number) => unknown }).method_2490(var2);
    if (var5 === undefined) {
        throw new Error('781 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('782 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_639[arg0.field_640++] = (var4 as typeof var4 & { method_2493: (arg0: number, arg1: number) => number }).method_2493(
        var2,
        var3
    );
};

// 831 obf: bootstrap.re._svp._bcq
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6911.field_1946.method_1483(Js5ConfigGroup_.field_1284.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { method_2496: () => string }).method_2496() as string;
};
