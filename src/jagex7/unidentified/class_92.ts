import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_126 } from './class_126';

// 822 obf: bootstrap.cbl.a
let field_6656: typeof Client;
// 822 obf: bootstrap.cbl.b
let field_6657: {
    // 822 obf: bootstrap._wkl
    method_3507(arg1: number): {
        method_3498(): number;
        method_3500(): number;
        method_3502(): number;
        method_3503(): number;
        method_3504(): number;
        method_3505(): number;
        method_3506(): number;
    };
};

// 822 obf: bootstrap.cbl.c
// 822 obf: bootstrap.cbl
export const class_92: {
    method_1(
        arg0: typeof Client,
        arg1: {
            // 822 obf: bootstrap._wkl
            method_3507(arg1: number): {
                method_3498(): number;
                method_3500(): number;
                method_3502(): number;
                method_3503(): number;
                method_3504(): number;
                method_3505(): number;
                method_3506(): number;
            };
        }
    ): void;
} = {
    // 822 obf: bootstrap.cbl.d
    // 822 obf: bootstrap.cbl._bg
    method_1(
        arg0: typeof Client,
        arg1: {
            // 822 obf: bootstrap._wkl
            method_3507(arg1: number): {
                method_3498(): number;
                method_3500(): number;
                method_3502(): number;
                method_3503(): number;
                method_3504(): number;
                method_3505(): number;
                method_3506(): number;
            };
        }
    ) {
        field_6656 = arg0;
        field_6657 = arg1;
    }
};

// 822 obf: bootstrap.wt._sfs._bcg
ClientScriptOpCode.field_2643.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3500();
};

// 822 obf: bootstrap.wt._sfu._bcg
ClientScriptOpCode.field_2644.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3502();
};

// 822 obf: bootstrap.wt._sfw._bcg
ClientScriptOpCode.field_2645.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3503();
};

// 822 obf: bootstrap.wt._sfx._bcg
ClientScriptOpCode.field_2646.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3504();
};

// 822 obf: bootstrap.wt._sfy._bcg
ClientScriptOpCode.field_2647.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3505();
};

// 822 obf: bootstrap.wt._sfz._bcg
ClientScriptOpCode.field_2648.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6657.method_3507(var1).method_3506();
};

// 822 obf: bootstrap.wt._sga._bcg
ClientScriptOpCode.field_2649.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6657.method_3507(var1).method_3498();
    arg0.field_2679[arg0.field_2680++] = var2 === class_126.field_3592 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sgc._bcg
ClientScriptOpCode.field_2650.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6657.method_3507(var1).method_3498();
    arg0.field_2679[arg0.field_2680++] = var2 === class_126.field_3594 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sgd._bcg
ClientScriptOpCode.field_2651.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6657.method_3507(var1).method_3498();
    arg0.field_2679[arg0.field_2680++] = var2 === class_126.field_3597 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sgf._bcg
ClientScriptOpCode.field_2652.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6657.method_3507(var1).method_3498();
    arg0.field_2679[arg0.field_2680++] = var2 === class_126.field_3593 ? 1 : 0;
};
