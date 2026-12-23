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

function componentSetParamInt(bJ: Component, bH: InterfaceDefinition, state: ClientScriptState) {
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
    return InterfaceCore.withStaticComponent(state, componentSetParamInt);
};
ClientScriptOpCode._cc_setparam_int.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetParamInt);
};
ClientScriptOpCode._cc_setparam.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetParamInt);
};
function componentSetParamString(bJ: Component, bH: InterfaceDefinition, state: ClientScriptState) {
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
    return InterfaceCore.withStaticComponent(state, componentSetParamString);
};
ClientScriptOpCode._cc_setparam_string.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetParamString);
};
function componentSetRecol(bJ: IfModel, bI: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.setRecolour(bF, bH, bE);
    if (bJ.getStaticID() === -1 && !bI.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentRecolour(false, bJ.getParentLayer$0(), bF);
    }
}
ClientScriptOpCode._if_setrecol.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetRecol);
};
ClientScriptOpCode._cc_setrecol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetRecol);
};
function componentSetRetex(bJ: IfModel, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    const bF = state.intStack[state.intStackPointer];
    const bI = state.intStack[state.intStackPointer + 1];
    const bE = state.intStack[state.intStackPointer + 2];
    if (bF < 0 || bF >= MODEL_OVERRIDE_SLOTS) {
        return;
    }
    bJ.setRetexture(bF, bI, bE);
    if (bJ.getStaticID() === -1 && !bH.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentRetexture(false, bJ.getParentLayer$0(), bF);
    }
}
ClientScriptOpCode._if_setretex.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetRetex);
};
ClientScriptOpCode._cc_setretex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetRetex);
};
function componentSetFontMono(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setFontMono(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentFontMono(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setfontmono.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetFontMono);
};
ClientScriptOpCode._cc_setfontmono.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetFontMono);
};
ClientScriptOpCode._cc_param.execute = (state) => {
    const bF = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const bI = bF.getComponent();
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
function componentSetPosition(bI: Component, bH: InterfaceDefinition, state: ClientScriptState) {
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
    return InterfaceCore.withStaticComponent(state, componentSetPosition);
};
ClientScriptOpCode._cc_setposition.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetPosition);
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
function componentSetSize(bI: IfModel, bH: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 4;
    bI.setDataWidth(state.intStack[state.intStackPointer]);
    bI.setDataHeight(state.intStack[state.intStackPointer + 1]);
    if (bI.isModel()) {
        bI.setModelWidth(0);
        bI.setModelHeight(0);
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
    return InterfaceCore.withStaticComponent(state, componentSetSize);
};
ClientScriptOpCode._cc_setsize.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetSize);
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
        client.delayedStateChange.setComponentHidden(false, bH.getParentLayer$0());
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
function componentSetColour(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer];
    bH.setColour(bE);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentColour(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setcolour.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetColour);
};
ClientScriptOpCode._cc_setcolour.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetColour);
};
function componentSetTrans(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setAlpha(255 - state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settrans.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTrans);
};
ClientScriptOpCode._cc_settrans.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTrans);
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
function componentSetOp(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer] - 1;
    if (bE < 0 || bE > 9) {
        state.objectStackPointer--;
        return;
    }
    bH.setOp(bE, state.popString());
}
ClientScriptOpCode._if_setop.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetOp);
};
ClientScriptOpCode._cc_setop.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetOp);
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
    let bE = bG.getComponent().getOp(bH);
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
function componentGetOpBase(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    if (bG.getOpBase() === null) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = bG.getOpBase();
    }
}
ClientScriptOpCode._if_getopbase.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetOpBase);
};
ClientScriptOpCode._cc_getopbase.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetOpBase);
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
    const bJ = bI.getComponent();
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
function componentClearOps(bG: Component, bF: InterfaceDefinition, bE: ClientScriptState) {
    bG.clearOps();
}
ClientScriptOpCode._if_clearops.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentClearOps);
};
ClientScriptOpCode._cc_clearops.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentClearOps);
};
function componentSetNoClickThrough(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setNoClickThrough(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setnoclickthrough.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetNoClickThrough);
};
ClientScriptOpCode._cc_setnoclickthrough.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetNoClickThrough);
};
function componentSetOpCursor(bI: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bH = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    if (bE >= 1 && bE <= 10) {
        bI.setOpCursor(bE - 1, bH);
    }
}
ClientScriptOpCode._if_setopcursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetOpCursor);
};
ClientScriptOpCode._cc_setopcursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetOpCursor);
};
function componentSetPauseText(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setPauseText(state.popString());
}
ClientScriptOpCode._if_setpausetext.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetPauseText);
};
ClientScriptOpCode._cc_setpausetext.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetPauseText);
};
function ao(bL: IfModel | Sprite, bK: InterfaceDefinition, bG: boolean, bJ: number, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bE = state.intStack[state.intStackPointer + 1];
    if (bL.getStaticID() === -1 && !bK.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentObject(false, bL.getParentLayer$0());
        client.delayedStateChange.setComponentModelAngles(false, bL.getParentLayer$0());
        client.delayedStateChange.setComponentModelOffsets(false, bL.getParentLayer$0());
    }
    if (bH === -1) {
        if (bL.isModel()) {
            bL.setModelType(ComponentModelType.MODEL);
            bL.setModelId(-1);
        }
        bL.setObjId(-1);
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, bH);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    bL.setObjId(bH);
    bL.setObjCount(bE);
    if (bL.isModel()) {
        bL.setWearColours(bG);
        bL.setModelAngles(configType.angle2d);
        bL.setModelOffsets(configType.offset2d);
        bL.setModelZoom(configType.zoom2d);
        if (bL.getModelWidth() > 0) {
            bL.setModelZoom((bL.getModelZoom() * 32) / bL.getModelWidth());
        } else if (bL.getDataWidth() > 0) {
            bL.setModelZoom((bL.getModelZoom() * 32) / bL.getDataWidth());
        }
    } else if (bL.isSprite()) {
        bL.setWearColours(bG);
        bL.setObjCountMode(bJ);
    }
}
function componentSetObject(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.STACKABLE, bE);
}
ClientScriptOpCode._if_setobject.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObject);
};
ClientScriptOpCode._cc_setobject.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObject);
};
function componentSetObjectNoNum(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.NEVER, bE);
}
ClientScriptOpCode._if_setobject_nonum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObjectNoNum);
};
ClientScriptOpCode._cc_setobject_nonum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObjectNoNum);
};
function componentSetObjectAlwaysNum(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, false, ObjCountMode.ALWAYS, bE);
}
ClientScriptOpCode._if_setobject_alwaysnum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObjectAlwaysNum);
};
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObjectAlwaysNum);
};
function componentSetObjectWearCol(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.STACKABLE, bE);
}
ClientScriptOpCode._if_setobject_wearcol.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObjectWearCol);
};
ClientScriptOpCode._cc_setobject_wearcol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObjectWearCol);
};
function componentSetObjectWearColNoNum(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.NEVER, bE);
}
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObjectWearColNoNum);
};
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObjectWearColNoNum);
};
function componentSetObjectWearColAlwaysNum(bG: IfModel | Sprite, bF: InterfaceDefinition, bE: ClientScriptState) {
    return ao(bG, bF, true, ObjCountMode.ALWAYS, bE);
}
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetObjectWearColAlwaysNum);
};
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetObjectWearColAlwaysNum);
};
function componentSetDraggable(bJ: Component, bI: InterfaceDefinition, state: ClientScriptState) {
    let bE: Component | undefined | null;

    state.intStackPointer -= 2;
    const bH = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    if (bH === -1 && bF === -1) {
        bJ.setDraggable(null);
    } else if (bF !== -1) {
        bE = interfaces.resolveComponent(bH, bF);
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
    return InterfaceCore.withStaticComponent(state, componentSetDraggable);
};
ClientScriptOpCode._cc_setdraggable.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetDraggable);
};
function componentSetDragRenderBehaviour(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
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
    return InterfaceCore.withStaticComponent(state, componentSetDragRenderBehaviour);
};
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetDragRenderBehaviour);
};
function componentSetDragDeadZone(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setDragDeadZone(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setdragdeadzone.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetDragDeadZone);
};
ClientScriptOpCode._cc_setdragdeadzone.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetDragDeadZone);
};
function componentSetDragDeadTime(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setDragDeadTime(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setdragdeadtime.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetDragDeadTime);
};
ClientScriptOpCode._cc_setdragdeadtime.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetDragDeadTime);
};
function componentDragPickup(bI: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bE = state.intStack[state.intStackPointer];
    const bH = state.intStack[state.intStackPointer + 1];
    client.interfaceManager.startComponentDrag(bI, bE, bH, bG);
}
ClientScriptOpCode._if_dragpickup.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentDragPickup);
};
ClientScriptOpCode._cc_dragpickup.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentDragPickup);
};
function componentSetTargetCursors(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetLeaveCursor(state.intStack[--state.intStackPointer]);
    bG.setTargetEnterCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settargetcursors.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTargetCursors);
};
ClientScriptOpCode._cc_settargetcursors.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTargetCursors);
};
function componentSetTargetOpCursor(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetOpCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_settargetopcursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTargetOpCursor);
};
ClientScriptOpCode._cc_settargetopcursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTargetOpCursor);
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
    state.intStack[state.intStackPointer++] = client.interfaceManager.getServerActiveProperties(bF.getComponent()).getTargetMask();
};
function componentSetTargetVerb(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTargetVerb(state.popString());
}
ClientScriptOpCode._if_settargetverb.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTargetVerb);
};
ClientScriptOpCode._cc_settargetverb.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTargetVerb);
};
function componentSetScrollSize(bG: Layer, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    bG.setScrollWidth(state.intStack[state.intStackPointer]);
    bG.setScrollHeight(state.intStack[state.intStackPointer + 1]);
    if (bG.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bG, false);
    }
}
ClientScriptOpCode._if_setscrollsize.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetScrollSize);
};
ClientScriptOpCode._cc_setscrollsize.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetScrollSize);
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
    bG.setScrollX(state.intStack[state.intStackPointer]);
    if (bG.getScrollX() > bG.getScrollWidth() - bG.getCurrentWidth()) {
        bG.setScrollX(bG.getScrollWidth() - bG.getCurrentWidth());
    }
    if (bG.getScrollX() < 0) {
        bG.setScrollX(0);
    }
    bG.setScrollY(state.intStack[state.intStackPointer + 1]);
    if (bG.getScrollY() > bG.getScrollHeight() - bG.getCurrentHeight()) {
        bG.setScrollY(bG.getScrollHeight() - bG.getCurrentHeight());
    }
    if (bG.getScrollY() < 0) {
        bG.setScrollY(0);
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
    const component = interfaces.getComponent(componentId, slotId);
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
    state.intStack[state.intStackPointer++] = bE.getStaticComponents().length;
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
    const bI = bE.getStaticComponents()[bG].getDebugName();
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
    state.intStack[state.intStackPointer++] = bE.getStaticComponents()[bG].getServerTriggers();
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
    const bH = bE.getStaticComponent(0).getDebugName();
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
    const bI = interfaces.getComponent((bH * Math.pow(2, 16)) | bG, bE);
    if (bI === null) {
        state.intStackPointer += 3;
        return true;
    }
    client.interfaceManager.member7523();
    client.interfaceManager.member7524(bI, bI.getOpBase() + '<col=ffffff>');
};
function componentSetGraphic(bH: Component, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.setGraphicId(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentGraphic(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setgraphic.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetGraphic);
};
ClientScriptOpCode._cc_setgraphic.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetGraphic);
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
function componentSetGraphicShadow(bH: Sprite, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.setGraphicShadow(bF);
}
ClientScriptOpCode._if_setgraphicshadow.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetGraphicShadow);
};
ClientScriptOpCode._cc_setgraphicshadow.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetGraphicShadow);
};
function componentSet2dAngle(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setAngle2d(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_set2dangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSet2dAngle);
};
ClientScriptOpCode._cc_set2dangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSet2dAngle);
};
function componentGet2dAngle(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getAngle2d();
}
ClientScriptOpCode._if_get2dangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGet2dAngle);
};
ClientScriptOpCode._cc_get2dangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGet2dAngle);
};
function componentSetModel(bH: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    const bG = state.intStack[--state.intStackPointer];
    bH.setModelType(ComponentModelType.MODEL);
    bH.setModelId(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModel);
};
ClientScriptOpCode._cc_setmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModel);
};
function componentGetModel(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getModelType() === 1 ? bG.getModelId() : -1;
}
ClientScriptOpCode._if_getmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetModel);
};
ClientScriptOpCode._cc_getmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetModel);
};
function componentGetFontGraphic(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getFontId();
}
ClientScriptOpCode._if_getfontgraphic.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetFontGraphic);
};
ClientScriptOpCode._cc_getfontgraphic.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetFontGraphic);
};
function componentGetGraphicDimensions(bI: Sprite, bH: InterfaceDefinition, state: ClientScriptState) {
    const bG = bI.getGraphicWidth();
    const bE = bI.getGraphicHeight();
    if (bG === null || bE === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = bG;
    state.intStack[state.intStackPointer++] = bE;
}
ClientScriptOpCode._cc_getgraphicdimensions.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetGraphicDimensions);
};
ClientScriptOpCode._if_getgraphicdimensions.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetGraphicDimensions);
};
function componentSetVFlip(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setVerticalFlip(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setvflip.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetVFlip);
};
ClientScriptOpCode._cc_setvflip.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetVFlip);
};
function a4(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setHorizontalFlip(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_sethflip.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a4);
};
ClientScriptOpCode._cc_sethflip.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a4);
};
function componentSetTiling(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTiling(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_settiling.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTiling);
};
ClientScriptOpCode._cc_settiling.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTiling);
};
function componentSetTextAntiMacro(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setAntiMacro(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentTextAntiMacro(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settextantimacro.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTextAntiMacro);
};
ClientScriptOpCode._cc_settextantimacro.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTextAntiMacro);
};
function componentSetOutline(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setOutline(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setoutline.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetOutline);
};
ClientScriptOpCode._cc_setoutline.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetOutline);
};
function componentSetAlpha(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setAlphaEnabled(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setalpha.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetAlpha);
};
ClientScriptOpCode._cc_setalpha.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetAlpha);
};
function componentSetClickMask(bG: Sprite, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setClickMask(state.intStack[--state.intStackPointer] === 1);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentClickMask(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setclickmask.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetClickMask);
};
ClientScriptOpCode._cc_setclickmask.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetClickMask);
};
function componentSetText(bH: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    const bG = state.popString();
    bH.setText(bG);
    if (bH.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentText(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settext.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetText);
};
ClientScriptOpCode._cc_settext.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetText);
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
function componentSetTextFont(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setFontId(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentFont(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_settextfont.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTextFont);
};
ClientScriptOpCode._cc_settextfont.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTextFont);
};
function componentGetFontMetrics(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getFontId();
}
ClientScriptOpCode._if_getfontmetrics.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetFontMetrics);
};
ClientScriptOpCode._cc_getfontmetrics.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetFontMetrics);
};
function componentSetTextAlign(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 3;
    bG.setHorizontalAlignment(state.intStack[state.intStackPointer]);
    bG.setVerticalAlignment(state.intStack[state.intStackPointer + 1]);
    bG.setLineHeight(state.intStack[state.intStackPointer + 2]);
}
ClientScriptOpCode._if_settextalign.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTextAlign);
};
ClientScriptOpCode._cc_settextalign.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTextAlign);
};
function componentSetTextShadow(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setTextShadow(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_settextshadow.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetTextShadow);
};
ClientScriptOpCode._cc_settextshadow.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetTextShadow);
};
function componentGetCharIndexAtPos(bL: Text, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bK = state.intStack[--state.intStackPointer];
    const bE = state.intStack[--state.intStackPointer];
    const bG = bL.getFontId();
    const bF = client.fontProvider.member3610(bG);
    if (bF === null) {
        state.intStackPointer += 2;
        return true;
    }
    const bI = FontRenderer.member3600(
        bL.getText(),
        bL.getCurrentWidth(),
        bL.getLineHeight(),
        bF,
        bE,
        bK,
        HardCodedSprites.member6013(HardCodedSprites.member5998.modicon)
    );
    state.intStack[state.intStackPointer++] = bI;
}
ClientScriptOpCode._if_getcharindexatpos.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetCharIndexAtPos);
};
ClientScriptOpCode._cc_getcharindexatpos.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetCharIndexAtPos);
};
function componentGetCharPosAtIndex(bK: Text, bI: InterfaceDefinition, state: ClientScriptState) {
    const bJ = state.intStack[--state.intStackPointer];
    const bF = bK.getFontId();
    const bE = client.fontProvider.member3610(bF);
    if (bE === null) {
        state.intStackPointer++;
        return true;
    }
    const bH = FontRenderer.member3599(
        bK.getText(),
        bK.getCurrentWidth(),
        bK.getLineHeight(),
        bE,
        bJ,
        HardCodedSprites.member6013(HardCodedSprites.member5998.modicon)
    );
    state.intStack[state.intStackPointer++] = bH[0];
    state.intStack[state.intStackPointer++] = bH[1];
}
ClientScriptOpCode._if_getcharposatindex.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetCharPosAtIndex);
};
ClientScriptOpCode._cc_getcharposatindex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetCharPosAtIndex);
};
function componentSetFill(bG: Rectangle, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.member7351(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setfill.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetFill);
};
ClientScriptOpCode._cc_setfill.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetFill);
};
function componentSetLineDirection(bH: Line, bG: InterfaceDefinition, state: ClientScriptState) {
    const bE = state.intStack[--state.intStackPointer];
    bH.setReverseDirection(bE === 1);
}
ClientScriptOpCode._if_setlinedirection.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetLineDirection);
};
ClientScriptOpCode._cc_setlinedirection.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetLineDirection);
};
function componentSetLineWid(bG: Line, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setLineWidth(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setlinewid.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetLineWid);
};
ClientScriptOpCode._cc_setlinewid.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetLineWid);
};
function componentSetMaxLines(bG: Text, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setMaxLines(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setmaxlines.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetMaxLines);
};
ClientScriptOpCode._cc_setmaxlines.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetMaxLines);
};
function componentSetAspect(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    bG.setAspectWidth(state.intStack[state.intStackPointer]);
    bG.setAspectHeight(state.intStack[state.intStackPointer + 1]);
    client.interfaceManager.updateComponentDimensions(bG, bF);
    if (bG.isLayer()) {
        client.interfaceManager.calculateLayerDimensions(bG, false);
    }
}
ClientScriptOpCode._if_setaspect.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetAspect);
};
ClientScriptOpCode._cc_setaspect.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetAspect);
};
function componentSetModelOrigin(bH: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const bF = bH.getModelOrigin();
    bF[0] = state.intStack[state.intStackPointer];
    bF[1] = state.intStack[state.intStackPointer + 1];
}
ClientScriptOpCode._if_setmodelorigin.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModelOrigin);
};
ClientScriptOpCode._cc_setmodelorigin.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelOrigin);
};
function a2(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setOrthographic(state.intStack[--state.intStackPointer] === 1);
}
ClientScriptOpCode._if_setmodelorthog.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, a2);
};
ClientScriptOpCode._cc_setmodelorthog.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, a2);
};
function componentSetModelTint(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 4;
    bG.setTintHue(state.intStack[state.intStackPointer]);
    bG.setTintSaturation(state.intStack[state.intStackPointer + 1]);
    bG.setTintLuminance(state.intStack[state.intStackPointer + 2]);
    bG.setTintWeight(state.intStack[state.intStackPointer + 3]);
}
ClientScriptOpCode._if_setmodeltint.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModelTint);
};
ClientScriptOpCode._cc_setmodeltint.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelTint);
};
function componentSetModelZoom(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setModelZoom(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModelAngles(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelzoom.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModelZoom);
};
ClientScriptOpCode._cc_setmodelzoom.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelZoom);
};
function componentSetModelAnim(bH: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
    const bF = state.intStack[--state.intStackPointer];
    bH.setModelSequence(bF);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModelAnimation(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelanim.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModelAnim);
};
ClientScriptOpCode._cc_setmodelanim.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelAnim);
};
function componentSetPlayerModelSelf(bH: IfModel, bG: InterfaceDefinition, bF: ClientScriptState) {
    bH.setModelType(ComponentModelType.PLAYER_BODY);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.setModelId(userDetails.getSlotID());
    } else {
        bH.setModelId(0);
    }
    bH.setModelExtraId(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayermodel_self.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetPlayerModelSelf);
};
ClientScriptOpCode._cc_setplayermodel_self.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetPlayerModelSelf);
};
ClientScriptOpCode._self_player_uid.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getUserDetails().getSlotID();
};
function componentSetPlayerHeadSelf(bH: IfModel, bG: InterfaceDefinition, bF: ClientScriptState) {
    bH.setModelType(ComponentModelType.PLAYER_HEAD);
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        bH.setModelId(userDetails.getSlotID());
    } else {
        bH.setModelId(0);
    }
    bH.setModelExtraId(0);
    if (bH.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bH.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayerhead_self.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetPlayerHeadSelf);
};
ClientScriptOpCode._cc_setplayerhead_self.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetPlayerHeadSelf);
};
function componentSetModelAngle(bI: IfModel, bG: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 6;
    const bH = bI.getModelOffsets();
    bH[0] = state.intStack[state.intStackPointer];
    bH[1] = state.intStack[state.intStackPointer + 1];
    const bF = bI.getModelAngles();
    bF[0] = state.intStack[state.intStackPointer + 2];
    bF[1] = state.intStack[state.intStackPointer + 3];
    bF[2] = state.intStack[state.intStackPointer + 4];
    bI.setModelZoom(state.intStack[state.intStackPointer + 5]);
    if (bI.getStaticID() === -1 && !bG.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModelAngles(false, bI.getParentLayer$0());
        client.delayedStateChange.setComponentModelOffsets(false, bI.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setmodelangle.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetModelAngle);
};
ClientScriptOpCode._cc_setmodelangle.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelAngle);
};
function componentGetModelZoom(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = bG.getModelZoom();
}
ClientScriptOpCode._if_getmodelzoom.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentGetModelZoom);
};
ClientScriptOpCode._cc_getmodelzoom.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentGetModelZoom);
};
function aq(bH: IfModel, state: ClientScriptState, bF: number) {
    const bG = bH.getModelAngles();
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
    const bG = bH.getModelOffsets();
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
function componentNpcSetCustomBodyModel(bK: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.getModelType() !== ComponentModelType.member7160) {
        throw new Error('1118 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.getModelId());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.getNpcCustomisation();
    if (bE === undefined) {
        bE = new NPCTypeCustomisation({
            npcType: configType,
            body: true
        });
        bK.setNpcCustomisation(bE);
    }
    bE.setKey((NPCTypeCustomisation.nextBodyKey() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getModels().length) {
        throw new Error('1119 ' + bF);
    }
    bE.getModels()[bF] = bI;
}
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentNpcSetCustomBodyModel);
};
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentNpcSetCustomBodyModel);
};
function componentNpcSetCustomHeadModel(bK: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bI = state.intStack[--state.intStackPointer];
    const bF = state.intStack[--state.intStackPointer] - 1;
    if (bK.getModelType() !== ComponentModelType.NPC_HEAD) {
        throw new Error('1120 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bK.getModelId());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bE = bK.getNpcCustomisation();
    if (bE === undefined) {
        bE = new NPCTypeCustomisation({
            npcType: configType,
            body: false
        });
        bK.setNpcCustomisation(bE);
    }
    bE.setKey((NPCTypeCustomisation.nextHeadKey() * Math.pow(2, 32)) | 4294967295);
    if (bF < 0 || bF >= configType.getHeadModels().length) {
        throw new Error('1121 ' + bF);
    }
    bE.getModels()[bF] = bI;
}
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentNpcSetCustomHeadModel);
};
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentNpcSetCustomHeadModel);
};
function componentNpcSetCustomRecol(bM: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bP = state.intStack[--state.intStackPointer];
    const bK = state.intStack[--state.intStackPointer] - 1;
    let bN = bK;
    const bF = bM.getModelType();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1122 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bM.getModelId());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bH = bM.getNpcCustomisation();
    if (bH === undefined) {
        bH = new NPCTypeCustomisation({
            npcType: configType,
            body: bF === ComponentModelType.member7160
        });
        bM.setNpcCustomisation(bH);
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
    return InterfaceCore.withStaticComponent(state, componentNpcSetCustomRecol);
};
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentNpcSetCustomRecol);
};
function componentNpcSetCustomRetex(bN: IfModel, bJ: InterfaceDefinition, state: ClientScriptState) {
    const bK = state.intStack[--state.intStackPointer];
    const bL = state.intStack[--state.intStackPointer] - 1;
    let bP = bL;
    const bF = bN.getModelType();
    if (bF !== ComponentModelType.member7160 && bF !== ComponentModelType.NPC_HEAD) {
        throw new Error('1125 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, bN.getModelId());
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    let bI = bN.getNpcCustomisation();
    if (bI === undefined) {
        bI = new NPCTypeCustomisation({
            npcType: configType,
            body: bF === ComponentModelType.member7160
        });
        bN.setNpcCustomisation(bI);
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
    return InterfaceCore.withStaticComponent(state, componentNpcSetCustomRetex);
};
ClientScriptOpCode._cc_npc_setcustomretex.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentNpcSetCustomRetex);
};
function componentSetNpcHead(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setModelType(ComponentModelType.NPC_HEAD);
    bG.setNpcCustomisation(undefined);
    bG.setModelId(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setnpchead.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetNpcHead);
};
ClientScriptOpCode._cc_setnpchead.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetNpcHead);
};
function componentSetNpcModel(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setModelType(ComponentModelType.member7160);
    bG.setNpcCustomisation(undefined);
    bG.setModelId(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setnpcmodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetNpcModel);
};
ClientScriptOpCode._cc_setnpcmodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetNpcModel);
};
function componentSetPlayerModel(bG: IfModel, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setModelType(ComponentModelType.PLAYER_BODY);
    bG.setModelId(state.intStack[--state.intStackPointer]);
    if (bG.getStaticID() === -1 && !bF.getDisableClientPredictionsRollback()) {
        client.delayedStateChange.setComponentModel(false, bG.getParentLayer$0());
    }
}
ClientScriptOpCode._if_setplayermodel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetPlayerModel);
};
ClientScriptOpCode._cc_setplayermodel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetPlayerModel);
};
function componentSetMouseOverCursor(bG: Component, bF: InterfaceDefinition, state: ClientScriptState) {
    bG.setMouseOverCursor(state.intStack[--state.intStackPointer]);
}
ClientScriptOpCode._if_setmouseovercursor.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentSetMouseOverCursor);
};
ClientScriptOpCode._cc_setmouseovercursor.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetMouseOverCursor);
};
function componentSetModelLighting(bG: ClientModel, bF: InterfaceDefinition, state: ClientScriptState) {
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
    return InterfaceCore.withStaticComponent(state, componentSetModelLighting);
};
ClientScriptOpCode._cc_setmodellighting.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentSetModelLighting);
};
function componentResetModelLighting(bG: ClientModel, bF: InterfaceDefinition, bE: ClientScriptState) {
    bG.resetModelLighting();
}
ClientScriptOpCode._if_resetmodellighting.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, componentResetModelLighting);
};
ClientScriptOpCode._cc_resetmodellighting.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, componentResetModelLighting);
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
    triggerComponentOp(state.intStack[--state.intStackPointer], active.getComponent());
};
ClientScriptOpCode._if_triggerop.execute = (state) => {
    state.intStackPointer -= 3;
    const bE = state.intStack[state.intStackPointer];
    const bF = state.intStack[state.intStackPointer + 1];
    const bI = state.intStack[state.intStackPointer + 2];
    const bH = interfaces.getComponent(bE, bF);
    if (bH === null) {
        state.intStackPointer += 3;
        return true;
    }
    triggerComponentOp(bI, bH);
};
