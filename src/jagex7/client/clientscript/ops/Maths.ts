import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.re._spu._bcq
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 + var2;
};

// 831 obf: bootstrap.re._spw._bcq
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 - var2;
};

// 831 obf: bootstrap.re._spy._bcq
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 * var2;
};

// 831 obf: bootstrap.re._spz._bcq
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = Math.floor(var1 / var2);
};

// 831 obf: bootstrap.re._sqa._bcq
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = Math.floor(Math.random() * var1);
};

// 831 obf: bootstrap.re._sqc._bcq
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = Math.floor(Math.random() * (var1 + 1));
};

// 831 obf: bootstrap.re._sqe._bcq
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 5;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    arg0.field_639[arg0.field_640++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 831 obf: bootstrap.re._sqf._bcq
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 831 obf: bootstrap.re._sqh._bcq
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 | (1 << var2);
};

// 831 obf: bootstrap.re._sqj._bcq
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 & (0xffffffff - (1 << var2));
};

// 831 obf: bootstrap.re._sqk._bcq
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 831 obf: bootstrap.re._sqm._bcq
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = Math.floor(var1 % var2);
};

// 831 obf: bootstrap.re._sqo._bcq
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === 0) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = Math.floor(Math.pow(var1, var2));
    }
};

// 831 obf: bootstrap.re._sqp._bcq
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === 0) {
        arg0.field_639[arg0.field_640++] = 0;
    } else if (var2 === 0) {
        arg0.field_639[arg0.field_640++] = 0x7fffffff;
    } else {
        arg0.field_639[arg0.field_640++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 831 obf: bootstrap.re._sqq._bcq
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 & var2;
};

// 831 obf: bootstrap.re._sqr._bcq
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 | var2;
};

// 831 obf: bootstrap.re._sqt._bcq
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 < var2 ? var1 : var2;
};

// 831 obf: bootstrap.re._sqv._bcq
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1 > var2 ? var1 : var2;
};

// 831 obf: bootstrap.re._sqw._bcq
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    arg0.field_639[arg0.field_640++] = Math.floor((var1 * var3) / var2);
};

// 831 obf: bootstrap.re._srb._bcq
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = ~var1;
};

// 831 obf: bootstrap.bsb
export const Maths = undefined;
