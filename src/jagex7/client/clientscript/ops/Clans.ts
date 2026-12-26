import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.biu.a
let field_6533: {
    // 789 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
};
// 789 obf: bootstrap.biu.d
let field_6534: typeof ClanManager;

// 789 obf: bootstrap.biu.b
// 789 obf: bootstrap.biu
export class Clans {
    private constructor() {}

    // 789 obf: bootstrap.biu._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 789 obf: bootstrap._bxb
            field_1482: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_6533 = arg0;
        field_6534 = arg1;
    }
}

// 789 obf: bootstrap.ww._rvf._bbn
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._bcl
        field_4118: unknown;
    }
): void => {
    const var1 = field_6534.method_2364();
    if (var1 !== undefined) {
        arg0.field_4118 = var1;
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rve._bbn
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._bcl
        field_4118: unknown;
    }
): void => {
    const var1 = field_6534.method_2368();
    if (var1 !== undefined) {
        arg0.field_4118 = var1;
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rvg._bbn
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._bcl
        field_4118: { method_2328: () => string };
    }
): void => {
    arg0.field_2155[arg0.field_2156++] = arg0.field_4118.method_2328();
};

// 789 obf: bootstrap.ww._rvi._bbn
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: { method_2331: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2331();
};

// 789 obf: bootstrap.ww._rvk._bbn
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: { method_2330: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2330();
};

// 789 obf: bootstrap.ww._rvv._bbn
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: ClanChannel;
    }
): void => {
    arg0.field_2153[arg0.field_2154 - 1] = arg0.field_4118.method_2327(arg0.field_2153[arg0.field_2154 - 1]);
};

// 789 obf: bootstrap.ww._rvm._bbn
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: { method_2326: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2326();
};

// 789 obf: bootstrap.ww._rvn._bbn
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = arg0.field_4118.method_2318(var1).getDisplayName();
};

// 789 obf: bootstrap.ww._rvp._bbn
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2318(var1).method_2323() as number;
};

// 789 obf: bootstrap.ww._rvt._bbn
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: ClanChannel;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2332(arg0.field_2155[--arg0.field_2156]);
};

// 789 obf: bootstrap.ww._rvr._bbn
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = arg0.field_4118.method_2318(var1).getWorldID();
};

// 789 obf: bootstrap.ww._qya._bbn
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._bcl
        field_4118: unknown;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6534.method_2370(arg0.field_4118 === field_6533.affinedClanChannel, var1);
};

// 789 obf: bootstrap.ww._rtz._bbn
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ts
        activeClanSettings: unknown;
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6534.method_2362();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_1758.serialID] = arg0.activeClanSettings;
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rty._bbn
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ts
        activeClanSettings: unknown;
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6534.method_2363();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_1758.serialID] = arg0.activeClanSettings;
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rul._bbn
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2337();
};

// 789 obf: bootstrap.ww._run._bbn
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = arg0.activeClanSettings.method_2338(var1) as string;
};

// 789 obf: bootstrap.ww._ruu._bbn
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2341(var1, var2, var3);
};

// 789 obf: bootstrap.ww._rvd._bbn
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2342(var1);
};

// 789 obf: bootstrap.ww._rup._bbn
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2339(var1);
};

// 789 obf: bootstrap.ww._ruq._bbn
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2343(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._ruz._bbn
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2348(arg0.field_2155[--arg0.field_2156]);
};

// 789 obf: bootstrap.ww._rud._bbn
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ts
        activeClanSettings: { method_2329: () => unknown };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2329() ? 1 : 0;
};

// 789 obf: bootstrap.ww._rur._bbn
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2346();
};

// 789 obf: bootstrap.ww._rus._bbn
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = arg0.activeClanSettings.method_2347(var1) as string;
};

// 789 obf: bootstrap.ww._rub._bbn
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ts
        activeClanSettings: { method_2328: () => string };
    }
): void => {
    arg0.field_2155[arg0.field_2156++] = arg0.activeClanSettings.method_2328();
};

// 789 obf: bootstrap.ww._ruj._bbn
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2336() as number;
};

// 789 obf: bootstrap.ww._ruv._bbn
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2344();
};

// 789 obf: bootstrap.ww._rug._bbn
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: { method_2331: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2331();
};

// 789 obf: bootstrap.ww._ruh._bbn
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2335() as number;
};

// 789 obf: bootstrap.ww._ruf._bbn
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: { method_2330: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2330();
};

// 789 obf: bootstrap.ww._rux._bbn
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.activeClanSettings.method_2345();
};

// 789 obf: bootstrap.ww._rvb._bbn
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ts
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2153[arg0.field_2154 - 1] = arg0.activeClanSettings.method_2340(arg0.field_2153[arg0.field_2154 - 1]);
};

// 789 obf: bootstrap.ww._qxw._bbn
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6534.method_2369(arg0.field_2153[--arg0.field_2154]);
};

// 789 obf: bootstrap.ww._qxy._bbn
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    field_6534.method_2371(var1, var2);
};

// 789 obf: bootstrap.ww._rzm._bbn
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = (
            StringTools.method_1147.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_1147.toString
        )(var1).toUpperCase();
    }
};

// 789 obf: bootstrap.ww._rvw._bbn
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6533.field_1482.method_2823() !== undefined ? 1 : 0;
};
