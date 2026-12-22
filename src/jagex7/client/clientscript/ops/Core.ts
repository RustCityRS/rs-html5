// 858 bootstrap.ccm (module 631)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
export class Core {
    static init(_client) {
        client = _client;
    }
}
let client;
ClientScriptOpCode._push_constant_int.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.intOperands[state.commandPointer];
};
ClientScriptOpCode._push_var.execute = function (state) {
    const variable = state.objectOperands[state.commandPointer];
    let domain;
    if (state.intOperands[state.commandPointer] === 0) {
        domain = state.primaryVarDomains[variable.getDomain().serialID];
    } else {
        domain = state.secondaryVarDomains[variable.getDomain().serialID];
    }
    const type = variable.getScriptVarType().baseVarType;
    if (type === BaseVarType.INTEGER) {
        state.intStack[state.intStackPointer++] = domain.getVarValue(variable);
    } else if (type === BaseVarType.LONG) {
        var value = domain.getVarValue(variable);
        state.longStack[state.longStackPointer++] = domain.getVarValue(variable);
    } else if (type === BaseVarType.STRING) {
        var value = domain.getVarValue(variable);
        if (value === null) {
            value = 'null';
        }
        state.objectStack[state.objectStackPointer++] = value;
    } else {
        throw new Error('1425 ');
    }
};
ClientScriptOpCode._pop_var.execute = function (state) {
    const variable = state.objectOperands[state.commandPointer];
    let domain;
    if (state.intOperands[state.commandPointer] === 0) {
        domain = state.primaryVarDomains[variable.getDomain().serialID];
    } else {
        domain = state.secondaryVarDomains[variable.getDomain().serialID];
    }
    const c = variable.getScriptVarType().baseVarType;
    if (c === BaseVarType.INTEGER) {
        if (variable.getDomain() === VarDomainType.CLIENT) {
            client.delayedStateChange.member9505(false, variable);
        }
        domain.setVarValue(variable, state.intStack[--state.intStackPointer]);
    } else if (c === BaseVarType.LONG) {
        domain.setVarValue(variable, state.longStack[--state.longStackPointer]);
    } else if (c === BaseVarType.STRING) {
        if (variable.getDomain() === VarDomainType.CLIENT) {
            client.delayedStateChange.member9506(false, variable);
        }
        domain.setVarValue(variable, state.objectStack[--state.objectStackPointer]);
    } else {
        throw new Error('1426 ');
    }
};
ClientScriptOpCode._push_constant_string.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = state.objectOperands[state.commandPointer];
};
ClientScriptOpCode._branch.execute = function (state) {
    state.commandPointer += state.intOperands[state.commandPointer];
};
ClientScriptOpCode._branch_not.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] !== state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._branch_equals.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] === state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._branch_less_than.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] < state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._branch_greater_than.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] > state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._return.execute = function (state) {
    if (state.gosubFrameCursor === 0) {
        return;
    }
    const d = state.gosubFrames[--state.gosubFrameCursor];
    state.script = d.script;
    state.instructions = state.script.getInstructions();
    state.intOperands = state.script.getIntOperands();
    state.objectOperands = state.script.getObjectOperands();
    state.commandPointer = d.commandPointer;
    state.intLocals = d.intLocals;
    state.stringLocals = d.stringLocals;
    state.longLocals = d.longLocals;
};
ClientScriptOpCode._push_varbit.execute = function (state) {
    const d = state.objectOperands[state.commandPointer];
    let e;
    if (state.intOperands[state.commandPointer] === 0) {
        e = state.primaryVarDomains[d.getBaseVar().getDomain().serialID];
    } else {
        e = state.secondaryVarDomains[d.getBaseVar().getDomain().serialID];
    }
    state.intStack[state.intStackPointer++] = e.getVarBitValue(d);
};
ClientScriptOpCode._pop_varbit.execute = function (state) {
    const d = state.objectOperands[state.commandPointer];
    let e;
    if (state.intOperands[state.commandPointer] === 0) {
        e = state.primaryVarDomains[d.getBaseVar().getDomain().serialID];
    } else {
        e = state.secondaryVarDomains[d.getBaseVar().getDomain().serialID];
    }
    e.setVarBitValue(d, state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._branch_less_than_or_equals.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] <= state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._branch_greater_than_or_equals.execute = function (state) {
    state.intStackPointer -= 2;
    if (state.intStack[state.intStackPointer] >= state.intStack[state.intStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._push_int_local.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.intLocals[state.intOperands[state.commandPointer]];
};
ClientScriptOpCode._pop_int_local.execute = function (state) {
    state.intLocals[state.intOperands[state.commandPointer]] = state.intStack[--state.intStackPointer];
};
ClientScriptOpCode._push_string_local.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = state.stringLocals[state.intOperands[state.commandPointer]];
};
ClientScriptOpCode._pop_string_local.execute = function (state) {
    state.stringLocals[state.intOperands[state.commandPointer]] = state.objectStack[--state.objectStackPointer];
};
ClientScriptOpCode._join_string.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    state.objectStackPointer -= e;
    let d = '';
    for (let c = 0; c < e; c++) {
        d = d + state.objectStack[state.objectStackPointer + c];
    }
    state.objectStack[state.objectStackPointer++] = d;
};
ClientScriptOpCode._pop_int_discard.execute = function (state) {
    state.intStackPointer--;
};
ClientScriptOpCode._pop_string_discard.execute = function (state) {
    state.objectStackPointer--;
};
ClientScriptOpCode._gosub_with_params.onDecode = function (d, c) {
    ClientScriptHelpers.member7313(c[d], false);
};
ClientScriptOpCode._gosub_with_params.execute = function (state) {
    const j = state.intOperands[state.commandPointer];
    const byID = ClientScriptHelpers.getByID(j);
    if (byID === undefined) {
        throw new Error('1427 ' + j);
        return;
    }
    if (byID === null) {
        return true;
    }
    const d = new Array(byID.getIntLocalCount());
    const q = new Array(byID.getStringLocalCount());
    const h = new Array(byID.getLongLocalCount());
    const intParameterCount = byID.getIntParameterCount();
    for (var g = 0; g < intParameterCount; g++) {
        d[g] = state.intStack[state.intStackPointer - intParameterCount + g];
    }
    const stringParameterCount = byID.getStringParameterCount();
    for (g = 0; g < stringParameterCount; g++) {
        q[g] = state.objectStack[state.objectStackPointer - stringParameterCount + g];
    }
    const longParameterCount = byID.getLongParameterCount();
    for (g = 0; g < longParameterCount; g++) {
        h[g] = state.longStack[state.longStackPointer - longParameterCount + g];
    }
    if (state.intStackPointer < 0) {
        throw new Error('1428 ' + byID.getName());
    }
    if (state.objectStackPointer < 0) {
        throw new Error('1429 ');
    }
    if (state.longStackPointer < 0) {
        throw new Error('1430 ');
    }
    state.intStackPointer -= intParameterCount;
    state.objectStackPointer -= stringParameterCount;
    state.longStackPointer -= longParameterCount;
    const e = GoSubFrame();
    e.script = state.script;
    e.commandPointer = state.commandPointer;
    e.intLocals = state.intLocals;
    e.stringLocals = state.stringLocals;
    e.longLocals = state.longLocals;
    if (state.gosubFrameCursor >= state.gosubFrames.length) {
        throw new Error('1431 ' + state.gosubFrames.length + '1431 ');
    }
    state.gosubFrames[state.gosubFrameCursor++] = e;
    state.script = byID;
    state.instructions = byID.getInstructions();
    state.intOperands = byID.getIntOperands();
    state.objectOperands = byID.getObjectOperands();
    state.commandPointer = -1;
    state.intLocals = d;
    state.stringLocals = q;
    state.longLocals = h;
};
ClientScriptOpCode._define_array.execute = function (state) {
    const g = state.intOperands[state.commandPointer] >> 16;
    const e = state.intOperands[state.commandPointer] & 65535;
    const c = state.intStack[--state.intStackPointer];
    if (c < 0 || c > 5000) {
        throw new Error('1432 ' + c + '1432 ' + g);
    }
    state.arraySize[g] = c;
    let h = -1;
    if (e === ScriptVarType.INT.serialID) {
        h = 0;
    }
    for (let i = 0; i < c; i++) {
        state.arrayData[g][i] = h;
    }
};
ClientScriptOpCode._push_array_int.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    const d = state.intStack[--state.intStackPointer];
    if (d < 0 || d >= state.arraySize[e]) {
        throw new Error('1433 ' + d + '1433 ' + e);
    }
    state.intStack[state.intStackPointer++] = state.arrayData[e][d];
};
ClientScriptOpCode._pop_array_int.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    if (d < 0 || d >= state.arraySize[e]) {
        throw new Error('1434 ' + d + '1434 ' + e);
    }
    state.arrayData[e][d] = state.intStack[state.intStackPointer + 1];
};
ClientScriptOpCode._switch.execute = function (state) {
    const e = state.script.getSwitchTables()[state.intOperands[state.commandPointer]];
    const c = e[state.intStack[--state.intStackPointer]];
    if (c !== undefined) {
        state.commandPointer += c;
    }
};
ClientScriptOpCode._push_long_constant.execute = function (state) {
    state.longStack[state.longStackPointer++] = state.objectOperands[state.commandPointer];
};
ClientScriptOpCode._pop_long_discard.execute = function (state) {
    state.longStackPointer--;
};
ClientScriptOpCode._push_long_local.execute = function (state) {
    state.longStack[state.longStackPointer++] = state.longLocals[state.intOperands[state.commandPointer]];
};
ClientScriptOpCode._pop_long_local.execute = function (state) {
    state.longLocals[state.intOperands[state.commandPointer]] = state.longStack[--state.longStackPointer];
};
ClientScriptOpCode._long_branch_not.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] != state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._long_branch_equals.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] == state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._long_branch_less_than.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] < state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._long_branch_greater_than.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] > state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._long_branch_less_than_or_equals.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] <= state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = function (state) {
    state.longStackPointer -= 2;
    if (state.longStack[state.longStackPointer] >= state.longStack[state.longStackPointer + 1]) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._push_array_int_leave_index_on_stack.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    const d = state.intStack[state.intStackPointer - 1];
    if (d < 0 || d >= state.arraySize[e]) {
        throw new Error('1435 ' + d + '1435 ' + e);
    }
    state.intStack[state.intStackPointer++] = state.arrayData[e][d];
};
ClientScriptOpCode._push_array_int_and_index.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    const d = state.intStack[--state.intStackPointer];
    if (d < 0 || d >= state.arraySize[e]) {
        throw new Error('1436 ' + d + '1436 ' + e);
    }
    state.intStack[state.intStackPointer++] = state.arrayData[e][d];
    state.intStack[state.intStackPointer++] = d;
};
ClientScriptOpCode._pop_array_int_leave_value_on_stack.execute = function (state) {
    const e = state.intOperands[state.commandPointer];
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    if (d < 0 || d >= state.arraySize[e]) {
        throw new Error('1437 ' + d + '1437 ' + e);
    }
    state.arrayData[e][d] = g;
    state.intStack[state.intStackPointer++] = g;
};
ClientScriptOpCode._branch_if_true.execute = function (state) {
    if (state.intStack[--state.intStackPointer] == 1) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._branch_if_false.execute = function (state) {
    if (state.intStack[--state.intStackPointer] == 0) {
        state.commandPointer += state.intOperands[state.commandPointer];
    }
};
ClientScriptOpCode._opcount.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.scriptRunner.member9507();
};
