// 858 bootstrap.bgy (module 633)
import type { ClientScriptState } from '../ClientScriptState';
import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { EntityType } from '../../../game/runetek5/scene/EntityType';

function isNpc(entity: PlayerEntity | NPCEntity): entity is NPCEntity {
    return entity.getEntityType() === EntityType.NPC;
}

function activeNpc(state: ClientScriptState): NPCEntity {
    const entity = state.activeEntity;
    if (!entity || !isNpc(entity)) {
        throw new Error('NPC opcode requires an active NPC');
    }
    return entity;
}

ClientScriptOpCode._get_npc_stat.execute = (state) => {
    const d = state.intStack[--state.intStackPointer];
    const b = activeNpc(state);
    const g = b.member9508(d);
    const e = b.member9509(d);
    state.intStack[state.intStackPointer++] = g;
    state.intStack[state.intStackPointer++] = e;
};
ClientScriptOpCode._get_npc_name.execute = (state) => {
    const c = activeNpc(state);
    let multiNPC = c.getNpcType();
    if (multiNPC === null) {
        return true;
    }
    let b = multiNPC.getName();
    if (multiNPC.getMultiNPC() !== undefined) {
        multiNPC = multiNPC.getMultiNPC();
        if (multiNPC === undefined) {
            b = '';
        } else {
            b = multiNPC.getName();
        }
    }
    if (b === undefined) {
        b = '';
    }
    state.objectStack[state.objectStackPointer++] = b;
};
ClientScriptOpCode._get_npc_vislevel.execute = (state) => {
    const b = activeNpc(state);
    state.intStack[state.intStackPointer++] = b.getVisLevel();
};
ClientScriptOpCode._is_npc_active.execute = (state) => {
    const c = activeNpc(state);
    let active = false;
    const e = c.getNpcType();
    if (e === null) {
        return true;
    }
    if (e !== undefined) {
        active = e.getActive();
    }
    state.intStack[state.intStackPointer++] = active ? 1 : 0;
};
ClientScriptOpCode._is_npc_visible.execute = (state) => {
    const b = activeNpc(state);
    const d = b.getNpcType();
    if (d === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = d === undefined ? 0 : 1;
};
ClientScriptOpCode._npc_type.execute = (state) => {
    state.intStack[state.intStackPointer++] = activeNpc(state).getNpcTypeID();
};
