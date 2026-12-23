// 858 bootstrap.cck (module 640)
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { client } from '../ScriptContext';
import type { ClientScriptState } from '../ClientScriptState';
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';

function b(r: Component, q: InterfaceDefinition, state: ClientScriptState) {
    state.intStack[state.intStackPointer++] = r.getObjId();
}
ClientScriptOpCode._if_getinvobject.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, b);
};
ClientScriptOpCode._cc_getinvobject.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, b);
};
function k(r: Component, q: InterfaceDefinition, state: ClientScriptState) {
    if (r.getObjId() !== -1) {
        state.intStack[state.intStackPointer++] = r.getObjCount();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
}
ClientScriptOpCode._if_getinvcount.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, k);
};
ClientScriptOpCode._cc_getinvcount.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, k);
};
ClientScriptOpCode._inv_size.execute = (state) => {
    const o = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, o);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getSize();
};
ClientScriptOpCode._inv_freespace.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    const inventory = client.inventoryManager.getInventory(q, false);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = configType.getSize();
    } else {
        state.intStack[state.intStackPointer++] = inventory.getFreeSpace(configType);
    }
};
ClientScriptOpCode._inv_total.execute = (state) => {
    i(state, false);
};
ClientScriptOpCode._inv_totalparam.execute = (state) => {
    return e(state, false, false);
};
ClientScriptOpCode._inv_totalparam_stack.execute = (state) => {
    return e(state, false, true);
};
ClientScriptOpCode._inv_totalcat.execute = (state) => {
    return a(state, false);
};
ClientScriptOpCode._inv_stockbase.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStack[state.intStackPointer]];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const u = state.intStack[state.intStackPointer + 1];
    let stockCounts = -1;
    const stockObjs = configType.getStockObjs();
    for (let v = 0; v < configType.getStockLength(); v++) {
        if (stockObjs[v] === u) {
            stockCounts = configType.getStockCounts(v);
            break;
        }
    }
    state.intStack[state.intStackPointer++] = stockCounts;
};
ClientScriptOpCode._inv_getobj.execute = (state) => {
    n(state, false);
};
ClientScriptOpCode._inv_getnum.execute = (state) => {
    m(state, false);
};
ClientScriptOpCode._invother_total.execute = (state) => {
    i(state, true);
};
ClientScriptOpCode._invother_getobj.execute = (state) => {
    n(state, true);
};
ClientScriptOpCode._invother_getnum.execute = (state) => {
    m(state, true);
};
function i(state: ClientScriptState, t: boolean) {
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const inventory = client.inventoryManager.getInventory(q, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getItemCount(o);
    }
}
function n(state: ClientScriptState, t: boolean) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const inventory = client.inventoryManager.getInventory(o, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getSlotItem(q);
    }
}
function m(state: ClientScriptState, t: boolean) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const inventory = client.inventoryManager.getInventory(o, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getSlotTotal(q);
    }
}
function a(state: ClientScriptState, u: boolean) {
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const inventory = client.inventoryManager.getInventory(q, u);
    let totalCat = -1;
    if (inventory !== null) {
        totalCat = inventory.getTotalCat(o);
        if (totalCat === null) {
            state.intStackPointer += 2;
            return true;
        }
    }
    state.intStack[state.intStackPointer++] = totalCat;
}
function e(state: ClientScriptState, u: boolean, v: boolean) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const inventory = client.inventoryManager.getInventory(o, u);
    let totalParam = -1;
    if (inventory !== null) {
        totalParam = inventory.getTotalParam(t, v);
        if (totalParam === null) {
            state.intStackPointer += 2;
            return true;
        }
    }
    state.intStack[state.intStackPointer++] = totalParam;
}
