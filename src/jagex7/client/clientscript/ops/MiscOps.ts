import type { Client } from '../../../../Client';
import { SortUtils } from '../../../core/utils/SortUtils';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 831 obf: bootstrap.bw.a
let field_4519: typeof Client;

// 831 obf: bootstrap.bw.b
// 831 obf: bootstrap.bw
export class MiscOps {
    private constructor() {}

    // 831 obf: bootstrap.bw._bg
    static method_21(arg0: typeof Client): void {
        field_4519 = arg0;
    }
}

// 831 obf: bootstrap.re._rog._bcq
ClientScriptOpCode.field_576.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
};

// 831 obf: bootstrap.re._sct._bcq
ClientScriptOpCode._array_sort.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[arg0.field_640 - 3];
    const var2 = arg0.field_639[arg0.field_640 - 2];
    const var3 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_640 -= 3;
    if (var1 > arg0.arraySize[var2]) {
        throw new Error('331 ' + var1 + '331 ' + var2);
    }
    if (var1 > arg0.arraySize[var3]) {
        throw new Error('332 ' + var1 + '332 ' + var3);
    }
    if (var2 === var3) {
        throw new Error('333 ');
    }
    (
        SortUtils.method_103 as ((
            arg0: Int32Array<ArrayBufferLike>,
            arg1: Int32Array<ArrayBufferLike>,
            arg2: number,
            arg3: number
        ) => void) &
            typeof SortUtils.method_103
    )(arg0.arrayData[var2], arg0.arrayData[var3], 0, var1 - 1);
};

// 831 obf: bootstrap.re._syu._bcq
ClientScriptOpCode._getclipboard.execute = (arg0: ClientScriptState): void => {
    const var1 = '';
    arg0.field_641[arg0.field_642++] = var1;
};

// 831 obf: bootstrap.re._syv._bcq
ClientScriptOpCode.field_615.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._syx._bcq
ClientScriptOpCode.field_617.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._sra._bcq
ClientScriptOpCode._hsvtorgb.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = ColourUtils.method_90(var1);
};

// 831 obf: bootstrap.re._rtg._bcq
ClientScriptOpCode.field_579.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
};

// 831 obf: bootstrap.re._syz._bcq
ClientScriptOpCode._is_gamescreen_state.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_4519.getMainState() === ClientState.field_557 ? 1 : 0;
};

// 831 obf: bootstrap.re._rtk._bcq
ClientScriptOpCode._quit.execute = (arg0?: ClientScriptState): void => {
    GameShell.method_123();
};

// 831 obf: bootstrap.re._syr._bcq
ClientScriptOpCode.field_614.execute = (arg0: ClientScriptState): void => {
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._tlv._bcq
ClientScriptOpCode._can_run_java_client.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: boolean[];
    }
): void => {
    let var1 = JavascriptFunction.method_88(JavascriptFunction.field_501);
    if (var1 === undefined) {
        var1 = false;
    }
    arg0.field_639[arg0.field_640++] = var1 as NonNullable<typeof arg0.field_639>[number];
};

// 831 obf: bootstrap.re._tlx._bcq
ClientScriptOpCode._fps_stats.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = GameShell.method_127();
    arg0.field_639[arg0.field_640++] = GameShell.method_134()!;
    arg0.field_639[arg0.field_640++] = GameShell.method_130();
};
