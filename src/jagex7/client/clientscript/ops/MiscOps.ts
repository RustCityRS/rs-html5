import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 780 obf: bootstrap.bqr.a
let field_5890: typeof Client;

// 780 obf: bootstrap.bqr.b
// 780 obf: bootstrap.bqr
export class MiscOps {
    private constructor() {}

    // 780 obf: bootstrap.bqr._bi
    static method_7(arg0: typeof Client): void {
        field_5890 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qng._bce
ClientScriptOpCode.field_1883.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
};

// 780 obf: bootstrap.bfm._rag._bce
ClientScriptOpCode.field_1930.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap.array_data
        array_data: number[][];
    }
): void => {
    const var1 = arg0.field_1998[arg0.field_1999 - 3];
    const var2 = arg0.field_1998[arg0.field_1999 - 2];
    const var3 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1999 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('945 ' + var1 + '945 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('946 ' + var1 + '946 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('947 ');
    }
    SortUtils.method_3209(arg0.array_data[var2], arg0.array_data[var3]);
};

// 780 obf: bootstrap.bfm._rvq._bce
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_2000[arg0.field_2001++] = var1;
};

// 780 obf: bootstrap.bfm._rvr._bce
ClientScriptOpCode.field_1975.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rvt._bce
ClientScriptOpCode.field_1977.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rop._bce
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = ColourUtils.method_214(var1);
};

// 780 obf: bootstrap.bfm._qrt._bce
ClientScriptOpCode.field_1902.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
};

// 780 obf: bootstrap.bfm._rvu._bce
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5890.getMainState() === ClientState.field_3078 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qrw._bce
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_455();
};

// 780 obf: bootstrap.bfm._rvm._bce
ClientScriptOpCode.field_1974.execute = (arg0: ClientScriptState): void => {
    arg0.field_2000[arg0.field_2001++] = '';
};

// 780 obf: bootstrap.bfm._sjc._bce
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_1550(JavascriptFunction.field_1730);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_1998[arg0.field_1999++] = var1 as NonNullable<typeof arg0.field_1998>[number];
};

// 780 obf: bootstrap.bfm._sje._bce
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = GameShell.method_459();
    arg0.field_1998[arg0.field_1999++] = GameShell.method_466()!;
    arg0.field_1998[arg0.field_1999++] = GameShell.method_462();
};
