import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 780 obf: bootstrap.vd.f
let method_4789: (arg0: number, arg1: boolean) => void;
// 780 obf: bootstrap.vd.h
let method_4790: (arg0: number) => {} | null | undefined;

// 780 obf: bootstrap.vd.a
let field_6277: {
    // 780 obf: bootstrap._bo
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
};
// 780 obf: bootstrap.vd.i
const field_6278 = new LRUCache({
    // 780 obf: bootstrap.vd._qb
    cacheSize: 1024
});
// 780 obf: bootstrap.vd.e
const field_6279 = new LRUCache({
    // 780 obf: bootstrap.vd._qb
    cacheSize: 128
});
// 780 obf: bootstrap.vd.g
const field_6280: Record<number, { scriptID: number }> = {};

// 780 obf: bootstrap.vd.f
method_4789 = (arg0: number, arg1: boolean) => {
    let var1 = field_6278.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_6280[arg0] === undefined) {
            field_6280[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_6277.js5ResourceProvider.getFile(Js5Archive.field_879, arg0, 0, Js5FetchPriority.field_574, Priority.field_325);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null) {
        return;
    }
    if (var2.getSize() <= 1) {
        return;
    }
    var1 = ClientScript({
        scriptID: arg0,
        data: var2,
        field_1427: field_6277.field_1427
    });
    if (var1 === null) {
        return;
    }
    delete field_6280[arg0];
    field_6278.put(var1, 1, arg0);
};

// 780 obf: bootstrap.vd.d
// 780 obf: bootstrap.vd
export class ClientScriptHelpers {
    private constructor() {}

    // 780 obf: bootstrap.vd._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
    }): void {
        field_6277 = arg0;
    }

    // 780 obf: bootstrap.vd._oy
    static method_452(): void {
        for (const var1 in field_6280) {
            if (field_6280[var1] !== undefined) {
                method_4789(field_6280[var1].scriptID, true);
            }
        }
        field_6278.method_529(500);
        field_6279.method_529(500);
    }

    // 780 obf: bootstrap.vd._myz
    static readonly method_2777: (arg0: number, arg1: boolean) => void = method_4789;

    // 780 obf: bootstrap.vd.getByID
    // 780 obf: bootstrap.vd.c
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_6278.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_6277.js5ResourceProvider.getFile(Js5Archive.field_879, arg0, 0, Js5FetchPriority.field_574, Priority.field_325);
        if (var2 === undefined) {
            return undefined;
        }
        if (var2 === null) {
            return null;
        }
        if (var2.getSize() <= 1) {
            return null;
        }
        var1 = ClientScript({
            scriptID: arg0,
            data: var2,
            field_1427: field_6277.field_1427
        });
        if (var1 === null) {
            return null;
        }
        delete field_6280[arg0];
        field_6278.put(var1, 1, arg0);
        return var1;
    }

    // 780 obf: bootstrap.vd._mzb
    // 780 obf: bootstrap.vd.b
    static method_3571(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_3101);
        let var2 = method_4790(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_3101);
        var2 = method_4790(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_3101);
        var2 = method_4790(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 780 obf: bootstrap.vd.h
method_4790 = (arg0: number) => {
    let var1 = field_6279.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_6277.js5ResourceProvider.method_537(Js5Archive.field_879);
    if (var2 === null) {
        return null;
    }
    const var3 = field_6277.js5ResourceProvider.getFile(
        Js5Archive.field_879,
        var2.method_498(arg0),
        0,
        Js5FetchPriority.field_574,
        Priority.field_325
    );
    if (var3 !== undefined) {
        if (var3 === null) {
            return null;
        }
        if (var3.getSize() <= 1) {
            return null;
        }
        var1 = ClientScript({
            scriptID: arg0,
            data: var3,
            field_1427: field_6277.field_1427
        });
        if (var1 === null) {
            return null;
        }
        field_6279.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
