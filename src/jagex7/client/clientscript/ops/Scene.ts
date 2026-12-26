import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

// 780 obf: bootstrap.ce.b
let field_6395: typeof Client;
// 780 obf: bootstrap.ce.a
const field_6396 = new CoordGrid();

// 780 obf: bootstrap.ce.c
// 780 obf: bootstrap.ce
export class Scene {
    private constructor() {}

    // 780 obf: bootstrap.ce._bi
    static method_7(arg0: typeof Client): void {
        field_6395 = arg0;
    }
}

// 780 obf: bootstrap.bfm._rfl._bce
ClientScriptOpCode._coord.execute = (arg0: ClientScriptState) => {
    const var1 = field_6395.method_1523();
    if (var1 !== undefined) {
        const var2 = var1.method_1481();
        if (var2 !== undefined) {
            (var2 as typeof var2 & { method_2660: (arg0: CoordGrid, arg1: boolean) => void }).method_2660(field_6396, true);
            arg0.field_1998[arg0.field_1999++] = field_6396.pack();
            return;
        }
    }
    arg0.field_1998[arg0.field_1999++] = -1;
};

// 780 obf: bootstrap.bfm._rfn._bce
ClientScriptOpCode._coordx.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = (var1 >> 14) & 16383;
};

// 780 obf: bootstrap.bfm._rfp._bce
ClientScriptOpCode._coordy.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = var1 >> 28;
};

// 780 obf: bootstrap.bfm._rfr._bce
ClientScriptOpCode._coordz.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = var1 & 16383;
};

// 780 obf: bootstrap.bfm._rft._bce
ClientScriptOpCode._coord_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: CoordFine[];
    }
): void => {
    const var1 = field_6395.method_1523();
    if (var1 !== undefined) {
        const var2 = var1.method_1481();
        const var3 = CoordFine();
        (var2 as typeof var2 & { method_2308: (arg0: CoordFine) => void }).method_2308(var3);
        arg0.field_2000[arg0.field_2001++] = var3 as string & CoordFine;
    } else {
        arg0.field_2000[arg0.field_2001++] = CoordFine() as string & CoordFine;
    }
};

// 780 obf: bootstrap.bfm._rfv._bce
ClientScriptOpCode._coordx_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { field_953: number[] }[];
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1.field_953[0]);
};

// 780 obf: bootstrap.bfm._rfw._bce
ClientScriptOpCode._coordy_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { field_953: number[] }[];
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1.field_953[1]);
};

// 780 obf: bootstrap.bfm._rfx._bce
ClientScriptOpCode._coordz_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { field_953: number[] }[];
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1998[arg0.field_1999++] = Math.floor(var1.field_953[2]);
};

// 780 obf: bootstrap.bfm._rfz._bce
ClientScriptOpCode._coordlevel_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { level: number }[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1998[arg0.field_1999++] = var1.level;
};

// 780 obf: bootstrap.bfm._rgc._bce
ClientScriptOpCode._movecoord_fine.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: CoordFine[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = CoordFine(arg0.field_2000[--arg0.field_2001]);
    arg0.field_1999 -= 4;
    var1.level += arg0.field_1998[arg0.field_1999];
    var1.field_953[0] += arg0.field_1998[arg0.field_1999 + 1];
    var1.field_953[1] += arg0.field_1998[arg0.field_1999 + 2];
    var1.field_953[2] += arg0.field_1998[arg0.field_1999 + 3];
    arg0.field_2000[arg0.field_2001++] = var1 as string & CoordFine;
};

// 780 obf: bootstrap.bfm._rgd._bce
ClientScriptOpCode._coord_gridtofine.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 1;
    const var3 = new CoordGrid(var1);
    (arg0.field_2000[arg0.field_2001++] as string | CoordFine | undefined) = var3.method_1493(var2);
};

// 780 obf: bootstrap.bfm._rge._bce
ClientScriptOpCode._coord_finetogrid.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: number[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = new CoordGrid(arg0.field_2000[--arg0.field_2001]);
    arg0.field_1998[arg0.field_1999++] = var1.pack();
};
