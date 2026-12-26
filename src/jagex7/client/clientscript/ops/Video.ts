import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 858 obf: bootstrap.qt.a
let field_4576: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { method_1980: () => unknown } | { getGender: () => number };
};
// 858 obf: bootstrap.qt.b
// 858 obf: bootstrap.qt
export class Video {
    private constructor() {}

    // 858 obf: bootstrap.qt._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => { method_1980: () => unknown } | { getGender: () => number };
    }): void {
        field_4576 = arg0;
    }
}

// 858 obf: bootstrap.bli._sbz._bcc
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2575(JavascriptFunction.field_2135);
    } catch ($ex) {}
};

// 858 obf: bootstrap.bli._tgj._bcc
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_2575(JavascriptFunction.field_2137);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.intStack[arg0.intStackPointer++] = var1 ? 1 : 0;
};

// 858 obf: bootstrap.bli._scb._bcc
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2575(JavascriptFunction.field_2136);
    } catch ($ex) {}
};

// 858 obf: bootstrap.bli._tgi._bcc
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_2575(JavascriptFunction.field_2134, [
            (
                field_4576.getUserDetails() as ({ method_1980: () => unknown } | { getGender: () => number }) & {
                    method_1980: () => unknown;
                }
            ).method_1980(),
            (
                field_4576.getUserDetails() as ({ method_1980: () => unknown } | { getGender: () => number }) & { getGender: () => number }
            ).getGender() === 1,
            arg0.intStack[--arg0.intStackPointer]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.intStack[arg0.intStackPointer++] = var1 ? 1 : 0;
};
