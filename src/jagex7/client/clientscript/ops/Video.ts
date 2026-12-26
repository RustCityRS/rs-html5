import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 780 obf: bootstrap.bau.a
let field_6390: {
    // 780 obf: bootstrap._cjq
    method_1523: () => { method_3262: () => unknown } | { method_3211: () => number };
};
// 780 obf: bootstrap.bau.b
// 780 obf: bootstrap.bau
export class Video {
    private constructor() {}

    // 780 obf: bootstrap.bau._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () => { method_3262: () => unknown } | { method_3211: () => number };
    }): void {
        field_6390 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qzv._bce
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_1550(JavascriptFunction.field_1721);
    } catch ($ex) {}
};

// 780 obf: bootstrap.bfm._sdf._bce
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_1550(JavascriptFunction.field_1723);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_1998[arg0.field_1999++] = var1 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qzx._bce
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_1550(JavascriptFunction.field_1722);
    } catch ($ex) {}
};

// 780 obf: bootstrap.bfm._sdd._bce
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_1550(JavascriptFunction.field_1720, [
            (
                field_6390.method_1523() as ({ method_3262: () => unknown } | { method_3211: () => number }) & {
                    method_3262: () => unknown;
                }
            ).method_3262(),
            (
                field_6390.method_1523() as ({ method_3262: () => unknown } | { method_3211: () => number }) & { method_3211: () => number }
            ).method_3211() === 1,
            arg0.field_1998[--arg0.field_1999]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_1998[arg0.field_1999++] = var1 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._sdc._bce
ClientScriptOpCode.field_1987.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._qzt._bce
ClientScriptOpCode.field_1925.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
};

// 780 obf: bootstrap.bfm._qzq._bce
ClientScriptOpCode.field_1923.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    let var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 != -1) {
        if (var2 > 255) {
            var2 = 255;
        } else if (var2 < 0) {
            var2 = 0;
        }
    }
};

// 780 obf: bootstrap.bfm._qzr._bce
ClientScriptOpCode.field_1924.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 != -1) {
    }
};
