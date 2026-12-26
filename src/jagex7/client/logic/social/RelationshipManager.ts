import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 831 obf: bootstrap.bul.h
let method_4694: (arg0?: string, arg1?: string) => boolean;

// 831 obf: bootstrap.bul.m
let field_5817: {
    // 831 obf: bootstrap._cmd
    field_2697: { method_2076: () => { getWorldID: () => number } };

    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2698: { value: unknown }; field_2699: { value: { id: number } } };
};
// 831 obf: bootstrap.bul.o
let field_5818 = -1;

// 831 obf: bootstrap.bul.u
let field_5819: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bul.v
let field_5820: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bul.d
let field_5821: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bul.e
let field_5822: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bul.r
let field_5823: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bul.c
const field_5824: { field_2258: string; field_2693: string }[] = [];

// 831 obf: bootstrap.bul.i
const method_4695 = (
    arg0: {
        // 831 obf: bootstrap.status
        status: number;
        // 831 obf: bootstrap._bey
        field_2694: boolean;
        // 831 obf: bootstrap._bez
        field_2695: boolean;
    },
    arg1: {
        // 831 obf: bootstrap.status
        status: number;
        // 831 obf: bootstrap._bey
        field_2694: boolean;
        // 831 obf: bootstrap._bez
        field_2695: boolean;
    }
): number => {
    if (arg0.status !== field_5817.field_2697.method_2076().getWorldID() && arg1.status === field_5817.field_2697.method_2076().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_5817.field_2697.method_2076().getWorldID() && arg1.status !== field_5817.field_2697.method_2076().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_2694 && arg1.field_2694) {
        return 1;
    }
    if (arg0.field_2694 && !arg1.field_2694) {
        return -1;
    }
    if (!arg0.field_2695 && arg1.field_2695) {
        return 1;
    }
    if (arg0.field_2695 && !arg1.field_2695) {
        return -1;
    }
    return 0;
};

// 831 obf: bootstrap.bul.n
const field_5826: { field_2258: string; field_2693: string }[] = [];

// 831 obf: bootstrap.bul.g
const field_5827: { field_550: number; field_2696: number; field_2258: { concat: (arg0: unknown) => unknown } }[] = [];

// 831 obf: bootstrap.bul._ugp
const field_2700 = 400;

// 831 obf: bootstrap.bul._uhd
const field_2703 = 400;

// 831 obf: bootstrap.bul.q
// 831 obf: bootstrap.bul
export class RelationshipManager {
    private constructor() {}

    // 831 obf: bootstrap.bul._ufp
    static method_2077(): number {
        return field_5818;
    }

    // 831 obf: bootstrap.bul._ufr
    static method_2078(arg0: ((arg0: unknown) => void) | null): void {
        field_5819 = arg0;
    }

    // 831 obf: bootstrap.bul._uft
    static method_2079(arg0: unknown): void {
        if (field_5819 !== null) {
            field_5819(arg0);
        }
    }

    // 831 obf: bootstrap.bul._ufu
    static method_2080(arg0: ((arg0: unknown) => void) | null): void {
        field_5820 = arg0;
    }

    // 831 obf: bootstrap.bul._ufw
    static method_2081(arg0: unknown): void {
        if (field_5820 !== null) {
            field_5820(arg0);
        }
    }

    // 831 obf: bootstrap.bul._ufy
    static method_2082(arg0: ((arg0: unknown) => void) | null): void {
        field_5821 = arg0;
    }

    // 831 obf: bootstrap.bul._uga
    static method_2083(arg0: unknown): void {
        if (field_5821 !== null) {
            field_5821(arg0);
        }
    }

    // 831 obf: bootstrap.bul._ugc
    static method_2084(arg0: ((arg0: unknown) => void) | null): void {
        field_5822 = arg0;
    }

    // 831 obf: bootstrap.bul._uge
    static method_2085(arg0: unknown): void {
        if (field_5822 !== null) {
            field_5822(arg0);
        }
    }

    // 831 obf: bootstrap.bul._ugf
    static method_2086(arg0: ((arg0: unknown) => void) | null): void {
        field_5823 = arg0;
    }

    // 831 obf: bootstrap.bul._ugh
    static method_2087(arg0: unknown): void {
        if (field_5823 !== null) {
            field_5823(arg0);
        }
    }

    // 831 obf: bootstrap.bul._ugi
    static method_2088(arg0: number): { field_2258: string; field_2693: string } {
        return field_5824[arg0];
    }

    // 831 obf: bootstrap.bul._ugk
    static method_2089(arg0: {
        // 831 obf: bootstrap._bep
        field_2258: string;
        // 831 obf: bootstrap._bet
        field_2693: string;
    }): void {
        field_5824[field_5824.length] = arg0;
    }

    // 831 obf: bootstrap.bul._ugm
    static method_2090(arg0: number): void {
        field_5824.splice(arg0, 1);
    }

    // 831 obf: bootstrap.bul._ugo
    static method_2091(): number {
        return field_5824.length;
    }

    // 831 obf: bootstrap.bul._ugp
    static readonly field_2700: number = field_2700;

    // 831 obf: bootstrap.bul._ugq
    static readonly field_2701: number = field_2700;

    // 831 obf: bootstrap.bul._ugr
    static readonly field_2702: number = 200;

    // 831 obf: bootstrap.bul._ugt
    static method_2092(): void {
        (field_5824.sort as ((arg0: typeof method_4695) => { field_2258: string; field_2693: string }[]) & typeof field_5824.sort)(
            method_4695
        );
    }

    // 831 obf: bootstrap.bul._ugv
    static method_1869(arg0: string): boolean {
        const var1 = StringTools.method_45(arg0, field_5818);
        if (var1 === undefined) {
            return false;
        }
        if (field_5817.method_1810() === undefined) {
            return false;
        }
        if (method_4694(arg0, (field_5817.method_1810() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_5824.length; var2++) {
            if (method_4694(arg0, field_5824[var2].field_2258)) {
                return true;
            }
            if (method_4694(arg0, field_5824[var2].field_2693)) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bul._ugw
    static method_2093(arg0: number): { field_2258: string; field_2693: string } {
        return field_5826[arg0];
    }

    // 831 obf: bootstrap.bul._ugx
    static method_2094(arg0: {
        // 831 obf: bootstrap._bep
        field_2258: string;
        // 831 obf: bootstrap._bet
        field_2693: string;
    }): void {
        field_5826[field_5826.length] = arg0;
    }

    // 831 obf: bootstrap.bul._ugz
    static method_2095(arg0: number): void {
        field_5826.splice(arg0, 1);
    }

    // 831 obf: bootstrap.bul._uhb
    static method_2096(): number {
        return field_5826.length;
    }

    // 831 obf: bootstrap.bul._uhd
    static readonly field_2703: number = field_2703;

    // 831 obf: bootstrap.bul._uhf
    static readonly field_2704: number = field_2703;

    // 831 obf: bootstrap.bul._uhh
    static readonly field_2705: number = 200;

    // 831 obf: bootstrap.bul._uhj
    static method_2097(arg0: string): boolean {
        const var1 = StringTools.method_45(arg0, field_5818);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < field_5826.length; var2++) {
            if (method_4694(arg0, field_5826[var2].field_2258)) {
                return true;
            }
            if (method_4694(arg0, field_5826[var2].field_2693)) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bul._uhl
    static method_2098(arg0: number): { field_550: number; field_2696: number; field_2258: { concat: (arg0: unknown) => unknown } } {
        return field_5827[arg0];
    }

    // 831 obf: bootstrap.bul._uhn
    static method_2099(arg0: {
        // 831 obf: bootstrap._ben
        field_550: number;
        // 831 obf: bootstrap._ber
        field_2696: number;
        // 831 obf: bootstrap._bep
        field_2258: { concat: (arg0: unknown) => unknown };
    }): void {
        field_5827[field_5827.length] = arg0;
    }

    // 831 obf: bootstrap.bul._uho
    static method_2100(arg0: number): void {
        field_5827.splice(arg0, 1);
    }

    // 831 obf: bootstrap.bul._uhp
    static method_2101(): number {
        return field_5827.length;
    }

    // 831 obf: bootstrap.bul._uhq
    static readonly field_2706: number = 0;

    // 831 obf: bootstrap.bul._uhr
    static readonly field_2707: number = 1;

    // 831 obf: bootstrap.bul._uht
    static readonly field_2708: number = 2;

    // 831 obf: bootstrap.bul._uhu
    static method_2102(): number {
        return RelationshipManager.#field_5828;
    }

    // 831 obf: bootstrap.bul._uhw
    static method_2103(arg0: number): void {
        RelationshipManager.#field_5828 = arg0;
    }

    // 831 obf: bootstrap.bul._uhx
    static method_2104(): number {
        return RelationshipManager.#field_5829;
    }

    // 831 obf: bootstrap.bul._uhz
    static setPrivateChatFilter(arg0: number): void {
        RelationshipManager.#field_5829 = arg0;
    }

    // 831 obf: bootstrap.bul._uia
    static method_2105(arg0: (() => void) | null): void {
        RelationshipManager.#field_5830 = arg0;
    }

    // 831 obf: bootstrap.bul._uic
    static method_2106(): void {
        if (RelationshipManager.#field_5830 !== null) {
            RelationshipManager.#field_5830();
        }
    }

    // 831 obf: bootstrap.bul._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cmd
        field_2697: { method_2076: () => { getWorldID: () => number } };

        // 831 obf: bootstrap._clb
        method_1810: () => unknown;
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2698: { value: unknown }; field_2699: { value: { id: number } } };
    }): void {
        field_5817 = arg0;
        const selector = field_5817.clientParameters.field_2698.value;
        if (selector === ModeGame.field_385) {
            field_5818 = (StringTools.field_378.field_382 as { field_383: number } & { field_385: number }).field_385;
        } else if (selector === ModeGame.field_383) {
            field_5818 = StringTools.field_378.field_382.field_383;
        } else {
            field_5818 = 0;
        }
    }

    // 831 obf: bootstrap.bul._uie
    static method_2107(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_45(arg0, field_5818);
        const var2 = StringTools.method_45(arg1, field_5818);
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

    // 831 obf: bootstrap.bul._cbr
    // 831 obf: bootstrap.bul.t
    static method_1898(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_5824.length = 0;
            field_5826.length = 0;
        }
    }

    // 831 obf: bootstrap.bul._sg
    // 831 obf: bootstrap.bul.j
    static method_434(): void {
        for (let var1 = 0; var1 < field_5827.length; var1++) {
            if (field_5827[var1].field_550 < Date.now() / 1e3 - 5) {
                if (field_5827[var1].field_2696 > 0) {
                    ChatHistory.method_1874(
                        ChatType.field_1577,
                        0,
                        '',
                        '',
                        '',
                        field_5827[var1].field_2258.concat(LocalisedText.field_2628[field_5817.clientParameters.field_2699.value.id])
                    );
                }
                if (field_5827[var1].field_2696 == 0) {
                    ChatHistory.method_1874(
                        ChatType.field_1577,
                        0,
                        '',
                        '',
                        '',
                        field_5827[var1].field_2258.concat(LocalisedText.field_2629[field_5817.clientParameters.field_2699.value.id])
                    );
                }
                field_5827.splice(var1, 1);
            }
        }
    }

    // 831 obf: bootstrap.bul.a
    static #field_5828 = RelationshipManager.field_2706;

    // 831 obf: bootstrap.bul.k
    static #field_5829 = 0;

    // 831 obf: bootstrap.bul.b
    static #field_5830: (() => void) | null = null;
}

// 831 obf: bootstrap.bul.h
method_4694 = RelationshipManager.method_2107;
