import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 855 obf: bootstrap.boy.j
let method_4747: (arg0?: string, arg1?: string) => boolean;

// 855 obf: bootstrap.boy.k
let field_5809: {
    // 855 obf: bootstrap._cle
    field_2463: { method_2440: () => { getWorldID: () => number } };

    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_2739: { value: unknown }; field_1633: { value: { id: number } } };
};
// 855 obf: bootstrap.boy.n
let field_5810 = -1;

// 855 obf: bootstrap.boy.u
let field_5811: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.boy.v
let field_5812: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.boy.d
let field_5813: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.boy.e
let field_5814: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.boy.q
let field_5815: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.boy.c
const field_5816: { field_2734: string; field_2735: string }[] = [];

// 855 obf: bootstrap.boy.h
const method_4748 = (
    arg0: {
        // 855 obf: bootstrap.status
        status: number;
        // 855 obf: bootstrap._bea
        field_2736: boolean;
        // 855 obf: bootstrap._beb
        field_2737: boolean;
    },
    arg1: {
        // 855 obf: bootstrap.status
        status: number;
        // 855 obf: bootstrap._bea
        field_2736: boolean;
        // 855 obf: bootstrap._beb
        field_2737: boolean;
    }
): number => {
    if (arg0.status !== field_5809.field_2463.method_2440().getWorldID() && arg1.status === field_5809.field_2463.method_2440().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_5809.field_2463.method_2440().getWorldID() && arg1.status !== field_5809.field_2463.method_2440().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_2736 && arg1.field_2736) {
        return 1;
    }
    if (arg0.field_2736 && !arg1.field_2736) {
        return -1;
    }
    if (!arg0.field_2737 && arg1.field_2737) {
        return 1;
    }
    if (arg0.field_2737 && !arg1.field_2737) {
        return -1;
    }
    return 0;
};

// 855 obf: bootstrap.boy.m
const field_5818: { field_2734: string; field_2735: string }[] = [];

// 855 obf: bootstrap.boy.g
const field_5819: { field_429: number; field_2738: number; field_2734: { concat: (arg0: unknown) => unknown } }[] = [];

// 855 obf: bootstrap.boy._ujl
const field_2740 = 400;

// 855 obf: bootstrap.boy._ujx
const field_2743 = 400;

// 855 obf: bootstrap.boy.o
// 855 obf: bootstrap.boy
export class RelationshipManager {
    private constructor() {}

    // 855 obf: bootstrap.boy._uiq
    static method_2441(): number {
        return field_5810;
    }

    // 855 obf: bootstrap.boy._uir
    static method_2442(arg0: ((arg0: unknown) => void) | null): void {
        field_5811 = arg0;
    }

    // 855 obf: bootstrap.boy._uis
    static method_2443(arg0: unknown): void {
        if (field_5811 !== null) {
            field_5811(arg0);
        }
    }

    // 855 obf: bootstrap.boy._uit
    static method_2444(arg0: ((arg0: unknown) => void) | null): void {
        field_5812 = arg0;
    }

    // 855 obf: bootstrap.boy._uiu
    static method_2445(arg0: unknown): void {
        if (field_5812 !== null) {
            field_5812(arg0);
        }
    }

    // 855 obf: bootstrap.boy._uiw
    static method_2446(arg0: ((arg0: unknown) => void) | null): void {
        field_5813 = arg0;
    }

    // 855 obf: bootstrap.boy._uiy
    static method_2447(arg0: unknown): void {
        if (field_5813 !== null) {
            field_5813(arg0);
        }
    }

    // 855 obf: bootstrap.boy._uiz
    static method_2448(arg0: ((arg0: unknown) => void) | null): void {
        field_5814 = arg0;
    }

    // 855 obf: bootstrap.boy._uja
    static method_2449(arg0: unknown): void {
        if (field_5814 !== null) {
            field_5814(arg0);
        }
    }

    // 855 obf: bootstrap.boy._ujb
    static method_2450(arg0: ((arg0: unknown) => void) | null): void {
        field_5815 = arg0;
    }

    // 855 obf: bootstrap.boy._ujd
    static method_2451(arg0: unknown): void {
        if (field_5815 !== null) {
            field_5815(arg0);
        }
    }

    // 855 obf: bootstrap.boy._uje
    static method_2452(arg0: number): { field_2734: string; field_2735: string } {
        return field_5816[arg0];
    }

    // 855 obf: bootstrap.boy._ujg
    static method_2453(arg0: {
        // 855 obf: bootstrap._bds
        field_2734: string;
        // 855 obf: bootstrap._bdu
        field_2735: string;
    }): void {
        field_5816[field_5816.length] = arg0;
    }

    // 855 obf: bootstrap.boy._uji
    static method_2454(arg0: number): void {
        field_5816.splice(arg0, 1);
    }

    // 855 obf: bootstrap.boy._ujk
    static method_2455(): number {
        return field_5816.length;
    }

    // 855 obf: bootstrap.boy._ujl
    static readonly field_2740: number = field_2740;

    // 855 obf: bootstrap.boy._ujm
    static readonly field_2741: number = field_2740;

    // 855 obf: bootstrap.boy._ujo
    static readonly field_2742: number = 200;

    // 855 obf: bootstrap.boy._ujp
    static method_2456(): void {
        (field_5816.sort as ((arg0: typeof method_4748) => { field_2734: string; field_2735: string }[]) & typeof field_5816.sort)(
            method_4748
        );
    }

    // 855 obf: bootstrap.boy._ujr
    static method_2457(arg0: string): boolean {
        const var1 = StringTools.method_1515(arg0, field_5810);
        if (var1 === undefined) {
            return false;
        }
        if (field_5809.method_1149() === undefined) {
            return false;
        }
        if (method_4747(arg0, (field_5809.method_1149() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_5816.length; var2++) {
            if (method_4747(arg0, field_5816[var2].field_2734)) {
                return true;
            }
            if (method_4747(arg0, field_5816[var2].field_2735)) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.boy._ujs
    static method_2458(arg0: number): { field_2734: string; field_2735: string } {
        return field_5818[arg0];
    }

    // 855 obf: bootstrap.boy._uju
    static method_2459(arg0: {
        // 855 obf: bootstrap._bds
        field_2734: string;
        // 855 obf: bootstrap._bdu
        field_2735: string;
    }): void {
        field_5818[field_5818.length] = arg0;
    }

    // 855 obf: bootstrap.boy._ujv
    static method_2460(arg0: number): void {
        field_5818.splice(arg0, 1);
    }

    // 855 obf: bootstrap.boy._ujw
    static method_2461(): number {
        return field_5818.length;
    }

    // 855 obf: bootstrap.boy._ujx
    static readonly field_2743: number = field_2743;

    // 855 obf: bootstrap.boy._ujz
    static readonly field_2744: number = field_2743;

    // 855 obf: bootstrap.boy._ukb
    static readonly field_2745: number = 200;

    // 855 obf: bootstrap.boy._ukd
    static method_2462(arg0: string): boolean {
        const var1 = StringTools.method_1515(arg0, field_5810);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < field_5818.length; var2++) {
            if (method_4747(arg0, field_5818[var2].field_2734)) {
                return true;
            }
            if (method_4747(arg0, field_5818[var2].field_2735)) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.boy._ukf
    static method_2463(arg0: number): { field_429: number; field_2738: number; field_2734: { concat: (arg0: unknown) => unknown } } {
        return field_5819[arg0];
    }

    // 855 obf: bootstrap.boy._ukh
    static method_2464(arg0: {
        // 855 obf: bootstrap._bdq
        field_429: number;
        // 855 obf: bootstrap._bdt
        field_2738: number;
        // 855 obf: bootstrap._bds
        field_2734: { concat: (arg0: unknown) => unknown };
    }): void {
        field_5819[field_5819.length] = arg0;
    }

    // 855 obf: bootstrap.boy._ukj
    static method_2465(arg0: number): void {
        field_5819.splice(arg0, 1);
    }

    // 855 obf: bootstrap.boy._ukk
    static method_2466(): number {
        return field_5819.length;
    }

    // 855 obf: bootstrap.boy._ukm
    static readonly field_2746: number = 0;

    // 855 obf: bootstrap.boy._uko
    static readonly field_2747: number = 1;

    // 855 obf: bootstrap.boy._ukq
    static readonly field_2748: number = 2;

    // 855 obf: bootstrap.boy._uks
    static method_2467(): number {
        return RelationshipManager.#field_5820;
    }

    // 855 obf: bootstrap.boy._uku
    static method_2468(arg0: number): void {
        RelationshipManager.#field_5820 = arg0;
    }

    // 855 obf: bootstrap.boy._ukv
    static method_2469(): number {
        return RelationshipManager.#field_5821;
    }

    // 855 obf: bootstrap.boy._ukx
    static method_2470(arg0: number): void {
        RelationshipManager.#field_5821 = arg0;
    }

    // 855 obf: bootstrap.boy._ukz
    static method_2471(arg0: (() => void) | null): void {
        RelationshipManager.#field_5822 = arg0;
    }

    // 855 obf: bootstrap.boy._ula
    static method_2472(): void {
        if (RelationshipManager.#field_5822 !== null) {
            RelationshipManager.#field_5822();
        }
    }

    // 855 obf: bootstrap.boy._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cle
        field_2463: { method_2440: () => { getWorldID: () => number } };

        // 855 obf: bootstrap._cka
        method_1149: () => unknown;
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_2739: { value: unknown }; field_1633: { value: { id: number } } };
    }): void {
        field_5809 = arg0;
        const selector = field_5809.clientParameters.field_2739.value;
        if (selector === ModeGame.field_1710) {
            field_5810 = (StringTools.field_1703.field_1707 as { field_1708: number } & { field_1710: number }).field_1710;
        } else if (selector === ModeGame.field_1708) {
            field_5810 = StringTools.field_1703.field_1707.field_1708;
        } else {
            field_5810 = 0;
        }
    }

    // 855 obf: bootstrap.boy._ulb
    static method_2473(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_1515(arg0, field_5810);
        const var2 = StringTools.method_1515(arg1, field_5810);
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

    // 855 obf: bootstrap.boy._cag
    // 855 obf: bootstrap.boy.s
    static changeMainState(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_5816.length = 0;
            field_5818.length = 0;
        }
    }

    // 855 obf: bootstrap.boy._rw
    // 855 obf: bootstrap.boy.t
    static method_124(): void {
        for (let var1 = 0; var1 < field_5819.length; var1++) {
            if (field_5819[var1].field_429 < Date.now() / 1e3 - 5) {
                if (field_5819[var1].field_2738 > 0) {
                    ChatHistory.addChat(
                        ChatType.field_2704,
                        0,
                        '',
                        '',
                        '',
                        field_5819[var1].field_2734.concat(LocalisedText.field_1260[field_5809.clientParameters.field_1633.value.id])
                    );
                }
                if (field_5819[var1].field_2738 == 0) {
                    ChatHistory.addChat(
                        ChatType.field_2704,
                        0,
                        '',
                        '',
                        '',
                        field_5819[var1].field_2734.concat(LocalisedText.field_1261[field_5809.clientParameters.field_1633.value.id])
                    );
                }
                field_5819.splice(var1, 1);
            }
        }
    }

    // 855 obf: bootstrap.boy.a
    static #field_5820 = RelationshipManager.field_2746;

    // 855 obf: bootstrap.boy.i
    static #field_5821 = 0;

    // 855 obf: bootstrap.boy.b
    static #field_5822: (() => void) | null = null;
}

// 855 obf: bootstrap.boy.j
method_4747 = RelationshipManager.method_2473;
