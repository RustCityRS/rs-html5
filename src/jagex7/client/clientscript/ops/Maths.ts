import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.cbk._sqn._bbz
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 + var2;
};

// 855 obf: bootstrap.cbk._sqp._bbz
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 - var2;
};

// 855 obf: bootstrap.cbk._sqq._bbz
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 * var2;
};

// 855 obf: bootstrap.cbk._sqs._bbz
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1 / var2);
};

// 855 obf: bootstrap.cbk._sqt._bbz
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = Math.floor(Math.random() * var1);
};

// 855 obf: bootstrap.cbk._sqv._bbz
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = Math.floor(Math.random() * (var1 + 1));
};

// 855 obf: bootstrap.cbk._sqw._bbz
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 5;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 855 obf: bootstrap.cbk._sqy._bbz
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 855 obf: bootstrap.cbk._sqz._bbz
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 | (1 << var2);
};

// 855 obf: bootstrap.cbk._sra._bbz
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 & (0xffffffff - (1 << var2));
};

// 855 obf: bootstrap.cbk._sre._bbz
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._srf._bbz
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1 % var2);
};

// 855 obf: bootstrap.cbk._srh._bbz
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === 0) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = Math.floor(Math.pow(var1, var2));
    }
};

// 855 obf: bootstrap.cbk._srj._bbz
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === 0) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else if (var2 === 0) {
        arg0.field_2758[arg0.field_2759++] = 0x7fffffff;
    } else {
        arg0.field_2758[arg0.field_2759++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 855 obf: bootstrap.cbk._srk._bbz
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 & var2;
};

// 855 obf: bootstrap.cbk._srm._bbz
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 | var2;
};

// 855 obf: bootstrap.cbk._srn._bbz
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 < var2 ? var1 : var2;
};

// 855 obf: bootstrap.cbk._sro._bbz
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1 > var2 ? var1 : var2;
};

// 855 obf: bootstrap.cbk._srq._bbz
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    arg0.field_2758[arg0.field_2759++] = Math.floor((var1 * var3) / var2);
};

// 855 obf: bootstrap.cbk._srw._bbz
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = ~var1;
};

// 855 obf: bootstrap.bvu
export const Maths = undefined;
