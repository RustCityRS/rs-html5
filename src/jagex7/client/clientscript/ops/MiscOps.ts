import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 855 obf: bootstrap.ga.a
let field_6523: typeof Client;

// 855 obf: bootstrap.ga.b
// 855 obf: bootstrap.ga
export class MiscOps {
    private constructor() {}

    // 855 obf: bootstrap.ga._bg
    static method_1(arg0: typeof Client): void {
        field_6523 = arg0;
    }
}

// 855 obf: bootstrap.cbk._sde._bbz
ClientScriptOpCode._array_sort.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[arg0.field_2759 - 3];
    const var2 = arg0.field_2758[arg0.field_2759 - 2];
    const var3 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2759 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('1123 ' + var1 + '1123 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('1124 ' + var1 + '1124 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('1125 ');
    }
    (
        SortUtils.method_1910 as ((
            arg0: Int32Array<ArrayBufferLike>,
            arg1: Int32Array<ArrayBufferLike>,
            arg2: number,
            arg3: number
        ) => void) &
            typeof SortUtils.method_1910
    )(arg0.arrayData[var2], arg0.arrayData[var3], 0, var1 - 1);
};

// 855 obf: bootstrap.cbk._szj._bbz
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_2760[arg0.field_2761++] = var1;
};

// 855 obf: bootstrap.cbk._szk._bbz
ClientScriptOpCode._has_html5.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._szl._bbz
ClientScriptOpCode._has_nxt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._szn._bbz
ClientScriptOpCode._clienttype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6523.method_3758();
};

// 855 obf: bootstrap.cbk._sru._bbz
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = ColourUtils.method_21(var1);
};

// 855 obf: bootstrap.cbk._szo._bbz
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6523.getMainState() === ClientState.field_787 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rub._bbz
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_292();
};

// 855 obf: bootstrap.cbk._tmh._bbz
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_443(JavascriptFunction.field_783);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_2758[arg0.field_2759++] = var1 as NonNullable<typeof arg0.field_2758>[number];
};

// 855 obf: bootstrap.cbk._tmj._bbz
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = GameShell.method_296();
    arg0.field_2758[arg0.field_2759++] = GameShell.method_303()!;
    arg0.field_2758[arg0.field_2759++] = GameShell.method_299();
};
