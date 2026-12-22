// 858 bootstrap.jr (module 641)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavaScriptCommand } from '../../web/JavaScriptCommand';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
export const Javascript = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Javascript.init = init;
ClientScriptOpCode._runjavascript.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    for (let i in JavaScriptCommand) {
        if (JavaScriptCommand[i].id === g) {
            const j = JavaScriptCommand[i];
            const e = [];
            for (let d = j.params.length - 1; d > -1; d--) {
                switch (j.params[d].baseVarType) {
                    case BaseVarType.INTEGER:
                        e.push(state.intStack[--state.intStackPointer]);
                        break;
                    case BaseVarType.LONG:
                        e.push(state.longStack[--state.longStackPointer]);
                        break;
                    case BaseVarType.STRING:
                        e.push(state.objectStack[--state.objectStackPointer]);
                        break;
                    default:
                        throw new Error('1413 ' + j);
                }
            }
            e.reverse();
            j.execute(e);
            return;
        }
    }
    throw new Error('1414 ' + g);
};
