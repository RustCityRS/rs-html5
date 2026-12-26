import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
import { TelemetryGridGroup } from '../../../game/runetek5/telemetry/grid/TelemetryGridGroup';
// 858 obf: bootstrap.biv.b
// 858 obf: bootstrap.biv
export class Telemetry_ {
    // 858 obf: bootstrap.biv.a
    static #field_4979: unknown;

    private constructor() {}

    // 858 obf: bootstrap.biv._bf
    static method_7(arg0: unknown): void {
        Telemetry_.#field_4979 = arg0;
    }
}

// 858 obf: bootstrap.bih._fpy._bec
ServerProt.TELEMETRY_GRID_FULL.handler = (arg0, arg1): void => {
    TelemetryGrid.clear();
    const var1 = arg0.g1();
    for (let var2 = 0; var2 < var1; var2++) {
        const var3 = arg0.g4s();
        const var4 = new TelemetryGridGroup(var3);
        TelemetryGrid.method_2487(var4);
        const var5 = arg0.g1();
        for (let var6 = 0; var6 < var5; var6++) {
            var4.method_2775(arg0.g4s());
        }
        const var7 = arg0.g1();
        for (let var8 = 0; var8 < var7; var8++) {
            var4.method_2772(arg0.g4s());
        }
        for (let var9 = 0; var9 < var5; var9++) {
            var4.method_2771(var9, arg0.g1() === 1);
            for (let var10 = 0; var10 < var7; var10++) {
                if (arg0.g1() === 0) {
                    var4.method_2778(var9, var10, null);
                } else {
                    var4.method_2778(var9, var10, arg0.g4s());
                }
            }
        }
    }
};

// 858 obf: bootstrap.bih._fqa._bec
ServerProt.TELEMETRY_GRID_VALUES_DELTA.handler = (arg0, arg1: number): void => {
    const var1 = arg0.getPos();
    let var2 = arg0.g1s();
    while (var2 !== -1) {
        let var3 = arg0.g1s();
        while (var3 !== -1) {
            let var4 = arg0.g1s();
            while (var4 !== -1) {
                TelemetryGrid.method_1042(var2).method_2778(var3, var4, arg0.g4s());
                var4 = arg0.g1s();
                if (var1 + arg1 < arg0.getPos()) {
                    throw new Error('1392 ');
                }
            }
            var3 = arg0.g1s();
        }
        var2 = arg0.g1s();
    }
};

// 858 obf: bootstrap.bih._fqc._bec
ServerProt.TELEMETRY_GRID_ADD_GROUP.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt3();
    const var2 = arg0.g1s_alt1();
    TelemetryGrid.method_2487(new TelemetryGridGroup(var1), var2);
};

// 858 obf: bootstrap.bih._fqd._bec
ServerProt.TELEMETRY_GRID_REMOVE_GROUP.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    TelemetryGrid.method_2488(var1);
};

// 858 obf: bootstrap.bih._fqe._bec
ServerProt.TELEMETRY_GRID_ADD_ROW.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt1();
    const var2 = arg0.g1s_alt1();
    const var3 = arg0.g1_alt3();
    TelemetryGrid.method_1042(var3).method_2775(var1, var2);
};

// 858 obf: bootstrap.bih._fqf._bec
ServerProt.TELEMETRY_GRID_REMOVE_ROW.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g1();
    TelemetryGrid.method_1042(var1).method_2776(var2);
};

// 858 obf: bootstrap.bih._fqg._bec
ServerProt.TELEMETRY_GRID_SET_ROW_PINNED.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g1_alt2() == 1;
    const var3 = arg0.g1_alt2();
    TelemetryGrid.method_1042(var3).method_2771(var1, var2);
};

// 858 obf: bootstrap.bih._fqh._bec
ServerProt.TELEMETRY_GRID_MOVE_ROW.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g1();
    const var3 = arg0.g1_alt2();
    TelemetryGrid.method_1042(var1).method_2774(var3, var2);
};

// 858 obf: bootstrap.bih._fqi._bec
ServerProt.TELEMETRY_GRID_ADD_COLUMN.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt2();
    const var2 = arg0.g1_alt2();
    const var3 = arg0.g1s_alt2();
    TelemetryGrid.method_1042(var2).method_2772(var1, var3);
};

// 858 obf: bootstrap.bih._fqk._bec
ServerProt.TELEMETRY_GRID_REMOVE_COLUMN.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g1_alt2();
    TelemetryGrid.method_1042(var2).method_2773(var1);
};

// 858 obf: bootstrap.bih._fqm._bec
ServerProt.TELEMETRY_GRID_MOVE_COLUMN.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g1_alt1();
    const var3 = arg0.g1_alt3();
    TelemetryGrid.method_1042(var3).method_2777(var2, var1);
};

// 858 obf: bootstrap.bih._fqn._bec
ServerProt.TELEMETRY_CLEAR_GRID_VALUE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g1_alt2();
    const var3 = arg0.g1_alt2();

    TelemetryGrid.method_1042(var2).method_2778(var1, var3, null);
};
