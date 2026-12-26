import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 854 obf: bootstrap.ca.j
let method_4779: (arg0: number, arg1: boolean) => void;
// 854 obf: bootstrap.ca.k
let method_4780: (arg0: number) => {} | null | undefined;

// 854 obf: bootstrap.ca.h
let field_5988: {
    // 854 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
};
// 854 obf: bootstrap.ca.m
const field_5989 = new LRUCache({
    // 854 obf: bootstrap.ca._qn
    cacheSize: 1024
});
// 854 obf: bootstrap.ca.d
const field_5990 = new LRUCache({
    // 854 obf: bootstrap.ca._qn
    cacheSize: 128
});
// 854 obf: bootstrap.ca.g
const field_5991: Record<number, { scriptID: number }> = {};

// 854 obf: bootstrap.ca.j
method_4779 = (arg0: number, arg1: boolean) => {
    let var1 = field_5989.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_5991[arg0] === undefined) {
            field_5991[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_5988.js5ResourceProvider.getFile(Js5Archive.field_657, arg0, 0, Js5FetchPriority.field_463, Priority.field_585);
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
        field_1662: field_5988.field_1662
    });
    if (var1 === null) {
        return;
    }
    delete field_5991[arg0];
    field_5989.put(var1, 1, arg0);
};

// 854 obf: bootstrap.ca.c
// 854 obf: bootstrap.ca
export class ClientScriptHelpers {
    private constructor() {}

    // 854 obf: bootstrap.ca._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }): void {
        field_5988 = arg0;
    }

    // 854 obf: bootstrap.ca._pu
    static service(): void {
        for (const var1 in field_5991) {
            if (field_5991[var1] !== undefined) {
                method_4779(field_5991[var1].scriptID, true);
            }
        }
        field_5989.method_523(500);
        field_5990.method_523(500);
    }

    // 854 obf: bootstrap.ca._nsg
    static readonly method_2730: (arg0: number, arg1: boolean) => void = method_4779;

    // 854 obf: bootstrap.ca.getByID
    // 854 obf: bootstrap.ca.b
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_5989.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5988.js5ResourceProvider.getFile(Js5Archive.field_657, arg0, 0, Js5FetchPriority.field_463, Priority.field_585);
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
            field_1662: field_5988.field_1662
        });
        if (var1 === null) {
            return null;
        }
        delete field_5991[arg0];
        field_5989.put(var1, 1, arg0);
        return var1;
    }

    // 854 obf: bootstrap.ca._nsi
    // 854 obf: bootstrap.ca.e
    static method_2731(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_3102);
        let var2 = method_4780(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_3102);
        var2 = method_4780(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_3102);
        var2 = method_4780(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 854 obf: bootstrap.ca.k
method_4780 = (arg0: number) => {
    let var1 = field_5990.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_5988.js5ResourceProvider.method_403(Js5Archive.field_657);
    if (var2 === null) {
        return null;
    }
    const var3 = field_5988.js5ResourceProvider.getFile(
        Js5Archive.field_657,
        var2.method_1014(arg0),
        0,
        Js5FetchPriority.field_463,
        Priority.field_585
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
            field_1662: field_5988.field_1662
        });
        if (var1 === null) {
            return null;
        }
        field_5990.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
