import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../config/ConfigProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

// 822 obf: bootstrap.bg.d
let method_4952: (arg0: number, arg1: boolean) => void;
// 822 obf: bootstrap.bg.j
let method_4953: (arg0: number) => {} | null | undefined;

// 822 obf: bootstrap.bg.k
let field_6395: {
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
};
// 822 obf: bootstrap.bg.m
const field_6396 = new LRUCache({
    // 822 obf: bootstrap.bg._qc
    cacheSize: 1024
});
// 822 obf: bootstrap.bg.h
const field_6397 = new LRUCache({
    // 822 obf: bootstrap.bg._qc
    cacheSize: 128
});
// 822 obf: bootstrap.bg.i
const field_6398: Record<number, { scriptID: number }> = {};

// 822 obf: bootstrap.bg.d
method_4952 = (arg0: number, arg1: boolean) => {
    let var1 = field_6396.find(arg0);
    if (var1 !== null) {
        return;
    }
    if (!arg1) {
        if (field_6398[arg0] === undefined) {
            field_6398[arg0] = { scriptID: arg0 };
        } else {
            return;
        }
    }
    const var2 = field_6395.js5ResourceProvider.getFile(Js5Archive.field_571, arg0, 0, Js5FetchPriority.field_191, Priority.field_559);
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
        field_1488: field_6395.field_1488
    });
    if (var1 === null) {
        return;
    }
    delete field_6398[arg0];
    field_6396.put(var1, 1, arg0);
};

// 822 obf: bootstrap.bg.g
// 822 obf: bootstrap.bg
export class ClientScriptHelpers {
    private constructor() {}

    // 822 obf: bootstrap.bg._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }): void {
        field_6395 = arg0;
    }

    // 822 obf: bootstrap.bg._pj
    static service(): void {
        for (const var1 in field_6398) {
            if (field_6398[var1] !== undefined) {
                method_4952(field_6398[var1].scriptID, true);
            }
        }
        field_6396.method_486(500);
        field_6397.method_486(500);
    }

    // 822 obf: bootstrap.bg._nnm
    static readonly method_3369: (arg0: number, arg1: boolean) => void = method_4952;

    // 822 obf: bootstrap.bg.getByID
    // 822 obf: bootstrap.bg.e
    static getByID(arg0: number): {} | null | undefined {
        let var1 = field_6396.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_6395.js5ResourceProvider.getFile(Js5Archive.field_571, arg0, 0, Js5FetchPriority.field_191, Priority.field_559);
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
            field_1488: field_6395.field_1488
        });
        if (var1 === null) {
            return null;
        }
        delete field_6398[arg0];
        field_6396.put(var1, 1, arg0);
        return var1;
    }

    // 822 obf: bootstrap.bg._nno
    // 822 obf: bootstrap.bg.a
    static method_3662(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: number
    ): {} | null | undefined {
        let var1 = arg0.id | (arg1 << ClientTriggerType.field_3329);
        let var2 = method_4953(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | ((arg2 + 65536) << ClientTriggerType.field_3329);
        var2 = method_4953(var1);
        if (var2 !== undefined) {
            return var2;
        }
        var1 = arg0.id | (65535 << ClientTriggerType.field_3329);
        var2 = method_4953(var1);
        if (var2 !== undefined) {
            return var2;
        }
        return undefined;
    }
}

// 822 obf: bootstrap.bg.j
method_4953 = (arg0: number) => {
    let var1 = field_6397.find(arg0);
    if (var1 !== null) {
        return var1;
    }
    const var2 = field_6395.js5ResourceProvider.method_146(Js5Archive.field_571);
    if (var2 === null) {
        return null;
    }
    const var3 = field_6395.js5ResourceProvider.getFile(
        Js5Archive.field_571,
        var2.method_1446(arg0),
        0,
        Js5FetchPriority.field_191,
        Priority.field_559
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
            field_1488: field_6395.field_1488
        });
        if (var1 === null) {
            return null;
        }
        field_6397.put(var1, 1, arg0);
        return var1;
    } else {
        return undefined;
    }
};
