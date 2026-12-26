import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
// 855 obf: bootstrap.bn.b
// 855 obf: bootstrap.bn
export class Telemetry_ {
    // 855 obf: bootstrap.bn.a
    static #field_6519: unknown;

    private constructor() {}

    // 855 obf: bootstrap.bn._bg
    static method_1(arg0: unknown): void {
        Telemetry_.#field_6519 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tqf._bbz
ClientScriptOpCode._telemetry_get_group_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = TelemetryGrid.method_3181().length;
};

// 855 obf: bootstrap.cbk._tqg._bbz
ClientScriptOpCode._telemetry_get_group_index.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = TelemetryGrid.method_3182(var1);
};

// 855 obf: bootstrap.cbk._tqi._bbz
ClientScriptOpCode._telemetry_get_group_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = TelemetryGrid.method_1607(var1).id;
};

// 855 obf: bootstrap.cbk._tqk._bbz
ClientScriptOpCode._telemetry_get_row_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3166: () => { length: number } }
    ).method_3166().length;
};

// 855 obf: bootstrap.cbk._tql._bbz
ClientScriptOpCode._telemetry_get_row_index.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3167: (arg0: number) => number }
    ).method_3167(var2);
};

// 855 obf: bootstrap.cbk._tqn._bbz
ClientScriptOpCode._telemetry_get_row_id.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3168: (arg0: number) => number }
    ).method_3168(var2);
};

// 855 obf: bootstrap.cbk._tqo._bbz
ClientScriptOpCode._telemetry_is_row_pinned.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3172: (arg0: number) => unknown }
    ).method_3172(var2)
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tqq._bbz
ClientScriptOpCode._telemetry_get_column_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3165: () => { length: number } }
    ).method_3165().length;
};

// 855 obf: bootstrap.cbk._tqs._bbz
ClientScriptOpCode._telemetry_get_column_index.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3169: (arg0: number) => number }
    ).method_3169(var2);
};

// 855 obf: bootstrap.cbk._tqt._bbz
ClientScriptOpCode._telemetry_get_column_id.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = (
        TelemetryGrid.method_1607(var1) as { id: number } & { method_3170: (arg0: number) => number }
    ).method_3170(var2);
};

// 855 obf: bootstrap.cbk._tqu._bbz
ClientScriptOpCode._telemetry_get_grid_value.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = (TelemetryGrid.method_1607(var1) as { id: number } & { method_3179: (arg0: number, arg1: number) => unknown }).method_3179(
        var2,
        var3
    );
    arg0.field_2758[arg0.field_2759++] = (var4 === null ? 0 : var4) as number;
};

// 855 obf: bootstrap.cbk._tqv._bbz
ClientScriptOpCode._telemetry_is_grid_processor_set.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    arg0.field_2758[arg0.field_2759++] =
        (TelemetryGrid.method_1607(var1) as { id: number } & { method_3179: (arg0: number, arg1: number) => unknown }).method_3179(
            var2,
            var3
        ) === null
            ? 0
            : 1;
};
