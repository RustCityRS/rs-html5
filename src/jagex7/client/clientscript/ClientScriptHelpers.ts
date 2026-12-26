import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 855 obf: bootstrap.ey.c
let method_4771: (arg0: number, arg1: boolean) => void;
// 855 obf: bootstrap.ey.i
let method_4772: (arg0: number) => {} | null | undefined;

// 855 obf: bootstrap.ey.j
let field_5923: {
    // 855 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
};
// 855 obf: bootstrap.ey.k
const field_5924 = new LRUCache({
    // 855 obf: bootstrap.ey._qh
    cacheSize: 1024
});
// 855 obf: bootstrap.ey.g
const field_5925 = new LRUCache({
    // 855 obf: bootstrap.ey._qh
    cacheSize: 128
});
// 855 obf: bootstrap.ey.h
const field_5926: Record<number, { scriptID: number }> = {};

// 855 obf: bootstrap.ey.c
method_4771 = (arg0: number, arg1: boolean) => {
    let var1 = field_5924.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_5926[arg0] === undefined) {
            field_5926[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_5923.js5ResourceProvider.getFile(Js5Archive.field_396, arg0, 0, Js5FetchPriority.field_324, Priority.field_328);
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
        field_1634: field_5923.field_1634
    });
    if (var1 === null) {
        return;
    }
    delete field_5926[arg0];
    field_5924.put(var1, 1, arg0);
};

// 855 obf: bootstrap.ey.e
// 855 obf: bootstrap.ey
export class ClientScriptHelpers {
    private constructor() {}

    // 855 obf: bootstrap.ey._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }): void {
        field_5923 = arg0;
    }

    // 855 obf: bootstrap.ey._pn
    static service(): void {
        for (const var1 in field_5926) {
            if (field_5926[var1] !== undefined) {
                method_4771(field_5926[var1].scriptID, true);
            }
        }
        field_5924.method_454(500);
        field_5925.method_454(500);
    }

    // 855 obf: bootstrap.ey._nsn
    static readonly method_2771: (arg0: number, arg1: boolean) => void = method_4771;

    // 855 obf: bootstrap.ey.getByID
    // 855 obf: bootstrap.ey.d
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_5924.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5923.js5ResourceProvider.getFile(Js5Archive.field_396, arg0, 0, Js5FetchPriority.field_324, Priority.field_328);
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
            field_1634: field_5923.field_1634
        });
        if (var1 === null) {
            return null;
        }
        delete field_5926[arg0];
        field_5924.put(var1, 1, arg0);
        return var1;
    }

    // 855 obf: bootstrap.ey._nso
    // 855 obf: bootstrap.ey.b
    static method_2772(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_1557);
        let var2 = method_4772(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_1557);
        var2 = method_4772(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_1557);
        var2 = method_4772(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 855 obf: bootstrap.ey.i
method_4772 = (arg0: number) => {
    let var1 = field_5925.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_5923.js5ResourceProvider.method_155(Js5Archive.field_396);
    if (var2 === null) {
        return null;
    }
    const var3 = field_5923.js5ResourceProvider.getFile(
        Js5Archive.field_396,
        var2.method_1594(arg0),
        0,
        Js5FetchPriority.field_324,
        Priority.field_328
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
            field_1634: field_5923.field_1634
        });
        if (var1 === null) {
            return null;
        }
        field_5925.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
