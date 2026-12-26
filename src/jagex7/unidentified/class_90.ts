import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_71 } from './class_71';

// 831 obf: bootstrap.hw.b
let field_7110: typeof Client;
// 831 obf: bootstrap.hw.a
let field_7111: {
    // 831 obf: bootstrap._wuc
    method_2026(arg1: number): {
        method_2016(): number;
        method_2018(): number;
        method_2020(): number;
        method_2021(): number;
        method_2022(): number;
        method_2023(): number;
        method_2024(): number;
    };
};

// 831 obf: bootstrap.hw.c
// 831 obf: bootstrap.hw
export const class_90: {
    method_21(
        arg0: typeof Client,
        arg1: {
            // 831 obf: bootstrap._wuc
            method_2026(arg1: number): {
                method_2016(): number;
                method_2018(): number;
                method_2020(): number;
                method_2021(): number;
                method_2022(): number;
                method_2023(): number;
                method_2024(): number;
            };
        }
    ): void;
} = {
    // 831 obf: bootstrap.hw.d
    // 831 obf: bootstrap.hw._bg
    method_21(
        arg0: typeof Client,
        arg1: {
            // 831 obf: bootstrap._wuc
            method_2026(arg1: number): {
                method_2016(): number;
                method_2018(): number;
                method_2020(): number;
                method_2021(): number;
                method_2022(): number;
                method_2023(): number;
                method_2024(): number;
            };
        }
    ) {
        field_7110 = arg0;
        field_7111 = arg1;
    }
};

// 831 obf: bootstrap.re._spe._bcq
ClientScriptOpCode.field_602.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2018();
};

// 831 obf: bootstrap.re._spf._bcq
ClientScriptOpCode.field_603.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2020();
};

// 831 obf: bootstrap.re._sph._bcq
ClientScriptOpCode.field_604.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2021();
};

// 831 obf: bootstrap.re._spj._bcq
ClientScriptOpCode.field_605.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2022();
};

// 831 obf: bootstrap.re._spl._bcq
ClientScriptOpCode.field_606.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2023();
};

// 831 obf: bootstrap.re._spn._bcq
ClientScriptOpCode.field_607.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7111.method_2026(var1).method_2024();
};

// 831 obf: bootstrap.re._spo._bcq
ClientScriptOpCode.field_608.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7111.method_2026(var1).method_2016();
    arg0.field_639[arg0.field_640++] = var2 === class_71.field_2472 ? 1 : 0;
};

// 831 obf: bootstrap.re._spp._bcq
ClientScriptOpCode.field_609.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7111.method_2026(var1).method_2016();
    arg0.field_639[arg0.field_640++] = var2 === class_71.field_2474 ? 1 : 0;
};

// 831 obf: bootstrap.re._sps._bcq
ClientScriptOpCode.field_610.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7111.method_2026(var1).method_2016();
    arg0.field_639[arg0.field_640++] = var2 === class_71.field_2477 ? 1 : 0;
};

// 831 obf: bootstrap.re._spt._bcq
ClientScriptOpCode.field_611.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7111.method_2026(var1).method_2016();
    arg0.field_639[arg0.field_640++] = var2 === class_71.field_2473 ? 1 : 0;
};
