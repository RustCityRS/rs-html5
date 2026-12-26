import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.zv._sqt._bcb
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 + var2;
};

// 854 obf: bootstrap.zv._squ._bcb
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 - var2;
};

// 854 obf: bootstrap.zv._sqv._bcb
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 * var2;
};

// 854 obf: bootstrap.zv._sqw._bcb
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1 / var2);
};

// 854 obf: bootstrap.zv._sqx._bcb
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = Math.floor(Math.random() * var1);
};

// 854 obf: bootstrap.zv._sqz._bcb
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = Math.floor(Math.random() * (var1 + 1));
};

// 854 obf: bootstrap.zv._srb._bcb
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 5;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 854 obf: bootstrap.zv._srd._bcb
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 854 obf: bootstrap.zv._srf._bcb
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 | (1 << var2);
};

// 854 obf: bootstrap.zv._srg._bcb
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 & (0xffffffff - (1 << var2));
};

// 854 obf: bootstrap.zv._srh._bcb
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sri._bcb
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1 % var2);
};

// 854 obf: bootstrap.zv._srj._bcb
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === 0) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = Math.floor(Math.pow(var1, var2));
    }
};

// 854 obf: bootstrap.zv._srk._bcb
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === 0) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else if (var2 === 0) {
        arg0.field_2643[arg0.field_2644++] = 0x7fffffff;
    } else {
        arg0.field_2643[arg0.field_2644++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 854 obf: bootstrap.zv._srl._bcb
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 & var2;
};

// 854 obf: bootstrap.zv._srm._bcb
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 | var2;
};

// 854 obf: bootstrap.zv._srn._bcb
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 < var2 ? var1 : var2;
};

// 854 obf: bootstrap.zv._srp._bcb
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1 > var2 ? var1 : var2;
};

// 854 obf: bootstrap.zv._srr._bcb
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    arg0.field_2643[arg0.field_2644++] = Math.floor((var1 * var3) / var2);
};

// 854 obf: bootstrap.zv._srx._bcb
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = ~var1;
};

// 854 obf: bootstrap.ja
export const Maths = undefined;
