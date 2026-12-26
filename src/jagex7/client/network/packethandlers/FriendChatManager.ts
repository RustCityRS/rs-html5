import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { class_108 } from '../../../unidentified/class_108';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_139 } from '../../../unidentified/class_139';
import { class_171 } from '../../../unidentified/class_171';
import { class_114 } from '../../../unidentified/class_114';

// 789 obf: bootstrap.cak.t
let field_6398: {
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;

    // 789 obf: bootstrap._ckb
    method_1784: () => { getDisplayName: () => unknown };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
};
// 789 obf: bootstrap.cak.e
const field_6399 = false;
// 789 obf: bootstrap.cak.o
const field_6400 = 100;

// 789 obf: bootstrap.cak.y
let field_6401: string | undefined;

// 789 obf: bootstrap.cak.z
let field_6402: string | undefined;

// 789 obf: bootstrap.cak.b
let field_6403: number;

// 789 obf: bootstrap.cak.v
let field_6404: number;

// 789 obf: bootstrap.cak.j
let field_6405: class_114[] | undefined;

// 789 obf: bootstrap.cak.f
let field_6406 = 0;

// 789 obf: bootstrap.cak.A
let field_6407: (() => void) | null = null;

// 789 obf: bootstrap.cak.d
const field_6408 = 0;

// 789 obf: bootstrap.cak.q
const method_5076 = (): void => {
    field_6401 = undefined;
    field_6402 = undefined;
    field_6406 = 0;
    field_6405 = undefined;
};

// 789 obf: bootstrap.cak.u
// 789 obf: bootstrap.cak
export class FriendChatManager {
    private constructor() {}

    // 789 obf: bootstrap.cak._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;

        // 789 obf: bootstrap._ckb
        method_1784: () => { getDisplayName: () => unknown };
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } } };
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => ServerConnection;
        };
    }): void {
        field_6398 = arg0;
    }

    // 789 obf: bootstrap.cak._hut
    static method_3788(): string | undefined {
        return field_6401;
    }

    // 789 obf: bootstrap.cak._huu
    static method_3789(): string | undefined {
        return field_6402;
    }

    // 789 obf: bootstrap.cak._huv
    static method_3790(): number {
        return field_6403;
    }

    // 789 obf: bootstrap.cak._huw
    static method_3791(): number {
        return field_6404;
    }

    // 789 obf: bootstrap.cak._huy
    static method_3792(): class_114[] | undefined {
        return field_6405;
    }

    // 789 obf: bootstrap.cak._hva
    static method_2326(): number {
        return field_6406;
    }

    // 789 obf: bootstrap.cak._hvc
    static method_3793(arg0: (() => void) | null): void {
        field_6407 = arg0;
    }

    // 789 obf: bootstrap.cak._hve
    static method_3495(): number {
        return field_6408;
    }

    // 789 obf: bootstrap.cak._hvg
    static method_3794(): boolean {
        return field_6401 !== undefined;
    }

    // 789 obf: bootstrap.cak._bkh
    static method_444: () => void = method_5076;

    // 789 obf: bootstrap.cak._hvi
    static method_3795(
        arg0:
            | ((arg0: {
                  // 789 obf: bootstrap._bwt
                  field_3833: unknown;
                  // 789 obf: bootstrap._bwv
                  field_788: unknown;
              }) => void)
            | null
    ): void {
        FriendChatManager.#field_6409 = arg0;
    }

    // 789 obf: bootstrap.cak._hvj
    static method_3585(arg0: {
        // 789 obf: bootstrap._bwt
        field_3833: unknown;
        // 789 obf: bootstrap._bwv
        field_788: string;
    }): void {
        if (FriendChatManager.#field_6409 !== null) {
            FriendChatManager.#field_6409(arg0);
        }
    }

    // 789 obf: bootstrap.cak._hvl
    static method_3796(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6410 = arg0;
    }

    // 789 obf: bootstrap.cak._hvn
    static method_3586(arg0: unknown): void {
        if (FriendChatManager.#field_6410 !== null) {
            FriendChatManager.#field_6410(arg0);
        }
    }

    // 789 obf: bootstrap.cak._hvp
    static method_2366(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6411 = arg0;
    }

    // 789 obf: bootstrap.cak._hvr
    static method_2367(arg0: unknown): void {
        if (FriendChatManager.#field_6411 !== null) {
            FriendChatManager.#field_6411(arg0);
        }
    }

    // 789 obf: bootstrap.cak._hvs
    static method_3797(arg0: ((arg0: unknown) => void) | null): void {
        FriendChatManager.#field_6412 = arg0;
    }

    // 789 obf: bootstrap.cak._hvu
    static method_3587(arg0: unknown): void {
        if (FriendChatManager.#field_6412 !== null) {
            FriendChatManager.#field_6412(arg0);
        }
    }

    // 789 obf: bootstrap.cak._hvv
    // 789 obf: bootstrap.cak.m
    static method_3798(arg0?: string): void {
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3585({
                field_3833: class_171.field_3510,
                field_788: LocalisedText.field_2834[field_6398.clientParameters.field_2498.value.id]
            });
            return;
        }
        const var1 = field_6398.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2322);
        var2.packet.method_187((Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg0));
        var2.packet.method_287(arg0);
        var1.method_2083(var2);
    }

    // 789 obf: bootstrap.cak._hvx
    // 789 obf: bootstrap.cak.i
    static method_3799(arg0?: string): void {
        if (!FriendChatManager.#method_5075()) {
            FriendChatManager.method_3587({
                field_3833: class_171.field_3521,
                field_788: LocalisedText.field_2850[field_6398.clientParameters.field_2498.value.id]
            });
            return;
        }
        if (arg0 === '' || arg0 === undefined) {
            FriendChatManager.method_3587({
                field_3833: class_171.field_2850,
                field_788: LocalisedText.field_2850[field_6398.clientParameters.field_2498.value.id]
            });
            return;
        }
        const var1 = field_6398.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2323);
        var2.packet.method_187((Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg0));
        var2.packet.method_287(arg0);
        var1.method_2083(var2);
    }

    // 789 obf: bootstrap.cak._hvy
    // 789 obf: bootstrap.cak.h
    static method_3800(): void {
        const var1 = field_6398.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2322);
        var2.packet.method_187(0);
        var1.method_2083(var2);
    }

    // 789 obf: bootstrap.cak.r
    static readonly #method_5075 = FriendChatManager.method_3794;

    // 789 obf: bootstrap.cak.k
    static #field_6409:
        | ((arg0: {
              // 789 obf: bootstrap._bwt
              field_3833: unknown;
              // 789 obf: bootstrap._bwv
              field_788: unknown;
          }) => void)
        | null = null;

    // 789 obf: bootstrap.cak.a
    static #field_6410: ((arg0: unknown) => void) | null = null;

    // 789 obf: bootstrap.cak.n
    static #field_6411: ((arg0: unknown) => void) | null = null;

    // 789 obf: bootstrap.cak.g
    static #field_6412: ((arg0: unknown) => void) | null = null;
}

// 789 obf: bootstrap.cak.c
const method_5077 = (
    arg0: {
        // 789 obf: bootstrap._iwq
        method_305: () => string;

        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivp
        method_48: () => number;

        // 789 obf: bootstrap._ivq
        method_46: () => number;
    },
    arg1: number
) => {
    field_6398.field_2371.method_3494();
    if (arg1 === 0) {
        method_5076();
        return;
    }
    field_6402 = arg0.method_305();
    if (arg0.g1() === 1) {
        arg0.method_305();
    }
    field_6401 = arg0.method_305();
    field_6404 = arg0.method_48();
    const var1 = arg0.g1();
    if (var1 === 255) {
        return;
    }
    field_6406 = var1;
    field_6405 = [];
    for (let var2 = 0; var2 < field_6406; var2++) {
        const var3 = arg0.method_305();
        if (arg0.g1() == 1) {
            arg0.method_305();
        }
        const var4 = arg0.method_46();
        const var5 = arg0.method_48();
        const var6 = arg0.method_305();
        field_6405[var2] = new class_114(var3, var4, var5, var6);
        if (var3 === field_6398.method_1784().getDisplayName()) {
            field_6403 = var5;
        }
    }
    (
        field_6405.sort as ((
            arg0: (
                arg0: { method_3786: () => { localeCompare: (arg0: unknown) => unknown } },
                arg1: { method_3786: () => unknown }
            ) => unknown
        ) => class_114[]) &
            typeof field_6405.sort
    )((arg0, arg1) => {
        return arg0.method_3786().localeCompare(arg1.method_3786());
    });
    if (field_6407 !== null) {
        field_6407();
    }
};
// 789 obf: bootstrap.ia._fhr._bdk
class_139.field_2576.method_2309 = method_5077;

// 789 obf: bootstrap.cak.x
const method_5078 = (
    arg0: {
        // 789 obf: bootstrap._iwq
        method_305: () => string;

        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivp
        method_48: () => number;

        // 789 obf: bootstrap._ivq
        method_46: () => number;
    },
    arg1?: unknown
) => {
    field_6398.field_2371.method_3494();
    const var1 = arg0.method_305();
    if (arg0.g1() === 1) {
        arg0.method_305();
    }
    const var2 = arg0.method_46();
    const var3 = arg0.method_48();
    let var4 = false;
    if (var3 === -128) {
        var4 = true;
    }
    if (var4) {
        if (field_6406 === 0) {
            return;
        }
        let var5: number;
        for (var5 = 0; var5 < field_6406; var5++) {
            if (field_6405![var5].getDisplayName() === var1 && field_6405![var5].method_1397() === var2) {
                break;
            }
        }
        if (var5 < field_6406) {
            field_6405!.splice(var5, 1);
            field_6406--;
        }
        if (field_6407 !== null) {
            field_6407();
        }
    } else {
        const var6 = arg0.method_305();
        const var7 = new class_114(var1, var2, var3, var6);
        if (var1 === field_6398.method_1784().getDisplayName()) {
            field_6403 = var3;
        }
        if (field_6406 === 0) {
            if (field_6405 === undefined) {
                field_6405 = [];
            }
            field_6405[0] = var7;
            field_6406 = 1;
        } else {
            let var8: number;
            for (var8 = 0; var8 < field_6406; var8++) {
                const var9 = (field_6405![var8].method_3786() as { localeCompare: (arg0: unknown) => number }).localeCompare(
                    var7.method_3786()
                );
                if (var9 === 0) {
                    field_6405![var8] = var7;
                    if (field_6407 !== null) {
                        field_6407();
                    }
                    return;
                } else if (var9 > 0) {
                    break;
                }
            }
            if (field_6406 >= field_6400) {
                return;
            }
            field_6405!.splice(var8, 0, var7);
            field_6406++;
        }
        if (field_6407 !== null) {
            field_6407();
        }
    }
};
// 789 obf: bootstrap.ia._fht._bdk
class_139.field_2577.method_2309 = method_5078;
