import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
import { TelemetryGridGroup } from '../../../game/runetek5/telemetry/grid/TelemetryGridGroup';
// 854 obf: bootstrap.bwf.b
// 854 obf: bootstrap.bwf
export class Telemetry_ {
    // 854 obf: bootstrap.bwf.a
    static #field_6236: unknown;

    private constructor() {}

    // 854 obf: bootstrap.bwf._bg
    static method_1(arg0: unknown): void {
        Telemetry_.#field_6236 = arg0;
    }
}

// 854 obf: bootstrap.vu._fqo._bds
ServerProt.field_2567.handler = (arg0, arg1): void => {
    TelemetryGrid.method_64();
    const var1 = arg0.g1();
    for (let var2 = 0; var2 < var1; var2++) {
        const var3 = arg0.g4s();
        const var4 = new TelemetryGridGroup(var3);
        TelemetryGrid.method_3000(var4);
        const var5 = arg0.g1();
        for (let var6 = 0; var6 < var5; var6++) {
            var4.method_3274(arg0.g4s());
        }
        const var7 = arg0.g1();
        for (let var8 = 0; var8 < var7; var8++) {
            var4.method_3271(arg0.g4s());
        }
        for (let var9 = 0; var9 < var5; var9++) {
            var4.method_3270(var9, arg0.g1() === 1);
            for (let var10 = 0; var10 < var7; var10++) {
                if (arg0.g1() === 0) {
                    var4.method_3277(var9, var10, null);
                } else {
                    var4.method_3277(var9, var10, arg0.g4s());
                }
            }
        }
    }
};

// 854 obf: bootstrap.vu._fqq._bds
ServerProt.field_2568.handler = (arg0, arg1: number): void => {
    const var1 = arg0.getPos();
    let var2 = arg0.method_113();
    while (var2 !== -1) {
        let var3 = arg0.method_113();
        while (var3 !== -1) {
            let var4 = arg0.method_113();
            while (var4 !== -1) {
                (
                    TelemetryGrid.method_1224(var2) as { id: number } & { method_3277: (arg0: number, arg1: number, arg2: number) => void }
                ).method_3277(var3, var4, arg0.g4s());
                var4 = arg0.method_113();
                if (var1 + arg1 < arg0.getPos()) {
                    throw new Error('1528 ');
                }
            }
            var3 = arg0.method_113();
        }
        var2 = arg0.method_113();
    }
};

// 854 obf: bootstrap.vu._fqr._bds
ServerProt.field_2569.handler = (arg0, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_113();
    TelemetryGrid.method_3000(new TelemetryGridGroup(var1), var2);
};

// 854 obf: bootstrap.vu._fqs._bds
ServerProt.field_2570.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_192();
    TelemetryGrid.method_3001(var1);
};

// 854 obf: bootstrap.vu._fqt._bds
ServerProt.field_2571.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_192();
    const var2 = arg0.g4s();
    const var3 = arg0.method_113();
    (TelemetryGrid.method_1224(var1) as { id: number } & { method_3274: (arg0: number, arg1: unknown) => void }).method_3274(var2, var3);
};

// 854 obf: bootstrap.vu._fqv._bds
ServerProt.field_2572.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_191();
    (TelemetryGrid.method_1224(var2) as { id: number } & { method_3275: (arg0: number) => void }).method_3275(var1);
};

// 854 obf: bootstrap.vu._fqx._bds
ServerProt.field_2573.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_190();
    const var3 = arg0.g1() == 1;
    (TelemetryGrid.method_1224(var2) as { id: number } & { method_3270: (arg0: unknown, arg1: boolean) => void }).method_3270(var1, var3);
};

// 854 obf: bootstrap.vu._fqy._bds
ServerProt.field_2574.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_192();
    const var3 = arg0.method_190();
    (TelemetryGrid.method_1224(var1) as { id: number } & { method_3273: (arg0: unknown, arg1: unknown) => void }).method_3273(var2, var3);
};

// 854 obf: bootstrap.vu._fra._bds
ServerProt.field_2575.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_193();
    const var2 = arg0.method_192();
    const var3 = arg0.method_222();
    (TelemetryGrid.method_1224(var2) as { id: number } & { method_3271: (arg0: unknown, arg1: unknown) => void }).method_3271(var3, var1);
};

// 854 obf: bootstrap.vu._frb._bds
ServerProt.field_2576.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_192();
    const var2 = arg0.method_192();
    (TelemetryGrid.method_1224(var2) as { id: number } & { method_3272: (arg0: unknown) => void }).method_3272(var1);
};

// 854 obf: bootstrap.vu._frc._bds
ServerProt.field_2577.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_191();
    const var3 = arg0.method_191();
    (TelemetryGrid.method_1224(var1) as { id: number } & { method_3276: (arg0: unknown, arg1: unknown) => void }).method_3276(var2, var3);
};

// 854 obf: bootstrap.vu._fre._bds
ServerProt.field_2578.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g1();
    const var3 = arg0.method_192();
    (TelemetryGrid.method_1224(var2) as { id: number } & { method_3277: (arg0: number, arg1: unknown, arg2: unknown) => void }).method_3277(
        var1,
        var3,
        null
    );
};
