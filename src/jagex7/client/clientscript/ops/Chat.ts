import type { QuickChatManager } from '../../chat/QuickChatManager';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { UserDetails } from '../../login/UserDetails';
import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_85 } from '../../../unidentified/class_85';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { class_103 } from '../../../unidentified/class_103';

// 855 obf: bootstrap.bcu.j
let method_5207: (arg0: number) => void;
// 855 obf: bootstrap.bcu.h
let method_5208: (arg0: string) => void;
// 855 obf: bootstrap.bcu.b
let method_5209: (arg0: string) => { field_2697: string; field_3932: number; field_3933: number };
// 855 obf: bootstrap.bcu.d
let method_5210: (arg0: string, arg1: string) => void;
// 855 obf: bootstrap.bcu.c
let method_5211: (arg0: string, arg1: string, arg2: number, arg3: number) => void;

// 855 obf: bootstrap.bcu.i
let field_6554: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };

    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_1150: () => { method_1339: (arg0: unknown) => unknown } }
        | { method_1152: () => number; method_2490: () => boolean; method_2491: () => boolean };
    // 855 obf: bootstrap._clw
    field_3325: {
        addGameMessage: (arg0: unknown) => void;
        addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
        getPublicChatFilter: () => number;
        method_2431: () => number;
        method_2430: (arg0: number) => void;
        method_2432: (arg0: number) => void;
        method_2435: (
            arg0: number,
            arg1: number
        ) => {
            getID: () => number;
            method_2420: () => number;
            getFlags: () => number;
            method_2421: () => string | undefined;
            method_2422: () => string | undefined;
            method_2423: () => string | undefined;
            method_2424: () => string | undefined;
            method_2425: () => number;
            method_2426: () => string | undefined;
            method_2427: () => unknown;
        };
        getMessage: (arg0: number) => {
            method_1145: () => number;
            method_2420: () => number;
            getFlags: () => number;
            method_2421: () => string | undefined;
            method_2422: () => string | undefined;
            method_2423: () => string | undefined;
            method_2424: () => string | undefined;
            method_2425: () => number;
            method_2426: () => string | undefined;
            method_2427: () => unknown;
        };
        method_2434: (arg0: number) => number;
        method_2437: (arg0: number) => number;
        method_2436: (arg0: number) => number;
    };
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
    // 855 obf: bootstrap._cow
    field_3646: typeof class_85;

    // 855 obf: bootstrap._ckj
    method_2481: () => { method_2484: () => boolean };
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: unknown
        ) =>
            | { method_3572: () => number }
            | { method_3808: (arg0: number) => number }
            | { method_3809: (arg0: number) => number }
            | { method_3810: () => unknown }
            | { method_3608: (arg0: unknown) => unknown }
            | { method_3811: () => unknown }
            | { method_3812: (arg0: unknown) => unknown }
            | { method_3813: (arg0: unknown) => unknown }
            | { method_3814: () => unknown }
            | { method_3815: (arg0: unknown) => unknown }
            | { method_3574: (arg0: number) => number }
            | { method_3575: () => unknown }
            | { method_3570: (arg0: number) => { id: unknown } }
            | { method_3572: () => unknown }
            | { method_3570: (arg0: number) => { id: unknown }; method_3573: (arg0: number, arg1: number) => number }
            | { method_3577: () => unknown };
        method_3816: () => { method_3817: () => unknown };
    };
    // 855 obf: bootstrap._bwg
    field_3931: typeof QuickChatManager;
};
// 855 obf: bootstrap.bcu.g
let field_6555 = 0;

// 855 obf: bootstrap.cbk._svr._bbz
ClientScriptOpCode._chat_playername.execute = (arg0: ClientScriptState): void => {
    let var1: string;
    let var2:
        | {
              // 855 obf: bootstrap._wmr
              method_1339: (arg0: boolean) => string;
          }
        | undefined;
    const var3 = field_6554.method_1149();
    if (var3 !== undefined) {
        (var2 as
            | {
                  // 855 obf: bootstrap._wmr
                  method_1339: (arg0: boolean) => string;
              }
            | { method_1339: (arg0: unknown) => unknown }
            | {
                  // 855 obf: bootstrap._wmr
                  method_1339: (arg0: boolean) => string;
              }
            | undefined) = (
            var3 as typeof var3 & {
                method_1150: () => {
                    // 855 obf: bootstrap._wmr
                    method_1339: (arg0: boolean) => string;
                };
            }
        ).method_1150();
    }
    if (var2 !== undefined) {
        var1 = var2.method_1339(true);
    } else {
        var1 = '';
    }
    arg0.field_2760[arg0.field_2761++] = var1;
};

// 855 obf: bootstrap.cbk._rpg._bbz
ClientScriptOpCode._mes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    field_6554.field_3325.addGameMessage(var1);
};

// 855 obf: bootstrap.cbk._rpz._bbz
ClientScriptOpCode._mes_typed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2760[--arg0.field_2761];
    if (var1 === ChatType.field_2732) {
        field_6554.field_1578.method_3613(var3);
    } else if (var1 === ChatType.field_2731) {
        field_6554.field_1578.method_3614(var3);
    } else {
        field_6554.field_3325.addChat(var1, var2, '', '', '', var3);
    }
};

// 855 obf: bootstrap.cbk._svk._bbz
ClientScriptOpCode._chat_getfilter_public.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3325.getPublicChatFilter();
};

// 855 obf: bootstrap.cbk._svt._bbz
ClientScriptOpCode._chat_getfilter_trade.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3325.method_2431();
};

// 855 obf: bootstrap.cbk._svp._bbz
ClientScriptOpCode._chat_getfilter_private.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6554.field_2749.method_2469();
};

// 855 obf: bootstrap.cbk._rry._bbz
ClientScriptOpCode._chat_setfilter.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_2758[--arg0.field_2759];
    const var3 = arg0.field_2758[--arg0.field_2759];
    field_6554.field_3325.method_2430(var3);
    field_6554.field_2749.method_2470(var2);
    field_6554.field_3325.method_2432(var1);
    const var4 = field_6554.field_1579.method_1256();
    const var5 = var4.method_1157(ClientProt.field_1516);
    var5.packet.method_179(var3);
    var5.packet.method_179(var2);
    var5.packet.method_179(var1);
    var4.method_1156(var5);
};

// 855 obf: bootstrap.cbk._svl._bbz
ClientScriptOpCode._chat_gethistory_bytypeandline.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_3325.method_2435(var1, var2);
    if (var3 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = var3.getID();
        arg0.field_2760[arg0.field_2761++] = TimeFormatter.method_3693(var3.method_2420());
        arg0.field_2758[arg0.field_2759++] = var3.getFlags();
        arg0.field_2760[arg0.field_2761++] = (var3.method_2421() !== undefined ? var3.method_2421() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var3.method_2422() !== undefined ? var3.method_2422() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var3.method_2423() !== undefined ? var3.method_2423() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var3.method_2424() !== undefined ? var3.method_2424() : '') as string;
        arg0.field_2758[arg0.field_2759++] = var3.method_2425();
        arg0.field_2760[arg0.field_2761++] = (var3.method_2426() !== undefined ? var3.method_2426() : '') as string;
        arg0.field_2758[arg0.field_2759++] = var3.method_2427() !== undefined ? (var3.method_2427() as { serialID: number }).serialID : -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = -1;
    }
};

// 855 obf: bootstrap.cbk._svn._bbz
ClientScriptOpCode._chat_gethistory_byuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 1;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = field_6554.field_3325.getMessage(var1);
    if (var2 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = var2.method_1145();
        arg0.field_2760[arg0.field_2761++] = TimeFormatter.method_3693(var2.method_2420());
        arg0.field_2758[arg0.field_2759++] = var2.getFlags();
        arg0.field_2760[arg0.field_2761++] = (var2.method_2421() !== undefined ? var2.method_2421() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var2.method_2422() !== undefined ? var2.method_2422() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var2.method_2423() !== undefined ? var2.method_2423() : '') as string;
        arg0.field_2760[arg0.field_2761++] = (var2.method_2424() !== undefined ? var2.method_2424() : '') as string;
        arg0.field_2758[arg0.field_2759++] = var2.method_2425();
        arg0.field_2760[arg0.field_2761++] = (var2.method_2426() !== undefined ? var2.method_2426() : '') as string;
        arg0.field_2758[arg0.field_2759++] = var2.method_2427() !== undefined ? (var2.method_2427() as { serialID: number }).serialID : -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = -1;
    }
};

// 855 obf: bootstrap.cbk._svv._bbz
ClientScriptOpCode._chat_gethistorylength.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
    const var1 = arg0.field_2758[arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3325.method_2434(var1);
};

// 855 obf: bootstrap.cbk._svw._bbz
ClientScriptOpCode._chat_getnextuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
    const var1 = arg0.field_2758[arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3325.method_2437(var1);
};

// 855 obf: bootstrap.cbk._svx._bbz
ClientScriptOpCode._chat_getprevuid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
    const var1 = arg0.field_2758[arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3325.method_2436(var1);
};

// 855 obf: bootstrap.cbk._rsb._bbz
ClientScriptOpCode._chat_setmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    method_5207(var1);
};

// 855 obf: bootstrap.bcu.j
method_5207 = (arg0: number): void => {
    const var1 = field_6554.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1525);
    var2.packet.method_179(arg0);
    var1.method_1156(var2);
};

// 855 obf: bootstrap.cbk._rsc._bbz
ClientScriptOpCode._chat_sendpublic.execute = (arg0: ClientScriptState) => {
    if (!field_6554.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.field_2760[--arg0.field_2761];
    method_5208(var1);
};

// 855 obf: bootstrap.bcu.h
method_5208 = (arg0: string) => {
    const var1 = field_6554.method_1149();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1152: () => number }).method_1152() === 0 && (((var1 as typeof var1 & { method_2490: () => unknown }).method_2490() && !(var1 as typeof var1 & { method_2491: () => unknown }).method_2491()) || field_6554.method_2481().method_2484())) {
        return;
    }
    const var2 = method_5209(arg0);
    arg0 = var2.field_2697;
    const var3 = var2.field_3932;
    const var4 = var2.field_3933;
    const var5 = field_6554.field_1579.method_1256();
    const var6 = var5.method_1157(ClientProt.field_1521);
    var6.packet.method_179(0);
    const var7 = var6.packet.getPos();
    var6.packet.method_179(var3);
    var6.packet.method_179(var4);
    field_6554.field_3646.method_3807(var6.packet, arg0);
    var6.packet.method_645(var6.packet.getPos() - var7);
    var5.method_1156(var6);
};

// 855 obf: bootstrap.bcu.m
const field_6556 = [
    LocalisedText.field_1292[field_6555],
    LocalisedText.field_1293[field_6555],
    LocalisedText.field_1294[field_6555],
    LocalisedText.field_1295[field_6555],
    LocalisedText.field_1296[field_6555],
    LocalisedText.field_1297[field_6555],
    LocalisedText.field_1298[field_6555],
    LocalisedText.field_1299[field_6555],
    LocalisedText.field_1300[field_6555],
    LocalisedText.field_1301[field_6555],
    LocalisedText.field_1302[field_6555],
    LocalisedText.field_1303[field_6555]
];
// 855 obf: bootstrap.bcu.k
const field_6557 = [
    LocalisedText.field_1304[field_6555],
    LocalisedText.field_1305[field_6555],
    LocalisedText.field_1306[field_6555],
    LocalisedText.field_1307[field_6555],
    LocalisedText.field_1308[field_6555]
];

// 855 obf: bootstrap.bcu.b
method_5209 = (arg0: string) => {
    const var1 = {
        field_2697: arg0,
        field_3932: 0,
        field_3933: 0
    };
    let var2 = 0;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        if (arg0.charAt(var3) === ':') {
            let var4 = false;
            const var5 = arg0.slice(var2, var3 + 1).toLowerCase();
            for (let var6 = 0; var6 < field_6556.length; var6++) {
                if (var5 === field_6556[var6]) {
                    if (var1.field_3932 !== 0) {
                        return var1;
                    }
                    var1.field_3932 = var6;
                    var2 = var3 + 1;
                    var1.field_2697 = arg0.slice(var2, arg0.length);
                    var4 = true;
                }
            }
            if (!var4) {
                for (let var7 = 0; var7 < field_6557.length; var7++) {
                    if (var5 === field_6557[var7]) {
                        if (var1.field_3933 !== 0) {
                            return var1;
                        }
                        var1.field_3933 = var7 + 1;
                        var2 = var3 + 1;
                        var1.field_2697 = arg0.slice(var2, arg0.length);
                        var4 = true;
                    }
                }
            }
            if (!var4) {
                return var1;
            }
            if (var1.field_3933 !== 0 && var1.field_3932 !== 0) {
                return var1;
            }
        }
    }
    return var1;
};

// 855 obf: bootstrap.cbk._rsd._bbz
ClientScriptOpCode._chat_sendprivate.execute = (arg0: ClientScriptState) => {
    if (!field_6554.field_3646.ready()) {
        return true;
    }
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2760[--arg0.field_2761];
    method_5210(var2, var1);
};

// 855 obf: bootstrap.bcu.d
method_5210 = (arg0: string, arg1: string) => {
    const var1 = field_6554.method_1149();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1152: () => number }).method_1152() === 0 && (((var1 as typeof var1 & { method_2490: () => unknown }).method_2490() && !(var1 as typeof var1 & { method_2491: () => unknown }).method_2491()) || field_6554.method_2481().method_2484())) {
        return;
    }
    const var2 = field_6554.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1517);
    var3.packet.method_178(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_643(arg0);
    field_6554.field_3646.method_3807(var3.packet, arg1);
    var3.packet.method_646(var3.packet.getPos() - var4);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rsa._bbz
ClientScriptOpCode._chat_sendabusereport.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    arg0.field_2759 -= 2;
    const var3 = arg0.field_2758[arg0.field_2759];
    const var4 = arg0.field_2758[arg0.field_2759 + 1];
    method_5211(var1, var2, var3, var4);
};

// 855 obf: bootstrap.bcu.c
method_5211 = (arg0: string, arg1: string, arg2: number, arg3: number): void => {
    if (arg1 === undefined) {
        arg1 = '';
    }
    if (arg1.length > 80) {
        arg1 = arg1.substring(0, 80);
    }
    const var1 = field_6554.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1511);
    var2.packet.method_179(
        (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg0) +
            2 +
            (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg1)
    );
    var2.packet.method_643(arg0);
    var2.packet.method_179(arg2 - 1);
    var2.packet.method_179(arg3);
    var2.packet.method_643(arg1);
    var1.method_1156(var2);
};

// 855 obf: bootstrap.bcu.e
// 855 obf: bootstrap.bcu
export class Chat_ {
    private constructor() {}

    // 855 obf: bootstrap.bcu._bg
    // 855 obf: bootstrap.bcu.a
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };

        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => { method_1339: (arg0: unknown) => unknown } } | UserDetails;
        // 855 obf: bootstrap._clw
        field_3325: {
            addGameMessage: (arg0: unknown) => void;
            addChat: (arg0: number, arg1: number, arg2: string, arg3: string, arg4: string, arg5: unknown) => void;
            getPublicChatFilter: () => number;
            method_2431: () => number;
            method_2430: (arg0: number) => void;
            method_2432: (arg0: number) => void;
            method_2435: (
                arg0: number,
                arg1: number
            ) => {
                getID: () => number;
                method_2420: () => number;
                getFlags: () => number;
                method_2421: () => string | undefined;
                method_2422: () => string | undefined;
                method_2423: () => string | undefined;
                method_2424: () => string | undefined;
                method_2425: () => number;
                method_2426: () => string | undefined;
                method_2427: () => unknown;
            };
            getMessage: (arg0: number) => {
                method_1145: () => number;
                method_2420: () => number;
                getFlags: () => number;
                method_2421: () => string | undefined;
                method_2422: () => string | undefined;
                method_2423: () => string | undefined;
                method_2424: () => string | undefined;
                method_2425: () => number;
                method_2426: () => string | undefined;
                method_2427: () => unknown;
            };
            method_2434: (arg0: number) => number;
            method_2437: (arg0: number) => number;
            method_2436: (arg0: number) => number;
        };
        // 855 obf: bootstrap._cny
        field_1578: typeof RS2ClientConsole;
        // 855 obf: bootstrap._cmj
        field_2749: typeof RelationshipManager;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
        // 855 obf: bootstrap._cow
        field_3646: typeof class_85;

        // 855 obf: bootstrap._ckj
        method_2481: () => { method_2484: () => boolean };
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_3572: () => number }
                | { method_3808: (arg0: number) => number }
                | { method_3809: (arg0: number) => number }
                | { method_3810: () => unknown }
                | { method_3608: (arg0: unknown) => unknown }
                | { method_3811: () => unknown }
                | { method_3812: (arg0: unknown) => unknown }
                | { method_3813: (arg0: unknown) => unknown }
                | { method_3814: () => unknown }
                | { method_3815: (arg0: unknown) => unknown }
                | { method_3574: (arg0: number) => number }
                | { method_3575: () => unknown }
                | { method_3570: (arg0: number) => { id: unknown } }
                | { method_3572: () => unknown }
                | { method_3570: (arg0: number) => { id: unknown }; method_3573: (arg0: number, arg1: number) => number }
                | { method_3577: () => unknown };
            method_3816: () => { method_3817: () => unknown };
        };
        // 855 obf: bootstrap._bwg
        field_3931: typeof QuickChatManager;
    }): void {
        field_6554 = arg0;
        field_6555 = field_6554.clientParameters.field_1633.value.id;
    }

    // 855 obf: bootstrap.bcu._uld
    static readonly method_3822: (arg0: number) => void = method_5207;

    // 855 obf: bootstrap.bcu._ulf
    static readonly method_3823: (arg0: string) => void = method_5208;

    // 855 obf: bootstrap.bcu._ull
    static readonly method_3824: (arg0: string, arg1: string) => void = method_5210;

    // 855 obf: bootstrap.bcu._uln
    static readonly method_3825: (arg0: string, arg1: string, arg2: number, arg3: number) => void = method_5211;
}

// 855 obf: bootstrap.cbk._rsf._bbz
ClientScriptOpCode._activechatphrase_prepare.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ulp
        activeChatPhrase: unknown;
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.activeChatPhrase = (class_103 as ((arg0: unknown) => ReturnType<NonNullable<typeof class_103>>) & typeof class_103)({
        field_3643: var1,
        field_3644: var2,
        field_3645: new Array<unknown>((var2 as typeof var2 & { method_3572: () => unknown }).method_3572())
    });
};

// 855 obf: bootstrap.cbk._rsi._bbz
ClientScriptOpCode._activechatphrase_sendprivate.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ulp
        activeChatPhrase: {
            method_3608: () => number;
            method_3609: () => {
                method_3578: (arg0: Packet, arg1: unknown) => void;
            };
            method_3610: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_6554.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1501);
    var3.packet.method_179(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_643(var1);
    var3.packet.method_178(arg0.activeChatPhrase.method_3608());
    arg0.activeChatPhrase.method_3609().method_3578(var3.packet, arg0.activeChatPhrase.method_3610());
    var3.packet.method_645(var3.packet.getPos() - var4);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rsh._bbz
ClientScriptOpCode._activechatphrase_send.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ulp
        activeChatPhrase: {
            method_3608: () => number;
            method_3609: () => {
                method_3578: (arg0: Packet, arg1: unknown) => void;
            };
            method_3610: () => unknown;
        };
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1579.method_1256();
    const var3 = var2.method_1157(ClientProt.field_1502);
    var3.packet.method_179(0);
    const var4 = var3.packet.getPos();
    var3.packet.method_179(var1);
    var3.packet.method_178(arg0.activeChatPhrase.method_3608());
    arg0.activeChatPhrase.method_3609().method_3578(var3.packet, arg0.activeChatPhrase.method_3610());
    var3.packet.method_645(var3.packet.getPos() - var4);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rsk._bbz
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ulp
        activeChatPhrase: { method_3611: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.activeChatPhrase.method_3611(var1, var2);
};

// 855 obf: bootstrap.cbk._rsm._bbz
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ulp
        activeChatPhrase: { method_3611: (arg0: number, arg1: number) => void };
    }
): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.activeChatPhrase.method_3611(var1, var2);
};

// 855 obf: bootstrap.cbk._sws._bbz
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var2 === -1) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
        if (var3 === null) {
            arg0.field_2759 += 2;
            return true;
        }
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3808: (arg0: number) => number }).method_3808(var2);
    }
};

// 855 obf: bootstrap.cbk._swr._bbz
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var2 === -1) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
        if (var3 === null) {
            arg0.field_2759 += 2;
            return true;
        }
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3809: (arg0: number) => number }).method_3809(var2);
    }
};

// 855 obf: bootstrap.cbk._swa._bbz
ClientScriptOpCode._chatcat_getdesc.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { method_3810: () => string }).method_3810() as string;
};

// 855 obf: bootstrap.cbk._swh._bbz
ClientScriptOpCode._chatcat_getphrase.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3608: (arg0: number) => number }).method_3608(var2);
};

// 855 obf: bootstrap.cbk._swf._bbz
ClientScriptOpCode._chatcat_getphrasecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3811: () => number }).method_3811() as number;
};

// 855 obf: bootstrap.cbk._swp._bbz
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3812: (arg0: number) => number }).method_3812(var2);
};

// 855 obf: bootstrap.cbk._swe._bbz
ClientScriptOpCode._chatcat_getsubcat.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3813: (arg0: number) => number }).method_3813(var2);
};

// 855 obf: bootstrap.cbk._swc._bbz
ClientScriptOpCode._chatcat_getsubcatcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3814: () => number }).method_3814() as number;
};

// 855 obf: bootstrap.cbk._swo._bbz
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_348.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3815: (arg0: number) => number }).method_3815(var2);
};

// 855 obf: bootstrap.cbk._swy._bbz
ClientScriptOpCode._chatphrase_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759] === 1;
    if (!field_6554.field_1634.method_3816().method_3817()) {
        arg0.field_2759++;
        arg0.field_2761++;
        return true;
    }
    field_6554.field_3931.method_3818(var1, var2);
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3931.method_3819();
};

// 855 obf: bootstrap.cbk._swz._bbz
ClientScriptOpCode._chatphrase_findnext.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6554.field_3931.method_3820();
};

// 855 obf: bootstrap.cbk._rso._bbz
ClientScriptOpCode._chatphrase_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6554.field_3931.method_3821();
};

// 855 obf: bootstrap.cbk._swm._bbz
ClientScriptOpCode._chatphrase_getautoresponse.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3574: (arg0: number) => number }).method_3574(var2);
    if (var4 < 0) {
        throw new Error('1587 ');
    }
    arg0.field_2758[arg0.field_2759++] = var4;
};

// 855 obf: bootstrap.cbk._swl._bbz
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3575: () => number }).method_3575() as number;
};

// 855 obf: bootstrap.cbk._swu._bbz
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3570: (arg0: number) => unknown }).method_3570(var2);
    if (var4 === undefined) {
        throw new Error('1588 ');
    }
    arg0.field_2758[arg0.field_2759++] = (var4 as typeof var4 & { id: number }).id;
};

// 855 obf: bootstrap.cbk._swt._bbz
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3572: () => number }).method_3572() as number;
};

// 855 obf: bootstrap.cbk._sww._bbz
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    const var5 = (var4 as typeof var4 & { method_3570: (arg0: number) => unknown }).method_3570(var2);
    if (var5 === undefined) {
        throw new Error('1589 ');
    }
    if ((var5 as typeof var5 & { id: number }).id !== 0) {
        throw new Error('1590 ' + (var5 as typeof var5 & { id: string }).id);
    }
    arg0.field_2758[arg0.field_2759++] = (var4 as typeof var4 & { method_3573: (arg0: number, arg1: number) => number }).method_3573(
        var2,
        var3
    );
};

// 855 obf: bootstrap.cbk._swj._bbz
ClientScriptOpCode._chatphrase_gettext.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6554.field_1634.method_1317(Js5ConfigGroup_.field_347.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { method_3577: () => string }).method_3577() as string;
};

// 855 obf: bootstrap.cbk._tqx._bbz
ClientScriptOpCode._emoji_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
};

// 855 obf: bootstrap.cbk._tqz._bbz
ClientScriptOpCode._emoji_remove.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._trb._bbz
ClientScriptOpCode._emoji_removeall.execute = (arg0?: ClientScriptState): void => {};

// 855 obf: bootstrap.cbk._trd._bbz
ClientScriptOpCode._emoji_substitute.execute = (arg0?: ClientScriptState): void => {};

// 855 obf: bootstrap.cbk._tre._bbz
ClientScriptOpCode._emoji_enable_auto_chatline.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};
