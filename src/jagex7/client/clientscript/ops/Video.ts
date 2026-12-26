import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 789 obf: bootstrap.fi.a
let field_6505: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_2150: () => unknown } | { method_2189: () => number };
};
// 789 obf: bootstrap.fi.b
// 789 obf: bootstrap.fi
export class Video {
    private constructor() {}

    // 789 obf: bootstrap.fi._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () => { method_2150: () => unknown } | { method_2189: () => number };
    }): void {
        field_6505 = arg0;
    }
}

// 789 obf: bootstrap.ww._riw._bbn
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2212(JavascriptFunction.field_2465);
    } catch ($ex) {}
};

// 789 obf: bootstrap.ww._snj._bbn
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_2212(JavascriptFunction.field_2467);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2153[arg0.field_2154++] = var1 ? 1 : 0;
};

// 789 obf: bootstrap.ww._riy._bbn
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2212(JavascriptFunction.field_2466);
    } catch ($ex) {}
};

// 789 obf: bootstrap.ww._snh._bbn
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_2212(JavascriptFunction.field_2464, [
            (
                field_6505.method_1784() as ({ method_2150: () => unknown } | { method_2189: () => number }) & {
                    method_2150: () => unknown;
                }
            ).method_2150(),
            (
                field_6505.method_1784() as ({ method_2150: () => unknown } | { method_2189: () => number }) & { method_2189: () => number }
            ).method_2189() === 1,
            arg0.field_2153[--arg0.field_2154]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2153[arg0.field_2154++] = var1 ? 1 : 0;
};

// 789 obf: bootstrap.ww._snf._bbn
ClientScriptOpCode.field_2139.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._riu._bbn
ClientScriptOpCode.field_2088.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
};

// 789 obf: bootstrap.ww._ris._bbn
ClientScriptOpCode.field_2086.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    let var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 != -1) {
        if (var2 > 255) {
            var2 = 255;
        } else if (var2 < 0) {
            var2 = 0;
        }
    }
};

// 789 obf: bootstrap.ww._rit._bbn
ClientScriptOpCode.field_2087.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 != -1) {
    }
};
