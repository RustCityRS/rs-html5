// 858 bootstrap.cf (module 461)
import type { ClientModel } from '../../interface/components/ClientModel';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import type { Layer } from '../../../game/runetek5/config/iftype/components/Layer';
import type { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import type { Text } from '../../../game/runetek5/config/iftype/components/Text';
import type { Rectangle } from '../../../game/runetek5/config/iftype/components/Rectangle';
import type { Line } from '../../../game/runetek5/config/iftype/components/Line';
import { client, interfaces } from '../ScriptContext';
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ClientScriptState } from '../ClientScriptState';
import { InterfaceCore } from './InterfaceCore';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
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

let aX = new Float32Array(3);

function x(bJ: Component, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bI = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bI);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (bF !== configType.getDefaultInt()) {
        bJ.setParam(bI, bF);
    } else {
        bJ.removeParam(bI);
    }
}
ClientScriptOpCode._if_setparam_int.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, x);
};
ClientScriptOpCode._cc_setparam_int.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, x);
};
ClientScriptOpCode._cc_setparam.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, x);
};
function aN(bJ: Component, bH: InterfaceDefinition, state: ClientScriptState) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.popString();
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bI);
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
}
ClientScriptOpCode._if_setparam_string.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aN);
};
ClientScriptOpCode._cc_setparam_string.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aN);
};
function K(bJ: IfModel, bI: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.member7400(bF, bH, bE);
    if (bJ.getStaticID() === -1 && !bI.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7505(false, bJ.getParentLayer$0(), bF);
    }
}
ClientScriptOpCode._if_setrecol.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, K);
};
ClientScriptOpCode._cc_setrecol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, K);
};
function L(bJ: IfModel, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bI = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.member7401(bF, bI, bE);
    if (bJ.getStaticID() === -1 && !bH.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7506(false, bJ.getParentLayer$0(), bF);
    }
}
ClientScriptOpCode._if_setretex.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, L);
};
ClientScriptOpCode._cc_setretex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, L);
};
function o(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setFontMono(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7508(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setfontmono.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, o);
};
ClientScriptOpCode._cc_setfontmono.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, o);
};
ClientScriptOpCode._cc_param.execute = (state) => {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bI = bF.member6988();
    const bG = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bG);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = bI.getParam(bG, configType.getDefaultStr()) as string;
    } else {
        state.intStack[state.intStackPointer++] = bI.getParam(bG, configType.getDefaultInt()) as number;
    }
};
function be(bI: Component, bH: InterfaceDefinition, state: ClientScriptState) {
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
    client.interfaceManager.updateComponentDimensions(bI, bH);
    if (bI.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bI, false);
    }
    if (bI.getStaticID() === -1 && !bH.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentPosition(false, bI.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setposition.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, be);
};
ClientScriptOpCode._cc_setposition.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, be);
};
function ag(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getCurrentX();
}
ClientScriptOpCode._if_getx.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ag);
};
ClientScriptOpCode._cc_getx.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ag);
};
function ae(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getCurrentY();
}
ClientScriptOpCode._if_gety.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ae);
};
ClientScriptOpCode._cc_gety.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ae);
};
function aA(bI: IfModel, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 4;
    bI.setDataWidth(state.intStack[state.intStackPointer]);
    bI.setDataHeight(state.intStack[state.intStackPointer + 1]);
    if (bI.isModel()) {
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
    client.interfaceManager.updateComponentDimensions(bI, bH);
    if (bI.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bI, false);
    }
}
ClientScriptOpCode._if_setsize.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aA);
};
ClientScriptOpCode._cc_setsize.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aA);
};
function e(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getCurrentWidth();
}
ClientScriptOpCode._if_getwidth.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, e);
};
ClientScriptOpCode._cc_getwidth.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, e);
};
function a5(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getCurrentHeight();
}
ClientScriptOpCode._if_getheight.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a5);
};
ClientScriptOpCode._cc_getheight.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a5);
};
function a7(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer] === 1;
    bH.setHidden(bE);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7512(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_sethide.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a7);
};
ClientScriptOpCode._cc_sethide.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a7);
};
function bD(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.isHidden() ? 1 : 0;
}
ClientScriptOpCode._if_gethide.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bD);
};
ClientScriptOpCode._cc_gethide.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bD);
};
function aI(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer];
    bH.member4532(bE);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7513(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setcolour.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aI);
};
ClientScriptOpCode._cc_setcolour.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aI);
};
function Z(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setAlpha(255 - state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settrans.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, Z);
};
ClientScriptOpCode._cc_settrans.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, Z);
};
function a6(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = 255 - bG.getAlpha();
}
ClientScriptOpCode._if_gettrans.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a6);
};
ClientScriptOpCode._cc_gettrans.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a6);
};
function S(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        state.objectStackPointer--;
        return;
    }
    bH.setOp(bE, state.popString());
}
ClientScriptOpCode._if_setop.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, S);
};
ClientScriptOpCode._cc_setop.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, S);
};
ClientScriptOpCode._if_getop.execute = (state) => {
    const bH = InterfaceCore.popStaticComponent(state);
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
ClientScriptOpCode._cc_getop.execute = (state) => {
    const bG = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bH = state.intStack[--state.intStackPointer] - 1;
    let bE = bG.member6988().getOp(bH);
    if (bE === null) {
        bE = '';
    }
    state.objectStack[state.objectStackPointer++] = bE;
};
function a0(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setOpBase(state.popString());
}
ClientScriptOpCode._if_setopbase.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a0);
};
ClientScriptOpCode._cc_setopbase.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a0);
};
function y(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    if (bG.getOpBase() === null) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bG.getOpBase();
    }
}
ClientScriptOpCode._if_getopbase.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, y);
};
ClientScriptOpCode._cc_getopbase.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, y);
};
function cc_if_setopxchar(bK: Component, bG: number, bH: number, bI: ClientScriptState) {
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
}
function cc_if_setopchar(bI: Component, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bE = state.intStack[state.intStackPointer] - 1;
    const bF = state.intStack[state.intStackPointer + 1];
    if (bE < 0 || bE > 9) {
        throw new Error('1112 ' + (bE + 1));
    }
    cc_if_setopxchar(bI, bE, bF, state);
}
ClientScriptOpCode._if_setopchar.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setopchar);
};
ClientScriptOpCode._cc_setopchar.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setopchar);
};
function aW(bI: Component, bH: InterfaceDefinition, state: ClientScriptState) {
    const bE = 10;
    const bF = state.intStack[--state.intStackPointer];
    cc_if_setopxchar(bI, bE, bF, state);
}
ClientScriptOpCode._if_setoptchar.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aW);
};
ClientScriptOpCode._cc_setoptchar.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aW);
};
function cc_if_setopxkey(bL: Component, bG: number, bM: number[], bE: number[], bF: ClientScriptState) {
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
}
function cc_if_setopkey(bI: Component, bH: number[], bG: number[], state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        throw new Error('1113 ' + (bE + 1));
    }
    cc_if_setopxkey(bI, bE, bH, bG, state);
}
ClientScriptOpCode._if_setopkey.execute = (state) => {
    state.intStackPointer -= 3;
    const bH = [state.intStack[state.intStackPointer]];
    const bE = [state.intStack[state.intStackPointer + 1]];
    const bG = state.intStack[state.intStackPointer + 2];
    const staticComponent = interfaces.getStaticComponent(bG);
    if (staticComponent === null) {
        state.intStackPointer += 3;
        return true;
    }
    cc_if_setopkey(staticComponent, bH, bE, state);
};
ClientScriptOpCode._cc_setopkey.execute = (state) => {
    const bI = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bJ = bI.member6988();
    state.intStackPointer -= 10;
    let bH = undefined;
    let bF = undefined;
    let bE: number;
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
function cc_if_setoptkey(bJ: Component, bI: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bE = 10;
    const bH = [state.intStack[state.intStackPointer]];
    const bF = [state.intStack[state.intStackPointer + 1]];
    cc_if_setopxkey(bJ, bE, bH, bF, state);
}
ClientScriptOpCode._cc_setoptkey.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setoptkey);
};
ClientScriptOpCode._if_setoptkey.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setoptkey);
};
function cc_if_setopxkeyrate(bL: Component, bF: number, bG: number, bI: number, bH: ClientScriptState) {
    const serverKeyProperties = bL.getServerKeyProperties();
    if (serverKeyProperties === undefined) {
        throw new Error('1114 ');
    }
    const opKeyRate = serverKeyProperties.getOpKeyRate();
    const opKeyDelay = serverKeyProperties.getOpKeyDelay();
    opKeyRate[bF] = bG;
    opKeyDelay[bF] = bI;
}
function cc_if_setopkeyrate(bJ: Component, bI: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    const bE = state.intStack[state.intStackPointer] - 1;
    const bF = state.intStack[state.intStackPointer + 1];
    const bG = state.intStack[state.intStackPointer + 2];
    if (bE < 0 || bE > 9) {
        throw new Error('1115 ' + (bE + 1));
    }
    cc_if_setopxkeyrate(bJ, bE, bF, bG, state);
}
ClientScriptOpCode._if_setopkeyrate.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setopkeyrate);
};
ClientScriptOpCode._cc_setopkeyrate.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setopkeyrate);
};
function cc_if_setoptkeyrate(bJ: Component, bI: InterfaceDefinition, state: ClientScriptState) {
    const bE = 10;
    const bF = state.intStack[--state.intStackPointer];
    const bG = state.intStack[--state.intStackPointer];
    cc_if_setopxkeyrate(bJ, bE, bF, bG, state);
}
ClientScriptOpCode._cc_setoptkeyrate.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setoptkeyrate);
};
ClientScriptOpCode._if_setoptkeyrate.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setoptkeyrate);
};
function cc_if_setopxkeyignoreheld(bI: Component, bE: number, bG: ClientScriptState) {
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
}
function cc_if_setopkeyignoreheld(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 1;
    const bE = state.intStack[state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        throw new Error('1117 ' + (bE + 1));
    }
    cc_if_setopxkeyignoreheld(bH, bE, state);
}
ClientScriptOpCode._if_setopkeyignoreheld.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setopkeyignoreheld);
};
ClientScriptOpCode._cc_setopkeyignoreheld.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setopkeyignoreheld);
};
function cc_if_setoptkeyignoreheld(bH: Component, bG: InterfaceDefinition, bF: ClientScriptState) {
    const bE = 10;
    cc_if_setopxkeyignoreheld(bH, bE, bF);
}
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_setoptkeyignoreheld);
};
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_setoptkeyignoreheld);
};
function t(bG: Component, bF: InterfaceDefinition, bE: ClientScriptState) {
    bG.clearOps();
}
ClientScriptOpCode._if_clearops.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, t);
};
ClientScriptOpCode._cc_clearops.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, t);
};
function Y(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setNoClickThrough(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setnoclickthrough.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, Y);
};
ClientScriptOpCode._cc_setnoclickthrough.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, Y);
};
function aG(bI: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bH = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    if (bE >= 1 && bE <= 10) {
        bI.setOpCursor(bE - 1, bH);
    }
}
ClientScriptOpCode._if_setopcursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aG);
};
ClientScriptOpCode._cc_setopcursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aG);
};
function h(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setPauseText(state.popString());
}
ClientScriptOpCode._if_setpausetext.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, h);
};
ClientScriptOpCode._cc_setpausetext.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, h);
};
function ao(bL: IfModel | Sprite, bK: InterfaceDefinition, bG: boolean, bJ: number, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bE = state.intStack[state.intStackPointer + 1];
    if (bL.getStaticID() === -1 && !bK.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7514(false, bL.getParentLayer$0());
        client.delayedStateChange.member7515(false, bL.getParentLayer$0());
        client.delayedStateChange.member7516(false, bL.getParentLayer$0());
    }
    if (bH === -1) {
        if (bL.isModel()) {
            bL.member7380(ComponentModelType.MODEL);
            bL.member7383(-1);
        }
        bL.member6926(-1);
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, bH);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    bL.member6926(bH);
    bL.member6928(bE);
    if (bL.isModel()) {
        bL.member6932(bG);
        bL.member7387(configType.angle2d);
        bL.member7416(configType.offset2d);
        bL.member7390(configType.zoom2d);
        if (bL.member7393() > 0) {
            bL.member7390((bL.member7389() * 32) / bL.member7393());
        } else if (bL.getDataWidth() > 0) {
            bL.member7390((bL.member7389() * 32) / bL.getDataWidth());
        }
    } else if (bL.isSprite()) {
        bL.member6932(bG);
        bL.member6929(bJ);
    }
}
function b(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.member6884, bE);
}
ClientScriptOpCode._if_setobject.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, b);
};
ClientScriptOpCode._cc_setobject.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, b);
};
function aL(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.member6882, bE);
}
ClientScriptOpCode._if_setobject_nonum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aL);
};
ClientScriptOpCode._cc_setobject_nonum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aL);
};
function u(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.member6883, bE);
}
ClientScriptOpCode._if_setobject_alwaysnum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, u);
};
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, u);
};
function aw(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.member6884, bE);
}
ClientScriptOpCode._if_setobject_wearcol.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aw);
};
ClientScriptOpCode._cc_setobject_wearcol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aw);
};
function O(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.member6882, bE);
}
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, O);
};
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, O);
};
function i(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.member6883, bE);
}
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, i);
};
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, i);
};
function I(bJ: Component, bI: InterfaceDefinition, state: ClientScriptState) {
    let bE: Component | undefined | null;

    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    if (bH === -1 && bF === -1) {
        bJ.setDraggable(null);
    } else if (bF !== -1) {
        bE = interfaces.member7517(bH, bF);
        if (bE === null) {
            state.intStackPointer += 2;
            return true;
        } else {
            bJ.setDraggable(bE);
        }
    } else {
        bE = interfaces.getStaticComponent(bH);
        if (bE === null) {
            state.intStackPointer += 2;
            return true;
        } else {
            bJ.setDraggable(bE);
        }
    }
}
ClientScriptOpCode._if_setdraggable.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, I);
};
ClientScriptOpCode._cc_setdraggable.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, I);
};
function bx(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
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
}
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bx);
};
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bx);
};
function R(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setDragDeadZone(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setdragdeadzone.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, R);
};
ClientScriptOpCode._cc_setdragdeadzone.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, R);
};
function ax(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setDragDeadTime(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setdragdeadtime.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ax);
};
ClientScriptOpCode._cc_setdragdeadtime.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ax);
};
function z(bI: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bE = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    client.interfaceManager.member7518(bI, bE, bH, bG);
}
ClientScriptOpCode._if_dragpickup.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, z);
};
ClientScriptOpCode._cc_dragpickup.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, z);
};
function aZ(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetLeaveCursor(state.intStack[--state.intStackPointer]);
    bG.setTargetEnterCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settargetcursors.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aZ);
};
ClientScriptOpCode._cc_settargetcursors.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aZ);
};
function k(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetOpCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settargetopcursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, k);
};
ClientScriptOpCode._cc_settargetopcursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, k);
};
ClientScriptOpCode._if_gettargetmask.execute = (state) => {
    const bF = InterfaceCore.popStaticComponent(state);
    if (bF === null) {
        return true;
    } else {
        state.intStack[state.intStackPointer++] = client.interfaceManager.getServerActiveProperties(bF).getTargetMask();
    }
};
ClientScriptOpCode._cc_gettargetmask.execute = (state) => {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = client.interfaceManager.getServerActiveProperties(bF.member6988()).getTargetMask();
};
function ap(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetVerb(state.popString());
}
ClientScriptOpCode._if_settargetverb.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ap);
};
ClientScriptOpCode._cc_settargetverb.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ap);
};
function av(bG: Layer, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    bG.setScrollWidth(state.intStack[state.intStackPointer]);
    bG.setScrollHeight(state.intStack[state.intStackPointer + 1]);
    if (bG.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bG, false);
    }
}
ClientScriptOpCode._if_setscrollsize.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, av);
};
ClientScriptOpCode._cc_setscrollsize.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, av);
};
function a3(bG: Layer, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getScrollWidth();
}
ClientScriptOpCode._if_getscrollwidth.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a3);
};
ClientScriptOpCode._cc_getscrollwidth.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a3);
};
function aH(bG: Layer, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getScrollHeight();
}
ClientScriptOpCode._if_getscrollheight.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aH);
};
ClientScriptOpCode._cc_getscrollheight.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aH);
};
function a9(bG: Layer, bF: InterfaceDefinition, state: ClientScriptState) {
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
        client.delayedStateChange.setComponentScrollPos(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setscrollpos.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a9);
};
ClientScriptOpCode._cc_setscrollpos.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a9);
};
function bo(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getRGB();
}
ClientScriptOpCode._if_getcolour.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bo);
};
ClientScriptOpCode._cc_getcolour.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bo);
};
function Q(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getScrollX();
}
ClientScriptOpCode._if_getscrollx.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, Q);
};
ClientScriptOpCode._cc_getscrollx.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, Q);
};
function P(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getScrollY();
}
ClientScriptOpCode._if_getscrolly.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, P);
};
ClientScriptOpCode._cc_getscrolly.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, P);
};
ClientScriptOpCode._if_gettop.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.interfaceManager.member7520();
};
function executeDebugButton(state: ClientScriptState, button: number) {
    state.intStackPointer -= 2;
    const componentId = state.intStack[state.intStackPointer];
    const slotId = state.intStack[state.intStackPointer + 1];
    const component = interfaces.member6988(componentId, slotId);
    if (component === null) {
        state.intStackPointer += 2;
        return true;
    }
    client.interfaceManager.member7521(component, componentId, slotId, button, '');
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
ClientScriptOpCode._if_debug_getcomcount.execute = (state) => {
    const bG = state.intStack[--state.intStackPointer];
    const bE = interfaces.getInterface(bG, false);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = bE.member7327().length;
};
ClientScriptOpCode._if_debug_getcomname.execute = (state) => {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = interfaces.getInterface(bH, false);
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
ClientScriptOpCode._if_debug_getservertriggers.execute = (state) => {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = interfaces.getInterface(bH, false);
    if (bE === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = bE.member7327()[bG].getServerTriggers();
};
function openInterfaceIds(): number[] {
    const ids: number[] = [];
    const top = client.interfaceManager.member7520();
    if (top !== -1) {
        ids.push(top);
    }
    const subInterfaces = client.interfaceManager.member7522();
    for (const key in subInterfaces) {
        const subInterface = subInterfaces[key];
        if (subInterface != null) {
            ids.push(subInterface.getInterfaceID());
        }
    }
    return ids;
}
ClientScriptOpCode._if_debug_getopenifcount.execute = (state) => {
    state.intStack[state.intStackPointer++] = openInterfaceIds().length;
};
ClientScriptOpCode._if_debug_getopenifid.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = openInterfaceIds()[index] ?? -1;
};
ClientScriptOpCode._if_debug_getname.execute = (state) => {
    const bG = state.intStack[--state.intStackPointer];
    const bE = interfaces.getInterface(bG, false);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    const bH = bE.getStaticComponent(0).member283();
    if (bH === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bH.substring(0, bH.indexOf(':'));
    }
};
ClientScriptOpCode._if_debug_target.execute = (state) => {
    state.intStackPointer -= 3;
    const bH = state.intStack[state.intStackPointer];
    const bG = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    const bI = interfaces.member6988((bH * Math.pow(2, 16)) | bG, bE);
    if (bI === null) {
        state.intStackPointer += 3;
        return true;
    }
    client.interfaceManager.member7523();
    client.interfaceManager.member7524(bI, bI.getOpBase() + '<col=ffffff>');
};
function s(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.setGraphicId(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7525(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setgraphic.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, s);
};
ClientScriptOpCode._cc_setgraphic.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, s);
};
function a1(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getGraphic$0();
}
ClientScriptOpCode._if_getgraphic.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a1);
};
ClientScriptOpCode._cc_getgraphic.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a1);
};
function aM(bH: Sprite, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.member6918(bF);
}
ClientScriptOpCode._if_setgraphicshadow.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aM);
};
ClientScriptOpCode._cc_setgraphicshadow.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aM);
};
function bm(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6912(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_set2dangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bm);
};
ClientScriptOpCode._cc_set2dangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bm);
};
function az(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.member6911();
}
ClientScriptOpCode._if_get2dangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, az);
};
ClientScriptOpCode._cc_get2dangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, az);
};
function j(bH: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    const bG = state.intStack[--state.intStackPointer];
    bH.member7380(ComponentModelType.MODEL);
    bH.member7383(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, j);
};
ClientScriptOpCode._cc_setmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, j);
};
function ak(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.member1886() === 1 ? bG.member7384() : -1;
}
ClientScriptOpCode._if_getmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ak);
};
ClientScriptOpCode._cc_getmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ak);
};
function U(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.member7469();
}
ClientScriptOpCode._if_getfontgraphic.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, U);
};
ClientScriptOpCode._cc_getfontgraphic.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, U);
};
function G(bI: Sprite, bH: InterfaceDefinition, state: ClientScriptState) {
    const bG = bI.member6953();
    const bE = bI.member6954();
    if (bG === null || bE === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = bG;
    state.intStack[state.intStackPointer++] = bE;
}
ClientScriptOpCode._cc_getgraphicdimensions.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, G);
};
ClientScriptOpCode._if_getgraphicdimensions.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, G);
};
function F(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6920(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setvflip.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, F);
};
ClientScriptOpCode._cc_setvflip.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, F);
};
function a4(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6922(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_sethflip.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a4);
};
ClientScriptOpCode._cc_sethflip.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a4);
};
function aS(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6914(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_settiling.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aS);
};
ClientScriptOpCode._cc_settiling.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aS);
};
function E(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7483(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7527(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settextantimacro.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, E);
};
ClientScriptOpCode._cc_settextantimacro.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, E);
};
function aQ(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6915(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setoutline.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aQ);
};
ClientScriptOpCode._cc_setoutline.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aQ);
};
function ad(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6923(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setalpha.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ad);
};
ClientScriptOpCode._cc_setalpha.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ad);
};
function W(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member6925(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7528(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setclickmask.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, W);
};
ClientScriptOpCode._cc_setclickmask.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, W);
};
function bA(bH: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    const bG = state.popString();
    bH.setText(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7529(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settext.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bA);
};
ClientScriptOpCode._cc_settext.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bA);
};
function n(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.objectStack[state.objectStackPointer++] = bG.getText();
}
ClientScriptOpCode._if_gettext.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, n);
};
ClientScriptOpCode._cc_gettext.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, n);
};
function aU(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7470(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7530(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settextfont.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aU);
};
ClientScriptOpCode._cc_settextfont.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aU);
};
function au(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.member7469();
}
ClientScriptOpCode._if_getfontmetrics.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, au);
};
ClientScriptOpCode._cc_getfontmetrics.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, au);
};
function aK(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    bG.member7476(state.intStack[state.intStackPointer]);
    bG.member7478(state.intStack[state.intStackPointer + 1]);
    bG.member7474(state.intStack[state.intStackPointer + 2]);
}
ClientScriptOpCode._if_settextalign.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aK);
};
ClientScriptOpCode._cc_settextalign.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aK);
};
function v(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7480(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_settextshadow.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, v);
};
ClientScriptOpCode._cc_settextshadow.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, v);
};
function X(bL: Text, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bK = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    const bG = bL.member7469();
    const bF = client.fontProvider.member3610(bG);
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
        HardCodedSprites.member6013(HardCodedSprites.member5998.modicon)
    );
    state.intStack[state.intStackPointer++] = bI;
}
ClientScriptOpCode._if_getcharindexatpos.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, X);
};
ClientScriptOpCode._cc_getcharindexatpos.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, X);
};
function bB(bK: Text, bI: InterfaceDefinition, state: ClientScriptState) {
    const bJ = state.intStack[--state.intStackPointer];
    const bF = bK.member7469();
    const bE = client.fontProvider.member3610(bF);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    const bH = FontRenderer.member3599(
        bK.getText(),
        bK.getCurrentWidth(),
        bK.member7473(),
        bE,
        bJ,
        HardCodedSprites.member6013(HardCodedSprites.member5998.modicon)
    );
    state.intStack[state.intStackPointer++] = bH[0];
    state.intStack[state.intStackPointer++] = bH[1];
}
ClientScriptOpCode._if_getcharposatindex.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bB);
};
ClientScriptOpCode._cc_getcharposatindex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bB);
};
function ai(bG: Rectangle, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7351(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setfill.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ai);
};
ClientScriptOpCode._cc_setfill.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ai);
};
function at(bH: Line, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer];
    bH.member7443(bE === 1);
}
ClientScriptOpCode._if_setlinedirection.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, at);
};
ClientScriptOpCode._cc_setlinedirection.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, at);
};
function aJ(bG: Line, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7441(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setlinewid.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aJ);
};
ClientScriptOpCode._cc_setlinewid.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aJ);
};
function N(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7482(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setmaxlines.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, N);
};
ClientScriptOpCode._cc_setmaxlines.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, N);
};
function bh(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    bG.setAspectWidth(state.intStack[state.intStackPointer]);
    bG.setAspectHeight(state.intStack[state.intStackPointer + 1]);
    client.interfaceManager.updateComponentDimensions(bG, bF);
    if (bG.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bG, false);
    }
}
ClientScriptOpCode._if_setaspect.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, bh);
};
ClientScriptOpCode._cc_setaspect.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, bh);
};
function am(bH: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bF = bH.member7391();
    bF[0] = state.intStack[state.intStackPointer];
    bF[1] = state.intStack[state.intStackPointer + 1];
}
ClientScriptOpCode._if_setmodelorigin.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, am);
};
ClientScriptOpCode._cc_setmodelorigin.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, am);
};
function a2(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7398(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setmodelorthog.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a2);
};
ClientScriptOpCode._cc_setmodelorthog.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a2);
};
function A(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 4;
    bG.member7403(state.intStack[state.intStackPointer]);
    bG.member7405(state.intStack[state.intStackPointer + 1]);
    bG.member7407(state.intStack[state.intStackPointer + 2]);
    bG.member7409(state.intStack[state.intStackPointer + 3]);
}
ClientScriptOpCode._if_setmodeltint.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, A);
};
ClientScriptOpCode._cc_setmodeltint.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, A);
};
function a(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7390(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7515(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelzoom.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a);
};
ClientScriptOpCode._cc_setmodelzoom.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a);
};
function T(bH: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.member7413(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7531(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelanim.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, T);
};
ClientScriptOpCode._cc_setmodelanim.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, T);
};
function an(bH: IfModel, bG: InterfaceDefinition, bF: ClientScriptState) {
    bH.member7380(ComponentModelType.PLAYER_BODY);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.member7383(userDetails.getSlotID());
    } else {
        bH.member7383(0);
    }
    bH.member7385(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayermodel_self.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, an);
};
ClientScriptOpCode._cc_setplayermodel_self.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, an);
};
ClientScriptOpCode._self_player_uid.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getUserDetails().getSlotID();
};
function M(bH: IfModel, bG: InterfaceDefinition, bF: ClientScriptState) {
    bH.member7380(ComponentModelType.PLAYER_HEAD);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.member7383(userDetails.getSlotID());
    } else {
        bH.member7383(0);
    }
    bH.member7385(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayerhead_self.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, M);
};
ClientScriptOpCode._cc_setplayerhead_self.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, M);
};
function ar(bI: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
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
        client.delayedStateChange.member7515(false, bI.getParentLayer$0());
        client.delayedStateChange.member7516(false, bI.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ar);
};
ClientScriptOpCode._cc_setmodelangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ar);
};
function C(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.member7389();
}
ClientScriptOpCode._if_getmodelzoom.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, C);
};
ClientScriptOpCode._cc_getmodelzoom.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, C);
};
function aq(bH: IfModel, state: ClientScriptState, bF: number) {
    const bG = bH.member7388();
    state.intStack[state.intStackPointer++] = bG[bF];
}
function g(bG: IfModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    aq(bG, bE, 0);
}
ClientScriptOpCode._if_getmodelangle_x.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, g);
};
ClientScriptOpCode._cc_getmodelangle_x.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, g);
};
function d(bG: IfModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    aq(bG, bE, 1);
}
ClientScriptOpCode._if_getmodelangle_y.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, d);
};
ClientScriptOpCode._cc_getmodelangle_y.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, d);
};
function c(bG: IfModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    aq(bG, bE, 2);
}
ClientScriptOpCode._if_getmodelangle_z.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, c);
};
ClientScriptOpCode._cc_getmodelangle_z.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, c);
};
function H(bH: IfModel, state: ClientScriptState, bF: number) {
    const bG = bH.member7415();
    state.intStack[state.intStackPointer++] = bG[bF];
}
function ah(bG: IfModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    H(bG, bE, 0);
}
ClientScriptOpCode._if_getmodelxof.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ah);
};
ClientScriptOpCode._cc_getmodelxof.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ah);
};
function ab(bG: IfModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    H(bG, bE, 1);
}
ClientScriptOpCode._if_getmodelyof.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ab);
};
ClientScriptOpCode._cc_getmodelyof.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ab);
};
function aV(bK: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.member1886() !== ComponentModelType.member7160) {
        throw new Error('1118 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.member7411();
    if (bE === undefined) {
        bE = new NPCTypeCustomisation({
            npcType: configType,
            body: true
        });
        bK.member7412(bE);
    }
    bE.setKey((NPCTypeCustomisation.nextBodyKey() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getModels().length) {
        throw new Error('1119 ' + bF);
    }
    bE.getModels()[bF] = bI;
}
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aV);
};
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aV);
};
function B(bK: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.member1886() !== ComponentModelType.NPC_HEAD) {
        throw new Error('1120 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.member7411();
    if (bE === undefined) {
        bE = new NPCTypeCustomisation({
            npcType: configType,
            body: false
        });
        bK.member7412(bE);
    }
    bE.setKey((NPCTypeCustomisation.nextHeadKey() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getHeadModels().length) {
        throw new Error('1121 ' + bF);
    }
    bE.getModels()[bF] = bI;
}
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, B);
};
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, B);
};
function aO(bM: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bP = state.intStack[--state.intStackPointer];
    const bK = state.intStack[--state.intStackPointer] - 1;
    let bN = bK;
    const bF = bM.member1886();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1122 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bM.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bH = bM.member7411();
    if (bH === undefined) {
        bH = new NPCTypeCustomisation({
            npcType: configType,
            body: bF === ComponentModelType.member7160
        });
        bM.member7412(bH);
    }
    let bG: number;
    if (bF === ComponentModelType.member7160) {
        bG = NPCTypeCustomisation.nextBodyKey();
    } else {
        bG = NPCTypeCustomisation.nextHeadKey();
    }
    bH.setKey((bG * Math.pow(2, 32)) | 4294967295);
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
}
ClientScriptOpCode._if_npc_setcustomrecol.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aO);
};
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aO);
};
function aR(bN: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bK = state.intStack[--state.intStackPointer];
    const bL = state.intStack[--state.intStackPointer] - 1;
    let bP = bL;
    const bF = bN.member1886();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1125 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bN.member7384());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bI = bN.member7411();
    if (bI === undefined) {
        bI = new NPCTypeCustomisation({
            npcType: configType,
            body: bF === ComponentModelType.member7160
        });
        bN.member7412(bI);
    }
    let bH: number;
    if (bF === ComponentModelType.member7160) {
        bH = NPCTypeCustomisation.nextBodyKey();
    } else {
        bH = NPCTypeCustomisation.nextHeadKey();
    }
    bI.setKey((bH * Math.pow(2, 32)) | 4294967295);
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
}
ClientScriptOpCode._if_npc_setcustomretex.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aR);
};
ClientScriptOpCode._cc_npc_setcustomretex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aR);
};
function V(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7380(ComponentModelType.NPC_HEAD);
    bG.member7412(undefined);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setnpchead.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, V);
};
ClientScriptOpCode._cc_setnpchead.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, V);
};
function q(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7380(ComponentModelType.member7160);
    bG.member7412(undefined);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setnpcmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, q);
};
ClientScriptOpCode._cc_setnpcmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, q);
};
function ay(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7380(ComponentModelType.PLAYER_BODY);
    bG.member7383(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.member7526(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayermodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, ay);
};
ClientScriptOpCode._cc_setplayermodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, ay);
};
function aP(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setMouseOverCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setmouseovercursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aP);
};
ClientScriptOpCode._cc_setmouseovercursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aP);
};
function aT(bG: ClientModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 10;
    aX[0] = state.intStack[state.intStackPointer + 6];
    aX[1] = -state.intStack[state.intStackPointer + 7];
    aX[2] = state.intStack[state.intStackPointer + 8];
    aX = vec3.normalize(aX);
    bG.setModelLighting(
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
}
ClientScriptOpCode._if_setmodellighting.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aT);
};
ClientScriptOpCode._cc_setmodellighting.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aT);
};
function aE(bG: ClientModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    bG.resetModelLighting();
}
ClientScriptOpCode._if_resetmodellighting.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, aE);
};
ClientScriptOpCode._cc_resetmodellighting.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, aE);
};
ClientScriptOpCode._if_get_gamescreen.execute = (state) => {
    const bF = client.interfaceManager.member7537();
    state.intStack[state.intStackPointer++] = bF === undefined ? -1 : bF.getParentLayer$0();
};
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (state) => {
    client.interfaceManager.member7538(state.intStack[--state.intStackPointer] === 1);
};
function triggerComponentOp(op: number, component: Component): void {
    if (op < 1 || op > 10) {
        throw new Error('1128 ' + op);
    }
    client.interfaceManager.member7521(component, component.getInterfaceID(), component.getStaticID(), op, '');
}
ClientScriptOpCode._cc_triggerop.execute = (state) => {
    const active = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    triggerComponentOp(state.intStack[--state.intStackPointer], active.member6988());
};
ClientScriptOpCode._if_triggerop.execute = (state) => {
    state.intStackPointer -= 3;
    const bE = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    const bI = state.intStack[state.intStackPointer + 2];
    const bH = interfaces.member6988(bE, bF);
    if (bH === null) {
        state.intStackPointer += 3;
        return true;
    }
    triggerComponentOp(bI, bH);
};
