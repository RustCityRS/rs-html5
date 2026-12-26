import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bfm._rnp._bce
ClientScriptOpCode._add.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 + var2;
};

// 780 obf: bootstrap.bfm._rnr._bce
ClientScriptOpCode._sub.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 - var2;
};

// 780 obf: bootstrap.bfm._rns._bce
ClientScriptOpCode._multiply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 * var2;
};

// 780 obf: bootstrap.bfm._rnt._bce
ClientScriptOpCode._divide.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1 / var2);
};

// 780 obf: bootstrap.bfm._rnu._bce
ClientScriptOpCode._random.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = Math.floor(Math.random() * var1);
};

// 780 obf: bootstrap.bfm._rnv._bce
ClientScriptOpCode._randominc.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = Math.floor(Math.random() * (var1 + 1));
};

// 780 obf: bootstrap.bfm._rnw._bce
ClientScriptOpCode._interpolate.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 5;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1 + ((var2 - var1) * (var5 - var3)) / (var4 - var3));
};

// 780 obf: bootstrap.bfm._rnx._bce
ClientScriptOpCode._addpercent.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1 + (var1 * var2) / 100);
};

// 780 obf: bootstrap.bfm._rny._bce
ClientScriptOpCode._setbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 | (1 << var2);
};

// 780 obf: bootstrap.bfm._roa._bce
ClientScriptOpCode._clearbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 & (0xffffffff - (1 << var2));
};

// 780 obf: bootstrap.bfm._rob._bce
ClientScriptOpCode._testbit.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = (var1 & (1 << var2)) != 0 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._roc._bce
ClientScriptOpCode._modulo.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1 % var2);
};

// 780 obf: bootstrap.bfm._rod._bce
ClientScriptOpCode._pow.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === 0) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = Math.floor(Math.pow(var1, var2));
    }
};

// 780 obf: bootstrap.bfm._rof._bce
ClientScriptOpCode._invpow.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === 0) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else if (var2 === 0) {
        arg0.field_1998[arg0.field_1999++] = 0x7fffffff;
    } else {
        arg0.field_1998[arg0.field_1999++] = Math.floor(Math.pow(var1, 1 / var2));
    }
};

// 780 obf: bootstrap.bfm._rog._bce
ClientScriptOpCode._and.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 & var2;
};

// 780 obf: bootstrap.bfm._roh._bce
ClientScriptOpCode._or.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 | var2;
};

// 780 obf: bootstrap.bfm._roj._bce
ClientScriptOpCode._min.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 < var2 ? var1 : var2;
};

// 780 obf: bootstrap.bfm._rok._bce
ClientScriptOpCode._max.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1 > var2 ? var1 : var2;
};

// 780 obf: bootstrap.bfm._rol._bce
ClientScriptOpCode._scale.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    arg0.field_1998[arg0.field_1999++] = Math.floor((var1 * var3) / var2);
};

// 780 obf: bootstrap.bfm._ror._bce
ClientScriptOpCode._not.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = ~var1;
};

// 780 obf: bootstrap.un
export const Maths = undefined;
