import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { GameStateManager } from '../../GameStateManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 858 obf: bootstrap.du.a
let field_4244: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        LANG: { value: { id: number } };
        OWNER: { value: string };
        FROM_BILLING: { value: unknown };
        USERFLOW_MSB: { value: number };
        USERFLOW_LSB: { value: number };
        AUTOMATEDTEST_MSB: { value: number };
        AUTOMATEDTEST_LSB: { value: number };
        COUNTRY: { value: number };
    };

    // 858 obf: bootstrap._clu
    method_2186: () => { getRebootTimer: () => number } | { isMapMembers: () => unknown } | { isMapQuickchat: () => unknown };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;

    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap._bxu
    field_1434: { getPlayerStats: () => { getRunEnergy: () => number } | { getRunWeight: () => number } };
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { method_2039: () => unknown } };
};
// 858 obf: bootstrap.du.b
let field_4245: typeof GameStateManager;
// 858 obf: bootstrap.du.d
let field_4246: {
    // 858 obf: bootstrap._myq
    method_1645: () => { getWorldID: () => number };
};

// 858 obf: bootstrap.du.c
// 858 obf: bootstrap.du
export class ClientStateOps {
    private constructor() {}

    // 858 obf: bootstrap.du._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap.clientParameters
            clientParameters: {
                LANG: { value: { id: number } };
                OWNER: { value: string };
                FROM_BILLING: { value: unknown };
                USERFLOW_MSB: { value: number };
                USERFLOW_LSB: { value: number };
                AUTOMATEDTEST_MSB: { value: number };
                AUTOMATEDTEST_LSB: { value: number };
                COUNTRY: { value: number };
            };

            // 858 obf: bootstrap._clu
            method_2186: () => { getRebootTimer: () => number } | { isMapMembers: () => unknown } | { isMapQuickchat: () => unknown };
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;

            // 858 obf: bootstrap._cll
            getUserDetails: () => unknown;
            // 858 obf: bootstrap._bxu
            field_1434: { getPlayerStats: () => { getRunEnergy: () => number } | { getRunWeight: () => number } };
            // 858 obf: bootstrap._cmi
            sceneManager: { getActiveWorld: () => { method_2039: () => unknown } };
        },
        arg1: typeof GameStateManager,
        arg2: {
            // 858 obf: bootstrap._myq
            method_1645: () => { getWorldID: () => number };
        }
    ): void {
        field_4244 = arg0;
        field_4245 = arg1;
        field_4246 = arg2;
    }
}

// 858 obf: bootstrap.bli._sgm._bcc
ClientScriptOpCode._clientclock.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4245.method_1634();
};

// 858 obf: bootstrap.bli._sji._bcc
ClientScriptOpCode._map_lang.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.LANG.value.id;
};

// 858 obf: bootstrap.bli._sio._bcc
ClientScriptOpCode._map_world.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4246.method_1645().getWorldID();
};

// 858 obf: bootstrap.bli._skf._bcc
ClientScriptOpCode._map_isowner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4244.clientParameters.OWNER.value;
    if (var2 !== undefined && var2 === var1) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sjp._bcc
ClientScriptOpCode._frombilling.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.FROM_BILLING.value ? 1 : 0;
};

// 858 obf: bootstrap.bli._taj._bcc
ClientScriptOpCode._userflowflags.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.USERFLOW_MSB.value;
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.USERFLOW_LSB.value;
};

// 858 obf: bootstrap.bli._tal._bcc
ClientScriptOpCode._automatedtestflags.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.AUTOMATEDTEST_MSB.value;
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.AUTOMATEDTEST_LSB.value;
};

// 858 obf: bootstrap.bli._sim._bcc
ClientScriptOpCode._reboottimer.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4244.method_2186() as (
            { getRebootTimer: () => number } | { isMapMembers: () => unknown } | { isMapQuickchat: () => unknown }
        ) & {
            getRebootTimer: () => number;
        }
    ).getRebootTimer();
};

// 858 obf: bootstrap.bli._smq._bcc
ClientScriptOpCode._playercountry.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.clientParameters.COUNTRY.value;
};

// 858 obf: bootstrap.bli._shz._bcc
ClientScriptOpCode._map_members.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4244.method_2186() as (
            { getRebootTimer: () => number } | { isMapMembers: () => unknown } | { isMapQuickchat: () => unknown }
        ) & {
            isMapMembers: () => unknown;
        }
    ).isMapMembers()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._sjc._bcc
ClientScriptOpCode._map_quickchat.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4244.method_2186() as (
            { getRebootTimer: () => number } | { isMapMembers: () => unknown } | { isMapQuickchat: () => unknown }
        ) & {
            isMapQuickchat: () => unknown;
        }
    ).isMapQuickchat()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._sib._bcc
ClientScriptOpCode._map_preload.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    {
        if (var1 !== -1) {
            const var2 = new CoordGrid(var1);
            field_4244.mainLogicManager.method_2187(var2);
        }
    }
};

// 858 obf: bootstrap.bli._sid._bcc
ClientScriptOpCode._map_loadedpercent.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4244.mainLogicManager.method_2188();
};
{
    ClientScriptOpCode._shader_preload_allow.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.intStack[--arg0.intStackPointer] === 1;
        ShaderManager.method_186(var1);
    };

    ClientScriptOpCode._shader_preload_percent.execute = (arg0: ClientScriptState): void => {
        arg0.intStack[arg0.intStackPointer++] = ShaderManager.method_189();
    };

    ClientScriptOpCode._shader_preload_throttle.execute = (arg0: ClientScriptState): void => {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        ShaderManager.method_187(var1 * 10);
    };
}

// 858 obf: bootstrap.bli._siw._bcc
ClientScriptOpCode._playermember.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { isPlayerMember: () => unknown }).isPlayerMember() ? 1 : 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfh._bcc
ClientScriptOpCode._userdetail_quickchat.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1979: () => unknown }).method_1979() && !(var1 as typeof var1 & { method_1983: () => unknown }).method_1983()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfi._bcc
ClientScriptOpCode._userdetail_lobby_membership.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = Math.floor(
            (var1 as typeof var1 & { getSubscriptionExpiry: () => number }).getSubscriptionExpiry() / 6e4
        );
        arg0.intStack[arg0.intStackPointer++] = Math.floor(
            ((var1 as typeof var1 & { getSubscriptionExpiry: () => number }).getSubscriptionExpiry() -
                Date.now() -
                (field_4244.getUserDetails() as { method_1997: () => number }).method_1997()) /
                6e4
        );
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getActiveSubscription: () => unknown }).getActiveSubscription()
            ? 1
            : 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfk._bcc
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getLobbyRecoveryDay: () => number }).getLobbyRecoveryDay();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfm._bcc
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getLobbyUnreadMessages: () => number }).getLobbyUnreadMessages();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfo._bcc
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getLobbyLastLoginDay: () => number }).getLobbyLastLoginDay();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfq._bcc
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    let var2 = '';
    if (var1 !== undefined) {
        const var3 = (var1 as typeof var1 & { method_1992: () => number }).method_1992();
        if (var3 !== -1) {
            var2 = StringTools.method_957(var3);
        }
    }
    arg0.objectStack[arg0.objectStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._tfs._bcc
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1985: () => number }).method_1985();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfu._bcc
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1986: () => number }).method_1986();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfv._bcc
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getLobbyGraceExpiry: () => number }).getLobbyGraceExpiry();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfw._bcc
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1981: () => unknown }).method_1981() ? 1 : 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfx._bcc
ClientScriptOpCode._userdetail_dob.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1980: () => unknown }).method_1980() ? 1 : 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tfz._bcc
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1995: () => number }).method_1995();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tga._bcc
ClientScriptOpCode._userdetail_lobby_playage.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1993: () => number }).method_1993();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tgc._bcc
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1987: () => number }).method_1987();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._tgd._bcc
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1988: () => number }).method_1988();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._svd._bcc
ClientScriptOpCode._chat_playername_unfiltered.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    let var2: string | undefined = undefined;
    if (var1 !== undefined) {
        var2 = (field_4244.getUserDetails() as { getDisplayName: () => string | undefined }).getDisplayName();
    }
    if (var2 === undefined) {
        var2 = '';
    }
    arg0.objectStack[arg0.objectStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._siq._bcc
ClientScriptOpCode._runenergy_visible.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4244.field_1434.getPlayerStats() as ({ getRunEnergy: () => number } | { getRunWeight: () => number }) & {
            getRunEnergy: () => number;
        }
    ).getRunEnergy();
};

// 858 obf: bootstrap.bli._sir._bcc
ClientScriptOpCode._runweight_visible.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4244.field_1434.getPlayerStats() as ({ getRunEnergy: () => number } | { getRunWeight: () => number }) & {
            getRunWeight: () => number;
        }
    ).getRunWeight();
};

// 858 obf: bootstrap.bli._siy._bcc
ClientScriptOpCode._comlevel_active.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4244.getUserDetails() as { getPlayer: () => { method_1958: () => number } })
        .getPlayer()
        .method_1958();
};

// 858 obf: bootstrap.bli._sja._bcc
ClientScriptOpCode._gender.execute = (arg0: ClientScriptState) => {
    let var1: unknown;

    const var2 = field_4244.getUserDetails();
    if (var2 !== undefined) {
        const var3 = (var2 as typeof var2 & { getPlayer: () => unknown }).getPlayer();
        if (var3 !== undefined) {
            const var4 = (var3 as typeof var3 & { method_1633: () => unknown }).method_1633();
            if (var4 !== null) {
                var1 = (var4 as typeof var4 & { method_1950: (arg0: unknown) => unknown }).method_1950(var1);
                arg0.intStack[arg0.intStackPointer++] = var1 as number;
                return;
            }
        } else {
            arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getGender: () => number }).getGender();
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._sil._bcc
ClientScriptOpCode._staffmodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1970: () => number }).method_1970();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sit._bcc
ClientScriptOpCode._playermod.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_1978: () => unknown }).method_1978()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._siu._bcc
ClientScriptOpCode._playermodlevel.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    const var2 = 0;
    if (var1 !== undefined && (var1 as typeof var1 & { method_1978: () => unknown }).method_1978()) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { method_1977: () => number }).method_1977();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};
{
    ClientScriptOpCode._baseidkit.execute = (arg0: ClientScriptState) => {
        arg0.intStackPointer -= 2;
        const var1 = arg0.intStack[arg0.intStackPointer];
        const var2 = arg0.intStack[arg0.intStackPointer + 1];
        const var3 = field_4244.getUserDetails();
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { getPlayer: () => unknown }).getPlayer();
        const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1633: () => unknown }).method_1633();
        if (var5 === null) {
            return;
        }
        for (let var6 = 0; var6 < IDKType.field_1670.length; var6++) {
            if (IDKType.field_1670[var6] === var1) {
                (var5 as typeof var5 & { method_1946: (arg0: number, arg1: number) => void }).method_1946(var6, var2);
                return;
            }
        }
        for (let var7 = 0; var7 < IDKType.field_1671.length; var7++) {
            if (IDKType.field_1671[var7] === var1) {
                (var5 as typeof var5 & { method_1946: (arg0: number, arg1: number) => void }).method_1946(var7, var2);
                return;
            }
        }
    };
}

// 858 obf: bootstrap.bli._qyr._bcc
ClientScriptOpCode._basecolour.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4244.getUserDetails();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { getPlayer: () => unknown }).getPlayer();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1633: () => unknown }).method_1633();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1947: (arg0: number, arg1: number) => void }).method_1947(var1, var2);
};

// 858 obf: bootstrap.bli._qys._bcc
ClientScriptOpCode._basematerial.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4244.getUserDetails();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { getPlayer: () => unknown }).getPlayer();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1633: () => unknown }).method_1633();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1948: (arg0: number, arg1: number) => void }).method_1948(var1, var2);
};

// 858 obf: bootstrap.bli._qyt._bcc
ClientScriptOpCode._setgender.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.intStack[--arg0.intStackPointer];
    var1 = var1 === 1 ? 1 : 0;
    const var2 = field_4244.getUserDetails();
    if (var2 === undefined) {
        return;
    }
    const var3 = (var2 as typeof var2 & { getPlayer: () => unknown }).getPlayer();
    const var4 = var3 === undefined ? null : (var3 as typeof var3 & { method_1633: () => unknown }).method_1633();
    if (var4 === null) {
        return;
    }
    (var4 as typeof var4 & { method_1949: (arg0: number) => void }).method_1949(var1);
};

// 858 obf: bootstrap.bli._qyv._bcc
ClientScriptOpCode._setobj.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4244.getUserDetails();
    if (var3 === undefined) {
        return;
    }
    const var4 = (var3 as typeof var3 & { getPlayer: () => unknown }).getPlayer();
    const var5 = var4 === undefined ? null : (var4 as typeof var4 & { method_1633: () => unknown }).method_1633();
    if (var5 === null) {
        return;
    }
    (var5 as typeof var5 & { method_1951: (arg0: number, arg1: number) => void }).method_1951(var1, var2);
};

// 858 obf: bootstrap.bli._shf._bcc
ClientScriptOpCode._facing_fine.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = AngleConversion.method_1386(
            (var1 as typeof var1 & { getPlayer: () => { method_1822: () => number } }).getPlayer().method_1822()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._skd._bcc
ClientScriptOpCode._get_selfyangle.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4244.getUserDetails();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = AngleConversion.method_1386(
            (var1 as typeof var1 & { getPlayer: () => { method_1822: () => number } }).getPlayer().method_1822() >> AngleUtils_.field_1320
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sjn._bcc
ClientScriptOpCode._playerdemo.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tkz._bcc
ClientScriptOpCode._map_build_complete.execute = (arg0: ClientScriptState) => {
    const var1 = field_4244.sceneManager.getActiveWorld();
    if (var1 !== null) {
        arg0.intStack[arg0.intStackPointer++] = var1.method_2039() ? 1 : 0;
        return;
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};
