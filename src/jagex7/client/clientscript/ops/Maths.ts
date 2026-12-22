// 858 bootstrap.bld (module 514)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const Maths = (function () {
    ClientScriptOpCode._add.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d + c;
    };
    ClientScriptOpCode._sub.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d - c;
    };
    ClientScriptOpCode._multiply.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d * c;
    };
    ClientScriptOpCode._divide.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = Math.floor(d / c);
    };
    ClientScriptOpCode._random.execute = function (state) {
        const a = state.intStack[--state.intStackPointer];
        state.intStack[state.intStackPointer++] = Math.floor(Math.random() * a);
    };
    ClientScriptOpCode._randominc.execute = function (state) {
        const a = state.intStack[--state.intStackPointer];
        state.intStack[state.intStackPointer++] = Math.floor(Math.random() * (a + 1));
    };
    ClientScriptOpCode._interpolate.execute = function (state) {
        state.intStackPointer -= 5;
        const b = state.intStack[state.intStackPointer];
        const a = state.intStack[state.intStackPointer + 1];
        const d = state.intStack[state.intStackPointer + 2];
        const c = state.intStack[state.intStackPointer + 3];
        const g = state.intStack[state.intStackPointer + 4];
        state.intStack[state.intStackPointer++] = Math.floor(b + ((a - b) * (g - d)) / (c - d));
    };
    ClientScriptOpCode._addpercent.execute = function (state) {
        state.intStackPointer -= 2;
        const c = state.intStack[state.intStackPointer];
        const b = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = Math.floor(c + (c * b) / 100);
    };
    ClientScriptOpCode._setbit.execute = function (state) {
        state.intStackPointer -= 2;
        const c = state.intStack[state.intStackPointer];
        const b = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = c | (1 << b);
    };
    ClientScriptOpCode._clearbit.execute = function (state) {
        state.intStackPointer -= 2;
        const c = state.intStack[state.intStackPointer];
        const b = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = c & (4294967295 - (1 << b));
    };
    ClientScriptOpCode._testbit.execute = function (state) {
        state.intStackPointer -= 2;
        const c = state.intStack[state.intStackPointer];
        const b = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = (c & (1 << b)) != 0 ? 1 : 0;
    };
    ClientScriptOpCode._modulo.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = Math.floor(d % c);
    };
    ClientScriptOpCode._pow.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        if (d === 0) {
            state.intStack[state.intStackPointer++] = 0;
        } else {
            state.intStack[state.intStackPointer++] = Math.floor(Math.pow(d, c));
        }
    };
    ClientScriptOpCode._invpow.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        if (d === 0) {
            state.intStack[state.intStackPointer++] = 0;
        } else if (c === 0) {
            state.intStack[state.intStackPointer++] = 2147483647;
        } else {
            state.intStack[state.intStackPointer++] = Math.floor(Math.pow(d, 1 / c));
        }
    };
    ClientScriptOpCode._and.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d & c;
    };
    ClientScriptOpCode._or.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d | c;
    };
    ClientScriptOpCode._min.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d < c ? d : c;
    };
    ClientScriptOpCode._max.execute = function (state) {
        state.intStackPointer -= 2;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        state.intStack[state.intStackPointer++] = d > c ? d : c;
    };
    ClientScriptOpCode._scale.execute = function (state) {
        state.intStackPointer -= 3;
        const d = state.intStack[state.intStackPointer];
        const c = state.intStack[state.intStackPointer + 1];
        const g = state.intStack[state.intStackPointer + 2];
        state.intStack[state.intStackPointer++] = Math.floor((d * g) / c);
    };
    ClientScriptOpCode._not.execute = function (state) {
        const b = state.intStack[--state.intStackPointer];
        state.intStack[state.intStackPointer++] = ~b;
    };
})();
