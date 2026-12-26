import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 858 obf: bootstrap.cay.b
let field_4517: typeof Client;
// 858 obf: bootstrap.cay.a
const field_4518 = new CoordGrid();

// 858 obf: bootstrap.cay.c
// 858 obf: bootstrap.cay
export class Scene {
    private constructor() {}

    // 858 obf: bootstrap.cay._bf
    static method_7(arg0: typeof Client): void {
        field_4517 = arg0;
    }
}

// 858 obf: bootstrap.bli._shh._bcc
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_4517.getUserDetails();
    if (var1 !== undefined) {
        const var2 = var1.getPlayer();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_1900: (arg0: CoordGrid, arg1: boolean) => void }).method_1900(field_4518, true);
            arg0.intStack[arg0.intStackPointer++] = field_4518.pack();
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._shi._bcc
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (var1 >> 14) & 16383;
};

// 858 obf: bootstrap.bli._shj._bcc
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = var1 >> 28;
};

// 858 obf: bootstrap.bli._shk._bcc
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = var1 & 16383;
};

// 858 obf: bootstrap.bli._shl._bcc
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: CoordFine[];
    }
): void => {
    const var1 = field_4517.getUserDetails();
    if (var1 !== undefined) {
        const var2 = var1.getPlayer();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_1902: (arg0: CoordFine) => void }).method_1902(var3);
        arg0.objectStack[arg0.objectStackPointer++] = var3 as string & CoordFine;
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = CoordFine() as string & CoordFine;
    }
};

// 858 obf: bootstrap.bli._shn._bcc
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { field_851: number[] }[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1.field_851[0]);
};

// 858 obf: bootstrap.bli._shp._bcc
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { field_851: number[] }[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1.field_851[1]);
};

// 858 obf: bootstrap.bli._shr._bcc
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { field_851: number[] }[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var1.field_851[2]);
};

// 858 obf: bootstrap.bli._sht._bcc
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { level: number }[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = var1.level;
};

// 858 obf: bootstrap.bli._shv._bcc
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: CoordFine[];
    }
): void => {
    const var1 = CoordFine(arg0.objectStack[--arg0.objectStackPointer]);
    arg0.intStackPointer -= 4;
    var1.level += arg0.intStack[arg0.intStackPointer];
    var1.field_851[0] += arg0.intStack[arg0.intStackPointer + 1];
    var1.field_851[1] += arg0.intStack[arg0.intStackPointer + 2];
    var1.field_851[2] += arg0.intStack[arg0.intStackPointer + 3];
    arg0.objectStack[arg0.objectStackPointer++] = var1 as string & CoordFine;
};

// 858 obf: bootstrap.bli._shw._bcc
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.objectStack[arg0.objectStackPointer++] as string | CoordFine | undefined) = var3.method_826(var2);
};

// 858 obf: bootstrap.bli._shx._bcc
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
): void => {
    const var1 = new CoordGrid(arg0.objectStack[--arg0.objectStackPointer]);
    arg0.intStack[arg0.intStackPointer++] = var1.pack();
};
