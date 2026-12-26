import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.ht.a
let field_6439: {
    // 780 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
};
// 780 obf: bootstrap.ht.d
let field_6440: {
    // 780 obf: bootstrap._usg
    method_3413: () => unknown;

    // 780 obf: bootstrap._usi
    method_3414: () => unknown;

    // 780 obf: bootstrap.clanChannelKickUser
    clanChannelKickUser: (arg0: boolean, arg1: number) => void;

    // 780 obf: bootstrap._usd
    method_3781: () => unknown;

    // 780 obf: bootstrap._usf
    method_3782: () => unknown;

    // 780 obf: bootstrap._usk
    method_3783: (arg0: number) => void;
};

// 780 obf: bootstrap.ht.b
// 780 obf: bootstrap.ht
export class Clans {
    private constructor() {}

    // 780 obf: bootstrap.ht._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 780 obf: bootstrap._bwp
            field_1459: typeof GameStateManager;
        },
        arg1: {
            // 780 obf: bootstrap._usg
            method_3413: () => unknown;

            // 780 obf: bootstrap._usi
            method_3414: () => unknown;

            // 780 obf: bootstrap.clanChannelKickUser
            clanChannelKickUser: (arg0: boolean, arg1: number) => void;

            // 780 obf: bootstrap._usd
            method_3781: () => unknown;

            // 780 obf: bootstrap._usf
            method_3782: () => unknown;

            // 780 obf: bootstrap._usk
            method_3783: (arg0: number) => void;
        }
    ): void {
        field_6439 = arg0;
        field_6440 = arg1;
    }
}

// 780 obf: bootstrap.bfm._rmm._bce
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._bdc
        field_3952: unknown;
    }
): void => {
    const var1 = field_6440.method_3413();
    if (var1 !== undefined) {
        arg0.field_3952 = var1;
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rml._bce
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._bdc
        field_3952: unknown;
    }
): void => {
    const var1 = field_6440.method_3414();
    if (var1 !== undefined) {
        arg0.field_3952 = var1;
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rmn._bce
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._bdc
        field_3952: { method_2813: () => string };
    }
): void => {
    arg0.field_2000[arg0.field_2001++] = arg0.field_3952.method_2813();
};

// 780 obf: bootstrap.bfm._rmo._bce
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: { method_2816: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2816();
};

// 780 obf: bootstrap.bfm._rmp._bce
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: { method_2815: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2815();
};

// 780 obf: bootstrap.bfm._rmx._bce
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: ClanChannel;
    }
): void => {
    arg0.field_1998[arg0.field_1999 - 1] = arg0.field_3952.method_2810(arg0.field_1998[arg0.field_1999 - 1]);
};

// 780 obf: bootstrap.bfm._rmq._bce
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: { method_2809: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2809();
};

// 780 obf: bootstrap.bfm._rms._bce
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: { method_2808: (arg0: number) => { getDisplayName: () => string } };
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = arg0.field_3952.method_2808(var1).getDisplayName();
};

// 780 obf: bootstrap.bfm._rmu._bce
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: ClanChannel;
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2808(var1).method_2804();
};

// 780 obf: bootstrap.bfm._rmw._bce
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: { method_2817: (arg0: string) => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2817(arg0.field_2000[--arg0.field_2001]);
};

// 780 obf: bootstrap.bfm._rmv._bce
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: ClanChannel;
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = arg0.field_3952.method_2808(var1).getWorldID();
};

// 780 obf: bootstrap.bfm._qpn._bce
ClientScriptOpCode.field_1893.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._bdc
        field_3952: unknown;
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_6440.clanChannelKickUser(arg0.field_3952 === field_6439.affinedClanChannel, var1);
};

// 780 obf: bootstrap.bfm._rlj._bce
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uf
        field_3951: unknown;
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
    }
): void => {
    const var1 = field_6440.method_3781();
    if (var1 !== undefined) {
        arg0.field_3951 = var1;
        arg0.field_3872[VarDomainType.field_2567.serialID] = arg0.field_3951;
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rli._bce
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uf
        field_3951: unknown;
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
    }
): void => {
    const var1 = field_6440.method_3782();
    if (var1 !== undefined) {
        arg0.field_3951 = var1;
        arg0.field_3872[VarDomainType.field_2567.serialID] = arg0.field_3951;
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rlt._bce
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3606();
};

// 780 obf: bootstrap.bfm._rlv._bce
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: { method_3607: (arg0: number) => string };
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = arg0.field_3951.method_3607(var1);
};

// 780 obf: bootstrap.bfm._rmb._bce
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3610(var1, var2, var3);
};

// 780 obf: bootstrap.bfm._rmj._bce
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3611(var1);
};

// 780 obf: bootstrap.bfm._rlx._bce
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3608(var1);
};

// 780 obf: bootstrap.bfm._rmg._bce
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: { method_3617: (arg0: string) => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3617(arg0.field_2000[--arg0.field_2001]);
};

// 780 obf: bootstrap.bfm._rln._bce
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uf
        field_3951: { method_2814: () => unknown };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_2814() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rly._bce
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3615();
};

// 780 obf: bootstrap.bfm._rma._bce
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: { method_3616: (arg0: number) => string };
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = arg0.field_3951.method_3616(var1);
};

// 780 obf: bootstrap.bfm._rll._bce
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uf
        field_3951: { method_2813: () => string };
    }
): void => {
    arg0.field_2000[arg0.field_2001++] = arg0.field_3951.method_2813();
};

// 780 obf: bootstrap.bfm._rls._bce
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3605() as number;
};

// 780 obf: bootstrap.bfm._rmd._bce
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3613();
};

// 780 obf: bootstrap.bfm._rlp._bce
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: { method_2816: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_2816();
};

// 780 obf: bootstrap.bfm._rlq._bce
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3604() as number;
};

// 780 obf: bootstrap.bfm._rlo._bce
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: { method_2815: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_2815();
};

// 780 obf: bootstrap.bfm._rmf._bce
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3951.method_3614();
};

// 780 obf: bootstrap.bfm._rmh._bce
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._uf
        field_3951: ClanSettings;
    }
): void => {
    arg0.field_1998[arg0.field_1999 - 1] = arg0.field_3951.method_3609(arg0.field_1998[arg0.field_1999 - 1]);
};

// 780 obf: bootstrap.bfm._qpl._bce
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6440.method_3783(arg0.field_1998[--arg0.field_1999]);
};

// 780 obf: bootstrap.bfm._rqk._bce
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2002[--arg0.field_2003];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = (
            StringTools_.method_485.toString as ((arg0: typeof var1) => string) & typeof StringTools_.method_485.toString
        )(var1).toUpperCase();
    }
};

// 780 obf: bootstrap.bfm._rmz._bce
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6439.field_1459.method_3404() !== undefined ? 1 : 0;
};
