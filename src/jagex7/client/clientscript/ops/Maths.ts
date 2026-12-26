import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.wt._sgg._bcg
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 + var2;
};

// 822 obf: bootstrap.wt._sgi._bcg
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 - var2;
};

// 822 obf: bootstrap.wt._sgk._bcg
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 * var2;
};

// 822 obf: bootstrap.wt._sgm._bcg
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1 / var2);
};

// 822 obf: bootstrap.wt._sgo._bcg
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = Math.floor(Math.random() * var1);
};

// 822 obf: bootstrap.wt._sgq._bcg
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = Math.floor(Math.random() * (var1 + 1));
};

// 822 obf: bootstrap.wt._sgs._bcg
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 5;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 822 obf: bootstrap.wt._sgu._bcg
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 822 obf: bootstrap.wt._sgv._bcg
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 | (1 << var2);
};

// 822 obf: bootstrap.wt._sgx._bcg
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 & (0xffffffff - (1 << var2));
};

// 822 obf: bootstrap.wt._sgz._bcg
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sha._bcg
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1 % var2);
};

// 822 obf: bootstrap.wt._shc._bcg
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === 0) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = Math.floor(Math.pow(var1, var2));
    }
};

// 822 obf: bootstrap.wt._she._bcg
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === 0) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else if (var2 === 0) {
        arg0.field_2679[arg0.field_2680++] = 0x7fffffff;
    } else {
        arg0.field_2679[arg0.field_2680++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 822 obf: bootstrap.wt._shg._bcg
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 & var2;
};

// 822 obf: bootstrap.wt._shi._bcg
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 | var2;
};

// 822 obf: bootstrap.wt._shj._bcg
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 < var2 ? var1 : var2;
};

// 822 obf: bootstrap.wt._shl._bcg
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1 > var2 ? var1 : var2;
};

// 822 obf: bootstrap.wt._shn._bcg
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    arg0.field_2679[arg0.field_2680++] = Math.floor((var1 * var3) / var2);
};

// 822 obf: bootstrap.wt._shs._bcg
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = ~var1;
};

// 822 obf: bootstrap.bfj
export const Maths = undefined;
