import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bfl._rob._bbq
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 + var2;
};

// 783 obf: bootstrap.bfl._roc._bbq
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 - var2;
};

// 783 obf: bootstrap.bfl._rod._bbq
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 * var2;
};

// 783 obf: bootstrap.bfl._rof._bbq
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = Math.floor(var1 / var2);
};

// 783 obf: bootstrap.bfl._roh._bbq
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = Math.floor(Math.random() * var1);
};

// 783 obf: bootstrap.bfl._roj._bbq
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = Math.floor(Math.random() * (var1 + 1));
};

// 783 obf: bootstrap.bfl._rok._bbq
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 5;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    arg0.field_822[arg0.field_823++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 783 obf: bootstrap.bfl._rol._bbq
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 783 obf: bootstrap.bfl._rom._bbq
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 | (1 << var2);
};

// 783 obf: bootstrap.bfl._roo._bbq
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 & (0xffffffff - (1 << var2));
};

// 783 obf: bootstrap.bfl._roq._bbq
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._ros._bbq
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = Math.floor(var1 % var2);
};

// 783 obf: bootstrap.bfl._rot._bbq
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === 0) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = Math.floor(Math.pow(var1, var2));
    }
};

// 783 obf: bootstrap.bfl._rov._bbq
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === 0) {
        arg0.field_822[arg0.field_823++] = 0;
    } else if (var2 === 0) {
        arg0.field_822[arg0.field_823++] = 0x7fffffff;
    } else {
        arg0.field_822[arg0.field_823++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 783 obf: bootstrap.bfl._rox._bbq
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 & var2;
};

// 783 obf: bootstrap.bfl._roy._bbq
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 | var2;
};

// 783 obf: bootstrap.bfl._roz._bbq
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 < var2 ? var1 : var2;
};

// 783 obf: bootstrap.bfl._rpa._bbq
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1 > var2 ? var1 : var2;
};

// 783 obf: bootstrap.bfl._rpc._bbq
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    arg0.field_822[arg0.field_823++] = Math.floor((var1 * var3) / var2);
};

// 783 obf: bootstrap.bfl._rpg._bbq
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = ~var1;
};

// 783 obf: bootstrap.bpk
export const Maths = undefined;
