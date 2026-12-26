import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
// 854 obf: bootstrap.bfs.b
// 854 obf: bootstrap.bfs
export class Telemetry {
    // 854 obf: bootstrap.bfs.a
    static #field_6167: unknown;

    private constructor() {}

    // 854 obf: bootstrap.bfs._bg
    static method_1(arg0: unknown): void {
        Telemetry.#field_6167 = arg0;
    }
}

// 854 obf: bootstrap.zv._tqz._bcb
ClientScriptOpCode._telemetry_get_group_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = TelemetryGrid.method_2998().length;
};

// 854 obf: bootstrap.zv._trb._bcb
ClientScriptOpCode._telemetry_get_group_index.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = TelemetryGrid.method_2999(var1);
};

// 854 obf: bootstrap.zv._trc._bcb
ClientScriptOpCode._telemetry_get_group_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = TelemetryGrid.method_1224(var1).id;
};

// 854 obf: bootstrap.zv._trd._bcb
ClientScriptOpCode._telemetry_get_row_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3002: () => { length: number } }
    ).method_3002().length;
};

// 854 obf: bootstrap.zv._tre._bcb
ClientScriptOpCode._telemetry_get_row_index.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3003: (arg0: number) => number }
    ).method_3003(var2);
};

// 854 obf: bootstrap.zv._trg._bcb
ClientScriptOpCode._telemetry_get_row_id.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3004: (arg0: number) => number }
    ).method_3004(var2);
};

// 854 obf: bootstrap.zv._tri._bcb
ClientScriptOpCode._telemetry_is_row_pinned.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3005: (arg0: number) => unknown }
    ).method_3005(var2)
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._trj._bcb
ClientScriptOpCode._telemetry_get_column_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3006: () => { length: number } }
    ).method_3006().length;
};

// 854 obf: bootstrap.zv._trl._bcb
ClientScriptOpCode._telemetry_get_column_index.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3007: (arg0: number) => number }
    ).method_3007(var2);
};

// 854 obf: bootstrap.zv._trm._bcb
ClientScriptOpCode._telemetry_get_column_id.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = (
        TelemetryGrid.method_1224(var1) as { id: number } & { method_3008: (arg0: number) => number }
    ).method_3008(var2);
};

// 854 obf: bootstrap.zv._trn._bcb
ClientScriptOpCode._telemetry_get_grid_value.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = (TelemetryGrid.method_1224(var1) as { id: number } & { method_3009: (arg0: number, arg1: number) => unknown }).method_3009(
        var2,
        var3
    );
    arg0.field_2643[arg0.field_2644++] = (var4 === null ? 0 : var4) as number;
};

// 854 obf: bootstrap.zv._tro._bcb
ClientScriptOpCode._telemetry_is_grid_processor_set.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    arg0.field_2643[arg0.field_2644++] =
        (TelemetryGrid.method_1224(var1) as { id: number } & { method_3009: (arg0: number, arg1: number) => unknown }).method_3009(
            var2,
            var3
        ) === null
            ? 0
            : 1;
};
