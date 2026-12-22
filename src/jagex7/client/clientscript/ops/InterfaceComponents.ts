// 858 bootstrap.cf (module 461)
import { InterfaceCore } from './InterfaceCore';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { ServerKeyProperties } from '../../../game/runetek5/config/iftype/componentproperties/ServerKeyProperties';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ObjCountMode } from '../../../game/runetek5/config/iftype/ObjCountMode';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { NPCTypeCustomisation } from '../../../game/runetek5/config/npctype/NPCTypeCustomisation';
import { vec3 } from '../../../glMatrix/vec3';
// IfModel allocates five source and destination slots for each override.
const MODEL_OVERRIDE_SLOTS = 5;
export const InterfaceComponents = {} as { init: typeof aB };
let client;
let configProvider;
let bv;
let aD;
let bj;
let r;
let aX = new Float32Array(3);
let bt;
let bq;
let bl;
const aB = function (bE, bF) {
    client = bE;
    configProvider = client.configProvider;
    bv = bF;
    aD = client.interfaceManager;
    bj = client.delayedStateChange;
    r = client.fontProvider;
    bt = InterfaceCore.member7319;
    bq = InterfaceCore.member7324;
    bl = InterfaceCore.member7326;
};
InterfaceComponents.init = aB;
const x = function (bJ, bH, state) {
    state.intStackPointer -= 2;
    const bI = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    const configType = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bI);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (bF !== configType.getDefaultInt()) {
        bJ.setParam(bI, bF);
    } else {
        bJ.removeParam(bI);
    }
};
ClientScriptOpCode._if_setparam_int.execute = function (state) {
    return bq(state, x);
};
ClientScriptOpCode._cc_setparam_int.execute = function (state) {
    return bt(state, x);
};
ClientScriptOpCode._cc_setparam.execute = function (state) {
    return bt(state, x);
};
const aN = function (bJ, bH, state) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.objectStack[--state.objectStackPointer];
    const configType = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bI);
    if (configType === null) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    if (bF !== configType.getDefaultStr()) {
        bJ.setParam(bI, bF);
    } else {
        bJ.removeParam(bI);
    }
};
ClientScriptOpCode._if_setparam_string.execute = function (state) {
    return bq(state, aN);
};
ClientScriptOpCode._cc_setparam_string.execute = function (state) {
    return bt(state, aN);
};
const K = function (bJ, bI, state) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.member7400(bF, bH, bE);
    if (bJ.getStaticID() === -1 && !bI.getDisableClientPredictionsRollback()) {
        bj.member7505(false, bJ.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setrecol.execute = function (state) {
    return bq(state, K);
};
ClientScriptOpCode._cc_setrecol.execute = function (state) {
    return bt(state, K);
};
const L = function (bJ, bH, state) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bI = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.member7401(bF, bI, bE);
    if (bJ.getStaticID() === -1 && !bH.getDisableClientPredictionsRollback()) {
        bj.member7506(false, bJ.getParentLayer$0(), bF);
    }
};
ClientScriptOpCode._if_setretex.execute = function (state) {
    return bq(state, L);
};
ClientScriptOpCode._cc_setretex.execute = function (state) {
    return bt(state, L);
};
const o = function (bG, bF, state) {
    bG.member7507(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7508(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setfontmono.execute = function (state) {
    return bq(state, o);
};
ClientScriptOpCode._cc_setfontmono.execute = function (state) {
    return bt(state, o);
};
ClientScriptOpCode._cc_param.execute = function (state) {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bI = bF.member6988();
    const bG = state.intStack[--state.intStackPointer];
    const configType = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bG);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = bI.getParam(bG, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = bI.getParam(bG, configType.getDefaultInt());
    }
};
const be = function (bI, bH, state) {
    state.intStackPointer -= 4;
    bI.setDataX(state.intStack[state.intStackPointer]);
    bI.setDataY(state.intStack[state.intStackPointer + 1]);
    let bF = state.intStack[state.intStackPointer + 2];
    if (bF < 0) {
        bF = 0;
    } else if (bF > 5) {
        bF = 5;
    }
    let bE = state.intStack[state.intStackPointer + 3];
    if (bE < 0) {
        bE = 0;
    } else if (bE > 5) {
        bE = 5;
    }
    bI.setModeX(bF);
    bI.setModeY(bE);
    aD.updateComponentDimensions(bI, bH);
    if (bI.member2776() === ComponentType.LAYER) {
        aD.calculateLayerDimensions(bI, false);
    }
    if (bI.getStaticID() === -1 && !bH.getDisableClientPredictionsRollback()) {
        bj.setComponentPosition(false, bI.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setposition.execute = function (state) {
    return bq(state, be);
};
ClientScriptOpCode._cc_setposition.execute = function (state) {
    return bt(state, be);
};
const ag = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getCurrentX();
};
ClientScriptOpCode._if_getx.execute = function (state) {
    return bq(state, ag);
};
ClientScriptOpCode._cc_getx.execute = function (state) {
    return bt(state, ag);
};
const ae = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getCurrentY();
};
ClientScriptOpCode._if_gety.execute = function (state) {
    return bq(state, ae);
};
ClientScriptOpCode._cc_gety.execute = function (state) {
    return bt(state, ae);
};
const aA = function (bI, bH, state) {
    state.intStackPointer -= 4;
    bI.setDataWidth(state.intStack[state.intStackPointer]);
    bI.setDataHeight(state.intStack[state.intStackPointer + 1]);
    if (bI.member2776() === ComponentType.MODEL) {
        bI.member7394(0);
        bI.member7396(0);
    }
    let bF = state.intStack[state.intStackPointer + 2];
    if (bF < 0) {
        bF = 0;
    } else if (bF > 4) {
        bF = 4;
    }
    let bE = state.intStack[state.intStackPointer + 3];
    if (bE < 0) {
        bE = 0;
    } else if (bE > 4) {
        bE = 4;
    }
    bI.setModeWidth(bF);
    bI.setModeHeight(bE);
    aD.updateComponentDimensions(bI, bH);
    if (bI.member2776() === ComponentType.LAYER) {
        aD.calculateLayerDimensions(bI, false);
    }
};
ClientScriptOpCode._if_setsize.execute = function (state) {
    return bq(state, aA);
};
ClientScriptOpCode._cc_setsize.execute = function (state) {
    return bt(state, aA);
};
const e = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getCurrentWidth();
};
ClientScriptOpCode._if_getwidth.execute = function (state) {
    return bq(state, e);
};
ClientScriptOpCode._cc_getwidth.execute = function (state) {
    return bt(state, e);
};
const a5 = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getCurrentHeight();
};
ClientScriptOpCode._if_getheight.execute = function (state) {
    return bq(state, a5);
};
ClientScriptOpCode._cc_getheight.execute = function (state) {
    return bt(state, a5);
};
const a7 = function (bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer] === 1;
    bH.setHidden(bE);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7512(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_sethide.execute = function (state) {
    return bq(state, a7);
};
ClientScriptOpCode._cc_sethide.execute = function (state) {
    return bt(state, a7);
};
const bD = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.isHidden() ? 1 : 0;
};
ClientScriptOpCode._if_gethide.execute = function (state) {
    return bq(state, bD);
};
ClientScriptOpCode._cc_gethide.execute = function (state) {
    return bt(state, bD);
};
const aI = function (bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer];
    bH.member4532(bE);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7513(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setcolour.execute = function (state) {
    return bq(state, aI);
};
ClientScriptOpCode._cc_setcolour.execute = function (state) {
    return bt(state, aI);
};
const Z = function (bG, bF, state) {
    bG.setAlpha(255 - state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_settrans.execute = function (state) {
    return bq(state, Z);
};
ClientScriptOpCode._cc_settrans.execute = function (state) {
    return bt(state, Z);
};
const a6 = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = 255 - bG.getAlpha();
};
ClientScriptOpCode._if_gettrans.execute = function (state) {
    return bq(state, a6);
};
ClientScriptOpCode._cc_gettrans.execute = function (state) {
    return bt(state, a6);
};
const S = function (bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        state.objectStackPointer--;
        return;
    }
    bH.setOp(bE, state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._if_setop.execute = function (state) {
    return bq(state, S);
};
ClientScriptOpCode._cc_setop.execute = function (state) {
    return bt(state, S);
};
ClientScriptOpCode._if_getop.execute = function (state) {
    const bH = bl(state);
    if (bH === null) {
        return true;
    }
    const bG = state.intStack[--state.intStackPointer] - 1;
    let bE = bH.getOp(bG);
    if (bE === null) {
        bE = '';
    }
    state.objectStack[state.objectStackPointer++] = bE;
};
ClientScriptOpCode._cc_getop.execute = function (state) {
    const bG = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bH = state.intStack[--state.intStackPointer] - 1;
    let bE = bG.member6988().getOp(bH);
    if (bE === null) {
        bE = '';
    }
    state.objectStack[state.objectStackPointer++] = bE;
};
const a0 = function (bG, bF, state) {
    bG.setOpBase(state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._if_setopbase.execute = function (state) {
    return bq(state, a0);
};
ClientScriptOpCode._cc_setopbase.execute = function (state) {
    return bt(state, a0);
};
const y = function (bG, bF, state) {
    if (bG.getOpBase() === null) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bG.getOpBase();
    }
};
ClientScriptOpCode._if_getopbase.execute = function (state) {
    return bq(state, y);
};
ClientScriptOpCode._cc_getopbase.execute = function (state) {
    return bt(state, y);
};
const cc_if_setopxchar = function (bK, bG, bH, bI) {
    let serverKeyProperties = bK.getServerKeyProperties();
    if (serverKeyProperties === undefined) {
        if (bH > 0) {
            serverKeyProperties = new ServerKeyProperties();
            bK.setServerKeyProperties(serverKeyProperties);
        } else {
            return;
        }
    }
    const opKeyChar = serverKeyProperties.getOpKeyChar();
    opKeyChar[bG] = bH;
    if (bH > 0) {
        serverKeyProperties.setOpCharEnabled(true);
    } else {
        serverKeyProperties.setOpCharEnabled(false);
        for (let bE = 0; bE < opKeyChar.length; bE++) {
            if (opKeyChar[bE] !== undefined) {
                serverKeyProperties.setOpCharEnabled(true);
                break;
            }
        }
    }
};
const cc_if_setopchar = function (bI, bH, state) {
    state.intStackPointer -= 2;
    const bE = state.intStack[state.intStackPointer] - 1;
    const bF = state.intStack[state.intStackPointer + 1];
    if (bE < 0 || bE > 9) {
        throw new Error('1112 ' + (bE + 1));
    }
    cc_if_setopxchar(bI, bE, bF, state);
};
ClientScriptOpCode._if_setopchar.execute = function (state) {
    return bq(state, cc_if_setopchar);
};
ClientScriptOpCode._cc_setopchar.execute = function (state) {
    return bt(state, cc_if_setopchar);
};
const aW = function (bI, bH, state) {
    const bE = 10;
    const bF = state.intStack[--state.intStackPointer];
    cc_if_setopxchar(bI, bE, bF, state);
};
ClientScriptOpCode._if_setoptchar.execute = function (state) {
    return bq(state, aW);
};
ClientScriptOpCode._cc_setoptchar.execute = function (state) {
    return bt(state, aW);
};
const cc_if_setopxkey = function (bL, bG, bM, bE, bF) {
    let serverKeyProperties = bL.getServerKeyProperties();
    if (serverKeyProperties === undefined) {
        if (bM !== undefined) {
            serverKeyProperties = new ServerKeyProperties();
            bL.setServerKeyProperties(serverKeyProperties);
        } else {
            return;
        }
    }
    const opKey = serverKeyProperties.getOpKey();
    const opKeyModifiers = serverKeyProperties.getOpKeyModifiers();
    opKey[bG] = bM;
    opKeyModifiers[bG] = bE;
    if (bM !== undefined) {
        serverKeyProperties.setOpKeyEnabled(true);
    } else {
        serverKeyProperties.setOpKeyEnabled(false);
        for (let bK = 0; bK < opKey.length; bK++) {
            if (opKey[bK] !== undefined) {
                serverKeyProperties.setOpKeyEnabled(true);
                break;
            }
        }
    }
};
const cc_if_setopkey = function (bI, bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        throw new Error('1113 ' + (bE + 1));
    }
    cc_if_setopxkey(bI, bE, bH, bG, state);
};
ClientScriptOpCode._if_setopkey.execute = function (state) {
    state.intStackPointer -= 3;
    const bH = [state.intStack[state.intStackPointer]];
    const bE = [state.intStack[state.intStackPointer + 1]];
    const bG = state.intStack[state.intStackPointer + 2];
    const staticComponent = bv.getStaticComponent(bG);
    if (staticComponent === null) {
        state.intStackPointer += 3;
        return true;
    }
    cc_if_setopkey(staticComponent, bH, bE, state);
};
ClientScriptOpCode._cc_setopkey.execute = function (state) {
    const bI = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bJ = bI.member6988();
    state.intStackPointer -= 10;
    let bH = undefined;
    let bF = undefined;
    let bE;
    for (bE = 0; bE < 10; bE += 2) {
        if (state.intStack[state.intStackPointer + bE] < 0) {
            break;
        }
    }
    if (bE > 0) {
        bH = new Array(bE / 2);
        bF = new Array(bE / 2);
        for (bE -= 2; bE >= 0; bE -= 2) {
            bH[bE / 2] = state.intStack[state.intStackPointer + bE];
            bF[bE / 2] = state.intStack[state.intStackPointer + bE + 1];
        }
    }
    cc_if_setopkey(bJ, bH, bF, state);
};
const cc_if_setoptkey = function (bJ, bI, state) {
    state.intStackPointer -= 2;
    const bE = 10;
    const bH = [state.intStack[state.intStackPointer]];
    const bF = [state.intStack[state.intStackPointer + 1]];
    cc_if_setopxkey(bJ, bE, bH, bF, state);
};
ClientScriptOpCode._cc_setoptkey.execute = function (state) {
    return bt(state, cc_if_setoptkey);
};
ClientScriptOpCode._if_setoptkey.execute = function (state) {
    return bq(state, cc_if_setoptkey);
};
const cc_if_setopxkeyrate = function (bL, bF, bG, bI, bH) {
    const serverKeyProperties = bL.getServerKeyProperties();
    if (serverKeyProperties === undefined) {
        throw new Error('1114 ');
    }
    const opKeyRate = serverKeyProperties.getOpKeyRate();
    const opKeyDelay = serverKeyProperties.getOpKeyDelay();
    opKeyRate[bF] = bG;
    opKeyDelay[bF] = bI;
};
const cc_if_setopkeyrate = function (bJ, bI, state) {
    state.intStackPointer -= 3;
    const bE = state.intStack[state.intStackPointer] - 1;
    const bF = state.intStack[state.intStackPointer + 1];
    const bG = state.intStack[state.intStackPointer + 2];
    if (bE < 0 || bE > 9) {
        throw new Error('1115 ' + (bE + 1));
    }
    cc_if_setopxkeyrate(bJ, bE, bF, bG, state);
};
ClientScriptOpCode._if_setopkeyrate.execute = function (state) {
    return bq(state, cc_if_setopkeyrate);
};
ClientScriptOpCode._cc_setopkeyrate.execute = function (state) {
    return bt(state, cc_if_setopkeyrate);
};
const cc_if_setoptkeyrate = function (bJ, bI, state) {
    const bE = 10;
    const bF = state.intStack[--state.intStackPointer];
    const bG = state.intStack[--state.intStackPointer];
    cc_if_setopxkeyrate(bJ, bE, bF, bG, state);
};
ClientScriptOpCode._cc_setoptkeyrate.execute = function (state) {
    return bt(state, cc_if_setoptkeyrate);
};
ClientScriptOpCode._if_setoptkeyrate.execute = function (state) {
    return bq(state, cc_if_setoptkeyrate);
};
const cc_if_setopxkeyignoreheld = function (bI, bE, bG) {
    const serverKeyProperties = bI.getServerKeyProperties();
    if (serverKeyProperties === undefined) {
        throw new Error('1116 ');
    }
    let opKeyRepeatCycle = serverKeyProperties.getOpKeyRepeatCycle();
    if (opKeyRepeatCycle === null) {
        opKeyRepeatCycle = new Int32Array(serverKeyProperties.getOpKey().length);
    }
    opKeyRepeatCycle[bE] = 2147483647;
    serverKeyProperties.setOpKeyRepeatCycle(opKeyRepeatCycle);
};
const cc_if_setopkeyignoreheld = function (bH, bG, state) {
    state.intStackPointer -= 1;
    const bE = state.intStack[state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        throw new Error('1117 ' + (bE + 1));
    }
    cc_if_setopxkeyignoreheld(bH, bE, state);
};
ClientScriptOpCode._if_setopkeyignoreheld.execute = function (state) {
    return bq(state, cc_if_setopkeyignoreheld);
};
ClientScriptOpCode._cc_setopkeyignoreheld.execute = function (state) {
    return bt(state, cc_if_setopkeyignoreheld);
};
const cc_if_setoptkeyignoreheld = function (bH, bG, bF) {
    const bE = 10;
    cc_if_setopxkeyignoreheld(bH, bE, bF);
};
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = function (state) {
    return bt(state, cc_if_setoptkeyignoreheld);
};
ClientScriptOpCode._if_setoptkeyignoreheld.execute = function (state) {
    return bq(state, cc_if_setoptkeyignoreheld);
};
const t = function (bG, bF, bE) {
    bG.clearOps();
};
ClientScriptOpCode._if_clearops.execute = function (state) {
    return bq(state, t);
};
ClientScriptOpCode._cc_clearops.execute = function (state) {
    return bt(state, t);
};
const Y = function (bG, bF, state) {
    bG.setNoClickThrough(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_setnoclickthrough.execute = function (state) {
    return bq(state, Y);
};
ClientScriptOpCode._cc_setnoclickthrough.execute = function (state) {
    return bt(state, Y);
};
const aG = function (bI, bG, state) {
    const bH = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    if (bE >= 1 && bE <= 10) {
        bI.setOpCursor(bE - 1, bH);
    }
};
ClientScriptOpCode._if_setopcursor.execute = function (state) {
    return bq(state, aG);
};
ClientScriptOpCode._cc_setopcursor.execute = function (state) {
    return bt(state, aG);
};
const h = function (bG, bF, state) {
    bG.setPauseText(state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._if_setpausetext.execute = function (state) {
    return bq(state, h);
};
ClientScriptOpCode._cc_setpausetext.execute = function (state) {
    return bt(state, h);
};
const ao = function (bL, bK, bG, bJ, state) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bE = state.intStack[state.intStackPointer + 1];
    if (bL.getStaticID() === -1 && !bK.getDisableClientPredictionsRollback()) {
        bj.member7514(false, bL.getParentLayer$0());
        bj.member7515(false, bL.getParentLayer$0());
        bj.member7516(false, bL.getParentLayer$0());
    }
    if (bH === -1) {
        if (bL.member2776() === ComponentType.MODEL) {
            bL.member7380(ComponentModelType.MODEL);
            bL.member7383(-1);
        }
        bL.member6926(-1);
        return;
    }
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, bH);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    bL.member6926(bH);
    bL.member6928(bE);
    if (bL.member2776() === ComponentType.MODEL) {
        bL.member6932(bG);
        bL.member7387(configType.get2dAngle());
        bL.member7416(configType.get2dOffset());
        bL.member7390(configType.getDescription());
        if (bL.member7393() > 0) {
            bL.member7390((bL.member7389() * 32) / bL.member7393());
        } else if (bL.getDataWidth() > 0) {
            bL.member7390((bL.member7389() * 32) / bL.getDataWidth());
        }
    } else if (bL.member2776() === ComponentType.SPRITE) {
        bL.member6932(bG);
        bL.member6929(bJ);
    }
};
const b = function (bG, bF, bE) {
    return ao(bG, bF, false, ObjCountMode.member6884, bE);
};
ClientScriptOpCode._if_setobject.execute = function (state) {
    return bq(state, b);
};
ClientScriptOpCode._cc_setobject.execute = function (state) {
    return bt(state, b);
};
const aL = function (bG, bF, bE) {
    return ao(bG, bF, false, ObjCountMode.member6882, bE);
};
ClientScriptOpCode._if_setobject_nonum.execute = function (state) {
    return bq(state, aL);
};
ClientScriptOpCode._cc_setobject_nonum.execute = function (state) {
    return bt(state, aL);
};
const u = function (bG, bF, bE) {
    return ao(bG, bF, false, ObjCountMode.member6883, bE);
};
ClientScriptOpCode._if_setobject_alwaysnum.execute = function (state) {
    return bq(state, u);
};
ClientScriptOpCode._cc_setobject_alwaysnum.execute = function (state) {
    return bt(state, u);
};
const aw = function (bG, bF, bE) {
    return ao(bG, bF, true, ObjCountMode.member6884, bE);
};
ClientScriptOpCode._if_setobject_wearcol.execute = function (state) {
    return bq(state, aw);
};
ClientScriptOpCode._cc_setobject_wearcol.execute = function (state) {
    return bt(state, aw);
};
const O = function (bG, bF, bE) {
    return ao(bG, bF, true, ObjCountMode.member6882, bE);
};
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = function (state) {
    return bq(state, O);
};
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = function (state) {
    return bt(state, O);
};
const i = function (bG, bF, bE) {
    return ao(bG, bF, true, ObjCountMode.member6883, bE);
};
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = function (state) {
    return bq(state, i);
};
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = function (state) {
    return bt(state, i);
};
const I = function (bJ, bI, state) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    if (bH === -1 && bF === -1) {
        bJ.setDraggable(null);
    } else if (bF !== -1) {
        var bE = bv.member7517(bH, bF);
        if (bE === null) {
            state.intStackPointer += 2;
            return true;
        } else {
            bJ.setDraggable(bE);
        }
    } else {
        var bE = bv.getStaticComponent(bH);
        if (bE === null) {
            state.intStackPointer += 2;
            return true;
        } else {
            bJ.setDraggable(bE);
        }
    }
};
ClientScriptOpCode._if_setdraggable.execute = function (state) {
    return bq(state, I);
};
ClientScriptOpCode._cc_setdraggable.execute = function (state) {
    return bt(state, I);
};
const bx = function (bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer];
    if (
        bE !== DragRenderBehaviour.member6541 &&
        bE !== DragRenderBehaviour.member6542 &&
        bE !== DragRenderBehaviour.member6543 &&
        bE !== DragRenderBehaviour.member6544
    ) {
        return;
    }
    bH.setDragRenderBehaviour(bE);
};
ClientScriptOpCode._if_setdragrenderbehaviour.execute = function (state) {
    return bq(state, bx);
};
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = function (state) {
    return bt(state, bx);
};
const R = function (bG, bF, state) {
    bG.setDragDeadZone(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setdragdeadzone.execute = function (state) {
    return bq(state, R);
};
ClientScriptOpCode._cc_setdragdeadzone.execute = function (state) {
    return bt(state, R);
};
const ax = function (bG, bF, state) {
    bG.setDragDeadTime(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setdragdeadtime.execute = function (state) {
    return bq(state, ax);
};
ClientScriptOpCode._cc_setdragdeadtime.execute = function (state) {
    return bt(state, ax);
};
const z = function (bI, bG, state) {
    state.intStackPointer -= 2;
    const bE = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    aD.member7518(bI, bE, bH, bG);
};
ClientScriptOpCode._if_dragpickup.execute = function (state) {
    return bq(state, z);
};
ClientScriptOpCode._cc_dragpickup.execute = function (state) {
    return bt(state, z);
};
const aZ = function (bG, bF, state) {
    bG.setTargetLeaveCursor(state.intStack[--state.intStackPointer]);
    bG.setTargetEnterCursor(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_settargetcursors.execute = function (state) {
    return bq(state, aZ);
};
ClientScriptOpCode._cc_settargetcursors.execute = function (state) {
    return bt(state, aZ);
};
const k = function (bG, bF, state) {
    bG.setTargetOpCursor(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_settargetopcursor.execute = function (state) {
    return bq(state, k);
};
ClientScriptOpCode._cc_settargetopcursor.execute = function (state) {
    return bt(state, k);
};
ClientScriptOpCode._if_gettargetmask.execute = function (state) {
    const bF = bl(state);
    if (bF === null) {
        return true;
    } else {
        state.intStack[state.intStackPointer++] = aD.getServerActiveProperties(bF).getTargetMask();
    }
};
ClientScriptOpCode._cc_gettargetmask.execute = function (state) {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = aD.getServerActiveProperties(bF.member6988()).getTargetMask();
};
const ap = function (bG, bF, state) {
    bG.setTargetVerb(state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._if_settargetverb.execute = function (state) {
    return bq(state, ap);
};
ClientScriptOpCode._cc_settargetverb.execute = function (state) {
    return bt(state, ap);
};
const av = function (bG, bF, state) {
    state.intStackPointer -= 2;
    bG.setScrollWidth(state.intStack[state.intStackPointer]);
    bG.setScrollHeight(state.intStack[state.intStackPointer + 1]);
    if (bG.member2776() === ComponentType.LAYER) {
        aD.calculateLayerDimensions(bG, false);
    }
};
ClientScriptOpCode._if_setscrollsize.execute = function (state) {
    return bq(state, av);
};
ClientScriptOpCode._cc_setscrollsize.execute = function (state) {
    return bt(state, av);
};
const a3 = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getScrollWidth();
};
ClientScriptOpCode._if_getscrollwidth.execute = function (state) {
    return bq(state, a3);
};
ClientScriptOpCode._cc_getscrollwidth.execute = function (state) {
    return bt(state, a3);
};
const aH = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getScrollHeight();
};
ClientScriptOpCode._if_getscrollheight.execute = function (state) {
    return bq(state, aH);
};
ClientScriptOpCode._cc_getscrollheight.execute = function (state) {
    return bt(state, aH);
};
const a9 = function (bG, bF, state) {
    state.intStackPointer -= 2;
    bG.member7452(state.intStack[state.intStackPointer]);
    if (bG.getScrollX() > bG.getScrollWidth() - bG.getCurrentWidth()) {
        bG.member7452(bG.getScrollWidth() - bG.getCurrentWidth());
    }
    if (bG.getScrollX() < 0) {
        bG.member7452(0);
    }
    bG.member7453(state.intStack[state.intStackPointer + 1]);
    if (bG.getScrollY() > bG.getScrollHeight() - bG.getCurrentHeight()) {
        bG.member7453(bG.getScrollHeight() - bG.getCurrentHeight());
    }
    if (bG.getScrollY() < 0) {
        bG.member7453(0);
    }
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.setComponentScrollPos(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setscrollpos.execute = function (state) {
    return bq(state, a9);
};
ClientScriptOpCode._cc_setscrollpos.execute = function (state) {
    return bt(state, a9);
};
const bo = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getRGB();
};
ClientScriptOpCode._if_getcolour.execute = function (state) {
    return bq(state, bo);
};
ClientScriptOpCode._cc_getcolour.execute = function (state) {
    return bt(state, bo);
};
const Q = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getScrollX();
};
ClientScriptOpCode._if_getscrollx.execute = function (state) {
    return bq(state, Q);
};
ClientScriptOpCode._cc_getscrollx.execute = function (state) {
    return bt(state, Q);
};
const P = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getScrollY();
};
ClientScriptOpCode._if_getscrolly.execute = function (state) {
    return bq(state, P);
};
ClientScriptOpCode._cc_getscrolly.execute = function (state) {
    return bt(state, P);
};
ClientScriptOpCode._if_gettop.execute = function (state) {
    state.intStack[state.intStackPointer++] = aD.member7520();
};
function executeDebugButton(state, button: number) {
    state.intStackPointer -= 2;
    const componentId = state.intStack[state.intStackPointer];
    const slotId = state.intStack[state.intStackPointer + 1];
    const component = bv.member6988(componentId, slotId);
    if (component === null) {
        state.intStackPointer += 2;
        return true;
    }
    aD.member7521(component, componentId, slotId, button, '');
}
ClientScriptOpCode._if_debug_button1.execute = (state) => executeDebugButton(state, 1);
ClientScriptOpCode._if_debug_button2.execute = (state) => executeDebugButton(state, 2);
ClientScriptOpCode._if_debug_button3.execute = (state) => executeDebugButton(state, 3);
ClientScriptOpCode._if_debug_button4.execute = (state) => executeDebugButton(state, 4);
ClientScriptOpCode._if_debug_button5.execute = (state) => executeDebugButton(state, 5);
ClientScriptOpCode._if_debug_button6.execute = (state) => executeDebugButton(state, 6);
ClientScriptOpCode._if_debug_button7.execute = (state) => executeDebugButton(state, 7);
ClientScriptOpCode._if_debug_button8.execute = (state) => executeDebugButton(state, 8);
ClientScriptOpCode._if_debug_button9.execute = (state) => executeDebugButton(state, 9);
ClientScriptOpCode._if_debug_button10.execute = (state) => executeDebugButton(state, 10);
ClientScriptOpCode._if_debug_getcomcount.execute = function (state) {
    const bG = state.intStack[--state.intStackPointer];
    const bE = bv.getInterface(bG, false);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = bE.member7327().length;
};
ClientScriptOpCode._if_debug_getcomname.execute = function (state) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = bv.getInterface(bH, false);
    if (bE === null) {
        state.intStackPointer += 2;
        return true;
    }
    const bI = bE.member7327()[bG].member283();
    if (bI === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bI;
    }
};
ClientScriptOpCode._if_debug_getservertriggers.execute = function (state) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = bv.getInterface(bH, false);
    if (bE === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = bE.member7327()[bG].getServerTriggers();
};
function openInterfaceIds(): number[] {
    const ids: number[] = [];
    const top = aD.member7520();
    if (top !== -1) ids.push(top);
    const subInterfaces = aD.member7522();
    for (const key in subInterfaces) {
        const subInterface = subInterfaces[key];
        if (subInterface != null) ids.push(subInterface.getInterfaceID());
    }
    return ids;
}
ClientScriptOpCode._if_debug_getopenifcount.execute = function (state) {
    state.intStack[state.intStackPointer++] = openInterfaceIds().length;
};
ClientScriptOpCode._if_debug_getopenifid.execute = function (state) {
    const index = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = openInterfaceIds()[index] ?? -1;
};
ClientScriptOpCode._if_debug_getname.execute = function (state) {
    const bG = state.intStack[--state.intStackPointer];
    const bE = bv.getInterface(bG, false);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    const bH = bE.getBaseComponent(0).member283();
    if (bH === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bH.substring(0, bH.indexOf(':'));
    }
};
ClientScriptOpCode._if_debug_target.execute = function (state) {
    state.intStackPointer -= 3;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    const bI = bv.member6988((bH * Math.pow(2, 16)) | bG, bE);
    if (bI === null) {
        state.intStackPointer += 3;
        return true;
    }
    aD.member7523();
    aD.member7524(bI, bI.getOpBase() + '<col=ffffff>');
};
const s = function (bH, bG, state) {
    const bF = state.intStack[--state.intStackPointer];
    bH.setGraphicId(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7525(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setgraphic.execute = function (state) {
    return bq(state, s);
};
ClientScriptOpCode._cc_setgraphic.execute = function (state) {
    return bt(state, s);
};
const a1 = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.getGraphic$0();
};
ClientScriptOpCode._if_getgraphic.execute = function (state) {
    return bq(state, a1);
};
ClientScriptOpCode._cc_getgraphic.execute = function (state) {
    return bt(state, a1);
};
const aM = function (bH, bG, state) {
    const bF = state.intStack[--state.intStackPointer];
    bH.member6918(bF);
};
ClientScriptOpCode._if_setgraphicshadow.execute = function (state) {
    return bq(state, aM);
};
ClientScriptOpCode._cc_setgraphicshadow.execute = function (state) {
    return bt(state, aM);
};
const bm = function (bG, bF, state) {
    bG.member6912(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_set2dangle.execute = function (state) {
    return bq(state, bm);
};
ClientScriptOpCode._cc_set2dangle.execute = function (state) {
    return bt(state, bm);
};
const az = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.member6911();
};
ClientScriptOpCode._if_get2dangle.execute = function (state) {
    return bq(state, az);
};
ClientScriptOpCode._cc_get2dangle.execute = function (state) {
    return bt(state, az);
};
const j = function (bH, bF, state) {
    const bG = state.intStack[--state.intStackPointer];
    bH.member7380(ComponentModelType.MODEL);
    bH.member7383(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setmodel.execute = function (state) {
    return bq(state, j);
};
ClientScriptOpCode._cc_setmodel.execute = function (state) {
    return bt(state, j);
};
const ak = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.member1886() === 1 ? bG.member7384() : -1;
};
ClientScriptOpCode._if_getmodel.execute = function (state) {
    return bq(state, ak);
};
ClientScriptOpCode._cc_getmodel.execute = function (state) {
    return bt(state, ak);
};
const U = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.member7469();
};
ClientScriptOpCode._if_getfontgraphic.execute = function (state) {
    return bq(state, U);
};
ClientScriptOpCode._cc_getfontgraphic.execute = function (state) {
    return bt(state, U);
};
const G = function (bI, bH, state) {
    const bG = bI.member6953();
    const bE = bI.member6954();
    if (bG === null || bE === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = bG;
    state.intStack[state.intStackPointer++] = bE;
};
ClientScriptOpCode._cc_getgraphicdimensions.execute = function (state) {
    return bt(state, G);
};
ClientScriptOpCode._if_getgraphicdimensions.execute = function (state) {
    return bq(state, G);
};
const F = function (bG, bF, state) {
    bG.member6920(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_setvflip.execute = function (state) {
    return bq(state, F);
};
ClientScriptOpCode._cc_setvflip.execute = function (state) {
    return bt(state, F);
};
const a4 = function (bG, bF, state) {
    bG.member6922(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_sethflip.execute = function (state) {
    return bq(state, a4);
};
ClientScriptOpCode._cc_sethflip.execute = function (state) {
    return bt(state, a4);
};
const aS = function (bG, bF, state) {
    bG.member6914(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_settiling.execute = function (state) {
    return bq(state, aS);
};
ClientScriptOpCode._cc_settiling.execute = function (state) {
    return bt(state, aS);
};
const E = function (bG, bF, state) {
    bG.member7483(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7527(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_settextantimacro.execute = function (state) {
    return bq(state, E);
};
ClientScriptOpCode._cc_settextantimacro.execute = function (state) {
    return bt(state, E);
};
const aQ = function (bG, bF, state) {
    bG.member6915(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setoutline.execute = function (state) {
    return bq(state, aQ);
};
ClientScriptOpCode._cc_setoutline.execute = function (state) {
    return bt(state, aQ);
};
const ad = function (bG, bF, state) {
    bG.member6923(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_setalpha.execute = function (state) {
    return bq(state, ad);
};
ClientScriptOpCode._cc_setalpha.execute = function (state) {
    return bt(state, ad);
};
const W = function (bG, bF, state) {
    bG.member6925(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7528(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setclickmask.execute = function (state) {
    return bq(state, W);
};
ClientScriptOpCode._cc_setclickmask.execute = function (state) {
    return bt(state, W);
};
const bA = function (bH, bF, state) {
    const bG = state.objectStack[--state.objectStackPointer];
    bH.setText(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7529(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_settext.execute = function (state) {
    return bq(state, bA);
};
ClientScriptOpCode._cc_settext.execute = function (state) {
    return bt(state, bA);
};
const n = function (bG, bF, state) {
    state.objectStack[state.objectStackPointer++] = bG.getText();
};
ClientScriptOpCode._if_gettext.execute = function (state) {
    return bq(state, n);
};
ClientScriptOpCode._cc_gettext.execute = function (state) {
    return bt(state, n);
};
const aU = function (bG, bF, state) {
    bG.member7470(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7530(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_settextfont.execute = function (state) {
    return bq(state, aU);
};
ClientScriptOpCode._cc_settextfont.execute = function (state) {
    return bt(state, aU);
};
const au = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.member7469();
};
ClientScriptOpCode._if_getfontmetrics.execute = function (state) {
    return bq(state, au);
};
ClientScriptOpCode._cc_getfontmetrics.execute = function (state) {
    return bt(state, au);
};
const aK = function (bG, bF, state) {
    state.intStackPointer -= 3;
    bG.member7476(state.intStack[state.intStackPointer]);
    bG.member7478(state.intStack[state.intStackPointer + 1]);
    bG.member7474(state.intStack[state.intStackPointer + 2]);
};
ClientScriptOpCode._if_settextalign.execute = function (state) {
    return bq(state, aK);
};
ClientScriptOpCode._cc_settextalign.execute = function (state) {
    return bt(state, aK);
};
const v = function (bG, bF, state) {
    bG.member7480(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_settextshadow.execute = function (state) {
    return bq(state, v);
};
ClientScriptOpCode._cc_settextshadow.execute = function (state) {
    return bt(state, v);
};
const X = function (bL, bJ, state) {
    const bK = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    const bG = bL.member7469();
    const bF = r.member3610(bG);
    if (bF === null) {
        state.intStackPointer += 2;
        return true;
    }
    const bI = FontRenderer.member3600(
        bL.getText(),
        bL.getCurrentWidth(),
        bL.member7473(),
        bF,
        bE,
        bK,
        HardCodedSprites.member5998.modicon
    );
    state.intStack[state.intStackPointer++] = bI;
};
ClientScriptOpCode._if_getcharindexatpos.execute = function (state) {
    return bq(state, X);
};
ClientScriptOpCode._cc_getcharindexatpos.execute = function (state) {
    return bt(state, X);
};
const bB = function (bK, bI, state) {
    const bJ = state.intStack[--state.intStackPointer];
    const bF = bK.member7469();
    const bE = r.member3610(bF);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    const bH = FontRenderer.member3599(bK.getText(), bK.getCurrentWidth(), bK.member7473(), bE, bJ, HardCodedSprites.member5998.modicon);
    state.intStack[state.intStackPointer++] = bH[0];
    state.intStack[state.intStackPointer++] = bH[1];
};
ClientScriptOpCode._if_getcharposatindex.execute = function (state) {
    return bq(state, bB);
};
ClientScriptOpCode._cc_getcharposatindex.execute = function (state) {
    return bt(state, bB);
};
const ai = function (bG, bF, state) {
    bG.member7351(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_setfill.execute = function (state) {
    return bq(state, ai);
};
ClientScriptOpCode._cc_setfill.execute = function (state) {
    return bt(state, ai);
};
const at = function (bH, bG, state) {
    const bE = state.intStack[--state.intStackPointer];
    bH.member7443(bE === 1);
};
ClientScriptOpCode._if_setlinedirection.execute = function (state) {
    return bq(state, at);
};
ClientScriptOpCode._cc_setlinedirection.execute = function (state) {
    return bt(state, at);
};
const aJ = function (bG, bF, state) {
    bG.member7441(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setlinewid.execute = function (state) {
    return bq(state, aJ);
};
ClientScriptOpCode._cc_setlinewid.execute = function (state) {
    return bt(state, aJ);
};
const N = function (bG, bF, state) {
    bG.member7482(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setmaxlines.execute = function (state) {
    return bq(state, N);
};
ClientScriptOpCode._cc_setmaxlines.execute = function (state) {
    return bt(state, N);
};
const bh = function (bG, bF, state) {
    state.intStackPointer -= 2;
    bG.setsetAspectRatioWidth(state.intStack[state.intStackPointer]);
    bG.setsetAspectRatioHeight(state.intStack[state.intStackPointer + 1]);
    aD.updateComponentDimensions(bG, bF);
    if (bG.member2776() === ComponentType.LAYER) {
        aD.calculateLayerDimensions(bG, false);
    }
};
ClientScriptOpCode._if_setaspect.execute = function (state) {
    return bq(state, bh);
};
ClientScriptOpCode._cc_setaspect.execute = function (state) {
    return bt(state, bh);
};
const am = function (bH, bG, state) {
    state.intStackPointer -= 2;
    const bF = bH.member7391();
    bF[0] = state.intStack[state.intStackPointer];
    bF[1] = state.intStack[state.intStackPointer + 1];
};
ClientScriptOpCode._if_setmodelorigin.execute = function (state) {
    return bq(state, am);
};
ClientScriptOpCode._cc_setmodelorigin.execute = function (state) {
    return bt(state, am);
};
const a2 = function (bG, bF, state) {
    bG.member7398(state.intStack[--state.intStackPointer] === 1);
};
ClientScriptOpCode._if_setmodelorthog.execute = function (state) {
    return bq(state, a2);
};
ClientScriptOpCode._cc_setmodelorthog.execute = function (state) {
    return bt(state, a2);
};
const A = function (bG, bF, state) {
    state.intStackPointer -= 4;
    bG.member7403(state.intStack[state.intStackPointer]);
    bG.member7405(state.intStack[state.intStackPointer + 1]);
    bG.member7407(state.intStack[state.intStackPointer + 2]);
    bG.member7409(state.intStack[state.intStackPointer + 3]);
};
ClientScriptOpCode._if_setmodeltint.execute = function (state) {
    return bq(state, A);
};
ClientScriptOpCode._cc_setmodeltint.execute = function (state) {
    return bt(state, A);
};
const a = function (bG, bF, state) {
    bG.member7390(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7515(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setmodelzoom.execute = function (state) {
    return bq(state, a);
};
ClientScriptOpCode._cc_setmodelzoom.execute = function (state) {
    return bt(state, a);
};
const T = function (bH, bG, state) {
    const bF = state.intStack[--state.intStackPointer];
    bH.member7413(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7531(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setmodelanim.execute = function (state) {
    return bq(state, T);
};
ClientScriptOpCode._cc_setmodelanim.execute = function (state) {
    return bt(state, T);
};
const an = function (bH, bG, bF) {
    bH.member7380(ComponentModelType.PLAYER_BODY);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.member7383(userDetails.getSlotID());
    } else {
        bH.member7383(0);
    }
    bH.member7385(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setplayermodel_self.execute = function (state) {
    return bq(state, an);
};
ClientScriptOpCode._cc_setplayermodel_self.execute = function (state) {
    return bt(state, an);
};
ClientScriptOpCode._self_player_uid.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.getUserDetails().getSlotID();
};
const M = function (bH, bG, bF) {
    bH.member7380(ComponentModelType.PLAYER_HEAD);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.member7383(userDetails.getSlotID());
    } else {
        bH.member7383(0);
    }
    bH.member7385(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bH.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setplayerhead_self.execute = function (state) {
    return bq(state, M);
};
ClientScriptOpCode._cc_setplayerhead_self.execute = function (state) {
    return bt(state, M);
};
const ar = function (bI, bG, state) {
    state.intStackPointer -= 6;
    const bH = bI.member7415();
    bH[0] = state.intStack[state.intStackPointer];
    bH[1] = state.intStack[state.intStackPointer + 1];
    const bF = bI.member7388();
    bF[0] = state.intStack[state.intStackPointer + 2];
    bF[1] = state.intStack[state.intStackPointer + 3];
    bF[2] = state.intStack[state.intStackPointer + 4];
    bI.member7390(state.intStack[state.intStackPointer + 5]);
    if (bI.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        bj.member7515(false, bI.getParentLayer$0());
        bj.member7516(false, bI.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setmodelangle.execute = function (state) {
    return bq(state, ar);
};
ClientScriptOpCode._cc_setmodelangle.execute = function (state) {
    return bt(state, ar);
};
const C = function (bG, bF, state) {
    state.intStack[state.intStackPointer++] = bG.member7389();
};
ClientScriptOpCode._if_getmodelzoom.execute = function (state) {
    return bq(state, C);
};
ClientScriptOpCode._cc_getmodelzoom.execute = function (state) {
    return bt(state, C);
};
const aq = function (bH, state, bF) {
    const bG = bH.member7388();
    state.intStack[state.intStackPointer++] = bG[bF];
};
const g = function (bG, bF, bE) {
    aq(bG, bE, 0);
};
ClientScriptOpCode._if_getmodelangle_x.execute = function (state) {
    return bq(state, g);
};
ClientScriptOpCode._cc_getmodelangle_x.execute = function (state) {
    return bt(state, g);
};
const d = function (bG, bF, bE) {
    aq(bG, bE, 1);
};
ClientScriptOpCode._if_getmodelangle_y.execute = function (state) {
    return bq(state, d);
};
ClientScriptOpCode._cc_getmodelangle_y.execute = function (state) {
    return bt(state, d);
};
const c = function (bG, bF, bE) {
    aq(bG, bE, 2);
};
ClientScriptOpCode._if_getmodelangle_z.execute = function (state) {
    return bq(state, c);
};
ClientScriptOpCode._cc_getmodelangle_z.execute = function (state) {
    return bt(state, c);
};
const H = function (bH, state, bF) {
    const bG = bH.member7415();
    state.intStack[state.intStackPointer++] = bG[bF];
};
const ah = function (bG, bF, bE) {
    H(bG, bE, 0);
};
ClientScriptOpCode._if_getmodelxof.execute = function (state) {
    return bq(state, ah);
};
ClientScriptOpCode._cc_getmodelxof.execute = function (state) {
    return bt(state, ah);
};
const ab = function (bG, bF, bE) {
    H(bG, bE, 1);
};
ClientScriptOpCode._if_getmodelyof.execute = function (state) {
    return bq(state, ab);
};
ClientScriptOpCode._cc_getmodelyof.execute = function (state) {
    return bt(state, ab);
};
const aV = function (bK, bJ, state) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.member1886() !== ComponentModelType.member7160) {
        throw new Error('1118 ');
    }
    const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.member7411();
    if (bE === undefined) {
        bE = NPCTypeCustomisation({
            member7496: configType,
            member7497: true
        });
        bK.member7412(bE);
    }
    bE.member7486((NPCTypeCustomisation.member7500() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getModels$1().length) {
        throw new Error('1119 ' + bF);
    }
    bE.getModels$0()[bF] = bI;
};
ClientScriptOpCode._if_npc_setcustombodymodel.execute = function (state) {
    return bq(state, aV);
};
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = function (state) {
    return bt(state, aV);
};
const B = function (bK, bJ, state) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.member1886() !== ComponentModelType.NPC_HEAD) {
        throw new Error('1120 ');
    }
    const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.member7411();
    if (bE === undefined) {
        bE = NPCTypeCustomisation({
            member7496: configType,
            member7497: false
        });
        bK.member7412(bE);
    }
    bE.member7486((NPCTypeCustomisation.member7501() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getHeadModels().length) {
        throw new Error('1121 ' + bF);
    }
    bE.getModels$0()[bF] = bI;
};
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = function (state) {
    return bq(state, B);
};
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = function (state) {
    return bt(state, B);
};
const aO = function (bM, bJ, state) {
    const bP = state.intStack[--state.intStackPointer];
    const bK = state.intStack[--state.intStackPointer] - 1;
    let bN = bK;
    const bF = bM.member1886();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1122 ');
    }
    const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bM.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bH = bM.member7411();
    if (bH === undefined) {
        bH = NPCTypeCustomisation({
            member7496: configType,
            member7497: bF === ComponentModelType.member7160
        });
        bM.member7412(bH);
    }
    let bG;
    if (bF === ComponentModelType.member7160) {
        bG = NPCTypeCustomisation.member7500();
    } else {
        bG = NPCTypeCustomisation.member7501();
    }
    bH.member7486((bG * Math.pow(2, 32)) | 4294967295);
    const recolIndices = configType.getRecolIndices();
    if (recolIndices !== null) {
        if (bK < 0 || bK >= recolIndices.length) {
            throw new Error('1123 ' + (bK + 1));
        } else {
            bN = recolIndices[bK];
        }
    }
    const recolD = configType.getRecolD();
    if (recolD === null || bN < 0 || bN >= recolD.length) {
        throw new Error('1124 ' + (bK + 1));
    }
    bH.getRecolD()[bN] = bP;
};
ClientScriptOpCode._if_npc_setcustomrecol.execute = function (state) {
    return bq(state, aO);
};
ClientScriptOpCode._cc_npc_setcustomrecol.execute = function (state) {
    return bt(state, aO);
};
const aR = function (bN, bJ, state) {
    const bK = state.intStack[--state.intStackPointer];
    const bL = state.intStack[--state.intStackPointer] - 1;
    let bP = bL;
    const bF = bN.member1886();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1125 ');
    }
    const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bN.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bI = bN.member7411();
    if (bI === undefined) {
        bI = NPCTypeCustomisation({
            member7496: configType,
            member7497: bF === ComponentModelType.member7160
        });
        bN.member7412(bI);
    }
    let bH;
    if (bF === ComponentModelType.member7160) {
        bH = NPCTypeCustomisation.member7500();
    } else {
        bH = NPCTypeCustomisation.member7501();
    }
    bI.member7486((bH * Math.pow(2, 32)) | 4294967295);
    const retexIndices = configType.getRetexIndices();
    if (retexIndices !== null) {
        if (bL < 0 || bL >= retexIndices.length) {
            throw new Error('1126 ' + (bL + 1));
        } else {
            bP = retexIndices[bL];
        }
    }
    const retexD = configType.getRetexD();
    if (retexD === null || bP < 0 || bP >= retexD.length) {
        throw new Error('1127 ' + (bL + 1));
    }
    bI.getRetexD()[bP] = bK;
};
ClientScriptOpCode._if_npc_setcustomretex.execute = function (state) {
    return bq(state, aR);
};
ClientScriptOpCode._cc_npc_setcustomretex.execute = function (state) {
    return bt(state, aR);
};
const V = function (bG, bF, state) {
    bG.member7380(ComponentModelType.NPC_HEAD);
    bG.member7412(undefined);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setnpchead.execute = function (state) {
    return bq(state, V);
};
ClientScriptOpCode._cc_setnpchead.execute = function (state) {
    return bt(state, V);
};
const q = function (bG, bF, state) {
    bG.member7380(ComponentModelType.member7160);
    bG.member7412(undefined);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setnpcmodel.execute = function (state) {
    return bq(state, q);
};
ClientScriptOpCode._cc_setnpcmodel.execute = function (state) {
    return bt(state, q);
};
const ay = function (bG, bF, state) {
    bG.member7380(ComponentModelType.PLAYER_BODY);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        bj.member7526(false, bG.getParentLayer$0());
    }
};
ClientScriptOpCode._if_setplayermodel.execute = function (state) {
    return bq(state, ay);
};
ClientScriptOpCode._cc_setplayermodel.execute = function (state) {
    return bt(state, ay);
};
const aP = function (bG, bF, state) {
    bG.setMouseOverCursor(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._if_setmouseovercursor.execute = function (state) {
    return bq(state, aP);
};
ClientScriptOpCode._cc_setmouseovercursor.execute = function (state) {
    return bt(state, aP);
};
const aT = function (bG, bF, state) {
    state.intStackPointer -= 10;
    aX[0] = state.intStack[state.intStackPointer + 6];
    aX[1] = -state.intStack[state.intStackPointer + 7];
    aX[2] = state.intStack[state.intStackPointer + 8];
    aX = vec3.normalize(aX);
    bG.member7535(
        client,
        state.intStack[state.intStackPointer] / 256,
        state.intStack[state.intStackPointer + 1] / 256,
        state.intStack[state.intStackPointer + 2] / 256,
        [
            Math.max(Math.min(state.intStack[state.intStackPointer + 3] / 255, 1), 0),
            Math.max(Math.min(state.intStack[state.intStackPointer + 4] / 255, 1), 0),
            Math.max(Math.min(state.intStack[state.intStackPointer + 5] / 255, 1), 0)
        ],
        aX,
        state.intStack[state.intStackPointer + 9]
    );
};
ClientScriptOpCode._if_setmodellighting.execute = function (state) {
    return bq(state, aT);
};
ClientScriptOpCode._cc_setmodellighting.execute = function (state) {
    return bt(state, aT);
};
const aE = function (bG, bF, bE) {
    bG.member7536();
};
ClientScriptOpCode._if_resetmodellighting.execute = function (state) {
    return bq(state, aE);
};
ClientScriptOpCode._cc_resetmodellighting.execute = function (state) {
    return bt(state, aE);
};
ClientScriptOpCode._if_get_gamescreen.execute = function (state) {
    const bF = client.interfaceManager.member7537();
    state.intStack[state.intStackPointer++] = bF === undefined ? -1 : bF.getParentLayer$0();
};
ClientScriptOpCode._if_set_gamescreen_enabled.execute = function (state) {
    client.interfaceManager.member7538(state.intStack[--state.intStackPointer] === 1);
};
const bb = function (bE, bG, bF?: any) {
    if (bE < 1 || bE > 10) {
        throw new Error('1128 ' + bE);
    }
    aD.member7521(bG, bG.getInterfaceID(), bG.getStaticID(), bE, '');
};
ClientScriptOpCode._cc_triggerop.execute = function (state) {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bG = bF.member6988();
    return bb(bG, state);
};
ClientScriptOpCode._if_triggerop.execute = function (state) {
    state.intStackPointer -= 3;
    const bE = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    const bI = state.intStack[state.intStackPointer + 2];
    const bH = bv.member6988(bE, bF);
    if (bH === null) {
        state.intStackPointer += 3;
        return true;
    }
    return bb(bI, bH, state);
};
