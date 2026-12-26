import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 854 obf: bootstrap.rm.a
let field_6227: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_3247: () => unknown } | { method_3248: () => number };
};
// 854 obf: bootstrap.rm.b
// 854 obf: bootstrap.rm
export class Video {
    private constructor() {}

    // 854 obf: bootstrap.rm._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () => { method_3247: () => unknown } | { method_3248: () => number };
    }): void {
        field_6227 = arg0;
    }
}

// 854 obf: bootstrap.zv._sdp._bcb
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2879(JavascriptFunction.field_3372);
    } catch ($ex) {}
};

// 854 obf: bootstrap.zv._thr._bcb
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_2879(JavascriptFunction.field_3374);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2643[arg0.field_2644++] = var1 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sdr._bcb
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2879(JavascriptFunction.field_3373);
    } catch ($ex) {}
};

// 854 obf: bootstrap.zv._thp._bcb
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_2879(JavascriptFunction.field_3371, [
            (
                field_6227.method_2311() as ({ method_3247: () => unknown } | { method_3248: () => number }) & {
                    method_3247: () => unknown;
                }
            ).method_3247(),
            (
                field_6227.method_2311() as ({ method_3247: () => unknown } | { method_3248: () => number }) & { method_3248: () => number }
            ).method_3248() === 1,
            arg0.field_2643[--arg0.field_2644]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2643[arg0.field_2644++] = var1 ? 1 : 0;
};
