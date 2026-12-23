// 858 bootstrap.bld (module 514)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._add.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d + c;
};
ClientScriptOpCode._sub.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d - c;
};
ClientScriptOpCode._multiply.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d * c;
};
ClientScriptOpCode._divide.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = Math.floor(d / c);
};
ClientScriptOpCode._random.execute = (state) => {
    const a = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = Math.floor(Math.random() * a);
};
ClientScriptOpCode._randominc.execute = (state) => {
    const a = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = Math.floor(Math.random() * (a + 1));
};
ClientScriptOpCode._interpolate.execute = (state) => {
    state.intStackPointer -= 5;
    const b = state.intStack[state.intStackPointer];
    const a = state.intStack[state.intStackPointer + 1];
    const d = state.intStack[state.intStackPointer + 2];
    const c = state.intStack[state.intStackPointer + 3];
    const g = state.intStack[state.intStackPointer + 4];
    state.intStack[state.intStackPointer++] = Math.floor(b + ((a - b) * (g - d)) / (c - d));
};
ClientScriptOpCode._addpercent.execute = (state) => {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = Math.floor(c + (c * b) / 100);
};
ClientScriptOpCode._setbit.execute = (state) => {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = c | (1 << b);
};
ClientScriptOpCode._clearbit.execute = (state) => {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = c & (4294967295 - (1 << b));
};
ClientScriptOpCode._testbit.execute = (state) => {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = (c & (1 << b)) != 0 ? 1 : 0;
};
ClientScriptOpCode._modulo.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = Math.floor(d % c);
};
ClientScriptOpCode._pow.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    if (d === 0) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = Math.floor(Math.pow(d, c));
    }
};
ClientScriptOpCode._invpow.execute = (state) => {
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
ClientScriptOpCode._and.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d & c;
};
ClientScriptOpCode._or.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d | c;
};
ClientScriptOpCode._min.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d < c ? d : c;
};
ClientScriptOpCode._max.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = d > c ? d : c;
};
ClientScriptOpCode._scale.execute = (state) => {
    state.intStackPointer -= 3;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    const g = state.intStack[state.intStackPointer + 2];
    state.intStack[state.intStackPointer++] = Math.floor((d * g) / c);
};
ClientScriptOpCode._not.execute = (state) => {
    const b = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = ~b;
};
