import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 831 obf: bootstrap.bkm.m
let method_4699: (arg0: number, arg1: boolean) => void;
// 831 obf: bootstrap.bkm.h
let method_4700: (arg0: number) => {} | null | undefined;

// 831 obf: bootstrap.bkm.i
let field_5856: {
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
};
// 831 obf: bootstrap.bkm.j
const field_5857 = new LRUCache({
    // 831 obf: bootstrap.bkm._qn
    cacheSize: 1024
});
// 831 obf: bootstrap.bkm.e
const field_5858 = new LRUCache({
    // 831 obf: bootstrap.bkm._qn
    cacheSize: 128
});
// 831 obf: bootstrap.bkm.g
const field_5859: Record<number, { scriptID: number }> = {};

// 831 obf: bootstrap.bkm.m
method_4699 = (arg0: number, arg1: boolean) => {
    let var1 = field_5857.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_5859[arg0] === undefined) {
            field_5859[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_5856.js5ResourceProvider.getFile(Js5Archive.field_1066, arg0, 0, Js5FetchPriority.field_1050, Priority.field_1057);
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
        field_1946: field_5856.field_1946
    });
    if (var1 === null) {
        return;
    }
    delete field_5859[arg0];
    field_5857.put(var1, 1, arg0);
};

// 831 obf: bootstrap.bkm.d
// 831 obf: bootstrap.bkm
export class ClientScriptHelpers {
    private constructor() {}

    // 831 obf: bootstrap.bkm._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }): void {
        field_5856 = arg0;
    }

    // 831 obf: bootstrap.bkm._pz
    static service(): void {
        for (const var1 in field_5859) {
            if (field_5859[var1] !== undefined) {
                method_4699(field_5859[var1].scriptID, true);
            }
        }
        field_5857.method_160(500);
        field_5858.method_160(500);
    }

    // 831 obf: bootstrap.bkm._nto
    static readonly method_2175: (arg0: number, arg1: boolean) => void = method_4699;

    // 831 obf: bootstrap.bkm.getByID
    // 831 obf: bootstrap.bkm.b
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_5857.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5856.js5ResourceProvider.getFile(
            Js5Archive.field_1066,
            arg0,
            0,
            Js5FetchPriority.field_1050,
            Priority.field_1057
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
        var1 = ClientScript({
            scriptID: arg0,
            data: var2,
            field_1946: field_5856.field_1946
        });
        if (var1 === null) {
            return null;
        }
        delete field_5859[arg0];
        field_5857.put(var1, 1, arg0);
        return var1;
    }

    // 831 obf: bootstrap.bkm._ntp
    // 831 obf: bootstrap.bkm.k
    static method_2176(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_2356);
        let var2 = method_4700(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_2356);
        var2 = method_4700(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_2356);
        var2 = method_4700(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 831 obf: bootstrap.bkm.h
method_4700 = (arg0: number) => {
    let var1 = field_5858.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_5856.js5ResourceProvider.method_669(Js5Archive.field_1066);
    if (var2 === null) {
        return null;
    }
    const var3 = field_5856.js5ResourceProvider.getFile(
        Js5Archive.field_1066,
        var2.method_1253(arg0),
        0,
        Js5FetchPriority.field_1050,
        Priority.field_1057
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
            field_1946: field_5856.field_1946
        });
        if (var1 === null) {
            return null;
        }
        field_5858.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
