import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 858 obf: bootstrap.bbc.a
let field_4622: typeof Client;

// 858 obf: bootstrap.bbc.b
// 858 obf: bootstrap.bbc
export class MiscOps {
    private constructor() {}

    // 858 obf: bootstrap.bbc._bf
    static method_7(arg0: typeof Client): void {
        field_4622 = arg0;
    }
}

// 858 obf: bootstrap.bli._sce._bcc
ClientScriptOpCode._array_sort.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[arg0.intStackPointer - 3];
    const var2 = arg0.intStack[arg0.intStackPointer - 2];
    const var3 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStackPointer -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('1196 ' + var1 + '1196 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('1197 ' + var1 + '1197 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('1198 ');
    }
    (
        SortUtils.method_1165 as ((
            arg0: Int32Array<ArrayBufferLike>,
            arg1: Int32Array<ArrayBufferLike>,
            arg2: number,
            arg3: number
        ) => void) &
            typeof SortUtils.method_1165
    )(arg0.arrayData[var2], arg0.arrayData[var3], 0, var1 - 1);
};

// 858 obf: bootstrap.bli._syn._bcc
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.objectStack[arg0.objectStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._syp._bcc
ClientScriptOpCode._has_html5.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._syr._bcc
ClientScriptOpCode._has_nxt.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._syt._bcc
ClientScriptOpCode._clienttype.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4622.getClientType();
};

// 858 obf: bootstrap.bli._sqw._bcc
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = ColourUtils.method_242(var1);
};

// 858 obf: bootstrap.bli._syu._bcc
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4622.getMainState() === ClientState.GAME ? 1 : 0;
};

// 858 obf: bootstrap.bli._rsy._bcc
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_863();
};

// 858 obf: bootstrap.bli._tls._bcc
ClientScriptOpCode._can_run_java_client.execute = (arg0: ClientScriptState): void => {
    let var1 = JavascriptFunction.method_2575(JavascriptFunction.field_2140);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.intStack[arg0.intStackPointer++] = var1 as number;
};

// 858 obf: bootstrap.bli._tlu._bcc
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = GameShell.getFPS();
    arg0.intStack[arg0.intStackPointer++] = GameShell.getMeanFPS()!;
    arg0.intStack[arg0.intStackPointer++] = GameShell.method_869();
};
