import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { UserDetails } from '../../login/UserDetails';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_8 } from '../../../unidentified/class_8';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_38 } from '../../../unidentified/class_38';

// 854 obf: bootstrap.qq.j
let method_5171: (arg0: number) => void;
// 854 obf: bootstrap.qq.i
let method_5172: (arg0: string) => void;
// 854 obf: bootstrap.qq.b
let method_5173: (arg0: string) => { field_3841: string; field_3842: number; field_3843: number };
// 854 obf: bootstrap.qq.g
let method_5174: (arg0: string, arg1: string) => void;
// 854 obf: bootstrap.qq.e
let method_5175: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 854 obf: bootstrap.qq.h
let field_6497: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };

    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_2315: () => { method_2333: (arg0: unknown) => unknown } }
        | { method_2912: () => number; method_2334: () => boolean; method_2335: () => boolean };
    // 854 obf: bootstrap._cmr
    field_2900: {
        addGameMessage: (arg0: unknown) => void;
        addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        getPublicChatFilter: () => number;
        method_3673: () => number;
        setPublicChatFilter: (arg0: number) => void;
        setTradeChatFilter: (arg0: number) => void;
        method_3674: (
            arg0: number,
            arg1: number
        ) => {
            getID: () => number;
            method_3675: () => number;
            getFlags: () => number;
            method_3676: () => string | undefined;
            method_3677: () => string | undefined;
            method_3678: () => string | undefined;
            method_2344: () => string | undefined;
            method_3679: () => number;
            method_3680: () => string | undefined;
            method_3681: () => unknown;
        };
        getMessage: (arg0: number) => {
            method_353: () => number;
            method_3675: () => number;
            getFlags: () => number;
            method_3676: () => string | undefined;
            method_3677: () => string | undefined;
            method_3678: () => string | undefined;
            method_2344: () => string | undefined;
            method_3679: () => number;
            method_3680: () => string | undefined;
            method_3681: () => unknown;
        };
        method_3682: (arg0: number) => number;
        method_3683: (arg0: number) => number;
        method_3684: (arg0: number) => number;
    };
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
    // 854 obf: bootstrap._cpp
    field_2898: typeof class_8;

    // 854 obf: bootstrap._ckz
    method_2336: () => { method_2337: () => boolean };
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: unknown
        ) =>
            | { method_3688: () => number }
            | { method_3689: (arg0: number) => number }
            | { method_3690: (arg0: number) => number }
            | { method_3691: () => unknown }
            | { method_2326: (arg0: unknown) => unknown }
            | { method_3692: () => unknown }
            | { method_3693: (arg0: unknown) => unknown }
            | { method_3694: (arg0: unknown) => unknown }
            | { method_3695: () => unknown }
            | { method_3696: (arg0: unknown) => unknown }
            | { method_3697: (arg0: number) => number }
            | { method_3698: () => unknown }
            | { method_3699: (arg0: number) => { id: unknown } }
            | { method_3688: () => unknown }
            | { method_3699: (arg0: number) => { id: unknown }; method_3700: (arg0: number, arg1: number) => number }
            | { method_3701: () => unknown };
        method_3702: () => { method_3703: () => unknown };
    };
    // 854 obf: bootstrap._bwo
    field_3840: typeof QuickChatManager;
};
// 854 obf: bootstrap.qq.c
let field_6498 = 0;

// 854 obf: bootstrap.zv._svz._bcb
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 854 obf: bootstrap._wnc
              method_2333: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6497.method_2311();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 854 obf: bootstrap._wnc
                  method_2333: (arg0: boolean) => string;
              }
            | { method_2333: (arg0: unknown) => unknown }
            | {
                  // 854 obf: bootstrap._wnc
                  method_2333: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_2315: () => {
                    // 854 obf: bootstrap._wnc
                    method_2333: (arg0: boolean) => string;
                };
            }
        ).method_2315();
    }
    if (var2 !== undefined) {
        var1 = var2.method_2333(true);
    } else {
        var1 = '';
    }
    arg0.field_2645[arg0.field_2646++] = var1;
};

// 854 obf: bootstrap.zv._rpz._bcb
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    field_6497.field_2900.addGameMessage(var1);
};

// 854 obf: bootstrap.zv._rqr._bcb
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2645[--arg0.field_2646];
    if (var1 === ChatType.field_2896) {
        field_6497.field_2901.method_2339(var3);
    } else if (var1 === ChatType.field_2895) {
        field_6497.field_2901.method_2340(var3);
    } else {
        field_6497.field_2900.addChat(var1, var2, '', '', '', var3);
    }
};

// 854 obf: bootstrap.zv._svt._bcb
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2900.getPublicChatFilter();
};

// 854 obf: bootstrap.zv._swa._bcb
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2900.method_3673();
};

// 854 obf: bootstrap.zv._svx._bcb
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2899.method_3685();
};

// 854 obf: bootstrap.zv._rso._bcb
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2643[--arg0.field_2644];
    const var3 = arg0.field_2643[--arg0.field_2644];
    field_6497.field_2900.setPublicChatFilter(var3);
    field_6497.field_2899.method_3686(var2);
    field_6497.field_2900.setTradeChatFilter(var1);
    const var4 = field_6497.field_3052.getConnection();
    const var5 = var4.method_2435(ClientProt.field_3014);
    var5.packet.method_149(var3);
    var5.packet.method_149(var2);
    var5.packet.method_149(var1);
    var4.method_2436(var5);
};

// 854 obf: bootstrap.zv._svv._bcb
ClientScriptOpCode._chat_gethistory_bytypeandline.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_2900.method_3674(var1, var2);
    if (var3 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = var3.getID();
        arg0.field_2645[arg0.field_2646++] = TimeFormatter.method_2158(var3.method_3675());
        arg0.field_2643[arg0.field_2644++] = var3.getFlags();
        arg0.field_2645[arg0.field_2646++] = (var3.method_3676() !== undefined ? var3.method_3676() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var3.method_3677() !== undefined ? var3.method_3677() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var3.method_3678() !== undefined ? var3.method_3678() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var3.method_2344() !== undefined ? var3.method_2344() : '') as string;
        arg0.field_2643[arg0.field_2644++] = var3.method_3679();
        arg0.field_2645[arg0.field_2646++] = (var3.method_3680() !== undefined ? var3.method_3680() : '') as string;
        arg0.field_2643[arg0.field_2644++] = var3.method_3681() !== undefined ? (var3.method_3681() as { serialID: number }).serialID : -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = -1;
    }
};

// 854 obf: bootstrap.zv._svw._bcb
ClientScriptOpCode._chat_gethistory_byuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 1;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = field_6497.field_2900.getMessage(var1);
    if (var2 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = var2.method_353();
        arg0.field_2645[arg0.field_2646++] = TimeFormatter.method_2158(var2.method_3675());
        arg0.field_2643[arg0.field_2644++] = var2.getFlags();
        arg0.field_2645[arg0.field_2646++] = (var2.method_3676() !== undefined ? var2.method_3676() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var2.method_3677() !== undefined ? var2.method_3677() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var2.method_3678() !== undefined ? var2.method_3678() : '') as string;
        arg0.field_2645[arg0.field_2646++] = (var2.method_2344() !== undefined ? var2.method_2344() : '') as string;
        arg0.field_2643[arg0.field_2644++] = var2.method_3679();
        arg0.field_2645[arg0.field_2646++] = (var2.method_3680() !== undefined ? var2.method_3680() : '') as string;
        arg0.field_2643[arg0.field_2644++] = var2.method_3681() !== undefined ? (var2.method_3681() as { serialID: number }).serialID : -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = -1;
    }
};

// 854 obf: bootstrap.zv._swc._bcb
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
    const var1 = arg0.field_2643[arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2900.method_3682(var1);
};

// 854 obf: bootstrap.zv._swe._bcb
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
    const var1 = arg0.field_2643[arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2900.method_3683(var1);
};

// 854 obf: bootstrap.zv._swf._bcb
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
    const var1 = arg0.field_2643[arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6497.field_2900.method_3684(var1);
};

// 854 obf: bootstrap.zv._rss._bcb
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    method_5171(var1);
};

// 854 obf: bootstrap.qq.j
method_5171 = (arg0: number): void => {
    const var1 = field_6497.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_3021);
    var2.packet.method_149(arg0);
    var1.method_2436(var2);
};

// 854 obf: bootstrap.zv._rsu._bcb
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_6497.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.field_2645[--arg0.field_2646];
    method_5172(var1);
};

// 854 obf: bootstrap.qq.i
method_5172 = (arg0: string) => {
    const var1 = field_6497.method_2311();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2912: () => number }).method_2912() === 0 && (((var1 as typeof var1 & { method_2334: () => unknown }).method_2334() && !(var1 as typeof var1 & { method_2335: () => unknown }).method_2335()) || field_6497.method_2336().method_2337())) {
        return;
    }
    const var2 = method_5173(arg0);
    arg0 = var2.field_3841;
    const var3 = var2.field_3842;
    const var4 = var2.field_3843;
    const var5 = field_6497.field_3052.getConnection();
    const var6 = var5.method_2435(ClientProt.field_2522);
    var6.packet.method_149(0);
    const var7 = var6.packet.getPos();
    var6.packet.method_149(var3);
    var6.packet.method_149(var4);
    field_6497.field_2898.method_3687(var6.packet, arg0);
    var6.packet.method_161(var6.packet.getPos() - var7);
    var5.method_2436(var6);
};

// 854 obf: bootstrap.qq.m
const field_6499 = [
    LocalisedText.field_2173[field_6498],
    LocalisedText.field_2174[field_6498],
    LocalisedText.field_2175[field_6498],
    LocalisedText.field_2176[field_6498],
    LocalisedText.field_2177[field_6498],
    LocalisedText.field_2178[field_6498],
    LocalisedText.field_2179[field_6498],
    LocalisedText.field_2180[field_6498],
    LocalisedText.field_2181[field_6498],
    LocalisedText.field_2182[field_6498],
    LocalisedText.field_2183[field_6498],
    LocalisedText.field_2184[field_6498]
];
// 854 obf: bootstrap.qq.k
const field_6500 = [
    LocalisedText.field_2185[field_6498],
    LocalisedText.field_2186[field_6498],
    LocalisedText.field_2187[field_6498],
    LocalisedText.field_2188[field_6498],
    LocalisedText.field_2189[field_6498]
];

// 854 obf: bootstrap.qq.b
method_5173 = (arg0: string) => {
    const var1 = {
        field_3841: arg0,
        field_3842: 0,
        field_3843: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6499.length; var6++) {
                if (var5 === field_6499[var6]) {
                    if (var1.field_3842 !== 0) {
                        return var1;
                    }
                    var1.field_3842 = var6;
                    var2 = var3 + 1;
                    var1.field_3841 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6500.length; var7++) {
                    if (var5 === field_6500[var7]) {
                        if (var1.field_3843 !== 0) {
                            return var1;
                        }
                        var1.field_3843 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_3841 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_3843 !== 0 && var1.field_3842 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 854 obf: bootstrap.zv._rsv._bcb
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_6497.field_2898.ready()) {
        return true;
    }
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2645[--arg0.field_2646];
    method_5174(var2, var1);
};

// 854 obf: bootstrap.qq.g
method_5174 = (arg0: string, arg1: string) => {
    const var1 = field_6497.method_2311();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2912: () => number }).method_2912() === 0 && (((var1 as typeof var1 & { method_2334: () => unknown }).method_2334() && !(var1 as typeof var1 & { method_2335: () => unknown }).method_2335()) || field_6497.method_2336().method_2337())) {
        return;
    }
    const var2 = field_6497.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_2409);
    var3.packet.method_151(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_159(arg0);
    field_6497.field_2898.method_3687(var3.packet, arg1);
    var3.packet.method_162(var3.packet.getPos() - var4);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rsq._bcb
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    arg0.field_2644 -= 2;
    const var3 = arg0.field_2643[arg0.field_2644];
    const var4 = arg0.field_2643[arg0.field_2644 + 1];
    method_5175(var1, var2, var3, var4);
};

// 854 obf: bootstrap.qq.e
method_5175 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_6497.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_3009);
    var2.packet.method_149(
        (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg0) +
            2 +
            (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg1)
    );
    var2.packet.method_159(arg0);
    var2.packet.method_149(arg2 - 1);
    var2.packet.method_149(arg3);
    var2.packet.method_159(arg1);
    var1.method_2436(var2);
};

// 854 obf: bootstrap.qq.d
// 854 obf: bootstrap.qq
export class Chat_ {
    private constructor() {}

    // 854 obf: bootstrap.qq._bg
    // 854 obf: bootstrap.qq.a
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => { method_2333: (arg0: unknown) => unknown } } | UserDetails;
        // 854 obf: bootstrap._cmr
        field_2900: {
            addGameMessage: (arg0: unknown) => void;
            addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            getPublicChatFilter: () => number;
            method_3673: () => number;
            setPublicChatFilter: (arg0: number) => void;
            setTradeChatFilter: (arg0: number) => void;
            method_3674: (
                arg0: number,
                arg1: number
            ) => {
                getID: () => number;
                method_3675: () => number;
                getFlags: () => number;
                method_3676: () => string | undefined;
                method_3677: () => string | undefined;
                method_3678: () => string | undefined;
                method_2344: () => string | undefined;
                method_3679: () => number;
                method_3680: () => string | undefined;
                method_3681: () => unknown;
            };
            getMessage: (arg0: number) => {
                method_353: () => number;
                method_3675: () => number;
                getFlags: () => number;
                method_3676: () => string | undefined;
                method_3677: () => string | undefined;
                method_3678: () => string | undefined;
                method_2344: () => string | undefined;
                method_3679: () => number;
                method_3680: () => string | undefined;
                method_3681: () => unknown;
            };
            method_3682: (arg0: number) => number;
            method_3683: (arg0: number) => number;
            method_3684: (arg0: number) => number;
        };
        // 854 obf: bootstrap._cow
        field_2901: typeof RS2ClientConsole;
        // 854 obf: bootstrap._cnh
        field_2899: typeof RelationshipManager;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
        // 854 obf: bootstrap._cpp
        field_2898: typeof class_8;

        // 854 obf: bootstrap._ckz
        method_2336: () => { method_2337: () => boolean };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_3688: () => number }
                | { method_3689: (arg0: number) => number }
                | { method_3690: (arg0: number) => number }
                | { method_3691: () => unknown }
                | { method_2326: (arg0: unknown) => unknown }
                | { method_3692: () => unknown }
                | { method_3693: (arg0: unknown) => unknown }
                | { method_3694: (arg0: unknown) => unknown }
                | { method_3695: () => unknown }
                | { method_3696: (arg0: unknown) => unknown }
                | { method_3697: (arg0: number) => number }
                | { method_3698: () => unknown }
                | { method_3699: (arg0: number) => { id: unknown } }
                | { method_3688: () => unknown }
                | { method_3699: (arg0: number) => { id: unknown }; method_3700: (arg0: number, arg1: number) => number }
                | { method_3701: () => unknown };
            method_3702: () => { method_3703: () => unknown };
        };
        // 854 obf: bootstrap._bwo
        field_3840: typeof QuickChatManager;
    }): void {
        field_6497 = arg0;
        field_6498 = field_6497.clientParameters.field_2597.value.id;
    }

    // 854 obf: bootstrap.qq._uld
    static readonly method_3709: (arg0: number) => void = method_5171;

    // 854 obf: bootstrap.qq._ulf
    static readonly method_3710: (arg0: string) => void = method_5172;

    // 854 obf: bootstrap.qq._ulj
    static readonly method_3711: (arg0: string, arg1: string) => void = method_5174;

    // 854 obf: bootstrap.qq._ulk
    static readonly method_3712: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_5175;
}

// 854 obf: bootstrap.zv._rsx._bcb
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ull
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.activeChatPhrase = (class_38 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_38>>) & typeof class_38)({
        field_2860: var1,
        field_2861: var2,
        field_2862: new Array<unknown>((var2 as typeof var2 & { method_3688: () => unknown }).method_3688())
    });
};

// 854 obf: bootstrap.zv._rta._bcb
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ull
        activeChatPhrase: {
            method_2326: () => number;
            method_2327: () => {
                method_3708: (arg0: Packet, arg1: unknown) => void;
            };
            method_2328: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6497.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_2444);
    var3.packet.method_149(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_159(var1);
    var3.packet.method_151(arg0.activeChatPhrase.method_2326());
    arg0.activeChatPhrase.method_2327().method_3708(var3.packet, arg0.activeChatPhrase.method_2328());
    var3.packet.method_161(var3.packet.getPos() - var4);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rsz._bcb
ClientScriptOpCode._activechatphrase_send.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ull
        activeChatPhrase: {
            method_2326: () => number;
            method_2327: () => {
                method_3708: (arg0: Packet, arg1: unknown) => void;
            };
            method_2328: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_3052.getConnection();
    const var3 = var2.method_2435(ClientProt.field_3000);
    var3.packet.method_149(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_149(var1);
    var3.packet.method_151(arg0.activeChatPhrase.method_2326());
    arg0.activeChatPhrase.method_2327().method_3708(var3.packet, arg0.activeChatPhrase.method_2328());
    var3.packet.method_161(var3.packet.getPos() - var4);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rtc._bcb
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ull
        activeChatPhrase: { method_2329: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.activeChatPhrase.method_2329(var1, var2);
};

// 854 obf: bootstrap.zv._rte._bcb
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ull
        activeChatPhrase: { method_2329: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.activeChatPhrase.method_2329(var1, var2);
};

// 854 obf: bootstrap.zv._swy._bcb
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var2 === -1) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
        if (var3 === null) {
            arg0.field_2644 += 2;
            return true;
        }
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3689: (arg0: number) => number }).method_3689(var2);
    }
};

// 854 obf: bootstrap.zv._sww._bcb
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var2 === -1) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
        if (var3 === null) {
            arg0.field_2644 += 2;
            return true;
        }
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3690: (arg0: number) => number }).method_3690(var2);
    }
};

// 854 obf: bootstrap.zv._swi._bcb
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { method_3691: () => string }).method_3691() as string;
};

// 854 obf: bootstrap.zv._swo._bcb
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_2326: (arg0: number) => number }).method_2326(var2);
};

// 854 obf: bootstrap.zv._swn._bcb
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3692: () => number }).method_3692() as number;
};

// 854 obf: bootstrap.zv._swv._bcb
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3693: (arg0: number) => number }).method_3693(var2);
};

// 854 obf: bootstrap.zv._swl._bcb
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3694: (arg0: number) => number }).method_3694(var2);
};

// 854 obf: bootstrap.zv._swk._bcb
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3695: () => number }).method_3695() as number;
};

// 854 obf: bootstrap.zv._swt._bcb
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_605.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3696: (arg0: number) => number }).method_3696(var2);
};

// 854 obf: bootstrap.zv._sxf._bcb
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644] === 1;
    if (!field_6497.field_1662.method_3702().method_3703()) {
        arg0.field_2644++;
        arg0.field_2646++;
        return true;
    }
    field_6497.field_3840.method_3704(var1, var2);
    arg0.field_2643[arg0.field_2644++] = field_6497.field_3840.method_3705();
};

// 854 obf: bootstrap.zv._sxg._bcb
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6497.field_3840.method_3706();
};

// 854 obf: bootstrap.zv._rtf._bcb
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6497.field_3840.method_3707();
};

// 854 obf: bootstrap.zv._swr._bcb
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3697: (arg0: number) => number }).method_3697(var2);
    if (var4 < 0) {
        throw new Error('1796 ');
    }
    arg0.field_2643[arg0.field_2644++] = var4;
};

// 854 obf: bootstrap.zv._swq._bcb
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3698: () => number }).method_3698() as number;
};

// 854 obf: bootstrap.zv._sxb._bcb
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3699: (arg0: number) => unknown }).method_3699(var2);
    if (var4 === undefined) {
        throw new Error('1797 ');
    }
    arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { id: number }).id;
};

// 854 obf: bootstrap.zv._swz._bcb
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3688: () => number }).method_3688() as number;
};

// 854 obf: bootstrap.zv._sxd._bcb
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_3699: (arg0: number) => unknown }).method_3699(var2);
    if (var5 === undefined) {
        throw new Error('1798 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1799 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { method_3700: (arg0: number, arg1: number) => number }).method_3700(
        var2,
        var3
    );
};

// 854 obf: bootstrap.zv._swp._bcb
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6497.field_1662.method_1522(Js5ConfigGroup_.field_604.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { method_3701: () => string }).method_3701() as string;
};

// 854 obf: bootstrap.zv._trq._bcb
ClientScriptOpCode._emoji_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
};

// 854 obf: bootstrap.zv._trr._bcb
ClientScriptOpCode._emoji_remove.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._trs._bcb
ClientScriptOpCode._emoji_removeall.execute = (arg0?: ClientScriptState): void => {};

// 854 obf: bootstrap.zv._tru._bcb
ClientScriptOpCode._emoji_substitute.execute = (arg0?: ClientScriptState): void => {};

// 854 obf: bootstrap.zv._trw._bcb
ClientScriptOpCode._emoji_enable_auto_chatline.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};
