import type { ServerConnection } from '../game/runetek5/network/ServerConnection';
import type { InterfaceManager } from '../client/interface/InterfaceManager';
import { Packet } from '../bytepacking/Packet';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { class_110 } from './class_110';
import { class_98 } from './class_98';

// 783 obf: bootstrap.bdq.n
let field_6677: {
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;

    // 783 obf: bootstrap._cjd
    method_1744: () => { getDisplayName: () => unknown };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
};
// 783 obf: bootstrap.bdq.d
const field_6678 = false;
// 783 obf: bootstrap.bdq.k
const field_6679 = 100;

// 783 obf: bootstrap.bdq.t
let field_6680: string | undefined;

// 783 obf: bootstrap.bdq.u
let field_6681: string | undefined;

// 783 obf: bootstrap.bdq.a
let field_6682: number;

// 783 obf: bootstrap.bdq.r
let field_6683: number;

// 783 obf: bootstrap.bdq.g
let field_6684: class_98[] | undefined;

// 783 obf: bootstrap.bdq.e
let field_6685 = 0;

// 783 obf: bootstrap.bdq.c
const field_6686 = 0;

// 783 obf: bootstrap.bdq.m
const method_5146 = (): void => {
    field_6680 = undefined;
    field_6681 = undefined;
    field_6685 = 0;
    field_6684 = undefined;
};

// 783 obf: bootstrap.bdq.o
// 783 obf: bootstrap.bdq
export class class_9 {
    private constructor() {}

    // 783 obf: bootstrap.bdq._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;

        // 783 obf: bootstrap._cjd
        method_1744: () => { getDisplayName: () => unknown };
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => ServerConnection;
        };
    }): void {
        field_6677 = arg0;
    }

    // 783 obf: bootstrap.bdq._hsg
    static method_3870(): string | undefined {
        return field_6680;
    }

    // 783 obf: bootstrap.bdq._hsh
    static method_3871(): string | undefined {
        return field_6681;
    }

    // 783 obf: bootstrap.bdq._hsj
    static method_3872(): number {
        return field_6682;
    }

    // 783 obf: bootstrap.bdq._hsm
    static method_3873(): number {
        return field_6683;
    }

    // 783 obf: bootstrap.bdq._hsn
    static method_3874(): class_98[] | undefined {
        return field_6684;
    }

    // 783 obf: bootstrap.bdq._hsp
    static method_2936(): number {
        return field_6685;
    }

    // 783 obf: bootstrap.bdq._hsr
    static method_3875(): number {
        return field_6686;
    }

    // 783 obf: bootstrap.bdq._hss
    static method_3876(): boolean {
        return field_6680 !== undefined;
    }

    // 783 obf: bootstrap.bdq._bki
    static method_388: () => void = method_5146;

    // 783 obf: bootstrap.bdq._hst
    // 783 obf: bootstrap.bdq.i
    static method_3877(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            return;
        }
        const var1 = field_6677.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2440);
        var2.packet.method_454((Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(arg0));
        var2.packet.method_465(arg0);
        var1.method_2173(var2);
    }

    // 783 obf: bootstrap.bdq._hsu
    // 783 obf: bootstrap.bdq.h
    static method_3878(arg0?: string): void {
        if (!class_9.#method_5145()) {
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            return;
        }
        const var1 = field_6677.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2441);
        var2.packet.method_454((Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(arg0));
        var2.packet.method_465(arg0);
        var1.method_2173(var2);
    }

    // 783 obf: bootstrap.bdq._hsw
    // 783 obf: bootstrap.bdq.f
    static method_3879(): void {
        const var1 = field_6677.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2440);
        var2.packet.method_454(0);
        var1.method_2173(var2);
    }

    // 783 obf: bootstrap.bdq.j
    static readonly #method_5145 = class_9.method_3876;
}

// 783 obf: bootstrap.bdq.b
const method_5147 = (
    arg0: {
        // 783 obf: bootstrap._iuf
        method_190: () => string;

        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._itc
        method_189: () => number;

        // 783 obf: bootstrap._itd
        method_171: () => number;
    },
    arg1: number
) => {
    field_6677.field_1694.method_3579();
    if (arg1 === 0) {
        method_5146();
        return;
    }
    field_6681 = arg0.method_190();
    if (arg0.g1() === 1) {
        arg0.method_190();
    }
    field_6680 = arg0.method_190();
    field_6683 = arg0.method_189();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6685 = var1;
    field_6684 = [];
    for (let var2 = 0; var2 < field_6685; var2++) {
        const var3 = arg0.method_190();
        if (arg0.g1() == 1) {
            arg0.method_190();
        }
        const var4 = arg0.method_171();
        const var5 = arg0.method_189();
        const var6 = arg0.method_190();
        field_6684[var2] = new class_98(var3, var4, var5, var6);
        if (var3 === field_6677.method_1744().getDisplayName()) {
            field_6682 = var5;
        }
    }
    (
        field_6684.sort as ((
            arg0: (
                arg0: { method_3814: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3814: () => unknown }
            ) => unknown
        ) => class_98[]) &
            typeof field_6684.sort
    )((arg0, arg1) => {
        return arg0.method_3814().localeCompare(arg1.method_3814());
    });
};
// 783 obf: bootstrap.gn._fft._bdr
class_110.field_2107.method_1925 = method_5147;

// 783 obf: bootstrap.bdq.s
const method_5148 = (
    arg0: {
        // 783 obf: bootstrap._iuf
        method_190: () => string;

        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._itc
        method_189: () => number;

        // 783 obf: bootstrap._itd
        method_171: () => number;
    },
    arg1?: unknown
) => {
    field_6677.field_1694.method_3579();
    const var1 = arg0.method_190();
    if (arg0.g1() === 1) {
        arg0.method_190();
    }
    const var2 = arg0.method_171();
    const var3 = arg0.method_189();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6685 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6685; var5++) {
            if (field_6684![var5].getDisplayName() === var1 && field_6684![var5].method_1632() === var2) {
                break;
            }
        }
        if (var5 < field_6685) {
            field_6684!.splice(var5, 1);
            field_6685--;
        }
    } else {
        const var6 = arg0.method_190();
        const var7 = new class_98(var1, var2, var3, var6);
        if (var1 === field_6677.method_1744().getDisplayName()) {
            field_6682 = var3;
        }
        if (field_6685 === 0) {
            if (field_6684 === undefined) {
                field_6684 = [];
            }
            field_6684[0] = var7;
            field_6685 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6685; var8++) {
                const var9 = (field_6684![var8].method_3814() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3814()
                );
                if (var9 === 0) {
                    field_6684![var8] = var7;
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6685 >= field_6679) {
                return;
            }
            field_6684!.splice(var8, 0, var7);
            field_6685++;
        }
    }
};
// 783 obf: bootstrap.gn._ffu._bdr
class_110.field_2108.method_1925 = method_5148;
