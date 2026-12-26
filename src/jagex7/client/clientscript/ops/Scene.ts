import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 854 obf: bootstrap.ce.b
let field_6256: typeof Client;
// 854 obf: bootstrap.ce.a
const field_6257 = new CoordGrid();

// 854 obf: bootstrap.ce.c
// 854 obf: bootstrap.ce
export class Scene {
    private constructor() {}

    // 854 obf: bootstrap.ce._bg
    static method_1(arg0: typeof Client): void {
        field_6256 = arg0;
    }
}

// 854 obf: bootstrap.zv._siz._bcb
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6256.method_2311();
    if (var1 !== undefined) {
        const var2 = var1.method_2315();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_2112: (arg0: CoordGrid, arg1: boolean) => void }).method_2112(field_6257, true);
            arg0.field_2643[arg0.field_2644++] = field_6257.pack();
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._sja._bcb
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (var1 >> 14) & 16383;
};

// 854 obf: bootstrap.zv._sjc._bcb
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = var1 >> 28;
};

// 854 obf: bootstrap.zv._sjd._bcb
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = var1 & 16383;
};

// 854 obf: bootstrap.zv._sjf._bcb
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: CoordFine[];
    }
): void => {
    const var1 = field_6256.method_2311();
    if (var1 !== undefined) {
        const var2 = var1.method_2315();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_2402: (arg0: CoordFine) => void }).method_2402(var3);
        arg0.field_2645[arg0.field_2646++] = var3 as string & CoordFine;
    } else {
        arg0.field_2645[arg0.field_2646++] = CoordFine() as string & CoordFine;
    }
};

// 854 obf: bootstrap.zv._sjh._bcb
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { field_1468: number[] }[];
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1.field_1468[0]);
};

// 854 obf: bootstrap.zv._sji._bcb
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { field_1468: number[] }[];
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1.field_1468[1]);
};

// 854 obf: bootstrap.zv._sjk._bcb
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { field_1468: number[] }[];
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = Math.floor(var1.field_1468[2]);
};

// 854 obf: bootstrap.zv._sjm._bcb
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { level: number }[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = var1.level;
};

// 854 obf: bootstrap.zv._sjo._bcb
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: CoordFine[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_2645[--arg0.field_2646]);
    arg0.field_2644 -= 4;
    var1.level += arg0.field_2643[arg0.field_2644];
    var1.field_1468[0] += arg0.field_2643[arg0.field_2644 + 1];
    var1.field_1468[1] += arg0.field_2643[arg0.field_2644 + 2];
    var1.field_1468[2] += arg0.field_2643[arg0.field_2644 + 3];
    arg0.field_2645[arg0.field_2646++] = var1 as string & CoordFine;
};

// 854 obf: bootstrap.zv._sjq._bcb
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_2645[arg0.field_2646++] as string | CoordFine | undefined) = var3.method_1543(var2);
};

// 854 obf: bootstrap.zv._sjr._bcb
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: number[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_2645[--arg0.field_2646]);
    arg0.field_2643[arg0.field_2644++] = var1.pack();
};
