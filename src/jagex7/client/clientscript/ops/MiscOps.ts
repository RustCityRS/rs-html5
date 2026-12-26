import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 822 obf: bootstrap.bha.a
let field_6407: typeof Client;

// 822 obf: bootstrap.bha.b
// 822 obf: bootstrap.bha
export class MiscOps {
    private constructor() {}

    // 822 obf: bootstrap.bha._bg
    static method_1(arg0: typeof Client): void {
        field_6407 = arg0;
    }
}

// 822 obf: bootstrap.wt._rfp._bcg
ClientScriptOpCode.field_2609.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
};

// 822 obf: bootstrap.wt._rtp._bcg
ClientScriptOpCode._array_sort.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[arg0.field_2680 - 3];
    const var2 = arg0.field_2679[arg0.field_2680 - 2];
    const var3 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2680 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('1068 ' + var1 + '1068 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('1069 ' + var1 + '1069 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('1070 ');
    }
    (
        SortUtils.method_1064 as ((
            arg0: Int32Array<ArrayBufferLike>,
            arg1: Int32Array<ArrayBufferLike>,
            arg2: number,
            arg3: number
        ) => void) &
            typeof SortUtils.method_1064
    )(arg0.arrayData[var2], arg0.arrayData[var3], 0, var1 - 1);
};

// 822 obf: bootstrap.wt._spd._bcg
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_2681[arg0.field_2682++] = var1;
};

// 822 obf: bootstrap.wt._spf._bcg
ClientScriptOpCode.field_2656.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sph._bcg
ClientScriptOpCode.field_2658.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._shq._bcg
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = ColourUtils.method_43(var1);
};

// 822 obf: bootstrap.wt._rkf._bcg
ClientScriptOpCode.field_2612.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
};

// 822 obf: bootstrap.wt._spj._bcg
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6407.getMainState() === ClientState.field_3250 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rkj._bcg
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_998();
};

// 822 obf: bootstrap.wt._spb._bcg
ClientScriptOpCode.field_2655.execute = (arg0: ClientScriptState): void => {
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._tcm._bcg
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_2038(JavascriptFunction.field_2094);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_2679[arg0.field_2680++] = var1 as NonNullable<typeof arg0.field_2679>[number];
};

// 822 obf: bootstrap.wt._tco._bcg
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = GameShell.method_1002();
    arg0.field_2679[arg0.field_2680++] = GameShell.method_1009()!;
    arg0.field_2679[arg0.field_2680++] = GameShell.method_1005();
};
