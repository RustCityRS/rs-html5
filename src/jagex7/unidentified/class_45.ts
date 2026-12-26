import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_105 } from './class_105';

// 780 obf: bootstrap.bjx.a
let field_6420: typeof Client;
// 780 obf: bootstrap.bjx.b
let field_6421: {
    // 780 obf: bootstrap._vfd
    method_3771(arg1: number): {
        method_3772(): number;
        method_3773(): number;
        method_3774(): number;
        method_3775(): number;
        method_3776(): number;
        method_3777(): number;
        method_3778(): number;
    };
};

// 780 obf: bootstrap.bjx.c
// 780 obf: bootstrap.bjx
export const class_45: {
    method_7(
        arg0: typeof Client,
        arg1: {
            // 780 obf: bootstrap._vfd
            method_3771(arg1: number): {
                method_3772(): number;
                method_3773(): number;
                method_3774(): number;
                method_3775(): number;
                method_3776(): number;
                method_3777(): number;
                method_3778(): number;
            };
        }
    ): void;
} = {
    // 780 obf: bootstrap.bjx.d
    // 780 obf: bootstrap.bjx._bi
    method_7(
        arg0: typeof Client,
        arg1: {
            // 780 obf: bootstrap._vfd
            method_3771(arg1: number): {
                method_3772(): number;
                method_3773(): number;
                method_3774(): number;
                method_3775(): number;
                method_3776(): number;
                method_3777(): number;
                method_3778(): number;
            };
        }
    ) {
        field_6420 = arg0;
        field_6421 = arg1;
    }
};

// 780 obf: bootstrap.bfm._rna._bce
ClientScriptOpCode.field_1953.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3773();
};

// 780 obf: bootstrap.bfm._rnb._bce
ClientScriptOpCode.field_1954.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3774();
};

// 780 obf: bootstrap.bfm._rnc._bce
ClientScriptOpCode.field_1955.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3775();
};

// 780 obf: bootstrap.bfm._rne._bce
ClientScriptOpCode.field_1956.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3776();
};

// 780 obf: bootstrap.bfm._rnf._bce
ClientScriptOpCode.field_1957.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3777();
};

// 780 obf: bootstrap.bfm._rnh._bce
ClientScriptOpCode.field_1958.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6421.method_3771(var1).method_3778();
};

// 780 obf: bootstrap.bfm._rnj._bce
ClientScriptOpCode.field_1959.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6421.method_3771(var1).method_3772();
    arg0.field_1998[arg0.field_1999++] = var2 === class_105.field_3672 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rnl._bce
ClientScriptOpCode.field_1960.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6421.method_3771(var1).method_3772();
    arg0.field_1998[arg0.field_1999++] = var2 === class_105.field_3674 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rnm._bce
ClientScriptOpCode.field_1961.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6421.method_3771(var1).method_3772();
    arg0.field_1998[arg0.field_1999++] = var2 === class_105.field_3677 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rno._bce
ClientScriptOpCode.field_1962.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6421.method_3771(var1).method_3772();
    arg0.field_1998[arg0.field_1999++] = var2 === class_105.field_3673 ? 1 : 0;
};
