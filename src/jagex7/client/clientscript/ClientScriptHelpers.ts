import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 789 obf: bootstrap.uh.j
let method_4857: (arg0: number, arg1: boolean) => void;
// 789 obf: bootstrap.uh.f
let method_4858: (arg0: number) => {} | null | undefined;

// 789 obf: bootstrap.uh.h
let field_6272: {
    // 789 obf: bootstrap._bk
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
};
// 789 obf: bootstrap.uh.g
const field_6273 = new LRUCache({
    // 789 obf: bootstrap.uh._pz
    cacheSize: 1024
});
// 789 obf: bootstrap.uh.d
const field_6274 = new LRUCache({
    // 789 obf: bootstrap.uh._pz
    cacheSize: 128
});
// 789 obf: bootstrap.uh.e
const field_6275: Record<number, { scriptID: number }> = {};

// 789 obf: bootstrap.uh.j
method_4857 = (arg0: number, arg1: boolean) => {
    let var1 = field_6273.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_6275[arg0] === undefined) {
            field_6275[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_6272.js5ResourceProvider.getFile(Js5Archive.field_280, arg0, 0, Js5FetchPriority.field_210, Priority.field_265);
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
        field_1523: field_6272.field_1523
    });
    if (var1 === null) {
        return;
    }
    delete field_6275[arg0];
    field_6273.put(var1, 1, arg0);
};

// 789 obf: bootstrap.uh.c
// 789 obf: bootstrap.uh
export class ClientScriptHelpers {
    private constructor() {}

    // 789 obf: bootstrap.uh._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
    }): void {
        field_6272 = arg0;
    }

    // 789 obf: bootstrap.uh._ph
    static method_138(): void {
        for (const var1 in field_6275) {
            if (field_6275[var1] !== undefined) {
                method_4857(field_6275[var1].scriptID, true);
            }
        }
        field_6273.method_588(500);
        field_6274.method_588(500);
    }

    // 789 obf: bootstrap.uh._ngd
    static readonly method_3541: (arg0: number, arg1: boolean) => void = method_4857;

    // 789 obf: bootstrap.uh.getByID
    // 789 obf: bootstrap.uh.b
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_6273.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_6272.js5ResourceProvider.getFile(Js5Archive.field_280, arg0, 0, Js5FetchPriority.field_210, Priority.field_265);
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
            field_1523: field_6272.field_1523
        });
        if (var1 === null) {
            return null;
        }
        delete field_6275[arg0];
        field_6273.put(var1, 1, arg0);
        return var1;
    }

    // 789 obf: bootstrap.uh._nge
    // 789 obf: bootstrap.uh.i
    static method_3624(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_1878);
        let var2 = method_4858(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_1878);
        var2 = method_4858(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_1878);
        var2 = method_4858(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 789 obf: bootstrap.uh.f
method_4858 = (arg0: number) => {
    let var1 = field_6274.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_6272.js5ResourceProvider.method_131(Js5Archive.field_280);
    if (var2 === null) {
        return null;
    }
    const var3 = field_6272.js5ResourceProvider.getFile(
        Js5Archive.field_280,
        var2.method_1166(arg0),
        0,
        Js5FetchPriority.field_210,
        Priority.field_265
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
            field_1523: field_6272.field_1523
        });
        if (var1 === null) {
            return null;
        }
        field_6274.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
