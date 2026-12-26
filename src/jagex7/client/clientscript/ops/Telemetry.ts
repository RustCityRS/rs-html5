import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
// 858 obf: bootstrap.vc.b
// 858 obf: bootstrap.vc
export class Telemetry {
    // 858 obf: bootstrap.vc.a
    static #field_4438: unknown;

    private constructor() {}

    // 858 obf: bootstrap.vc._bf
    static method_7(arg0: unknown): void {
        Telemetry.#field_4438 = arg0;
    }
}

// 858 obf: bootstrap.bli._tpo._bcc
ClientScriptOpCode._telemetry_get_group_count.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_2485().length;
};

// 858 obf: bootstrap.bli._tpq._bcc
ClientScriptOpCode._telemetry_get_group_index.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_2486(var1);
};

// 858 obf: bootstrap.bli._tps._bcc
ClientScriptOpCode._telemetry_get_group_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).id;
};

// 858 obf: bootstrap.bli._tpt._bcc
ClientScriptOpCode._telemetry_get_row_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2489().length;
};

// 858 obf: bootstrap.bli._tpu._bcc
ClientScriptOpCode._telemetry_get_row_index.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2490(var2);
};

// 858 obf: bootstrap.bli._tpw._bcc
ClientScriptOpCode._telemetry_get_row_id.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = (TelemetryGrid as { method_1042: (arg0: number) => { method_2491: (arg0: number) => number } })
        .method_1042(var1)
        .method_2491(var2);
};

// 858 obf: bootstrap.bli._tpx._bcc
ClientScriptOpCode._telemetry_is_row_pinned.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2492(var2) ? 1 : 0;
};

// 858 obf: bootstrap.bli._tpy._bcc
ClientScriptOpCode._telemetry_get_column_count.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2493().length;
};

// 858 obf: bootstrap.bli._tqa._bcc
ClientScriptOpCode._telemetry_get_column_index.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2494(var2);
};

// 858 obf: bootstrap.bli._tqc._bcc
ClientScriptOpCode._telemetry_get_column_id.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = (TelemetryGrid as { method_1042: (arg0: number) => { method_2495: (arg0: number) => number } })
        .method_1042(var1)
        .method_2495(var2);
};

// 858 obf: bootstrap.bli._tqe._bcc
ClientScriptOpCode._telemetry_get_grid_value.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = TelemetryGrid.method_1042(var1).method_2496(var2, var3);
    arg0.intStack[arg0.intStackPointer++] = (var4 === null ? 0 : var4) as number;
};

// 858 obf: bootstrap.bli._tqg._bcc
ClientScriptOpCode._telemetry_is_grid_processor_set.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    arg0.intStack[arg0.intStackPointer++] = TelemetryGrid.method_1042(var1).method_2496(var2, var3) === null ? 0 : 1;
};
