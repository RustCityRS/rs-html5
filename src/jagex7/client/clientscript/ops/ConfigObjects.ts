// 858 bootstrap.bca (module 625)
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const ConfigObjects = {} as { init: typeof b };
let a;
let configProvider;
let j;
const b = function (m, o, n) {
    a = m;
    configProvider = o;
    j = n;
};
ConfigObjects.init = b;
const g = function (state) {
    const n = state.intStack[--state.intStackPointer];
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, n);
    if (configType === null) {
        state.intStackPointer++;
    }
    return configType;
};
ClientScriptOpCode._oc_name.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.objectStack[state.objectStackPointer++] = m.getName();
};
ClientScriptOpCode._oc_op.execute = function (state) {
    state.intStackPointer -= 2;
    const n = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, n);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const o = configType.member9460();
    if (r >= 1 && r <= 5 && o[r - 1] !== undefined && o[r - 1] !== null) {
        state.objectStack[state.objectStackPointer++] = o[r - 1];
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._oc_iop.execute = function (state) {
    state.intStackPointer -= 2;
    const n = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, n);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const r = configType.member9461();
    if (q >= 1 && q <= 5 && r[q - 1] !== undefined && r[q - 1] !== null) {
        state.objectStack[state.objectStackPointer++] = r[q - 1];
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._oc_cost.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getCost();
};
ClientScriptOpCode._oc_stackable.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getStackable() === 1 ? 1 : 0;
};
ClientScriptOpCode._oc_cert.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    if (m.getCertTemplate() === -1 && m.getCertLink() >= 0) {
        state.intStack[state.intStackPointer++] = m.getCertLink();
    } else {
        state.intStack[state.intStackPointer++] = m.getID();
    }
};
ClientScriptOpCode._oc_uncert.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    if (m.getCertTemplate() >= 0 && m.getCertLink() >= 0) {
        state.intStack[state.intStackPointer++] = m.getCertLink();
    } else {
        state.intStack[state.intStackPointer++] = m.getID();
    }
};
ClientScriptOpCode._oc_shard.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    if (m.getShardTemplate() === -1 && m.getShardLink() >= 0) {
        state.intStack[state.intStackPointer++] = m.getShardLink();
    } else {
        state.intStack[state.intStackPointer++] = m.getID();
    }
};
ClientScriptOpCode._oc_unshard.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    if (m.getShardTemplate() >= 0 && m.getShardLink() >= 0) {
        state.intStack[state.intStackPointer++] = m.getShardLink();
    } else {
        state.intStack[state.intStackPointer++] = m.getID();
    }
};
ClientScriptOpCode._oc_shardcount.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getShardCount();
};
ClientScriptOpCode._oc_wearpos.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getWearPos();
};
ClientScriptOpCode._oc_wearpos2.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getWearPos2();
};
ClientScriptOpCode._oc_wearpos3.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getWearPos3();
};
ClientScriptOpCode._oc_members.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.isMembers() ? 1 : 0;
};
ClientScriptOpCode._oc_param.execute = function (state) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const n = state.intStack[state.intStackPointer + 1];
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, o);
    const r = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, n);
    if (configType === null || r === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (r.isString()) {
        state.objectStack[state.objectStackPointer++] = configType.member2915(n, r.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = configType.getParam(n, r.getDefaultInt());
    }
};
ClientScriptOpCode._oc_icursor.execute = function (state) {
    state.intStackPointer -= 2;
    const n = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1] - 1;
    const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, n);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member9468(q);
};
ClientScriptOpCode._oc_multistacksize.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.member9469();
};
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.hasMinimenuColourOverride() ? 1 : 0;
};
ClientScriptOpCode._oc_minimenu_colour.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    let minimenuColour;
    if (m.hasMinimenuColourOverride()) {
        minimenuColour = m.getMinimenuColour();
    } else if (m.isMembers()) {
        minimenuColour = j.getMiniMenuDefaults().member9473();
    } else {
        minimenuColour = j.getMiniMenuDefaults().member9474();
    }
    state.intStack[state.intStackPointer++] = minimenuColour;
};
let k = [];
let e = 0;
ClientScriptOpCode._oc_find.execute = function (state) {
    if (configProvider.getObjTypeList() === undefined) {
        return true;
    }
    if (!configProvider.getObjTypeList().member9476()) {
        return true;
    }
    const n = state.objectStack[--state.objectStackPointer].toLowerCase();
    const o = state.intStack[--state.intStackPointer] === 1;
    state.intStack[state.intStackPointer++] = c(n, o);
};
ClientScriptOpCode._oc_findnext.execute = function (state) {
    if (e >= k.length) {
        state.intStack[state.intStackPointer++] = -1;
        return;
    }
    state.intStack[state.intStackPointer++] = k[e++].id;
};
ClientScriptOpCode._oc_findrestart.execute = function (state) {
    e = 0;
};
var c = function (o, q) {
    k = [];
    e = 0;
    const objTypeList = configProvider.getObjTypeList();
    for (let n = 0; n < objTypeList.member9477(); n++) {
        const m = objTypeList.member9478(n);
        if (m === null || m === undefined) {
            continue;
        }
        if (q && !m.getStockMarket) {
            continue;
        }
        if (m.name.toLowerCase().indexOf(o) === -1) {
            continue;
        }
        if (k.length >= 250) {
            k.length = 0;
            return -1;
        }
        k[k.length] = m;
    }
    k.sort(d);
    return k.length;
};
var d = function (q, o) {
    const n = q.name;
    const m = o.name;
    if (n > m) {
        return 1;
    } else if (n < m) {
        return -1;
    } else {
        return 0;
    }
};
ClientScriptOpCode._oc_category.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getCategory();
};
ClientScriptOpCode._oc_hasvarobj.execute = function (state) {
    const m = g(state);
    if (m === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = m.getStackable() === 2 ? 1 : 0;
};
