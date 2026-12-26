import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
import { TelemetryGridGroup } from '../../../game/runetek5/telemetry/grid/TelemetryGridGroup';
// 855 obf: bootstrap.bgt.b
// 855 obf: bootstrap.bgt
export class Telemetry {
    // 855 obf: bootstrap.bgt.a
    static #field_6003: unknown;

    private constructor() {}

    // 855 obf: bootstrap.bgt._bg
    static method_1(arg0: unknown): void {
        Telemetry.#field_6003 = arg0;
    }
}

// 855 obf: bootstrap.zs._fqc._bdo
ServerProt.field_2673.handler = (arg0, arg1): void => {
    TelemetryGrid.method_380();
    const var1 = arg0.g1();
    for (let var2 = 0; var2 < var1; var2++) {
        const var3 = arg0.g4s();
        const var4 = new TelemetryGridGroup(var3);
        TelemetryGrid.method_3183(var4);
        const var5 = arg0.g1();
        for (let var6 = 0; var6 < var5; var6++) {
            var4.method_3176(arg0.g4s());
        }
        const var7 = arg0.g1();
        for (let var8 = 0; var8 < var7; var8++) {
            var4.method_3173(arg0.g4s());
        }
        for (let var9 = 0; var9 < var5; var9++) {
            var4.method_3171(var9, arg0.g1() === 1);
            for (let var10 = 0; var10 < var7; var10++) {
                if (arg0.g1() === 0) {
                    var4.method_3180(var9, var10, null);
                } else {
                    var4.method_3180(var9, var10, arg0.g4s());
                }
            }
        }
    }
};

// 855 obf: bootstrap.zs._fqe._bdo
ServerProt.field_2674.handler = (arg0, arg1: number): void => {
    const var1 = arg0.getPos();
    let var2 = arg0.method_145();
    while (var2 !== -1) {
        let var3 = arg0.method_145();
        while (var3 !== -1) {
            let var4 = arg0.method_145();
            while (var4 !== -1) {
                (
                    TelemetryGrid.method_1607(var2) as { id: number } & { method_3180: (arg0: number, arg1: number, arg2: number) => void }
                ).method_3180(var3, var4, arg0.g4s());
                var4 = arg0.method_145();
                if (var1 + arg1 < arg0.getPos()) {
                    throw new Error('1319 ');
                }
            }
            var3 = arg0.method_145();
        }
        var2 = arg0.method_145();
    }
};

// 855 obf: bootstrap.zs._fqf._bdo
ServerProt.field_2675.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_708();
    const var2 = arg0.method_680();
    TelemetryGrid.method_3183(new TelemetryGridGroup(var1), var2);
};

// 855 obf: bootstrap.zs._fqh._bdo
ServerProt.field_2676.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    TelemetryGrid.method_3184(var1);
};

// 855 obf: bootstrap.zs._fqj._bdo
ServerProt.field_2677.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_709();
    const var2 = arg0.method_679();
    const var3 = arg0.method_681();
    (TelemetryGrid.method_1607(var2) as { id: number } & { method_3176: (arg0: unknown, arg1: unknown) => void }).method_3176(var1, var3);
};

// 855 obf: bootstrap.zs._fql._bdo
ServerProt.field_2678.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_677();
    const var2 = arg0.method_677();
    (TelemetryGrid.method_1607(var1) as { id: number } & { method_3177: (arg0: unknown) => void }).method_3177(var2);
};

// 855 obf: bootstrap.zs._fqm._bdo
ServerProt.field_2679.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679() == 1;
    const var2 = arg0.g1();
    const var3 = arg0.g1();
    (TelemetryGrid.method_1607(var2) as { id: number } & { method_3171: (arg0: number, arg1: boolean) => void }).method_3171(var3, var1);
};

// 855 obf: bootstrap.zs._fqo._bdo
ServerProt.field_2680.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = arg0.method_679();
    const var3 = arg0.method_677();
    (TelemetryGrid.method_1607(var1) as { id: number } & { method_3175: (arg0: unknown, arg1: unknown) => void }).method_3175(var3, var2);
};

// 855 obf: bootstrap.zs._fqp._bdo
ServerProt.field_2681.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = arg0.method_145();
    const var3 = arg0.method_707();
    (TelemetryGrid.method_1607(var1) as { id: number } & { method_3173: (arg0: unknown, arg1: unknown) => void }).method_3173(var3, var2);
};

// 855 obf: bootstrap.zs._fqq._bdo
ServerProt.field_2682.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    const var2 = arg0.method_677();
    (TelemetryGrid.method_1607(var2) as { id: number } & { method_3174: (arg0: unknown) => void }).method_3174(var1);
};

// 855 obf: bootstrap.zs._fqs._bdo
ServerProt.field_2683.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_678();
    const var3 = arg0.g1();
    (TelemetryGrid.method_1607(var2) as { id: number } & { method_3178: (arg0: number, arg1: number) => void }).method_3178(var1, var3);
};

// 855 obf: bootstrap.zs._fqu._bdo
ServerProt.field_2684.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    const var2 = arg0.method_679();
    const var3 = arg0.method_679();
    (
        TelemetryGrid.method_1607(var2) as { id: number } & { method_3180: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
    ).method_3180(var3, var1, null);
};
