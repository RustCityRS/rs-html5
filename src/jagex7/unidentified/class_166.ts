import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_5 } from './class_5';

// 789 obf: bootstrap.vb.b
let field_6265: typeof Client;
// 789 obf: bootstrap.vb.a
let field_6266: {
    // 789 obf: bootstrap._vty
    method_3403(arg1: number): {
        method_3394(): number;
        method_3396(): number;
        method_3398(): number;
        method_3399(): number;
        method_3400(): number;
        method_3401(): number;
        method_3402(): number;
    };
};

// 789 obf: bootstrap.vb.c
// 789 obf: bootstrap.vb
export const class_166: {
    method_27(
        arg0: typeof Client,
        arg1: {
            // 789 obf: bootstrap._vty
            method_3403(arg1: number): {
                method_3394(): number;
                method_3396(): number;
                method_3398(): number;
                method_3399(): number;
                method_3400(): number;
                method_3401(): number;
                method_3402(): number;
            };
        }
    ): void;
} = {
    // 789 obf: bootstrap.vb.d
    // 789 obf: bootstrap.vb._bi
    method_27(
        arg0: typeof Client,
        arg1: {
            // 789 obf: bootstrap._vty
            method_3403(arg1: number): {
                method_3394(): number;
                method_3396(): number;
                method_3398(): number;
                method_3399(): number;
                method_3400(): number;
                method_3401(): number;
                method_3402(): number;
            };
        }
    ) {
        field_6265 = arg0;
        field_6266 = arg1;
    }
};

// 789 obf: bootstrap.ww._rvx._bbn
ClientScriptOpCode.field_2114.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3396();
};

// 789 obf: bootstrap.ww._rvy._bbn
ClientScriptOpCode.field_2115.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3398();
};

// 789 obf: bootstrap.ww._rvz._bbn
ClientScriptOpCode.field_2116.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3399();
};

// 789 obf: bootstrap.ww._rwb._bbn
ClientScriptOpCode.field_2117.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3400();
};

// 789 obf: bootstrap.ww._rwc._bbn
ClientScriptOpCode.field_2118.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3401();
};

// 789 obf: bootstrap.ww._rwd._bbn
ClientScriptOpCode.field_2119.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6266.method_3403(var1).method_3402();
};

// 789 obf: bootstrap.ww._rwe._bbn
ClientScriptOpCode.field_2120.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6266.method_3403(var1).method_3394();
    arg0.field_2153[arg0.field_2154++] = var2 === class_5.field_3740 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rwf._bbn
ClientScriptOpCode.field_2121.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6266.method_3403(var1).method_3394();
    arg0.field_2153[arg0.field_2154++] = var2 === class_5.field_3742 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rwh._bbn
ClientScriptOpCode.field_2122.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6266.method_3403(var1).method_3394();
    arg0.field_2153[arg0.field_2154++] = var2 === class_5.field_3745 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rwj._bbn
ClientScriptOpCode.field_2123.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6266.method_3403(var1).method_3394();
    arg0.field_2153[arg0.field_2154++] = var2 === class_5.field_3741 ? 1 : 0;
};
