import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bhb.a
let field_5771: {
    // 822 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
};
// 822 obf: bootstrap.bhb.c
let field_5772: typeof ClanManager;

// 822 obf: bootstrap.bhb.b
// 822 obf: bootstrap.bhb
export class Clans {
    private constructor() {}

    // 822 obf: bootstrap.bhb._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 822 obf: bootstrap._bwx
            field_1612: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_5771 = arg0;
        field_5772 = arg1;
    }
}

// 822 obf: bootstrap.wt._sfc._bcg
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._bdh
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_5772.method_2187();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sfb._bcg
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._bdh
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_5772.method_2188();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sfe._bcg
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._bdh
        activeClanChannel: { method_28: () => string };
    }
): void => {
    arg0.field_2681[arg0.field_2682++] = arg0.activeClanChannel.method_28();
};

// 822 obf: bootstrap.wt._sff._bcg
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: { method_2183: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2183();
};

// 822 obf: bootstrap.wt._sfh._bcg
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: { method_2184: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2184();
};

// 822 obf: bootstrap.wt._sfp._bcg
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2679[arg0.field_2680 - 1] = arg0.activeClanChannel.method_2189(arg0.field_2679[arg0.field_2680 - 1]);
};

// 822 obf: bootstrap.wt._sfj._bcg
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: { method_2185: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2185();
};

// 822 obf: bootstrap.wt._sfk._bcg
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = arg0.activeClanChannel.method_2190(var1).getDisplayName();
};

// 822 obf: bootstrap.wt._sfl._bcg
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2190(var1).method_2191() as number;
};

// 822 obf: bootstrap.wt._sfo._bcg
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2192(arg0.field_2681[--arg0.field_2682]);
};

// 822 obf: bootstrap.wt._sfm._bcg
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanChannel.method_2190(var1).getWorldID();
};

// 822 obf: bootstrap.wt._rhz._bcg
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._bdh
        activeClanChannel: unknown;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_5772.method_2193(arg0.activeClanChannel === field_5771.affinedClanChannel, var1);
};

// 822 obf: bootstrap.wt._sea._bcg
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ub
        activeClanSettings: unknown;
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_5772.method_2194();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_1555.serialID] = arg0.activeClanSettings;
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sdz._bcg
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ub
        activeClanSettings: unknown;
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_5772.method_2195();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_1555.serialID] = arg0.activeClanSettings;
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sej._bcg
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2196();
};

// 822 obf: bootstrap.wt._sel._bcg
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = arg0.activeClanSettings.method_2197(var1) as string;
};

// 822 obf: bootstrap.wt._ses._bcg
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2198(var1, var2, var3);
};

// 822 obf: bootstrap.wt._sfa._bcg
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2199(var1);
};

// 822 obf: bootstrap.wt._sen._bcg
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2200(var1);
};

// 822 obf: bootstrap.wt._seo._bcg
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2201(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._sex._bcg
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2202(arg0.field_2681[--arg0.field_2682]);
};

// 822 obf: bootstrap.wt._sec._bcg
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ub
        activeClanSettings: { method_2186: () => unknown };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2186() ? 1 : 0;
};

// 822 obf: bootstrap.wt._sep._bcg
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2203();
};

// 822 obf: bootstrap.wt._ser._bcg
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = arg0.activeClanSettings.method_2204(var1) as string;
};

// 822 obf: bootstrap.wt._seb._bcg
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ub
        activeClanSettings: { method_28: () => string };
    }
): void => {
    arg0.field_2681[arg0.field_2682++] = arg0.activeClanSettings.method_28();
};

// 822 obf: bootstrap.wt._sei._bcg
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2205() as number;
};

// 822 obf: bootstrap.wt._seu._bcg
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2206();
};

// 822 obf: bootstrap.wt._seg._bcg
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: { method_2183: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2183();
};

// 822 obf: bootstrap.wt._seh._bcg
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2207() as number;
};

// 822 obf: bootstrap.wt._see._bcg
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: { method_2184: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2184();
};

// 822 obf: bootstrap.wt._sew._bcg
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.activeClanSettings.method_2208();
};

// 822 obf: bootstrap.wt._sez._bcg
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ub
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2679[arg0.field_2680 - 1] = arg0.activeClanSettings.method_2209(arg0.field_2679[arg0.field_2680 - 1]);
};

// 822 obf: bootstrap.wt._rhv._bcg
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_5772.method_2210(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._rhx._bcg
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    field_5772.method_2211(var1, var2);
};

// 822 obf: bootstrap.wt._sjl._bcg
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = (
            StringTools.method_1438.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_1438.toString
        )(var1).toUpperCase();
    }
};

// 822 obf: bootstrap.wt._sfr._bcg
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_5771.field_1612.method_2212() !== undefined ? 1 : 0;
};
