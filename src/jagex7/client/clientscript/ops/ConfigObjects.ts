// 858 bootstrap.bca (module 625)
import { client } from '../ScriptContext';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { ObjSearchEntry } from '../../../game/runetek5/config/objtype/ObjTypeList';
import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { ClientScriptOpCode as ops } from '../../../game/runetek5/script/ClientScriptOpCode';
import type { ClientScriptState } from '../ClientScriptState';

// A pending JS5 record suspends the script. Leave its arguments in place for the next tick.
function readObj(state: ClientScriptState, argumentsCount = 1): ObjType | null {
    const index = state.intStackPointer - argumentsCount;
    const obj: ObjType | null = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, state.intStack[index]);
    if (obj !== null) {
        state.intStackPointer = index;
    }
    return obj;
}

function intProperty(get: (obj: ObjType) => number) {
    return (state: ClientScriptState) => {
        const obj = readObj(state);
        if (obj === null) {
            return true;
        }
        state.intStack[state.intStackPointer++] = get(obj);
    };
}

function operation(inventory: boolean) {
    return (state: ClientScriptState) => {
        const obj = readObj(state, 2);
        if (obj === null) {
            return true;
        }
        const slot = state.intStack[state.intStackPointer + 1] - 1;
        const operations = inventory ? obj.inventoryOps : obj.groundOps;
        state.objectStack[state.objectStackPointer++] = slot >= 0 && slot < 5 ? (operations[slot] ?? '') : '';
    };
}

ops._oc_name.execute = (state) => {
    const obj = readObj(state);
    if (obj === null) {
        return true;
    }
    state.objectStack[state.objectStackPointer++] = obj.name;
};
ops._oc_op.execute = operation(false);
ops._oc_iop.execute = operation(true);
ops._oc_cost.execute = intProperty((obj) => obj.cost);
ops._oc_stackable.execute = intProperty((obj) => Number(obj.stackable === 1));
ops._oc_cert.execute = intProperty((obj) => (obj.certTemplate === -1 && obj.certLink >= 0 ? obj.certLink : obj.id));
ops._oc_uncert.execute = intProperty((obj) => (obj.certTemplate >= 0 && obj.certLink >= 0 ? obj.certLink : obj.id));
ops._oc_shard.execute = intProperty((obj) => (obj.shardTemplate === -1 && obj.shardLink >= 0 ? obj.shardLink : obj.id));
ops._oc_unshard.execute = intProperty((obj) => (obj.shardTemplate >= 0 && obj.shardLink >= 0 ? obj.shardLink : obj.id));
ops._oc_shardcount.execute = intProperty((obj) => obj.shardCount);
ops._oc_wearpos.execute = intProperty((obj) => obj.wearpos);
ops._oc_wearpos2.execute = intProperty((obj) => obj.wearpos2);
ops._oc_wearpos3.execute = intProperty((obj) => obj.wearpos3);
ops._oc_members.execute = intProperty((obj) => Number(obj.members));
ops._oc_category.execute = intProperty((obj) => obj.category);
ops._oc_hasvarobj.execute = intProperty((obj) => Number(obj.stackable === 2));
ops._oc_multistacksize.execute = intProperty((obj) => obj.multiStackSize);
ops._oc_minimenu_colour_overridden.execute = intProperty((obj) => Number(obj.minimenuColourOverridden));
ops._oc_minimenu_colour.execute = intProperty((obj) => {
    if (obj.minimenuColourOverridden) {
        return obj.minimenuColour;
    }
    const defaults = client.gameStateManager.getMiniMenuDefaults();
    return obj.members ? defaults.membersObjColour : defaults.freeObjColour;
});
ops._oc_param.execute = (state) => {
    const paramId = state.intStack[state.intStackPointer - 1];
    const obj = readObj(state, 2);
    const param: ParamType | null = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, paramId);
    if (obj === null) {
        return true;
    }
    if (param === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (param.isString()) {
        state.objectStack[state.objectStackPointer++] = obj.getStringParam(paramId, param.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = obj.getParam(paramId, param.getDefaultInt());
    }
};
ops._oc_icursor.execute = (state) => {
    const obj = readObj(state, 2);
    if (obj === null) {
        return true;
    }
    const index = state.intStack[state.intStackPointer + 1] - 1;
    state.intStack[state.intStackPointer++] = obj.getInventoryCursor(index);
};

const results: ObjSearchEntry[] = [];
let nextResult = 0;

function find(index: readonly ObjSearchEntry[], query: string, marketOnly: boolean): number {
    results.length = 0;
    nextResult = 0;
    for (const entry of index) {
        if (entry == null || (marketOnly && !entry.stockmarket) || !entry.name.toLowerCase().includes(query)) {
            continue;
        }
        if (results.length >= 250) {
            results.length = 0;
            return -1;
        }
        results.push(entry);
    }
    results.sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : 0));
    return results.length;
}

ops._oc_find.execute = (state) => {
    const list = client.configProvider.getObjTypeList();
    if (!list?.isSearchReady()) {
        return true;
    }
    const query = state.popString().toLowerCase();
    const marketOnly = state.intStack[--state.intStackPointer] === 1;
    state.intStack[state.intStackPointer++] = find(list.getSearchIndex(), query, marketOnly);
};
ops._oc_findnext.execute = (state) => {
    state.intStack[state.intStackPointer++] = nextResult < results.length ? results[nextResult++].id : -1;
};
ops._oc_findrestart.execute = () => {
    nextResult = 0;
};
