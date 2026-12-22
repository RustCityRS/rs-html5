// 858 bootstrap.vc (module 606)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
export class Telemetry {
    static init(c) {
        a = c;
    }
}
let a;
ClientScriptOpCode._telemetry_get_group_count.execute = function (state) {
    state.intStack[state.intStackPointer++] = TelemetryGrid.member9168().length;
};
ClientScriptOpCode._telemetry_get_group_index.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member9169(c);
};
ClientScriptOpCode._telemetry_get_group_id.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).id;
};
ClientScriptOpCode._telemetry_get_row_count.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).member9172().length;
};
ClientScriptOpCode._telemetry_get_row_index.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const e = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).member9173(e);
};
ClientScriptOpCode._telemetry_get_row_id.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const e = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).member9174(e);
};
ClientScriptOpCode._telemetry_is_row_pinned.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const e = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).member9175(e) ? 1 : 0;
};
ClientScriptOpCode._telemetry_get_column_count.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(d).member9176().length;
};
ClientScriptOpCode._telemetry_get_column_index.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(e).member9177(d);
};
ClientScriptOpCode._telemetry_get_column_id.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(e).member9178(d);
};
ClientScriptOpCode._telemetry_get_grid_value.execute = function (state) {
    state.intStackPointer -= 3;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const e = state.intStack[state.intStackPointer + 2];
    const c = TelemetryGrid.member3966(g).member9179(h, e);
    state.intStack[state.intStackPointer++] = c === null ? 0 : c;
};
ClientScriptOpCode._telemetry_is_grid_processor_set.execute = function (state) {
    state.intStackPointer -= 3;
    const e = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const d = state.intStack[state.intStackPointer + 2];
    state.intStack[state.intStackPointer++] = TelemetryGrid.member3966(e).member9179(g, d) === null ? 0 : 1;
};
