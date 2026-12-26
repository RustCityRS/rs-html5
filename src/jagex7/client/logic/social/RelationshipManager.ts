import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools_ } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ChatHistory } from '../../chat/ChatHistory';

// 780 obf: bootstrap.byw.j
let method_4733: (arg0?: string, arg1?: string) => boolean;

// 780 obf: bootstrap.byw.b
let field_6086: {
    // 780 obf: bootstrap._ckw
    field_3667: { method_3320: () => { getWorldID: () => number } };

    // 780 obf: bootstrap._cjq
    method_1523: () => unknown;
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2008: { value: unknown }; field_2010: { value: { id: number } } };
};
// 780 obf: bootstrap.byw.f
let field_6087 = -1;

// 780 obf: bootstrap.byw.e
const field_6088: { field_3144: string; field_3746: string }[] = [];

// 780 obf: bootstrap.byw.a
const method_4734 = (
    arg0: {
        // 780 obf: bootstrap.status
        status: number;
        // 780 obf: bootstrap._beo
        field_3747: boolean;
        // 780 obf: bootstrap._bep
        field_3748: boolean;
    },
    arg1: {
        // 780 obf: bootstrap.status
        status: number;
        // 780 obf: bootstrap._beo
        field_3747: boolean;
        // 780 obf: bootstrap._bep
        field_3748: boolean;
    }
): number => {
    if (arg0.status !== field_6086.field_3667.method_3320().getWorldID() && arg1.status === field_6086.field_3667.method_3320().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_6086.field_3667.method_3320().getWorldID() && arg1.status !== field_6086.field_3667.method_3320().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_3747 && arg1.field_3747) {
        return 1;
    }
    if (arg0.field_3747 && !arg1.field_3747) {
        return -1;
    }
    if (!arg0.field_3748 && arg1.field_3748) {
        return 1;
    }
    if (arg0.field_3748 && !arg1.field_3748) {
        return -1;
    }
    return 0;
};

// 780 obf: bootstrap.byw.h
// 780 obf: bootstrap.byw
export class RelationshipManager {
    // 780 obf: bootstrap.byw.g
    static readonly #field_6089: { field_3144: string; field_3746: string }[] = [];

    // 780 obf: bootstrap.byw.n
    static readonly #field_6090: { field_662: number; field_3749: number; field_3144: { concat: (arg0: unknown) => unknown } }[] = [];

    private constructor() {}

    // 780 obf: bootstrap.byw._swe
    static method_3415(): number {
        return field_6087;
    }

    // 780 obf: bootstrap.byw._swg
    static method_3416(arg0: number): { field_3144: string; field_3746: string } {
        return field_6088[arg0];
    }

    // 780 obf: bootstrap.byw._swh
    static method_3417(arg0: {
        // 780 obf: bootstrap._bee
        field_3144: string;
        // 780 obf: bootstrap._beh
        field_3746: string;
    }): void {
        field_6088[field_6088.length] = arg0;
    }

    // 780 obf: bootstrap.byw._swi
    static method_3418(arg0: number): void {
        field_6088.splice(arg0, 1);
    }

    // 780 obf: bootstrap.byw._swj
    static method_3419(): number {
        return field_6088.length;
    }

    // 780 obf: bootstrap.byw._swl
    static readonly field_3750: number = 400;

    // 780 obf: bootstrap.byw._swm
    static method_3420(): void {
        (field_6088.sort as ((arg0: typeof method_4734) => { field_3144: string; field_3746: string }[]) & typeof field_6088.sort)(
            method_4734
        );
    }

    // 780 obf: bootstrap.byw._swn
    static method_3224(arg0: string): boolean {
        const var1 = StringTools_.method_476(arg0, field_6087);
        if (var1 === undefined) {
            return false;
        }
        if (field_6086.method_1523() === undefined) {
            return false;
        }
        if (method_4733(arg0, (field_6086.method_1523() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_6088.length; var2++) {
            if (method_4733(arg0, field_6088[var2].field_3144)) {
                return true;
            }
            if (method_4733(arg0, field_6088[var2].field_3746)) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.byw._swo
    static method_3421(arg0: number): { field_3144: string; field_3746: string } {
        return RelationshipManager.#field_6089[arg0];
    }

    // 780 obf: bootstrap.byw._swq
    static method_3422(arg0: {
        // 780 obf: bootstrap._bee
        field_3144: string;
        // 780 obf: bootstrap._beh
        field_3746: string;
    }): void {
        RelationshipManager.#field_6089[RelationshipManager.#field_6089.length] = arg0;
    }

    // 780 obf: bootstrap.byw._swr
    static method_3423(arg0: number): void {
        RelationshipManager.#field_6089.splice(arg0, 1);
    }

    // 780 obf: bootstrap.byw._swt
    static method_3424(): number {
        return RelationshipManager.#field_6089.length;
    }

    // 780 obf: bootstrap.byw._swu
    static readonly field_3751: number = 400;

    // 780 obf: bootstrap.byw._sww
    static method_3412(arg0: string): boolean {
        const var1 = StringTools_.method_476(arg0, field_6087);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < RelationshipManager.#field_6089.length; var2++) {
            if (method_4733(arg0, RelationshipManager.#field_6089[var2].field_3144)) {
                return true;
            }
            if (method_4733(arg0, RelationshipManager.#field_6089[var2].field_3746)) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.byw._swy
    static method_3425(arg0: number): { field_662: number; field_3749: number; field_3144: { concat: (arg0: unknown) => unknown } } {
        return RelationshipManager.#field_6090[arg0];
    }

    // 780 obf: bootstrap.byw._sxa
    static method_3426(arg0: {
        // 780 obf: bootstrap._bec
        field_662: number;
        // 780 obf: bootstrap._beg
        field_3749: number;
        // 780 obf: bootstrap._bee
        field_3144: { concat: (arg0: unknown) => unknown };
    }): void {
        RelationshipManager.#field_6090[RelationshipManager.#field_6090.length] = arg0;
    }

    // 780 obf: bootstrap.byw._sxc
    static method_3427(arg0: number): void {
        RelationshipManager.#field_6090.splice(arg0, 1);
    }

    // 780 obf: bootstrap.byw._sxd
    static method_3428(): number {
        return RelationshipManager.#field_6090.length;
    }

    // 780 obf: bootstrap.byw._sxe
    static readonly field_3752: number = 0;

    // 780 obf: bootstrap.byw._sxg
    static readonly field_3753: number = 1;

    // 780 obf: bootstrap.byw._sxi
    static readonly field_3754: number = 2;

    // 780 obf: bootstrap.byw._sxj
    static method_3429(): number {
        return RelationshipManager.#field_6092;
    }

    // 780 obf: bootstrap.byw._sxk
    static method_3430(arg0: number): void {
        RelationshipManager.#field_6092 = arg0;
    }

    // 780 obf: bootstrap.byw._sxl
    static method_3167(): number {
        return RelationshipManager.#field_6093;
    }

    // 780 obf: bootstrap.byw._sxm
    static method_3168(arg0: number): void {
        RelationshipManager.#field_6093 = arg0;
    }

    // 780 obf: bootstrap.byw._sxn
    static method_2781(): number {
        return RelationshipManager.#field_6094;
    }

    // 780 obf: bootstrap.byw._sxp
    static method_3431(arg0: number): void {
        RelationshipManager.#field_6094 = arg0;
    }

    // 780 obf: bootstrap.byw._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ckw
        field_3667: { method_3320: () => { getWorldID: () => number } };

        // 780 obf: bootstrap._cjq
        method_1523: () => unknown;
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2008: { value: unknown }; field_2010: { value: { id: number } } };
    }): void {
        field_6086 = arg0;
        const selector = field_6086.clientParameters.field_2008.value;
        if (selector === ModeGame.field_707) {
            field_6087 = (StringTools_.field_700.field_704 as { field_705: number } & { field_707: number }).field_707;
        } else if (selector === ModeGame.field_705) {
            field_6087 = StringTools_.field_700.field_704.field_705;
        } else {
            field_6087 = 0;
        }
    }

    // 780 obf: bootstrap.byw._sxr
    static method_3432(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools_.method_476(arg0, field_6087);
        const var2 = StringTools_.method_476(arg1, field_6087);
        if (arg0 === null || arg1 === null) {
            return false;
        }
        if (arg0.charAt(0) === '#' || arg1.charAt(0) === '#') {
            return arg0 === arg1;
        }
        if (var1 === null || var2 === null) {
            return false;
        }
        return var1 === var2;
    }

    // 780 obf: bootstrap.byw._can
    // 780 obf: bootstrap.byw.d
    static method_1549(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: bootstrap.byw._rn
    // 780 obf: bootstrap.byw.c
    static method_567(): void {
        for (let var1 = 0; var1 < RelationshipManager.#field_6090.length; var1++) {
            if (RelationshipManager.#field_6090[var1].field_662 < Date.now() / 1e3 - 5) {
                if (RelationshipManager.#field_6090[var1].field_3749 > 0) {
                    ChatHistory.method_3149(
                        ChatType.field_3484,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6090[var1].field_3144.concat(
                            LocalisedText.field_2481[field_6086.clientParameters.field_2010.value.id]
                        )
                    );
                }
                if (RelationshipManager.#field_6090[var1].field_3749 == 0) {
                    ChatHistory.method_3149(
                        ChatType.field_3484,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6090[var1].field_3144.concat(
                            LocalisedText.field_2482[field_6086.clientParameters.field_2010.value.id]
                        )
                    );
                }
                RelationshipManager.#field_6090.splice(var1, 1);
            }
        }
    }

    // 780 obf: bootstrap.byw.i
    static #field_6092 = RelationshipManager.field_3752;

    // 780 obf: bootstrap.byw.k
    static #field_6093 = 0;

    // 780 obf: bootstrap.byw.m
    static #field_6094 = 0;
}

// 780 obf: bootstrap.byw.j
method_4733 = RelationshipManager.method_3432;
