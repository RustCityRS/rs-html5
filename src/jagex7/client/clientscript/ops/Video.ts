import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 822 obf: bootstrap.blp.a
let field_6710: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1887: () => unknown } | { method_1926: () => number };
};
// 822 obf: bootstrap.blp.b
// 822 obf: bootstrap.blp
export class Video {
    private constructor() {}

    // 822 obf: bootstrap.blp._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () => { method_1887: () => unknown } | { method_1926: () => number };
    }): void {
        field_6710 = arg0;
    }
}

// 822 obf: bootstrap.wt._rtf._bcg
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2038(JavascriptFunction.field_2088);
    } catch ($ex) {}
};

// 822 obf: bootstrap.wt._swu._bcg
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_2038(JavascriptFunction.field_2090);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2679[arg0.field_2680++] = var1 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rth._bcg
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_2038(JavascriptFunction.field_2089);
    } catch ($ex) {}
};

// 822 obf: bootstrap.wt._sws._bcg
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_2038(JavascriptFunction.field_2087, [
            (
                field_6710.method_1809() as ({ method_1887: () => unknown } | { method_1926: () => number }) & {
                    method_1887: () => unknown;
                }
            ).method_1887(),
            (
                field_6710.method_1809() as ({ method_1887: () => unknown } | { method_1926: () => number }) & { method_1926: () => number }
            ).method_1926() === 1,
            arg0.field_2679[--arg0.field_2680]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2679[arg0.field_2680++] = var1 ? 1 : 0;
};
