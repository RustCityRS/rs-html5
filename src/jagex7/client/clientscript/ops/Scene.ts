import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 783 obf: bootstrap.bva.b
let field_6673: typeof Client;
// 783 obf: bootstrap.bva.a
const field_6674 = new CoordGrid();

// 783 obf: bootstrap.bva.c
// 783 obf: bootstrap.bva
export class Scene {
    private constructor() {}

    // 783 obf: bootstrap.bva._bg
    static method_1(arg0: typeof Client): void {
        field_6673 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rgp._bbq
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6673.method_1744();
    if (var1 !== undefined) {
        const var2 = var1.method_1748();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_2250: (arg0: CoordGrid, arg1: boolean) => void }).method_2250(field_6674, true);
            arg0.field_822[arg0.field_823++] = field_6674.pack();
            return;
        }
    }
    arg0.field_822[arg0.field_823++] = -1;
};

// 783 obf: bootstrap.bfl._rgq._bbq
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = (var1 >> 14) & 16383;
};

// 783 obf: bootstrap.bfl._rgs._bbq
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = var1 >> 28;
};

// 783 obf: bootstrap.bfl._rgt._bbq
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = var1 & 16383;
};

// 783 obf: bootstrap.bfl._rgu._bbq
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: CoordFine[];
    }
): void => {
    const var1 = field_6673.method_1744();
    if (var1 !== undefined) {
        const var2 = var1.method_1748();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_2412: (arg0: CoordFine) => void }).method_2412(var3);
        arg0.field_824[arg0.field_825++] = var3 as string & CoordFine;
    } else {
        arg0.field_824[arg0.field_825++] = CoordFine() as string & CoordFine;
    }
};

// 783 obf: bootstrap.bfl._rgw._bbq
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { field_1452: number[] }[];
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_822[arg0.field_823++] = Math.floor(var1.field_1452[0]);
};

// 783 obf: bootstrap.bfl._rgy._bbq
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { field_1452: number[] }[];
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_822[arg0.field_823++] = Math.floor(var1.field_1452[1]);
};

// 783 obf: bootstrap.bfl._rgz._bbq
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { field_1452: number[] }[];
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_822[arg0.field_823++] = Math.floor(var1.field_1452[2]);
};

// 783 obf: bootstrap.bfl._rhb._bbq
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { level: number }[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_822[arg0.field_823++] = var1.level;
};

// 783 obf: bootstrap.bfl._rhc._bbq
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: CoordFine[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_824[--arg0.field_825]);
    arg0.field_823 -= 4;
    var1.level += arg0.field_822[arg0.field_823];
    var1.field_1452[0] += arg0.field_822[arg0.field_823 + 1];
    var1.field_1452[1] += arg0.field_822[arg0.field_823 + 2];
    var1.field_1452[2] += arg0.field_822[arg0.field_823 + 3];
    arg0.field_824[arg0.field_825++] = var1 as string & CoordFine;
};

// 783 obf: bootstrap.bfl._rhe._bbq
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_824[arg0.field_825++] as string | CoordFine | undefined) = var3.method_1954(var2);
};

// 783 obf: bootstrap.bfl._rhf._bbq
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: number[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_824[--arg0.field_825]);
    arg0.field_822[arg0.field_823++] = var1.pack();
};
