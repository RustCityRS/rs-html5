import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 822 obf: bootstrap.bka.t
let method_4839: (arg0?: string, arg1?: string) => boolean;

// 822 obf: bootstrap.bka.k
let field_6101: {
    // 822 obf: bootstrap._clf
    field_3415: { method_2090: () => { getWorldID: () => number } };

    // 822 obf: bootstrap._cke
    method_1809: () => unknown;
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2563: { value: unknown }; field_2564: { value: { id: number } } };
};
// 822 obf: bootstrap.bka.n
let field_6102 = -1;

// 822 obf: bootstrap.bka.u
let field_6103: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bka.v
let field_6104: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bka.d
let field_6105: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bka.e
let field_6106: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bka.q
let field_6107: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bka.c
const field_6108: { field_1656: string; field_3097: string }[] = [];

// 822 obf: bootstrap.bka.h
const method_4840 = (
    arg0: {
        // 822 obf: bootstrap.status
        status: number;
        // 822 obf: bootstrap._bem
        field_3455: boolean;
        // 822 obf: bootstrap._beo
        field_3456: boolean;
    },
    arg1: {
        // 822 obf: bootstrap.status
        status: number;
        // 822 obf: bootstrap._bem
        field_3455: boolean;
        // 822 obf: bootstrap._beo
        field_3456: boolean;
    }
): number => {
    if (arg0.status !== field_6101.field_3415.method_2090().getWorldID() && arg1.status === field_6101.field_3415.method_2090().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_6101.field_3415.method_2090().getWorldID() && arg1.status !== field_6101.field_3415.method_2090().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_3455 && arg1.field_3455) {
        return 1;
    }
    if (arg0.field_3455 && !arg1.field_3455) {
        return -1;
    }
    if (!arg0.field_3456 && arg1.field_3456) {
        return 1;
    }
    if (arg0.field_3456 && !arg1.field_3456) {
        return -1;
    }
    return 0;
};

// 822 obf: bootstrap.bka.m
const field_6110: { field_1656: string; field_3097: string }[] = [];

// 822 obf: bootstrap.bka.g
const field_6111: { field_1004: number; field_3457: number; field_1656: { concat: (arg0: unknown) => unknown } }[] = [];

// 822 obf: bootstrap.bka._tvy
const field_3458 = 400;

// 822 obf: bootstrap.bka._twl
const field_3099 = 400;

// 822 obf: bootstrap.bka.o
// 822 obf: bootstrap.bka
export class RelationshipManager {
    private constructor() {}

    // 822 obf: bootstrap.bka._tvc
    static method_2651(): number {
        return field_6102;
    }

    // 822 obf: bootstrap.bka._tvd
    static method_3220(arg0: ((arg0: unknown) => void) | null): void {
        field_6103 = arg0;
    }

    // 822 obf: bootstrap.bka._tve
    static method_3221(arg0: unknown): void {
        if (field_6103 !== null) {
            field_6103(arg0);
        }
    }

    // 822 obf: bootstrap.bka._tvg
    static method_3222(arg0: ((arg0: unknown) => void) | null): void {
        field_6104 = arg0;
    }

    // 822 obf: bootstrap.bka._tvi
    static method_3223(arg0: unknown): void {
        if (field_6104 !== null) {
            field_6104(arg0);
        }
    }

    // 822 obf: bootstrap.bka._tvk
    static method_3224(arg0: ((arg0: unknown) => void) | null): void {
        field_6105 = arg0;
    }

    // 822 obf: bootstrap.bka._tvl
    static method_2656(arg0: unknown): void {
        if (field_6105 !== null) {
            field_6105(arg0);
        }
    }

    // 822 obf: bootstrap.bka._tvm
    static method_3225(arg0: ((arg0: unknown) => void) | null): void {
        field_6106 = arg0;
    }

    // 822 obf: bootstrap.bka._tvo
    static method_2657(arg0: unknown): void {
        if (field_6106 !== null) {
            field_6106(arg0);
        }
    }

    // 822 obf: bootstrap.bka._tvp
    static method_3226(arg0: ((arg0: unknown) => void) | null): void {
        field_6107 = arg0;
    }

    // 822 obf: bootstrap.bka._tvq
    static method_3227(arg0: unknown): void {
        if (field_6107 !== null) {
            field_6107(arg0);
        }
    }

    // 822 obf: bootstrap.bka._tvr
    static method_3228(arg0: number): { field_1656: string; field_3097: string } {
        return field_6108[arg0];
    }

    // 822 obf: bootstrap.bka._tvt
    static method_3229(arg0: {
        // 822 obf: bootstrap._beb
        field_1656: string;
        // 822 obf: bootstrap._bef
        field_3097: string;
    }): void {
        field_6108[field_6108.length] = arg0;
    }

    // 822 obf: bootstrap.bka._tvv
    static method_3230(arg0: number): void {
        field_6108.splice(arg0, 1);
    }

    // 822 obf: bootstrap.bka._tvw
    static method_3231(): number {
        return field_6108.length;
    }

    // 822 obf: bootstrap.bka._tvy
    static readonly field_3458: number = field_3458;

    // 822 obf: bootstrap.bka._twa
    static readonly field_3459: number = field_3458;

    // 822 obf: bootstrap.bka._twb
    static readonly field_3460: number = 200;

    // 822 obf: bootstrap.bka._twc
    static method_3232(): void {
        (field_6108.sort as ((arg0: typeof method_4840) => { field_1656: string; field_3097: string }[]) & typeof field_6108.sort)(
            method_4840
        );
    }

    // 822 obf: bootstrap.bka._twe
    static method_1854(arg0: string): boolean {
        const var1 = StringTools.method_1429(arg0, field_6102);
        if (var1 === undefined) {
            return false;
        }
        if (field_6101.method_1809() === undefined) {
            return false;
        }
        if (method_4839(arg0, (field_6101.method_1809() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_6108.length; var2++) {
            if (method_4839(arg0, field_6108[var2].field_1656)) {
                return true;
            }
            if (method_4839(arg0, field_6108[var2].field_3097)) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bka._twg
    static method_2650(arg0: number): { field_1656: string; field_3097: string } {
        return field_6110[arg0];
    }

    // 822 obf: bootstrap.bka._twh
    static method_3233(arg0: {
        // 822 obf: bootstrap._beb
        field_1656: string;
        // 822 obf: bootstrap._bef
        field_3097: string;
    }): void {
        field_6110[field_6110.length] = arg0;
    }

    // 822 obf: bootstrap.bka._twi
    static method_2654(arg0: number): void {
        field_6110.splice(arg0, 1);
    }

    // 822 obf: bootstrap.bka._twj
    static method_2649(): number {
        return field_6110.length;
    }

    // 822 obf: bootstrap.bka._twl
    static readonly field_3099: number = field_3099;

    // 822 obf: bootstrap.bka._twm
    static readonly field_3461: number = field_3099;

    // 822 obf: bootstrap.bka._two
    static readonly field_3462: number = 200;

    // 822 obf: bootstrap.bka._twq
    static method_2653(arg0: string): boolean {
        const var1 = StringTools.method_1429(arg0, field_6102);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < field_6110.length; var2++) {
            if (method_4839(arg0, field_6110[var2].field_1656)) {
                return true;
            }
            if (method_4839(arg0, field_6110[var2].field_3097)) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bka._tws
    static method_3234(arg0: number): { field_1004: number; field_3457: number; field_1656: { concat: (arg0: unknown) => unknown } } {
        return field_6111[arg0];
    }

    // 822 obf: bootstrap.bka._twt
    static method_3235(arg0: {
        // 822 obf: bootstrap._bea
        field_1004: number;
        // 822 obf: bootstrap._bed
        field_3457: number;
        // 822 obf: bootstrap._beb
        field_1656: { concat: (arg0: unknown) => unknown };
    }): void {
        field_6111[field_6111.length] = arg0;
    }

    // 822 obf: bootstrap.bka._twu
    static method_3236(arg0: number): void {
        field_6111.splice(arg0, 1);
    }

    // 822 obf: bootstrap.bka._tww
    static method_3237(): number {
        return field_6111.length;
    }

    // 822 obf: bootstrap.bka._twx
    static readonly field_3100: number = 0;

    // 822 obf: bootstrap.bka._twy
    static readonly field_3101: number = 1;

    // 822 obf: bootstrap.bka._txa
    static readonly field_3096: number = 2;

    // 822 obf: bootstrap.bka._txb
    static method_2648(): number {
        return RelationshipManager.#field_6112;
    }

    // 822 obf: bootstrap.bka._txc
    static method_3238(arg0: number): void {
        RelationshipManager.#field_6112 = arg0;
    }

    // 822 obf: bootstrap.bka._txe
    static method_3239(): number {
        return RelationshipManager.#field_6113;
    }

    // 822 obf: bootstrap.bka._txf
    static method_3240(arg0: number): void {
        RelationshipManager.#field_6113 = arg0;
    }

    // 822 obf: bootstrap.bka._grb
    static method_2740(arg0: (() => void) | null): void {
        RelationshipManager.#field_6114 = arg0;
    }

    // 822 obf: bootstrap.bka._txh
    static method_3241(): number {
        return RelationshipManager.#field_6115;
    }

    // 822 obf: bootstrap.bka._txi
    static method_2655(arg0: number): void {
        RelationshipManager.#field_6115 = arg0;
        if (RelationshipManager.#field_6114 !== null) {
            RelationshipManager.#field_6114();
        }
    }

    // 822 obf: bootstrap.bka._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clf
        field_3415: { method_2090: () => { getWorldID: () => number } };

        // 822 obf: bootstrap._cke
        method_1809: () => unknown;
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2563: { value: unknown }; field_2564: { value: { id: number } } };
    }): void {
        field_6101 = arg0;
        const selector = field_6101.clientParameters.field_2563.value;
        if (selector === ModeGame.field_1394) {
            field_6102 = (StringTools.field_1387.field_1391 as { field_1392: number } & { field_1394: number }).field_1394;
        } else if (selector === ModeGame.field_1392) {
            field_6102 = StringTools.field_1387.field_1391.field_1392;
        } else {
            field_6102 = 0;
        }
    }

    // 822 obf: bootstrap.bka._txk
    static method_2652(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_1429(arg0, field_6102);
        const var2 = StringTools.method_1429(arg1, field_6102);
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

    // 822 obf: bootstrap.bka._car
    // 822 obf: bootstrap.bka.i
    static method_2255(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_6108.length = 0;
            field_6110.length = 0;
        }
    }

    // 822 obf: bootstrap.bka._rt
    // 822 obf: bootstrap.bka.s
    static method_196(): void {
        for (let var1 = 0; var1 < field_6111.length; var1++) {
            if (field_6111[var1].field_1004 < Date.now() / 1e3 - 5) {
                if (field_6111[var1].field_3457 > 0) {
                    ChatHistory.method_1861(
                        ChatType.field_1763,
                        0,
                        '',
                        '',
                        '',
                        field_6111[var1].field_1656.concat(LocalisedText.field_2485[field_6101.clientParameters.field_2564.value.id])
                    );
                }
                if (field_6111[var1].field_3457 == 0) {
                    ChatHistory.method_1861(
                        ChatType.field_1763,
                        0,
                        '',
                        '',
                        '',
                        field_6111[var1].field_1656.concat(LocalisedText.field_2486[field_6101.clientParameters.field_2564.value.id])
                    );
                }
                field_6111.splice(var1, 1);
            }
        }
    }

    // 822 obf: bootstrap.bka.a
    static #field_6112 = RelationshipManager.field_3100;

    // 822 obf: bootstrap.bka.j
    static #field_6113 = 0;

    // 822 obf: bootstrap.bka.x
    static #field_6114: (() => void) | null = null;

    // 822 obf: bootstrap.bka.b
    static #field_6115 = 0;
}

// 822 obf: bootstrap.bka.t
method_4839 = RelationshipManager.method_2652;
