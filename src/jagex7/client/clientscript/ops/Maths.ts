import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.ww._rwk._bbn
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 + var2;
};

// 789 obf: bootstrap.ww._rwm._bbn
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 - var2;
};

// 789 obf: bootstrap.ww._rwn._bbn
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 * var2;
};

// 789 obf: bootstrap.ww._rwp._bbn
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1 / var2);
};

// 789 obf: bootstrap.ww._rwr._bbn
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = Math.floor(Math.random() * var1);
};

// 789 obf: bootstrap.ww._rws._bbn
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = Math.floor(Math.random() * (var1 + 1));
};

// 789 obf: bootstrap.ww._rwt._bbn
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 5;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 789 obf: bootstrap.ww._rwv._bbn
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 789 obf: bootstrap.ww._rwx._bbn
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 | (1 << var2);
};

// 789 obf: bootstrap.ww._rwz._bbn
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 & (0xffffffff - (1 << var2));
};

// 789 obf: bootstrap.ww._rxb._bbn
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rxc._bbn
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1 % var2);
};

// 789 obf: bootstrap.ww._rxe._bbn
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === 0) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = Math.floor(Math.pow(var1, var2));
    }
};

// 789 obf: bootstrap.ww._rxg._bbn
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === 0) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else if (var2 === 0) {
        arg0.field_2153[arg0.field_2154++] = 0x7fffffff;
    } else {
        arg0.field_2153[arg0.field_2154++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 789 obf: bootstrap.ww._rxh._bbn
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 & var2;
};

// 789 obf: bootstrap.ww._rxj._bbn
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 | var2;
};

// 789 obf: bootstrap.ww._rxk._bbn
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 < var2 ? var1 : var2;
};

// 789 obf: bootstrap.ww._rxm._bbn
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1 > var2 ? var1 : var2;
};

// 789 obf: bootstrap.ww._rxn._bbn
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    arg0.field_2153[arg0.field_2154++] = Math.floor((var1 * var3) / var2);
};

// 789 obf: bootstrap.ww._rxs._bbn
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = ~var1;
};

// 789 obf: bootstrap.cbr
export const Maths = undefined;
