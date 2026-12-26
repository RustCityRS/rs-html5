import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 858 obf: bootstrap.zk.h
let method_3512: (arg0: number, arg1: boolean) => void;
// 858 obf: bootstrap.zk.k
let method_3513: (arg0: number) => {} | null | undefined;

// 858 obf: bootstrap.zk.a
let field_4074: {
    // 858 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 858 obf: bootstrap._ib
    configProvider: unknown;
};
// 858 obf: bootstrap.zk.m
const field_4075 = new LRUCache({
    // 858 obf: bootstrap.zk._qf
    cacheSize: 1024
});
// 858 obf: bootstrap.zk.i
const field_4076 = new LRUCache({
    // 858 obf: bootstrap.zk._qf
    cacheSize: 128
});
// 858 obf: bootstrap.zk.j
const field_4077: Record<number, { scriptID: number }> = {};

// 858 obf: bootstrap.zk.h
method_3512 = (arg0: number, arg1: boolean) => {
    let var1 = field_4075.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_4077[arg0] === undefined) {
            field_4077[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_4074.js5ResourceProvider.getFile(Js5Archive.JS5_CLIENTSCRIPTS, arg0, 0, Js5FetchPriority.SHARED, Priority.HIGHEST);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null) {
        return;
    }
    if (var2.getSize() <= 1) {
        return;
    }
    var1 = (
        ClientScript as ((arg0: {
            scriptID: number;
            data: { getSize: () => number };
            configProvider: unknown;
        }) => ReturnType<typeof ClientScript>) &
            typeof ClientScript
    )({
        scriptID: arg0,
        data: var2,
        configProvider: field_4074.configProvider
    });
    if (var1 === null) {
        return;
    }
    delete field_4077[arg0];
    field_4075.put(var1, 1, arg0);
};

// 858 obf: bootstrap.zk.e
// 858 obf: bootstrap.zk
export class ClientScriptHelpers {
    private constructor() {}

    // 858 obf: bootstrap.zk._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }): void {
        field_4074 = arg0;
    }

    // 858 obf: bootstrap.zk._pk
    static service(): void {
        for (const var1 in field_4077) {
            if (field_4077[var1] !== undefined) {
                method_3512(field_4077[var1].scriptID, true);
            }
        }
        field_4075.clean(500);
        field_4076.clean(500);
    }

    // 858 obf: bootstrap.zk._nsk
    static readonly method_1680: (arg0: number, arg1: boolean) => void = method_3512;

    // 858 obf: bootstrap.zk.getByID
    // 858 obf: bootstrap.zk.d
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_4075.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_4074.js5ResourceProvider.getFile(
            Js5Archive.JS5_CLIENTSCRIPTS,
            arg0,
            0,
            Js5FetchPriority.SHARED,
            Priority.HIGHEST
        );
        if (var2 === undefined) {
            return undefined;
        }
        if (var2 === null) {
            return null;
        }
        if (var2.getSize() <= 1) {
            return null;
        }
        var1 = (
            ClientScript as ((arg0: {
                scriptID: number;
                data: { getSize: () => number };
                configProvider: unknown;
            }) => ReturnType<typeof ClientScript>) &
                typeof ClientScript
        )({
            scriptID: arg0,
            data: var2,
            configProvider: field_4074.configProvider
        });
        if (var1 === null) {
            return null;
        }
        delete field_4077[arg0];
        field_4075.put(var1, 1, arg0);
        return var1;
    }

    // 858 obf: bootstrap.zk._nsl
    // 858 obf: bootstrap.zk.g
    static getByTrigger(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_1613);
        let var2 = method_3513(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_1613);
        var2 = method_3513(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_1613);
        var2 = method_3513(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 858 obf: bootstrap.zk.k
method_3513 = (arg0: number) => {
    let var1 = field_4076.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_4074.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS);
    if (var2 === null) {
        return null;
    }
    const var3 = field_4074.js5ResourceProvider.getFile(
        Js5Archive.JS5_CLIENTSCRIPTS,
        var2.getGroupNamesLookup(arg0),
        0,
        Js5FetchPriority.SHARED,
        Priority.HIGHEST
    );
    if (var3 !== undefined) {
        if (var3 === null) {
            return null;
        }
        if (var3.getSize() <= 1) {
            return null;
        }
        var1 = (
            ClientScript as ((arg0: {
                scriptID: number;
                data: { getSize: () => number };
                configProvider: unknown;
            }) => ReturnType<typeof ClientScript>) &
                typeof ClientScript
        )({
            scriptID: arg0,
            data: var3,
            configProvider: field_4074.configProvider
        });
        if (var1 === null) {
            return null;
        }
        field_4076.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
