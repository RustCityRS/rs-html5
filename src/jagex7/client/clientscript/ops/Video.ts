import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 855 obf: bootstrap.bmw.a
let field_6521: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_2503: () => unknown } | { method_2509: () => number };
};
// 855 obf: bootstrap.bmw.b
// 855 obf: bootstrap.bmw
export class Video {
    private constructor() {}

    // 855 obf: bootstrap.bmw._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () => { method_2503: () => unknown } | { method_2509: () => number };
    }): void {
        field_6521 = arg0;
    }
}

// 855 obf: bootstrap.cbk._sda._bbz
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_443(JavascriptFunction.field_777);
    } catch ($ex) {}
};

// 855 obf: bootstrap.cbk._tgz._bbz
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_443(JavascriptFunction.field_779);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2758[arg0.field_2759++] = var1 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sdb._bbz
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_443(JavascriptFunction.field_778);
    } catch ($ex) {}
};

// 855 obf: bootstrap.cbk._tgy._bbz
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_443(JavascriptFunction.field_776, [
            (
                field_6521.method_1149() as ({ method_2503: () => unknown } | { method_2509: () => number }) & {
                    method_2503: () => unknown;
                }
            ).method_2503(),
            (
                field_6521.method_1149() as ({ method_2503: () => unknown } | { method_2509: () => number }) & { method_2509: () => number }
            ).method_2509() === 1,
            arg0.field_2758[--arg0.field_2759]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2758[arg0.field_2759++] = var1 ? 1 : 0;
};
