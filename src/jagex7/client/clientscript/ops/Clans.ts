import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.ex.b
let field_6611: {
    // 783 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
};
// 783 obf: bootstrap.ex.a
let field_6612: {
    // 783 obf: bootstrap._utm
    method_2943: () => unknown;

    // 783 obf: bootstrap._uto
    method_2944: () => unknown;

    // 783 obf: bootstrap.clanChannelKickUser
    clanChannelKickUser: (arg0: boolean, arg1: number) => void;

    // 783 obf: bootstrap._utj
    method_2941: () => unknown;

    // 783 obf: bootstrap._utl
    method_2942: () => unknown;

    // 783 obf: bootstrap._utq
    method_2945: (arg0: number) => void;

    // 783 obf: bootstrap._utr
    method_2946: (arg0: number, arg1: boolean) => void;
};

// 783 obf: bootstrap.ex.c
// 783 obf: bootstrap.ex
export class Clans {
    private constructor() {}

    // 783 obf: bootstrap.ex._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 783 obf: bootstrap._bwm
            field_1693: typeof GameStateManager;
        },
        arg1: {
            // 783 obf: bootstrap._utm
            method_2943: () => unknown;

            // 783 obf: bootstrap._uto
            method_2944: () => unknown;

            // 783 obf: bootstrap.clanChannelKickUser
            clanChannelKickUser: (arg0: boolean, arg1: number) => void;

            // 783 obf: bootstrap._utj
            method_2941: () => unknown;

            // 783 obf: bootstrap._utl
            method_2942: () => unknown;

            // 783 obf: bootstrap._utq
            method_2945: (arg0: number) => void;

            // 783 obf: bootstrap._utr
            method_2946: (arg0: number, arg1: boolean) => void;
        }
    ): void {
        field_6611 = arg0;
        field_6612 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rmz._bbq
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._bcs
        field_4068: unknown;
    }
): void => {
    const var1 = field_6612.method_2943();
    if (var1 !== undefined) {
        arg0.field_4068 = var1;
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rmy._bbq
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._bcs
        field_4068: unknown;
    }
): void => {
    const var1 = field_6612.method_2944();
    if (var1 !== undefined) {
        arg0.field_4068 = var1;
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rna._bbq
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._bcs
        field_4068: { method_2916: () => string };
    }
): void => {
    arg0.field_824[arg0.field_825++] = arg0.field_4068.method_2916();
};

// 783 obf: bootstrap.bfl._rnc._bbq
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: { method_2921: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2921();
};

// 783 obf: bootstrap.bfl._rne._bbq
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: { method_2920: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2920();
};

// 783 obf: bootstrap.bfl._rnl._bbq
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: ClanChannel;
    }
): void => {
    arg0.field_822[arg0.field_823 - 1] = arg0.field_4068.method_2937(arg0.field_822[arg0.field_823 - 1]);
};

// 783 obf: bootstrap.bfl._rnf._bbq
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: { method_2936: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2936();
};

// 783 obf: bootstrap.bfl._rng._bbq
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: { method_2914: (arg0: number) => { getDisplayName: () => string } };
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = arg0.field_4068.method_2914(var1).getDisplayName();
};

// 783 obf: bootstrap.bfl._rnh._bbq
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: ClanChannel;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2914(var1).method_2908() as number;
};

// 783 obf: bootstrap.bfl._rnk._bbq
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: { method_2938: (arg0: string) => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2938(arg0.field_824[--arg0.field_825]);
};

// 783 obf: bootstrap.bfl._rni._bbq
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: ClanChannel;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = arg0.field_4068.method_2914(var1).getWorldID();
};

// 783 obf: bootstrap.bfl._qpn._bbq
ClientScriptOpCode.field_715.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._bcs
        field_4068: unknown;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6612.clanChannelKickUser(arg0.field_4068 === field_6611.affinedClanChannel, var1);
};

// 783 obf: bootstrap.bfl._rlw._bbq
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ua
        field_4067: unknown;
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
    }
): void => {
    const var1 = field_6612.method_2941();
    if (var1 !== undefined) {
        arg0.field_4067 = var1;
        arg0.field_3972[VarDomainType.field_1819.serialID] = arg0.field_4067;
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rlu._bbq
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ua
        field_4067: unknown;
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
    }
): void => {
    const var1 = field_6612.method_2942();
    if (var1 !== undefined) {
        arg0.field_4067 = var1;
        arg0.field_3972[VarDomainType.field_1819.serialID] = arg0.field_4067;
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rmh._bbq
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2924();
};

// 783 obf: bootstrap.bfl._rmj._bbq
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: { method_2925: (arg0: number) => string };
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = arg0.field_4067.method_2925(var1);
};

// 783 obf: bootstrap.bfl._rmq._bbq
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2928(var1, var2, var3);
};

// 783 obf: bootstrap.bfl._rmx._bbq
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2929(var1);
};

// 783 obf: bootstrap.bfl._rmk._bbq
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2926(var1);
};

// 783 obf: bootstrap.bfl._rmm._bbq
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2930(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rmu._bbq
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: { method_2935: (arg0: string) => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2935(arg0.field_824[--arg0.field_825]);
};

// 783 obf: bootstrap.bfl._rlz._bbq
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ua
        field_4067: { method_2919: () => unknown };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2919() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rmn._bbq
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2933();
};

// 783 obf: bootstrap.bfl._rmp._bbq
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: { method_2934: (arg0: number) => string };
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = arg0.field_4067.method_2934(var1);
};

// 783 obf: bootstrap.bfl._rlx._bbq
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ua
        field_4067: { method_2916: () => string };
    }
): void => {
    arg0.field_824[arg0.field_825++] = arg0.field_4067.method_2916();
};

// 783 obf: bootstrap.bfl._rmg._bbq
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2923() as number;
};

// 783 obf: bootstrap.bfl._rmr._bbq
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2931();
};

// 783 obf: bootstrap.bfl._rmc._bbq
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: { method_2921: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2921();
};

// 783 obf: bootstrap.bfl._rme._bbq
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2922() as number;
};

// 783 obf: bootstrap.bfl._rma._bbq
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: { method_2920: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2920();
};

// 783 obf: bootstrap.bfl._rms._bbq
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_4067.method_2932();
};

// 783 obf: bootstrap.bfl._rmw._bbq
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._ua
        field_4067: ClanSettings;
    }
): void => {
    arg0.field_822[arg0.field_823 - 1] = arg0.field_4067.method_2927(arg0.field_822[arg0.field_823 - 1]);
};

// 783 obf: bootstrap.bfl._qpl._bbq
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6612.method_2945(arg0.field_822[--arg0.field_823]);
};

// 783 obf: bootstrap.bfl._qpm._bbq
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 1;
    field_6612.method_2946(var1, var2);
};

// 783 obf: bootstrap.bfl._rrb._bbq
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_826[--arg0.field_827];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = (
            StringTools.method_421.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_421.toString
        )(var1).toUpperCase();
    }
};

// 783 obf: bootstrap.bfl._rnn._bbq
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6611.field_1693.method_1917() !== undefined ? 1 : 0;
};
