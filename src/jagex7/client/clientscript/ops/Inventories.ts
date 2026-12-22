// 858 bootstrap.cck (module 640)
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
export const Inventories = {} as { init: typeof d };
let c;
let j;
let h;
const d = function (o) {
    c = o;
    j = InterfaceCore.member7319;
    h = InterfaceCore.member7324;
};
Inventories.init = d;
const b = function (r, q, state) {
    state.intStack[state.intStackPointer++] = r.getObjId();
};
ClientScriptOpCode._if_getinvobject.execute = function (state) {
    return h(state, b);
};
ClientScriptOpCode._cc_getinvobject.execute = function (state) {
    return j(state, b);
};
const k = function (r, q, state) {
    if (r.getObjId() !== -1) {
        state.intStack[state.intStackPointer++] = r.member6927();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._if_getinvcount.execute = function (state) {
    return h(state, k);
};
ClientScriptOpCode._cc_getinvcount.execute = function (state) {
    return j(state, k);
};
ClientScriptOpCode._inv_size.execute = function (state) {
    const o = state.intStack[--state.intStackPointer];
    const configType = c.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, o);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getSize();
};
ClientScriptOpCode._inv_freespace.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = c.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    const inventory = c.inventoryManager.getInventory(q, false);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = configType.getSize();
    } else {
        state.intStack[state.intStackPointer++] = inventory.getFreeSpace(configType);
    }
};
ClientScriptOpCode._inv_total.execute = function (state) {
    i(state, false);
};
ClientScriptOpCode._inv_totalparam.execute = function (state) {
    return e(state, false, false);
};
ClientScriptOpCode._inv_totalparam_stack.execute = function (state) {
    return e(state, false, true);
};
ClientScriptOpCode._inv_totalcat.execute = function (state) {
    return a(state, false);
};
ClientScriptOpCode._inv_stockbase.execute = function (state) {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStack[state.intStackPointer]];
    const configType = c.configProvider.getConfigType(Js5ConfigGroup.INVTYPE.groupId, r);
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
ClientScriptOpCode._inv_getobj.execute = function (state) {
    n(state, false);
};
ClientScriptOpCode._inv_getnum.execute = function (state) {
    m(state, false);
};
ClientScriptOpCode._invother_total.execute = function (state) {
    i(state, true);
};
ClientScriptOpCode._invother_getobj.execute = function (state) {
    n(state, true);
};
ClientScriptOpCode._invother_getnum.execute = function (state) {
    m(state, true);
};
var i = function (state, t) {
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const inventory = c.inventoryManager.getInventory(q, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getItemCount(o);
    }
};
var n = function (state, t) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const inventory = c.inventoryManager.getInventory(o, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getSlotItem(q);
    }
};
var m = function (state, t) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const inventory = c.inventoryManager.getInventory(o, t);
    if (inventory === null) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = inventory.getSlotTotal(q);
    }
};
var a = function (state, u) {
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const inventory = c.inventoryManager.getInventory(q, u);
    let totalCat = -1;
    if (inventory !== null) {
        totalCat = inventory.getTotalCat(o);
        if (totalCat === null) {
            state.intStackPointer += 2;
            return true;
        }
    }
    state.intStack[state.intStackPointer++] = totalCat;
};
var e = function (state, u, v) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const inventory = c.inventoryManager.getInventory(o, u);
    let totalParam = -1;
    if (inventory !== null) {
        totalParam = inventory.getTotalParam(t, v);
        if (totalParam === null) {
            state.intStackPointer += 2;
            return true;
        }
    }
    state.intStack[state.intStackPointer++] = totalParam;
};
