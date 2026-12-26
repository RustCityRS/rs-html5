import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bli._spm._bcc
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 + var2;
};

// 858 obf: bootstrap.bli._spo._bcc
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 - var2;
};

// 858 obf: bootstrap.bli._spq._bcc
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 * var2;
};

// 858 obf: bootstrap.bli._spt._bcc
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1 / var2);
};

// 858 obf: bootstrap.bli._spv._bcc
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(Math.random() * var1);
};

// 858 obf: bootstrap.bli._spw._bcc
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(Math.random() * (var1 + 1));
};

// 858 obf: bootstrap.bli._spy._bcc
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 5;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 858 obf: bootstrap.bli._sqa._bcc
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 858 obf: bootstrap.bli._sqb._bcc
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 | (1 << var2);
};

// 858 obf: bootstrap.bli._sqd._bcc
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 & (0xffffffff - (1 << var2));
};

// 858 obf: bootstrap.bli._sqf._bcc
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 858 obf: bootstrap.bli._sqg._bcc
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1 % var2);
};

// 858 obf: bootstrap.bli._sqi._bcc
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === 0) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = Math.floor(Math.pow(var1, var2));
    }
};

// 858 obf: bootstrap.bli._sqk._bcc
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === 0) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else if (var2 === 0) {
        arg0.intStack[arg0.intStackPointer++] = 0x7fffffff;
    } else {
        arg0.intStack[arg0.intStackPointer++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 858 obf: bootstrap.bli._sqm._bcc
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 & var2;
};

// 858 obf: bootstrap.bli._sqn._bcc
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 | var2;
};

// 858 obf: bootstrap.bli._sqp._bcc
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 < var2 ? var1 : var2;
};

// 858 obf: bootstrap.bli._sqr._bcc
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1 > var2 ? var1 : var2;
};

// 858 obf: bootstrap.bli._sqs._bcc
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    arg0.intStack[arg0.intStackPointer++] = Math.floor((var1 * var3) / var2);
};

// 858 obf: bootstrap.bli._sqx._bcc
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = ~var1;
};

// 858 obf: bootstrap.bld
export const Maths = undefined;
