import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 831 obf: bootstrap.ba.b
let field_6772: typeof Client;
// 831 obf: bootstrap.ba.a
const field_6773 = new CoordGrid();

// 831 obf: bootstrap.ba.c
// 831 obf: bootstrap.ba
export class Scene {
    private constructor() {}

    // 831 obf: bootstrap.ba._bg
    static method_21(arg0: typeof Client): void {
        field_6772 = arg0;
    }
}

// 831 obf: bootstrap.re._shu._bcq
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6772.method_1810();
    if (var1 !== undefined) {
        const var2 = var1.method_1690();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_1782: (arg0: CoordGrid, arg1: boolean) => void }).method_1782(field_6773, true);
            arg0.field_639[arg0.field_640++] = field_6773.pack();
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._shv._bcq
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (var1 >> 14) & 16383;
};

// 831 obf: bootstrap.re._shx._bcq
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = var1 >> 28;
};

// 831 obf: bootstrap.re._shy._bcq
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = var1 & 16383;
};

// 831 obf: bootstrap.re._sia._bcq
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: CoordFine[];
    }
): void => {
    const var1 = field_6772.method_1810();
    if (var1 !== undefined) {
        const var2 = var1.method_1690();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_1784: (arg0: CoordFine) => void }).method_1784(var3);
        arg0.field_641[arg0.field_642++] = var3 as string & CoordFine;
    } else {
        arg0.field_641[arg0.field_642++] = CoordFine() as string & CoordFine;
    }
};

// 831 obf: bootstrap.re._sib._bcq
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { field_1920: number[] }[];
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = Math.floor(var1.field_1920[0]);
};

// 831 obf: bootstrap.re._sid._bcq
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { field_1920: number[] }[];
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = Math.floor(var1.field_1920[1]);
};

// 831 obf: bootstrap.re._sie._bcq
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { field_1920: number[] }[];
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = Math.floor(var1.field_1920[2]);
};

// 831 obf: bootstrap.re._sig._bcq
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { level: number }[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = var1.level;
};

// 831 obf: bootstrap.re._sih._bcq
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: CoordFine[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_641[--arg0.field_642]);
    arg0.field_640 -= 4;
    var1.level += arg0.field_639[arg0.field_640];
    var1.field_1920[0] += arg0.field_639[arg0.field_640 + 1];
    var1.field_1920[1] += arg0.field_639[arg0.field_640 + 2];
    var1.field_1920[2] += arg0.field_639[arg0.field_640 + 3];
    arg0.field_641[arg0.field_642++] = var1 as string & CoordFine;
};

// 831 obf: bootstrap.re._sii._bcq
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_641[arg0.field_642++] as string | CoordFine | undefined) = var3.method_1683(var2);
};

// 831 obf: bootstrap.re._sik._bcq
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: number[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_641[--arg0.field_642]);
    arg0.field_639[arg0.field_640++] = var1.pack();
};
