import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 855 obf: bootstrap.bzl.b
let field_6550: typeof Client;
// 855 obf: bootstrap.bzl.a
const field_6551 = new CoordGrid();

// 855 obf: bootstrap.bzl.c
// 855 obf: bootstrap.bzl
export class Scene {
    private constructor() {}

    // 855 obf: bootstrap.bzl._bg
    static method_1(arg0: typeof Client): void {
        field_6550 = arg0;
    }
}

// 855 obf: bootstrap.cbk._sio._bbz
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6550.method_1149();
    if (var1 !== undefined) {
        const var2 = var1.method_1150();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_2413: (arg0: CoordGrid, arg1: boolean) => void }).method_2413(field_6551, true);
            arg0.field_2758[arg0.field_2759++] = field_6551.pack();
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._siq._bbz
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (var1 >> 14) & 16383;
};

// 855 obf: bootstrap.cbk._sir._bbz
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = var1 >> 28;
};

// 855 obf: bootstrap.cbk._sit._bbz
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = var1 & 16383;
};

// 855 obf: bootstrap.cbk._siu._bbz
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: CoordFine[];
    }
): void => {
    const var1 = field_6550.method_1149();
    if (var1 !== undefined) {
        const var2 = var1.method_1150();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_2215: (arg0: CoordFine) => void }).method_2215(var3);
        arg0.field_2760[arg0.field_2761++] = var3 as string & CoordFine;
    } else {
        arg0.field_2760[arg0.field_2761++] = CoordFine() as string & CoordFine;
    }
};

// 855 obf: bootstrap.cbk._siv._bbz
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { field_1638: number[] }[];
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1.field_1638[0]);
};

// 855 obf: bootstrap.cbk._siw._bbz
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { field_1638: number[] }[];
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1.field_1638[1]);
};

// 855 obf: bootstrap.cbk._six._bbz
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { field_1638: number[] }[];
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = Math.floor(var1.field_1638[2]);
};

// 855 obf: bootstrap.cbk._siz._bbz
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { level: number }[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = var1.level;
};

// 855 obf: bootstrap.cbk._sja._bbz
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: CoordFine[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_2760[--arg0.field_2761]);
    arg0.field_2759 -= 4;
    var1.level += arg0.field_2758[arg0.field_2759];
    var1.field_1638[0] += arg0.field_2758[arg0.field_2759 + 1];
    var1.field_1638[1] += arg0.field_2758[arg0.field_2759 + 2];
    var1.field_1638[2] += arg0.field_2758[arg0.field_2759 + 3];
    arg0.field_2760[arg0.field_2761++] = var1 as string & CoordFine;
};

// 855 obf: bootstrap.cbk._sjb._bbz
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_2760[arg0.field_2761++] as string | CoordFine | undefined) = var3.method_1801(var2);
};

// 855 obf: bootstrap.cbk._sjd._bbz
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: number[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_2760[--arg0.field_2761]);
    arg0.field_2758[arg0.field_2759++] = var1.pack();
};
