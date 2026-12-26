import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 822 obf: bootstrap.bfe.b
let field_6602: typeof Client;
// 822 obf: bootstrap.bfe.a
const field_6603 = new CoordGrid();

// 822 obf: bootstrap.bfe.c
// 822 obf: bootstrap.bfe
export class Scene {
    private constructor() {}

    // 822 obf: bootstrap.bfe._bg
    static method_1(arg0: typeof Client): void {
        field_6602 = arg0;
    }
}

// 822 obf: bootstrap.wt._ryu._bcg
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6602.method_1809();
    if (var1 !== undefined) {
        const var2 = var1.method_1608();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_1781: (arg0: CoordGrid, arg1: boolean) => void }).method_1781(field_6603, true);
            arg0.field_2679[arg0.field_2680++] = field_6603.pack();
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._ryv._bcg
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (var1 >> 14) & 16383;
};

// 822 obf: bootstrap.wt._ryw._bcg
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = var1 >> 28;
};

// 822 obf: bootstrap.wt._ryy._bcg
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = var1 & 16383;
};

// 822 obf: bootstrap.wt._rza._bcg
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: CoordFine[];
    }
): void => {
    const var1 = field_6602.method_1809();
    if (var1 !== undefined) {
        const var2 = var1.method_1608();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_1783: (arg0: CoordFine) => void }).method_1783(var3);
        arg0.field_2681[arg0.field_2682++] = var3 as string & CoordFine;
    } else {
        arg0.field_2681[arg0.field_2682++] = CoordFine() as string & CoordFine;
    }
};

// 822 obf: bootstrap.wt._rzb._bcg
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { field_1460: number[] }[];
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1.field_1460[0]);
};

// 822 obf: bootstrap.wt._rzc._bcg
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { field_1460: number[] }[];
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1.field_1460[1]);
};

// 822 obf: bootstrap.wt._rzd._bcg
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { field_1460: number[] }[];
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = Math.floor(var1.field_1460[2]);
};

// 822 obf: bootstrap.wt._rze._bcg
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { level: number }[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = var1.level;
};

// 822 obf: bootstrap.wt._rzf._bcg
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: CoordFine[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_2681[--arg0.field_2682]);
    arg0.field_2680 -= 4;
    var1.level += arg0.field_2679[arg0.field_2680];
    var1.field_1460[0] += arg0.field_2679[arg0.field_2680 + 1];
    var1.field_1460[1] += arg0.field_2679[arg0.field_2680 + 2];
    var1.field_1460[2] += arg0.field_2679[arg0.field_2680 + 3];
    arg0.field_2681[arg0.field_2682++] = var1 as string & CoordFine;
};

// 822 obf: bootstrap.wt._rzg._bcg
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_2681[arg0.field_2682++] as string | CoordFine | undefined) = var3.method_1709(var2);
};

// 822 obf: bootstrap.wt._rzh._bcg
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: number[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_2681[--arg0.field_2682]);
    arg0.field_2679[arg0.field_2680++] = var1.pack();
};
