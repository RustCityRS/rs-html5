import type { ServerConnection } from '../game/runetek5/network/ServerConnection';
import type { InterfaceManager } from '../client/interface/InterfaceManager';
import { Packet } from '../bytepacking/Packet';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { class_50 } from './class_50';
import { class_15 } from './class_15';

// 780 obf: bootstrap.bqj.q
let field_6661: {
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;

    // 780 obf: bootstrap._cjq
    method_1523: () => { getDisplayName: () => unknown };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
};
// 780 obf: bootstrap.bqj.d
const field_6662 = false;
// 780 obf: bootstrap.bqj.h
const field_6663 = 100;

// 780 obf: bootstrap.bqj.p
let field_6664: string | undefined;

// 780 obf: bootstrap.bqj.t
let field_6665: string | undefined;

// 780 obf: bootstrap.bqj.a
let field_6666: number;

// 780 obf: bootstrap.bqj.k
let field_6667: number;

// 780 obf: bootstrap.bqj.f
let field_6668: class_15[] | undefined;

// 780 obf: bootstrap.bqj.e
let field_6669 = 0;

// 780 obf: bootstrap.bqj.c
const field_6670 = 0;

// 780 obf: bootstrap.bqj.g
const method_5126 = (): void => {
    field_6664 = undefined;
    field_6665 = undefined;
    field_6669 = 0;
    field_6668 = undefined;
};

// 780 obf: bootstrap.bqj.j
// 780 obf: bootstrap.bqj
export class class_69 {
    private constructor() {}

    // 780 obf: bootstrap.bqj._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;

        // 780 obf: bootstrap._cjq
        method_1523: () => { getDisplayName: () => unknown };
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => ServerConnection;
        };
    }): void {
        field_6661 = arg0;
    }

    // 780 obf: bootstrap.bqj._htb
    static method_3111(): string | undefined {
        return field_6664;
    }

    // 780 obf: bootstrap.bqj._htd
    static method_3112(): string | undefined {
        return field_6665;
    }

    // 780 obf: bootstrap.bqj._hte
    static method_3113(): number {
        return field_6666;
    }

    // 780 obf: bootstrap.bqj._htf
    static method_3114(): number {
        return field_6667;
    }

    // 780 obf: bootstrap.bqj._hth
    static method_3115(): class_15[] | undefined {
        return field_6668;
    }

    // 780 obf: bootstrap.bqj._hti
    static method_2809(): number {
        return field_6669;
    }

    // 780 obf: bootstrap.bqj._htj
    static method_3853(): number {
        return field_6670;
    }

    // 780 obf: bootstrap.bqj._htk
    static method_3117(): boolean {
        return field_6664 !== undefined;
    }

    // 780 obf: bootstrap.bqj._bkr
    static method_179: () => void = method_5126;

    // 780 obf: bootstrap.bqj._htl
    // 780 obf: bootstrap.bqj.r
    static method_3118(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            return;
        }
        const var1 = field_6661.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1800);
        var2.packet.method_286(Packet.method_280(arg0));
        var2.packet.method_297(arg0);
        var1.method_1558(var2);
    }

    // 780 obf: bootstrap.bqj._htn
    // 780 obf: bootstrap.bqj.o
    static method_3119(arg0?: string): void {
        if (!class_69.#method_5125()) {
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            return;
        }
        const var1 = field_6661.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1801);
        var2.packet.method_286(Packet.method_280(arg0));
        var2.packet.method_297(arg0);
        var1.method_1558(var2);
    }

    // 780 obf: bootstrap.bqj._htp
    // 780 obf: bootstrap.bqj.m
    static method_3120(): void {
        const var1 = field_6661.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1800);
        var2.packet.method_286(0);
        var1.method_1558(var2);
    }

    // 780 obf: bootstrap.bqj.s
    static readonly #method_5125 = class_69.method_3117;
}

// 780 obf: bootstrap.bqj.b
const method_5127 = (
    arg0: {
        // 780 obf: bootstrap._iur
        method_315: () => string;

        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._itm
        method_70: () => number;

        // 780 obf: bootstrap._ito
        method_69: () => number;
    },
    arg1: number
) => {
    field_6661.field_3094.method_2735();
    if (arg1 === 0) {
        method_5126();
        return;
    }
    field_6665 = arg0.method_315();
    if (arg0.g1() === 1) {
        arg0.method_315();
    }
    field_6664 = arg0.method_315();
    field_6667 = arg0.method_70();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6669 = var1;
    field_6668 = [];
    for (let var2 = 0; var2 < field_6669; var2++) {
        const var3 = arg0.method_315();
        if (arg0.g1() == 1) {
            arg0.method_315();
        }
        const var4 = arg0.method_69();
        const var5 = arg0.method_70();
        const var6 = arg0.method_315();
        field_6668[var2] = new class_15(var3, var4, var5, var6);
        if (var3 === field_6661.method_1523().getDisplayName()) {
            field_6666 = var5;
        }
    }
    (
        field_6668.sort as ((
            arg0: (
                arg0: { method_3712: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3712: () => unknown }
            ) => unknown
        ) => class_15[]) &
            typeof field_6668.sort
    )((arg0, arg1) => {
        return arg0.method_3712().localeCompare(arg1.method_3712());
    });
};
// 780 obf: bootstrap.blh._ffp._beb
class_50.field_1574.method_1526 = method_5127;

// 780 obf: bootstrap.bqj.n
const method_5128 = (
    arg0: {
        // 780 obf: bootstrap._iur
        method_315: () => string;

        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._itm
        method_70: () => number;

        // 780 obf: bootstrap._ito
        method_69: () => number;
    },
    arg1?: unknown
) => {
    field_6661.field_3094.method_2735();
    const var1 = arg0.method_315();
    if (arg0.g1() === 1) {
        arg0.method_315();
    }
    const var2 = arg0.method_69();
    const var3 = arg0.method_70();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6669 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6669; var5++) {
            if (field_6668![var5].getDisplayName() === var1 && field_6668![var5].method_1398() === var2) {
                break;
            }
        }
        if (var5 < field_6669) {
            field_6668!.splice(var5, 1);
            field_6669--;
        }
    } else {
        const var6 = arg0.method_315();
        const var7 = new class_15(var1, var2, var3, var6);
        if (var1 === field_6661.method_1523().getDisplayName()) {
            field_6666 = var3;
        }
        if (field_6669 === 0) {
            if (field_6668 === undefined) {
                field_6668 = [];
            }
            field_6668[0] = var7;
            field_6669 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6669; var8++) {
                const var9 = (field_6668![var8].method_3712() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3712()
                );
                if (var9 === 0) {
                    field_6668![var8] = var7;
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6669 >= field_6663) {
                return;
            }
            field_6668!.splice(var8, 0, var7);
            field_6669++;
        }
    }
};
// 780 obf: bootstrap.blh._ffr._beb
class_50.field_1575.method_1526 = method_5128;
