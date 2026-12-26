import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_33 } from './class_33';

// 783 obf: bootstrap.bri.b
let field_6398: typeof Client;
// 783 obf: bootstrap.bri.a
let field_6399: {
    // 783 obf: bootstrap._vgk
    method_3790(arg1: number): {
        method_3073(): number;
        method_3075(): number;
        method_3077(): number;
        method_3078(): number;
        method_3079(): number;
        method_3080(): number;
        method_3081(): number;
    };
};

// 783 obf: bootstrap.bri.c
// 783 obf: bootstrap.bri
export const class_60: {
    method_1(
        arg0: typeof Client,
        arg1: {
            // 783 obf: bootstrap._vgk
            method_3790(arg1: number): {
                method_3073(): number;
                method_3075(): number;
                method_3077(): number;
                method_3078(): number;
                method_3079(): number;
                method_3080(): number;
                method_3081(): number;
            };
        }
    ): void;
} = {
    // 783 obf: bootstrap.bri.d
    // 783 obf: bootstrap.bri._bg
    method_1(
        arg0: typeof Client,
        arg1: {
            // 783 obf: bootstrap._vgk
            method_3790(arg1: number): {
                method_3073(): number;
                method_3075(): number;
                method_3077(): number;
                method_3078(): number;
                method_3079(): number;
                method_3080(): number;
                method_3081(): number;
            };
        }
    ) {
        field_6398 = arg0;
        field_6399 = arg1;
    }
};

// 783 obf: bootstrap.bfl._rno._bbq
ClientScriptOpCode.field_775.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3075();
};

// 783 obf: bootstrap.bfl._rnp._bbq
ClientScriptOpCode.field_776.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3077();
};

// 783 obf: bootstrap.bfl._rnq._bbq
ClientScriptOpCode.field_777.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3078();
};

// 783 obf: bootstrap.bfl._rnr._bbq
ClientScriptOpCode.field_778.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3079();
};

// 783 obf: bootstrap.bfl._rnt._bbq
ClientScriptOpCode.field_779.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3080();
};

// 783 obf: bootstrap.bfl._rnu._bbq
ClientScriptOpCode.field_780.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6399.method_3790(var1).method_3081();
};

// 783 obf: bootstrap.bfl._rnv._bbq
ClientScriptOpCode.field_781.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6399.method_3790(var1).method_3073();
    arg0.field_822[arg0.field_823++] = var2 === class_33.field_3931 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rnw._bbq
ClientScriptOpCode.field_782.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6399.method_3790(var1).method_3073();
    arg0.field_822[arg0.field_823++] = var2 === class_33.field_3933 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rny._bbq
ClientScriptOpCode.field_783.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6399.method_3790(var1).method_3073();
    arg0.field_822[arg0.field_823++] = var2 === class_33.field_3936 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._roa._bbq
ClientScriptOpCode.field_784.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6399.method_3790(var1).method_3073();
    arg0.field_822[arg0.field_823++] = var2 === class_33.field_3932 ? 1 : 0;
};
