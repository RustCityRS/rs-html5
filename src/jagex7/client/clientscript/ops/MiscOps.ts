import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 854 obf: bootstrap.bab.a
let field_6374: typeof Client;

// 854 obf: bootstrap.bab.b
// 854 obf: bootstrap.bab
export class MiscOps {
    private constructor() {}

    // 854 obf: bootstrap.bab._bg
    static method_1(arg0: typeof Client): void {
        field_6374 = arg0;
    }
}

// 854 obf: bootstrap.zv._sdu._bcb
ClientScriptOpCode._array_sort.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[arg0.field_2644 - 3];
    const var2 = arg0.field_2643[arg0.field_2644 - 2];
    const var3 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2644 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('1332 ' + var1 + '1332 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('1333 ' + var1 + '1333 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('1334 ');
    }
    (
        SortUtils.method_1713 as ((
            arg0: Int32Array<ArrayBufferLike>,
            arg1: Int32Array<ArrayBufferLike>,
            arg2: number,
            arg3: number
        ) => void) &
            typeof SortUtils.method_1713
    )(arg0.arrayData[var2], arg0.arrayData[var3], 0, var1 - 1);
};

// 854 obf: bootstrap.zv._szx._bcb
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_2645[arg0.field_2646++] = var1;
};

// 854 obf: bootstrap.zv._szz._bcb
ClientScriptOpCode._has_html5.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tad._bcb
ClientScriptOpCode._has_nxt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._taf._bcb
ClientScriptOpCode._clienttype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6374.method_3506();
};

// 854 obf: bootstrap.zv._srv._bcb
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = ColourUtils.method_407(var1);
};

// 854 obf: bootstrap.zv._tai._bcb
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6374.getMainState() === ClientState.field_3411 ? 1 : 0;
};

// 854 obf: bootstrap.zv._ruv._bcb
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_1204();
};

// 854 obf: bootstrap.zv._tmz._bcb
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_2879(JavascriptFunction.field_3378);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_2643[arg0.field_2644++] = var1 as NonNullable<typeof arg0.field_2643>[number];
};

// 854 obf: bootstrap.zv._tnb._bcb
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = GameShell.method_1208();
    arg0.field_2643[arg0.field_2644++] = GameShell.method_1215()!;
    arg0.field_2643[arg0.field_2644++] = GameShell.method_1211();
};
