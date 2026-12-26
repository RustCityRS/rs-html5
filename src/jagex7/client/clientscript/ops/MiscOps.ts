import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 789 obf: bootstrap.bza.a
let field_6516: typeof Client;

// 789 obf: bootstrap.bza.b
// 789 obf: bootstrap.bza
export class MiscOps {
    private constructor() {}

    // 789 obf: bootstrap.bza._bi
    static method_27(arg0: typeof Client): void {
        field_6516 = arg0;
    }
}

// 789 obf: bootstrap.ww._qvj._bbn
ClientScriptOpCode.field_2056.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
};

// 789 obf: bootstrap.ww._rjg._bbn
ClientScriptOpCode.field_2093.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap.array_data
        array_data: number[][];
    }
): void => {
    const var1 = arg0.field_2153[arg0.field_2154 - 3];
    const var2 = arg0.field_2153[arg0.field_2154 - 2];
    const var3 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2154 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('760 ' + var1 + '760 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('761 ' + var1 + '761 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('762 ');
    }
    SortUtils.method_3572(arg0.array_data[var2], arg0.array_data[var3]);
};

// 789 obf: bootstrap.ww._sfr._bbn
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_2155[arg0.field_2156++] = var1;
};

// 789 obf: bootstrap.ww._sfs._bbn
ClientScriptOpCode.field_2127.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sfu._bbn
ClientScriptOpCode.field_2129.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._rxq._bbn
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = ColourUtils.method_109(var1);
};

// 789 obf: bootstrap.ww._ral._bbn
ClientScriptOpCode.field_2065.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
};

// 789 obf: bootstrap.ww._sfw._bbn
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6516.getMainState() === ClientState.field_2241 ? 1 : 0;
};

// 789 obf: bootstrap.ww._raq._bbn
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_947();
};

// 789 obf: bootstrap.ww._sfn._bbn
ClientScriptOpCode.field_2126.execute = (arg0: ClientScriptState): void => {
    arg0.field_2155[arg0.field_2156++] = '';
};

// 789 obf: bootstrap.ww._stb._bbn
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_2212(JavascriptFunction.field_2475);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_2153[arg0.field_2154++] = var1 as NonNullable<typeof arg0.field_2153>[number];
};

// 789 obf: bootstrap.ww._std._bbn
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = GameShell.method_951();
    arg0.field_2153[arg0.field_2154++] = GameShell.method_958()!;
    arg0.field_2153[arg0.field_2154++] = GameShell.method_954();
};
