import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 783 obf: bootstrap.vv.a
let field_5973: typeof Client;

// 783 obf: bootstrap.vv.b
// 783 obf: bootstrap.vv
export class MiscOps {
    private constructor() {}

    // 783 obf: bootstrap.vv._bg
    static method_1(arg0: typeof Client): void {
        field_5973 = arg0;
    }
}

// 783 obf: bootstrap.bfl._qmu._bbq
ClientScriptOpCode.field_707.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
};

// 783 obf: bootstrap.bfl._rbj._bbq
ClientScriptOpCode.field_752.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap.array_data
        array_data: number[][];
    }
): void => {
    const var1 = arg0.field_822[arg0.field_823 - 3];
    const var2 = arg0.field_822[arg0.field_823 - 2];
    const var3 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_823 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('1222 ' + var1 + '1222 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('1223 ' + var1 + '1223 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('1224 ');
    }
    SortUtils.method_3305(arg0.array_data[var2], arg0.array_data[var3]);
};

// 783 obf: bootstrap.bfl._rwj._bbq
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_824[arg0.field_825++] = var1;
};

// 783 obf: bootstrap.bfl._rwk._bbq
ClientScriptOpCode.field_797.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._rwn._bbq
ClientScriptOpCode.field_799.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._rpf._bbq
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = ColourUtils.method_30(var1);
};

// 783 obf: bootstrap.bfl._qsb._bbq
ClientScriptOpCode.field_724.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
};

// 783 obf: bootstrap.bfl._rwp._bbq
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5973.getMainState() === ClientState.field_3067 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qsg._bbq
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_367();
};

// 783 obf: bootstrap.bfl._rwg._bbq
ClientScriptOpCode.field_796.execute = (arg0: ClientScriptState): void => {
    arg0.field_824[arg0.field_825++] = '';
};

// 783 obf: bootstrap.bfl._sjj._bbq
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_1749(JavascriptFunction.field_1729);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_822[arg0.field_823++] = var1 as NonNullable<typeof arg0.field_822>[number];
};

// 783 obf: bootstrap.bfl._sjk._bbq
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = GameShell.method_371();
    arg0.field_822[arg0.field_823++] = GameShell.method_378()!;
    arg0.field_822[arg0.field_823++] = GameShell.method_374();
};
