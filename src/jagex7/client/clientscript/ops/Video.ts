import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 831 obf: bootstrap.bnq.a
let field_7135: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_3130: () => unknown } | { method_2935: () => number };
};
// 831 obf: bootstrap.bnq.b
// 831 obf: bootstrap.bnq
export class Video {
    private constructor() {}

    // 831 obf: bootstrap.bnq._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () => { method_3130: () => unknown } | { method_2935: () => number };
    }): void {
        field_7135 = arg0;
    }
}

// 831 obf: bootstrap.re._scl._bcq
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_88(JavascriptFunction.field_495);
    } catch ($ex) {}
};

// 831 obf: bootstrap.re._tgg._bcq
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_88(JavascriptFunction.field_497);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_639[arg0.field_640++] = var1 ? 1 : 0;
};

// 831 obf: bootstrap.re._scm._bcq
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_88(JavascriptFunction.field_496);
    } catch ($ex) {}
};

// 831 obf: bootstrap.re._tgf._bcq
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_88(JavascriptFunction.field_494, [
            (
                field_7135.method_1810() as ({ method_3130: () => unknown } | { method_2935: () => number }) & {
                    method_3130: () => unknown;
                }
            ).method_3130(),
            (
                field_7135.method_1810() as ({ method_3130: () => unknown } | { method_2935: () => number }) & { method_2935: () => number }
            ).method_2935() === 1,
            arg0.field_639[--arg0.field_640]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_639[arg0.field_640++] = var1 ? 1 : 0;
};
