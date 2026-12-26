import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 789 obf: bootstrap.lv.j
let method_5178: (arg0?: string, arg1?: string) => boolean;

// 789 obf: bootstrap.lv.r
let field_6585: {
    // 789 obf: bootstrap._ckz
    field_2510: { method_2220: () => { getWorldID: () => number } };

    // 789 obf: bootstrap._ckb
    method_1784: () => unknown;
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2500: { value: unknown }; field_2498: { value: { id: number } } };
};
// 789 obf: bootstrap.lv.o
let field_6586 = -1;

// 789 obf: bootstrap.lv.u
let field_6587: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.lv.v
let field_6588: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.lv.e
let field_6589: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.lv.f
let field_6590: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.lv.t
let field_6591: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.lv.d
const field_6592: { field_1709: string; field_4141: string }[] = [];

// 789 obf: bootstrap.lv.i
const method_5179 = (
    arg0: {
        // 789 obf: bootstrap.status
        status: number;
        // 789 obf: bootstrap._bdw
        field_4145: boolean;
        // 789 obf: bootstrap._bdy
        field_4146: boolean;
    },
    arg1: {
        // 789 obf: bootstrap.status
        status: number;
        // 789 obf: bootstrap._bdw
        field_4145: boolean;
        // 789 obf: bootstrap._bdy
        field_4146: boolean;
    }
): number => {
    if (arg0.status !== field_6585.field_2510.method_2220().getWorldID() && arg1.status === field_6585.field_2510.method_2220().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_6585.field_2510.method_2220().getWorldID() && arg1.status !== field_6585.field_2510.method_2220().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_4145 && arg1.field_4145) {
        return 1;
    }
    if (arg0.field_4145 && !arg1.field_4145) {
        return -1;
    }
    if (!arg0.field_4146 && arg1.field_4146) {
        return 1;
    }
    if (arg0.field_4146 && !arg1.field_4146) {
        return -1;
    }
    return 0;
};

// 789 obf: bootstrap.lv.s
// 789 obf: bootstrap.lv
export class RelationshipManager {
    // 789 obf: bootstrap.lv.n
    static readonly #field_6593: { field_1709: string; field_4141: string }[] = [];

    // 789 obf: bootstrap.lv.h
    static readonly #field_6594: { field_762: number; field_4158: number; field_1709: { concat: (arg0: unknown) => unknown } }[] = [];

    private constructor() {}

    // 789 obf: bootstrap.lv._tgr
    static method_3859(): number {
        return field_6586;
    }

    // 789 obf: bootstrap.lv._tgt
    static method_3883(arg0: ((arg0: unknown) => void) | null): void {
        field_6587 = arg0;
    }

    // 789 obf: bootstrap.lv._tgu
    static method_3580(arg0: unknown): void {
        if (field_6587 !== null) {
            field_6587(arg0);
        }
    }

    // 789 obf: bootstrap.lv._tgw
    static method_3884(arg0: ((arg0: unknown) => void) | null): void {
        field_6588 = arg0;
    }

    // 789 obf: bootstrap.lv._tgx
    static method_3581(arg0: unknown): void {
        if (field_6588 !== null) {
            field_6588(arg0);
        }
    }

    // 789 obf: bootstrap.lv._tgy
    static method_3885(arg0: ((arg0: unknown) => void) | null): void {
        field_6589 = arg0;
    }

    // 789 obf: bootstrap.lv._tha
    static method_3582(arg0: unknown): void {
        if (field_6589 !== null) {
            field_6589(arg0);
        }
    }

    // 789 obf: bootstrap.lv._thc
    static method_3886(arg0: ((arg0: unknown) => void) | null): void {
        field_6590 = arg0;
    }

    // 789 obf: bootstrap.lv._the
    static method_3583(arg0: unknown): void {
        if (field_6590 !== null) {
            field_6590(arg0);
        }
    }

    // 789 obf: bootstrap.lv._thf
    static method_3887(arg0: ((arg0: unknown) => void) | null): void {
        field_6591 = arg0;
    }

    // 789 obf: bootstrap.lv._thh
    static method_3584(arg0: unknown): void {
        if (field_6591 !== null) {
            field_6591(arg0);
        }
    }

    // 789 obf: bootstrap.lv._thi
    static method_3694(arg0: number): { field_1709: string; field_4141: string } {
        return field_6592[arg0];
    }

    // 789 obf: bootstrap.lv._thk
    static method_3888(arg0: {
        // 789 obf: bootstrap._bdm
        field_1709: string;
        // 789 obf: bootstrap._bdo
        field_4141: string;
    }): void {
        field_6592[field_6592.length] = arg0;
    }

    // 789 obf: bootstrap.lv._thl
    static method_3862(arg0: number): void {
        field_6592.splice(arg0, 1);
    }

    // 789 obf: bootstrap.lv._thn
    static method_3693(): number {
        return field_6592.length;
    }

    // 789 obf: bootstrap.lv._tho
    static readonly field_4147: number = 400;

    // 789 obf: bootstrap.lv._thq
    static method_3889(): void {
        (field_6592.sort as ((arg0: typeof method_5179) => { field_1709: string; field_4141: string }[]) & typeof field_6592.sort)(
            method_5179
        );
    }

    // 789 obf: bootstrap.lv._ths
    static method_1824(arg0: string): boolean {
        const var1 = StringTools.method_1138(arg0, field_6586);
        if (var1 === undefined) {
            return false;
        }
        if (field_6585.method_1784() === undefined) {
            return false;
        }
        if (method_5178(arg0, (field_6585.method_1784() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_6592.length; var2++) {
            if (method_5178(arg0, field_6592[var2].field_1709)) {
                return true;
            }
            if (method_5178(arg0, field_6592[var2].field_4141)) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.lv._thu
    static method_3869(arg0: number): { field_1709: string; field_4141: string } {
        return RelationshipManager.#field_6593[arg0];
    }

    // 789 obf: bootstrap.lv._thv
    static method_3890(arg0: {
        // 789 obf: bootstrap._bdm
        field_1709: string;
        // 789 obf: bootstrap._bdo
        field_4141: string;
    }): void {
        RelationshipManager.#field_6593[RelationshipManager.#field_6593.length] = arg0;
    }

    // 789 obf: bootstrap.lv._thx
    static method_3870(arg0: number): void {
        RelationshipManager.#field_6593.splice(arg0, 1);
    }

    // 789 obf: bootstrap.lv._thz
    static method_3868(): number {
        return RelationshipManager.#field_6593.length;
    }

    // 789 obf: bootstrap.lv._tib
    static readonly field_4148: number = 400;

    // 789 obf: bootstrap.lv._tid
    static method_3861(arg0: string): boolean {
        const var1 = StringTools.method_1138(arg0, field_6586);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < RelationshipManager.#field_6593.length; var2++) {
            if (method_5178(arg0, RelationshipManager.#field_6593[var2].field_1709)) {
                return true;
            }
            if (method_5178(arg0, RelationshipManager.#field_6593[var2].field_4141)) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.lv._tie
    static method_3891(arg0: number): { field_762: number; field_4158: number; field_1709: { concat: (arg0: unknown) => unknown } } {
        return RelationshipManager.#field_6594[arg0];
    }

    // 789 obf: bootstrap.lv._tig
    static method_3892(arg0: {
        // 789 obf: bootstrap._bdl
        field_762: number;
        // 789 obf: bootstrap._bdn
        field_4158: number;
        // 789 obf: bootstrap._bdm
        field_1709: { concat: (arg0: unknown) => unknown };
    }): void {
        RelationshipManager.#field_6594[RelationshipManager.#field_6594.length] = arg0;
    }

    // 789 obf: bootstrap.lv._tii
    static method_3893(arg0: number): void {
        RelationshipManager.#field_6594.splice(arg0, 1);
    }

    // 789 obf: bootstrap.lv._tij
    static method_3894(): number {
        return RelationshipManager.#field_6594.length;
    }

    // 789 obf: bootstrap.lv._tik
    static readonly field_4139: number = 0;

    // 789 obf: bootstrap.lv._tim
    static readonly field_4140: number = 1;

    // 789 obf: bootstrap.lv._tin
    static readonly field_3951: number = 2;

    // 789 obf: bootstrap.lv._tio
    static method_3692(): number {
        return RelationshipManager.#field_6596;
    }

    // 789 obf: bootstrap.lv._tip
    static method_3895(arg0: number): void {
        RelationshipManager.#field_6596 = arg0;
    }

    // 789 obf: bootstrap.lv._tir
    static method_3845(): number {
        return RelationshipManager.#field_6597;
    }

    // 789 obf: bootstrap.lv._tit
    static method_3846(arg0: number): void {
        RelationshipManager.#field_6597 = arg0;
    }

    // 789 obf: bootstrap.lv._gni
    static method_2513(arg0: (() => void) | null): void {
        RelationshipManager.#field_6598 = arg0;
    }

    // 789 obf: bootstrap.lv._tiv
    static method_3543(): number {
        return RelationshipManager.#field_6599;
    }

    // 789 obf: bootstrap.lv._tix
    static method_3863(arg0: number): void {
        RelationshipManager.#field_6599 = arg0;
        if (RelationshipManager.#field_6598 !== null) {
            RelationshipManager.#field_6598();
        }
    }

    // 789 obf: bootstrap.lv._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckz
        field_2510: { method_2220: () => { getWorldID: () => number } };

        // 789 obf: bootstrap._ckb
        method_1784: () => unknown;
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2500: { value: unknown }; field_2498: { value: { id: number } } };
    }): void {
        field_6585 = arg0;
        const selector = field_6585.clientParameters.field_2500.value;
        if (selector === ModeGame.field_1232) {
            field_6586 = (StringTools.field_1225.field_1229 as { field_1230: number } & { field_1232: number }).field_1232;
        } else if (selector === ModeGame.field_1230) {
            field_6586 = StringTools.field_1225.field_1229.field_1230;
        } else {
            field_6586 = 0;
        }
    }

    // 789 obf: bootstrap.lv._tiy
    static method_3860(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_1138(arg0, field_6586);
        const var2 = StringTools.method_1138(arg1, field_6586);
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

    // 789 obf: bootstrap.lv._cav
    // 789 obf: bootstrap.lv.g
    static method_1923(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_6592.length = 0;
            RelationshipManager.#field_6593.length = 0;
        }
    }

    // 789 obf: bootstrap.lv._rm
    // 789 obf: bootstrap.lv.a
    static method_142(): void {
        for (let var1 = 0; var1 < RelationshipManager.#field_6594.length; var1++) {
            if (RelationshipManager.#field_6594[var1].field_762 < Date.now() / 1e3 - 5) {
                if (RelationshipManager.#field_6594[var1].field_4158 > 0) {
                    ChatHistory.method_1830(
                        ChatType.field_1763,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6594[var1].field_1709.concat(
                            LocalisedText.field_2887[field_6585.clientParameters.field_2498.value.id]
                        )
                    );
                }
                if (RelationshipManager.#field_6594[var1].field_4158 == 0) {
                    ChatHistory.method_1830(
                        ChatType.field_1763,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6594[var1].field_1709.concat(
                            LocalisedText.field_2888[field_6585.clientParameters.field_2498.value.id]
                        )
                    );
                }
                RelationshipManager.#field_6594.splice(var1, 1);
            }
        }
    }

    // 789 obf: bootstrap.lv.b
    static #field_6596 = RelationshipManager.field_4139;

    // 789 obf: bootstrap.lv.k
    static #field_6597 = 0;

    // 789 obf: bootstrap.lv.m
    static #field_6598: (() => void) | null = null;

    // 789 obf: bootstrap.lv.c
    static #field_6599 = 0;
}

// 789 obf: bootstrap.lv.j
method_5178 = RelationshipManager.method_3860;
