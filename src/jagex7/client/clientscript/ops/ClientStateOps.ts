// 858 bootstrap.du (module 544)
import { client } from '../ScriptContext';
import { AngleUtils } from '../../../math/AngleUtils';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ShaderManager } from '../../../graphics/runetek7/materials/shaders/ShaderManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { IDKType } from '../../../game/runetek5/config/idktype/IDKType';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

ClientScriptOpCode._clientclock.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.gameStateManager.getGameCycle();
};
ClientScriptOpCode._map_lang.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.LANG.value.id;
};
ClientScriptOpCode._map_world.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.worldSwitcher.member7110().getWorldID();
};
ClientScriptOpCode._map_isowner.execute = (state) => {
    const g = state.objectStack[--state.objectStackPointer];
    const i = client.clientParameters.OWNER.value;
    if (i !== undefined && i === g) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._frombilling.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.FROM_BILLING.value ? 1 : 0;
};
ClientScriptOpCode._userflowflags.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.USERFLOW_MSB.value;
    state.intStack[state.intStackPointer++] = client.clientParameters.USERFLOW_LSB.value;
};
ClientScriptOpCode._automatedtestflags.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.AUTOMATEDTEST_MSB.value;
    state.intStack[state.intStackPointer++] = client.clientParameters.AUTOMATEDTEST_LSB.value;
};
ClientScriptOpCode._reboottimer.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getServerDetails().getRebootTimer();
};
ClientScriptOpCode._playercountry.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.COUNTRY.value;
};
ClientScriptOpCode._map_members.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getServerDetails().isMapMembers() ? 1 : 0;
};
ClientScriptOpCode._map_quickchat.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getServerDetails().isMapQuickchat() ? 1 : 0;
};
ClientScriptOpCode._map_preload.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    if (g !== -1) {
        const coordGrid = new CoordGrid(g);
        client.mainLogicManager.member8670(coordGrid);
    }
};
ClientScriptOpCode._map_loadedpercent.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8671();
};
ClientScriptOpCode._shader_preload_allow.execute = (state) => {
    const h = state.intStack[--state.intStackPointer] === 1;
    ShaderManager.member470(h);
};
ClientScriptOpCode._shader_preload_percent.execute = (state) => {
    state.intStack[state.intStackPointer++] = ShaderManager.getWarmupPercent();
};
ClientScriptOpCode._shader_preload_throttle.execute = (state) => {
    const h = state.intStack[--state.intStackPointer];
    ShaderManager.member471(h * 10);
};
ClientScriptOpCode._playermember.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.isPlayerMember() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_quickchat.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.getUnder13() && !userDetails.getQuickChat()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_membership.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = Math.floor(userDetails.getSubscriptionExpiry() / 60000);
        state.intStack[state.intStackPointer++] = Math.floor(
            (userDetails.getSubscriptionExpiry() - Date.now() - client.getUserDetails().getServerClockOffset()) / 60000
        );
        state.intStack[state.intStackPointer++] = userDetails.getActiveSubscription() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_recoveryday.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyRecoveryDay();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_unreadmessages.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyUnreadMessages();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_lastloginday.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyLastLoginDay();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_lastloginaddress.execute = (state) => {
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
ClientScriptOpCode._userdetail_lobby_emailstatus.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyEmailStatus();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_ccexpiry.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyCCExpiry();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_graceexpiry.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyGraceExpiry();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_dobrequested.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8062() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_dob.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getDateOfBirth() ? 1 : 0;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_membersstats.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8098();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_playage.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.member8096();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_jcoins_balance.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyJCoinsBalance();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._userdetail_lobby_loyalty_balance.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getLobbyLoyaltyBalance();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._chat_playername_unfiltered.execute = (state) => {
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
ClientScriptOpCode._runenergy_visible.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member8673();
};
ClientScriptOpCode._runweight_visible.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member8674();
};
ClientScriptOpCode._comlevel_active.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getUserDetails().getPlayer().member7899();
};
ClientScriptOpCode._gender.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        if (player !== undefined) {
            const j = player.member7019();
            if (j !== null) {
                state.intStack[state.intStackPointer++] = j.getGender();
                return;
            }
        } else {
            state.intStack[state.intStackPointer++] = userDetails.getGender();
            return;
        }
    }
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._staffmodlevel.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = userDetails.getStaffModLevel();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playermod.execute = (state) => {
    const userDetails = client.getUserDetails();

    if (userDetails !== undefined && userDetails.member8057()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playermodlevel.execute = (state) => {
    const userDetails = client.getUserDetails();

    if (userDetails !== undefined && userDetails.member8057()) {
        state.intStack[state.intStackPointer++] = userDetails.getPlayerModLevel();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._baseidkit.execute = (state) => {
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
    for (let g = 0; g < IDKType.maleKitParts.length; g++) {
        if (IDKType.maleKitParts[g] === m) {
            k.member7796(g, h);
            return;
        }
    }
    for (let g = 0; g < IDKType.femaleKitParts.length; g++) {
        if (IDKType.femaleKitParts[g] === m) {
            k.member7796(g, h);
            return;
        }
    }
};
ClientScriptOpCode._basecolour.execute = (state) => {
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
ClientScriptOpCode._basematerial.execute = (state) => {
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
ClientScriptOpCode._setgender.execute = (state) => {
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
ClientScriptOpCode._setobj.execute = (state) => {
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
ClientScriptOpCode._facing_fine.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(userDetails.getPlayer().member7575());
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._get_selfyangle.execute = (state) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(userDetails.getPlayer().member7575() >> AngleUtils.member4430);
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._playerdemo.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._map_build_complete.execute = (state) => {
    const activeWorld = client.sceneManager.getActiveWorld();
    if (activeWorld !== null) {
        state.intStack[state.intStackPointer++] = activeWorld.isCurrentSquareReady() ? 1 : 0;
        return;
    }
    state.intStack[state.intStackPointer++] = 0;
};
