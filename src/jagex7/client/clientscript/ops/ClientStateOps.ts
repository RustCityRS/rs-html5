// 858 bootstrap.du (module 544)
import { AngleUtils } from '../../../math/AngleUtils';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
export const ClientStateOps = {} as { init: typeof e };
let client;
let b;
let d;
const e = function (h, i, g) {
    client = h;
    b = i;
    d = g;
};
ClientStateOps.init = e;
ClientScriptOpCode._clientclock.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.getGameCycle();
};
ClientScriptOpCode._map_lang.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.LANG.value.id;
};
ClientScriptOpCode._map_world.execute = function (state) {
    state.intStack[state.intStackPointer++] = d.member7110().getWorldID();
};
ClientScriptOpCode._map_isowner.execute = function (state) {
    const g = state.objectStack[--state.objectStackPointer];
    const i = client.clientParameters.OWNER.value;
    if (i !== undefined && i === g) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._frombilling.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.FROM_BILLING.value ? 1 : 0;
};
ClientScriptOpCode._userflowflags.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.USERFLOW_MSB.value;
    state.intStack[state.intStackPointer++] = client.clientParameters.USERFLOW_LSB.value;
};
ClientScriptOpCode._automatedtestflags.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.AUTOMATEDTEST_MSB.value;
    state.intStack[state.intStackPointer++] = client.clientParameters.AUTOMATEDTEST_LSB.value;
};
ClientScriptOpCode._reboottimer.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.getServerDetails().getRebootTimer();
};
ClientScriptOpCode._playercountry.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.COUNTRY.value;
};
ClientScriptOpCode._map_members.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.getServerDetails().isMapMembers() ? 1 : 0;
};
ClientScriptOpCode._map_quickchat.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.getServerDetails().isMapQuickchat() ? 1 : 0;
};
ClientScriptOpCode._map_preload.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    if (g !== -1) {
        const coordGrid = new CoordGrid(g);
        client.mainLogicManager.member8670(coordGrid);
    }
};
ClientScriptOpCode._map_loadedpercent.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8671();
};
ClientScriptOpCode._shader_preload_allow.execute = function (state) {
    const h = state.intStack[--state.intStackPointer] === 1;
    ShaderManager.member470(h);
};
ClientScriptOpCode._shader_preload_percent.execute = function (state) {
    state.intStack[state.intStackPointer++] = ShaderManager.getWarmupPercent();
};
ClientScriptOpCode._shader_preload_throttle.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    ShaderManager.member471(h * 10);
};
ClientScriptOpCode._playermember.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.isPlayerMember() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_quickchat.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.member8058() && !userDetails.member8064()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_membership.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = Math.floor(userDetails.getSubscriptionExpiry() / 60000);
        state.intStack[state.intStackPointer++] = Math.floor(
            (userDetails.getSubscriptionExpiry() - Date.now() - client.getUserDetails().member8102()) / 60000
        );
        state.intStack[state.intStackPointer++] = userDetails.getActiveSubscription() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyRecoveryDay();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyUnreadMessages();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyLastLoginDay();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = function (state) {
    const userDetails = client.getUserDetails();
    let g = '';
    if (userDetails !== undefined) {
        const j = userDetails.member8094();
        if (j !== -1) {
            g = StringTools.member3701(j);
        }
    }
    state.objectStack[state.objectStackPointer++] = g;
};
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8072();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8080();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyGraceExpiry();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8062() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_dob.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8060() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_membersstats.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8098();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_playage.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8096();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8084();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8086();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._chat_playername_unfiltered.execute = function (state) {
    const userDetails = client.getUserDetails();
    let displayName = undefined;
    if (userDetails !== undefined) {
        displayName = client.getUserDetails().getDisplayName();
    }
    if (displayName === undefined) {
        displayName = '';
    }
    state.objectStack[state.objectStackPointer++] = displayName;
};
ClientScriptOpCode._runenergy_visible.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member8673();
};
ClientScriptOpCode._runweight_visible.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member8674();
};
ClientScriptOpCode._comlevel_active.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.getUserDetails().getPlayer().member7899();
};
ClientScriptOpCode._gender.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        if (player !== undefined) {
            const j = player.member7019();
            if (j !== null) {
                var g = j.member7800(g);
                state.intStack[state.intStackPointer++] = g;
                return;
            }
        } else {
            state.intStack[state.intStackPointer++] = userDetails.getGender();
            return;
        }
    }
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._staffmodlevel.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member7909();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playermod.execute = function (state) {
    const userDetails = client.getUserDetails();
    const i = 0;
    if (userDetails !== undefined && userDetails.member8057()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playermodlevel.execute = function (state) {
    const userDetails = client.getUserDetails();
    const i = 0;
    if (userDetails !== undefined && userDetails.member8057()) {
        state.intStack[state.intStackPointer++] = userDetails.member8055();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._baseidkit.execute = function (state) {
    state.intStackPointer -= 2;
    const m = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const userDetails = client.getUserDetails();
    if (userDetails === undefined) {
        return;
    }
    const player = userDetails.getPlayer();
    const k = player === undefined ? null : player.member7019();
    if (k === null) {
        return;
    }
    for (var g = 0; g < IDKType.member7547.length; g++) {
        if (IDKType.member7547[g] === m) {
            k.member7796(g, h);
            return;
        }
    }
    for (var g = 0; g < IDKType.member7548.length; g++) {
        if (IDKType.member7548[g] === m) {
            k.member7796(g, h);
            return;
        }
    }
};
ClientScriptOpCode._basecolour.execute = function (state) {
    state.intStackPointer -= 2;
    const j = state.intStack[state.intStackPointer];
    const k = state.intStack[state.intStackPointer + 1];
    const userDetails = client.getUserDetails();
    if (userDetails === undefined) {
        return;
    }
    const player = userDetails.getPlayer();
    const i = player === undefined ? null : player.member7019();
    if (i === null) {
        return;
    }
    i.member7797(j, k);
};
ClientScriptOpCode._basematerial.execute = function (state) {
    state.intStackPointer -= 2;
    const k = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const userDetails = client.getUserDetails();
    if (userDetails === undefined) {
        return;
    }
    const player = userDetails.getPlayer();
    const j = player === undefined ? null : player.member7019();
    if (j === null) {
        return;
    }
    j.member7798(k, i);
};
ClientScriptOpCode._setgender.execute = function (state) {
    let g = state.intStack[--state.intStackPointer];
    g = g === 1 ? 1 : 0;
    const userDetails = client.getUserDetails();
    if (userDetails === undefined) {
        return;
    }
    const player = userDetails.getPlayer();
    const j = player === undefined ? null : player.member7019();
    if (j === null) {
        return;
    }
    j.member7799(g);
};
ClientScriptOpCode._setobj.execute = function (state) {
    state.intStackPointer -= 2;
    const j = state.intStack[state.intStackPointer];
    const k = state.intStack[state.intStackPointer + 1];
    const userDetails = client.getUserDetails();
    if (userDetails === undefined) {
        return;
    }
    const player = userDetails.getPlayer();
    const i = player === undefined ? null : player.member7019();
    if (i === null) {
        return;
    }
    i.member7801(j, k);
};
ClientScriptOpCode._facing_fine.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(userDetails.getPlayer().member7575());
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._get_selfyangle.execute = function (state) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(userDetails.getPlayer().member7575() >> AngleUtils.member4430);
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playerdemo.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._map_build_complete.execute = function (state) {
    const activeWorld = client.sceneManager.getActiveWorld();
    if (activeWorld !== null) {
        state.intStack[state.intStackPointer++] = activeWorld.member8228() ? 1 : 0;
        return;
    }
    state.intStack[state.intStackPointer++] = 0;
};
