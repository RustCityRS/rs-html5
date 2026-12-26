import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 783 obf: bootstrap.we.a
let field_5129: {
    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1750: () => unknown } | { method_1751: () => number };
};
// 783 obf: bootstrap.we.b
// 783 obf: bootstrap.we
export class Video {
    private constructor() {}

    // 783 obf: bootstrap.we._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1750: () => unknown } | { method_1751: () => number };
    }): void {
        field_5129 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rax._bbq
ClientScriptOpCode._video_advert_force_remove.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_1749(JavascriptFunction.field_1719);
    } catch ($ex) {}
};

// 783 obf: bootstrap.bfl._sea._bbq
ClientScriptOpCode._video_advert_has_finished.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    try {
        const var2 = JavascriptFunction.method_1749(JavascriptFunction.field_1721);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_822[arg0.field_823++] = var1 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._raz._bbq
ClientScriptOpCode._video_advert_allow_skip.execute = (arg0?: ClientScriptState): void => {
    try {
        JavascriptFunction.method_1749(JavascriptFunction.field_1720);
    } catch ($ex) {}
};

// 783 obf: bootstrap.bfl._sdz._bbq
ClientScriptOpCode._video_advert_play.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    try {
        const var2 = JavascriptFunction.method_1749(JavascriptFunction.field_1718, [
            (
                field_5129.method_1744() as ({ method_1750: () => unknown } | { method_1751: () => number }) & {
                    method_1750: () => unknown;
                }
            ).method_1750(),
            (
                field_5129.method_1744() as ({ method_1750: () => unknown } | { method_1751: () => number }) & { method_1751: () => number }
            ).method_1751() === 1,
            arg0.field_822[--arg0.field_823]
        ]);
        if (var2 !== undefined) {
            var1 = var2 as boolean;
        }
    } catch ($ex) {}
    arg0.field_822[arg0.field_823++] = var1 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._sdy._bbq
ClientScriptOpCode.field_809.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._raw._bbq
ClientScriptOpCode.field_747.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
};

// 783 obf: bootstrap.bfl._ras._bbq
ClientScriptOpCode.field_745.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    let var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 != -1) {
        if (var2 > 255) {
            var2 = 255;
        } else if (var2 < 0) {
            var2 = 0;
        }
    }
};

// 783 obf: bootstrap.bfl._rau._bbq
ClientScriptOpCode.field_746.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 != -1) {
    }
};
