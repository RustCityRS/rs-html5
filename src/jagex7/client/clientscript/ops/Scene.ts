import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 789 obf: bootstrap.yv.b
let field_6057: typeof Client;
// 789 obf: bootstrap.yv.a
const field_6058 = new CoordGrid();

// 789 obf: bootstrap.yv.c
// 789 obf: bootstrap.yv
export class Scene {
    private constructor() {}

    // 789 obf: bootstrap.yv._bi
    static method_27(arg0: typeof Client): void {
        field_6057 = arg0;
    }
}

// 789 obf: bootstrap.ww._rok._bbn
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6057.method_1784();
    if (var1 !== undefined) {
        const var2 = var1.method_1629();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_1756: (arg0: CoordGrid, arg1: boolean) => void }).method_1756(field_6058, true);
            arg0.field_2153[arg0.field_2154++] = field_6058.pack();
            return;
        }
    }
    arg0.field_2153[arg0.field_2154++] = -1;
};

// 789 obf: bootstrap.ww._rol._bbn
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = (var1 >> 14) & 16383;
};

// 789 obf: bootstrap.ww._rom._bbn
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = var1 >> 28;
};

// 789 obf: bootstrap.ww._roo._bbn
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = var1 & 16383;
};

// 789 obf: bootstrap.ww._roq._bbn
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: CoordFine[];
    }
): void => {
    const var1 = field_6057.method_1784();
    if (var1 !== undefined) {
        const var2 = var1.method_1629();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_1758: (arg0: CoordFine) => void }).method_1758(var3);
        arg0.field_2155[arg0.field_2156++] = var3 as string & CoordFine;
    } else {
        arg0.field_2155[arg0.field_2156++] = CoordFine() as string & CoordFine;
    }
};

// 789 obf: bootstrap.ww._ros._bbn
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { field_117: number[] }[];
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1.field_117[0]);
};

// 789 obf: bootstrap.ww._rou._bbn
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { field_117: number[] }[];
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1.field_117[1]);
};

// 789 obf: bootstrap.ww._rov._bbn
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { field_117: number[] }[];
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2153[arg0.field_2154++] = Math.floor(var1.field_117[2]);
};

// 789 obf: bootstrap.ww._rox._bbn
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { level: number }[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2153[arg0.field_2154++] = var1.level;
};

// 789 obf: bootstrap.ww._roy._bbn
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: CoordFine[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_2155[--arg0.field_2156]);
    arg0.field_2154 -= 4;
    var1.level += arg0.field_2153[arg0.field_2154];
    var1.field_117[0] += arg0.field_2153[arg0.field_2154 + 1];
    var1.field_117[1] += arg0.field_2153[arg0.field_2154 + 2];
    var1.field_117[2] += arg0.field_2153[arg0.field_2154 + 3];
    arg0.field_2155[arg0.field_2156++] = var1 as string & CoordFine;
};

// 789 obf: bootstrap.ww._roz._bbn
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_2155[arg0.field_2156++] as string | CoordFine | undefined) = var3.method_44(var2);
};

// 789 obf: bootstrap.ww._rpa._bbn
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: number[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_2155[--arg0.field_2156]);
    arg0.field_2153[arg0.field_2154++] = var1.pack();
};
