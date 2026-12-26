import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 854 obf: bootstrap.nk.k
let method_5270: (arg0?: string, arg1?: string) => boolean;

// 854 obf: bootstrap.nk.m
let field_6751: {
    // 854 obf: bootstrap._clx
    field_3697: { method_2883: () => { getWorldID: () => number } };

    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2586: { value: unknown }; field_2597: { value: { id: number } } };
};
// 854 obf: bootstrap.nk.o
let field_6752 = -1;

// 854 obf: bootstrap.nk.u
let field_6753: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.nk.v
let field_6754: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.nk.d
let field_6755: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.nk.e
let field_6756: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.nk.r
let field_6757: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.nk.c
const field_6758: { field_59: string; field_3614: string }[] = [];

// 854 obf: bootstrap.nk.i
const method_5271 = (
    arg0: {
        // 854 obf: bootstrap.status
        status: number;
        // 854 obf: bootstrap._bef
        field_3619: boolean;
        // 854 obf: bootstrap._beg
        field_3620: boolean;
    },
    arg1: {
        // 854 obf: bootstrap.status
        status: number;
        // 854 obf: bootstrap._bef
        field_3619: boolean;
        // 854 obf: bootstrap._beg
        field_3620: boolean;
    }
): number => {
    if (arg0.status !== field_6751.field_3697.method_2883().getWorldID() && arg1.status === field_6751.field_3697.method_2883().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_6751.field_3697.method_2883().getWorldID() && arg1.status !== field_6751.field_3697.method_2883().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_3619 && arg1.field_3619) {
        return 1;
    }
    if (arg0.field_3619 && !arg1.field_3619) {
        return -1;
    }
    if (!arg0.field_3620 && arg1.field_3620) {
        return 1;
    }
    if (arg0.field_3620 && !arg1.field_3620) {
        return -1;
    }
    return 0;
};

// 854 obf: bootstrap.nk.n
const field_6760: { field_59: string; field_3614: string }[] = [];

// 854 obf: bootstrap.nk.g
const field_6761: { field_68: number; field_4112: number; field_59: { concat: (arg0: unknown) => unknown } }[] = [];

// 854 obf: bootstrap.nk._ujn
const field_3621 = 400;

// 854 obf: bootstrap.nk._uka
const field_3664 = 400;

// 854 obf: bootstrap.nk.q
// 854 obf: bootstrap.nk
export class RelationshipManager {
    private constructor() {}

    // 854 obf: bootstrap.nk._uiv
    static method_3306(): number {
        return field_6752;
    }

    // 854 obf: bootstrap.nk._uiw
    static method_3946(arg0: ((arg0: unknown) => void) | null): void {
        field_6753 = arg0;
    }

    // 854 obf: bootstrap.nk._uix
    static method_3312(arg0: unknown): void {
        if (field_6753 !== null) {
            field_6753(arg0);
        }
    }

    // 854 obf: bootstrap.nk._uiz
    static method_3947(arg0: ((arg0: unknown) => void) | null): void {
        field_6754 = arg0;
    }

    // 854 obf: bootstrap.nk._uja
    static method_3313(arg0: unknown): void {
        if (field_6754 !== null) {
            field_6754(arg0);
        }
    }

    // 854 obf: bootstrap.nk._ujc
    static method_3948(arg0: ((arg0: unknown) => void) | null): void {
        field_6755 = arg0;
    }

    // 854 obf: bootstrap.nk._ujd
    static method_3371(arg0: unknown): void {
        if (field_6755 !== null) {
            field_6755(arg0);
        }
    }

    // 854 obf: bootstrap.nk._uje
    static method_3949(arg0: ((arg0: unknown) => void) | null): void {
        field_6756 = arg0;
    }

    // 854 obf: bootstrap.nk._ujf
    static method_3372(arg0: unknown): void {
        if (field_6756 !== null) {
            field_6756(arg0);
        }
    }

    // 854 obf: bootstrap.nk._ujh
    static method_3950(arg0: ((arg0: unknown) => void) | null): void {
        field_6757 = arg0;
    }

    // 854 obf: bootstrap.nk._uji
    static method_3951(arg0: unknown): void {
        if (field_6757 !== null) {
            field_6757(arg0);
        }
    }

    // 854 obf: bootstrap.nk._ujj
    static method_2783(arg0: number): { field_59: string; field_3614: string } {
        return field_6758[arg0];
    }

    // 854 obf: bootstrap.nk._ujk
    static method_3952(arg0: {
        // 854 obf: bootstrap._bdv
        field_59: string;
        // 854 obf: bootstrap._bdy
        field_3614: string;
    }): void {
        field_6758[field_6758.length] = arg0;
    }

    // 854 obf: bootstrap.nk._ujl
    static method_3309(arg0: number): void {
        field_6758.splice(arg0, 1);
    }

    // 854 obf: bootstrap.nk._ujm
    static method_2782(): number {
        return field_6758.length;
    }

    // 854 obf: bootstrap.nk._ujn
    static readonly field_3621: number = field_3621;

    // 854 obf: bootstrap.nk._ujo
    static readonly field_4113: number = field_3621;

    // 854 obf: bootstrap.nk._ujp
    static readonly field_4114: number = 200;

    // 854 obf: bootstrap.nk._ujr
    static method_3953(): void {
        (field_6758.sort as ((arg0: typeof method_5271) => { field_59: string; field_3614: string }[]) & typeof field_6758.sort)(
            method_5271
        );
    }

    // 854 obf: bootstrap.nk._ujs
    static method_3308(arg0: string): boolean {
        const var1 = StringTools.method_992(arg0, field_6752);
        if (var1 === undefined) {
            return false;
        }
        if (field_6751.method_2311() === undefined) {
            return false;
        }
        if (method_5270(arg0, (field_6751.method_2311() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_6758.length; var2++) {
            if (method_5270(arg0, field_6758[var2].field_59)) {
                return true;
            }
            if (method_5270(arg0, field_6758[var2].field_3614)) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.nk._ujt
    static method_3369(arg0: number): { field_59: string; field_3614: string } {
        return field_6760[arg0];
    }

    // 854 obf: bootstrap.nk._ujv
    static method_3954(arg0: {
        // 854 obf: bootstrap._bdv
        field_59: string;
        // 854 obf: bootstrap._bdy
        field_3614: string;
    }): void {
        field_6760[field_6760.length] = arg0;
    }

    // 854 obf: bootstrap.nk._ujx
    static method_3370(arg0: number): void {
        field_6760.splice(arg0, 1);
    }

    // 854 obf: bootstrap.nk._ujy
    static method_3368(): number {
        return field_6760.length;
    }

    // 854 obf: bootstrap.nk._uka
    static readonly field_3664: number = field_3664;

    // 854 obf: bootstrap.nk._ukc
    static readonly field_4115: number = field_3664;

    // 854 obf: bootstrap.nk._uke
    static readonly field_4116: number = 200;

    // 854 obf: bootstrap.nk._ukg
    static method_2338(arg0: string): boolean {
        const var1 = StringTools.method_992(arg0, field_6752);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < field_6760.length; var2++) {
            if (method_5270(arg0, field_6760[var2].field_59)) {
                return true;
            }
            if (method_5270(arg0, field_6760[var2].field_3614)) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.nk._ukh
    static method_3955(arg0: number): { field_68: number; field_4112: number; field_59: { concat: (arg0: unknown) => unknown } } {
        return field_6761[arg0];
    }

    // 854 obf: bootstrap.nk._ukj
    static method_3956(arg0: {
        // 854 obf: bootstrap._bdu
        field_68: number;
        // 854 obf: bootstrap._bdw
        field_4112: number;
        // 854 obf: bootstrap._bdv
        field_59: { concat: (arg0: unknown) => unknown };
    }): void {
        field_6761[field_6761.length] = arg0;
    }

    // 854 obf: bootstrap.nk._ukk
    static method_3957(arg0: number): void {
        field_6761.splice(arg0, 1);
    }

    // 854 obf: bootstrap.nk._ukl
    static method_3958(): number {
        return field_6761.length;
    }

    // 854 obf: bootstrap.nk._ukm
    static readonly field_3612: number = 0;

    // 854 obf: bootstrap.nk._uko
    static readonly field_3613: number = 1;

    // 854 obf: bootstrap.nk._ukq
    static readonly field_3340: number = 2;

    // 854 obf: bootstrap.nk._uks
    static method_2781(): number {
        return RelationshipManager.#field_6762;
    }

    // 854 obf: bootstrap.nk._uku
    static method_3959(arg0: number): void {
        RelationshipManager.#field_6762 = arg0;
    }

    // 854 obf: bootstrap.nk._ukv
    static method_3685(): number {
        return RelationshipManager.#field_6763;
    }

    // 854 obf: bootstrap.nk._ukx
    static method_3686(arg0: number): void {
        RelationshipManager.#field_6763 = arg0;
    }

    // 854 obf: bootstrap.nk._uky
    static method_3960(arg0: (() => void) | null): void {
        RelationshipManager.#field_6764 = arg0;
    }

    // 854 obf: bootstrap.nk._ula
    static method_3310(): void {
        if (RelationshipManager.#field_6764 !== null) {
            RelationshipManager.#field_6764();
        }
    }

    // 854 obf: bootstrap.nk._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._clx
        field_3697: { method_2883: () => { getWorldID: () => number } };

        // 854 obf: bootstrap._ckq
        method_2311: () => unknown;
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2586: { value: unknown }; field_2597: { value: { id: number } } };
    }): void {
        field_6751 = arg0;
        const selector = field_6751.clientParameters.field_2586.value;
        if (selector === ModeGame.field_1080) {
            field_6752 = (StringTools.field_1073.field_1077 as { field_1078: number } & { field_1080: number }).field_1080;
        } else if (selector === ModeGame.field_1078) {
            field_6752 = StringTools.field_1073.field_1077.field_1078;
        } else {
            field_6752 = 0;
        }
    }

    // 854 obf: bootstrap.nk._ulb
    static method_3307(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_992(arg0, field_6752);
        const var2 = StringTools.method_992(arg1, field_6752);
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

    // 854 obf: bootstrap.nk._cau
    // 854 obf: bootstrap.nk.h
    static changeMainState(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_6758.length = 0;
            field_6760.length = 0;
        }
    }

    // 854 obf: bootstrap.nk._rz
    // 854 obf: bootstrap.nk.t
    static method_291(): void {
        for (let var1 = 0; var1 < field_6761.length; var1++) {
            if (field_6761[var1].field_68 < Date.now() / 1e3 - 5) {
                if (field_6761[var1].field_4112 > 0) {
                    ChatHistory.addChat(
                        ChatType.field_2868,
                        0,
                        '',
                        '',
                        '',
                        field_6761[var1].field_59.concat(LocalisedText.field_2140[field_6751.clientParameters.field_2597.value.id])
                    );
                }
                if (field_6761[var1].field_4112 == 0) {
                    ChatHistory.addChat(
                        ChatType.field_2868,
                        0,
                        '',
                        '',
                        '',
                        field_6761[var1].field_59.concat(LocalisedText.field_2141[field_6751.clientParameters.field_2597.value.id])
                    );
                }
                field_6761.splice(var1, 1);
            }
        }
    }

    // 854 obf: bootstrap.nk.a
    static #field_6762 = RelationshipManager.field_3612;

    // 854 obf: bootstrap.nk.j
    static #field_6763 = 0;

    // 854 obf: bootstrap.nk.b
    static #field_6764: (() => void) | null = null;
}

// 854 obf: bootstrap.nk.k
method_5270 = RelationshipManager.method_3307;
