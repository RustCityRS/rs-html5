import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 783 obf: bootstrap.bzw.f
let method_4535: (arg0: number, arg1: boolean) => void;
// 783 obf: bootstrap.bzw.i
let method_4536: (arg0: number) => {} | null | undefined;

// 783 obf: bootstrap.bzw.k
let field_5600: {
    // 783 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
};
// 783 obf: bootstrap.bzw.j
const field_5601 = new LRUCache({
    // 783 obf: bootstrap.bzw._qb
    cacheSize: 1024
});
// 783 obf: bootstrap.bzw.g
const field_5602 = new LRUCache({
    // 783 obf: bootstrap.bzw._qb
    cacheSize: 128
});
// 783 obf: bootstrap.bzw.h
const field_5603: Record<number, { scriptID: number }> = {};

// 783 obf: bootstrap.bzw.f
method_4535 = (arg0: number, arg1: boolean) => {
    let var1 = field_5601.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_5603[arg0] === undefined) {
            field_5603[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_5600.js5ResourceProvider.getFile(Js5Archive.field_999, arg0, 0, Js5FetchPriority.field_393, Priority.field_588);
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
        field_2052: field_5600.field_2052
    });
    if (var1 === null) {
        return;
    }
    delete field_5603[arg0];
    field_5601.put(var1, 1, arg0);
};

// 783 obf: bootstrap.bzw.d
// 783 obf: bootstrap.bzw
export class ClientScriptHelpers {
    private constructor() {}

    // 783 obf: bootstrap.bzw._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
    }): void {
        field_5600 = arg0;
    }

    // 783 obf: bootstrap.bzw._pf
    static method_46(): void {
        for (const var1 in field_5603) {
            if (field_5603[var1] !== undefined) {
                method_4535(field_5603[var1].scriptID, true);
            }
        }
        field_5601.method_434(500);
        field_5602.method_434(500);
    }

    // 783 obf: bootstrap.bzw._myd
    static readonly method_2520: (arg0: number, arg1: boolean) => void = method_4535;

    // 783 obf: bootstrap.bzw.getByID
    // 783 obf: bootstrap.bzw.c
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_5601.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5600.js5ResourceProvider.getFile(Js5Archive.field_999, arg0, 0, Js5FetchPriority.field_393, Priority.field_588);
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
            field_2052: field_5600.field_2052
        });
        if (var1 === null) {
            return null;
        }
        delete field_5603[arg0];
        field_5601.put(var1, 1, arg0);
        return var1;
    }

    // 783 obf: bootstrap.bzw._mye
    // 783 obf: bootstrap.bzw.e
    static method_2521(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_3019);
        let var2 = method_4536(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_3019);
        var2 = method_4536(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_3019);
        var2 = method_4536(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 783 obf: bootstrap.bzw.i
method_4536 = (arg0: number) => {
    let var1 = field_5602.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_5600.js5ResourceProvider.method_309(Js5Archive.field_999);
    if (var2 === null) {
        return null;
    }
    const var3 = field_5600.js5ResourceProvider.getFile(
        Js5Archive.field_999,
        var2.method_573(arg0),
        0,
        Js5FetchPriority.field_393,
        Priority.field_588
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
            field_2052: field_5600.field_2052
        });
        if (var1 === null) {
            return null;
        }
        field_5602.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
