import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';

// 858 obf: bootstrap.cap.j
let method_3500: (arg0?: string, arg1?: string) => boolean;

// 858 obf: bootstrap.cap.r
let field_4051: {
    // 858 obf: bootstrap._cmp
    worldSwitcher: { method_1645: () => { getWorldID: () => number } };

    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap.clientParameters
    clientParameters: { MODE_GAME: { value: unknown }; LANG: { value: { id: number } } };
};
// 858 obf: bootstrap.cap.m
let field_4052 = -1;

// 858 obf: bootstrap.cap.u
let field_4053: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.cap.v
let field_4054: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.cap.d
let field_4055: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.cap.e
let field_4056: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.cap.o
let field_4057: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.cap.c
const field_4058: { field_1587: string; field_1588: string }[] = [];

// 858 obf: bootstrap.cap.h
const method_3501 = (
    arg0: {
        // 858 obf: bootstrap.status
        status: number;
        // 858 obf: bootstrap._beq
        field_1589: boolean;
        // 858 obf: bootstrap._ber
        field_1590: boolean;
    },
    arg1: {
        // 858 obf: bootstrap.status
        status: number;
        // 858 obf: bootstrap._beq
        field_1589: boolean;
        // 858 obf: bootstrap._ber
        field_1590: boolean;
    }
): number => {
    if (arg0.status !== field_4051.worldSwitcher.method_1645().getWorldID() && arg1.status === field_4051.worldSwitcher.method_1645().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_4051.worldSwitcher.method_1645().getWorldID() && arg1.status !== field_4051.worldSwitcher.method_1645().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_1589 && arg1.field_1589) {
        return 1;
    }
    if (arg0.field_1589 && !arg1.field_1589) {
        return -1;
    }
    if (!arg0.field_1590 && arg1.field_1590) {
        return 1;
    }
    if (arg0.field_1590 && !arg1.field_1590) {
        return -1;
    }
    return 0;
};

// 858 obf: bootstrap.cap.k
const field_4060: { field_1587: string; field_1588: string }[] = [];

// 858 obf: bootstrap.cap.g
const field_4061: { field_914: number; field_1591: number; field_1587: { concat: (arg0: unknown) => unknown } }[] = [];

// 858 obf: bootstrap.cap._uib
const field_1592 = 400;

// 858 obf: bootstrap.cap._uio
const field_1595 = 400;

// 858 obf: bootstrap.cap.n
// 858 obf: bootstrap.cap
export class RelationshipManager {
    private constructor() {}

    // 858 obf: bootstrap.cap._uhc
    static method_1646(): number {
        return field_4052;
    }

    // 858 obf: bootstrap.cap._uhd
    static method_1647(arg0: ((arg0: unknown) => void) | null): void {
        field_4053 = arg0;
    }

    // 858 obf: bootstrap.cap._uhf
    static method_1648(arg0: unknown): void {
        if (field_4053 !== null) {
            field_4053(arg0);
        }
    }

    // 858 obf: bootstrap.cap._uhh
    static method_1649(arg0: ((arg0: unknown) => void) | null): void {
        field_4054 = arg0;
    }

    // 858 obf: bootstrap.cap._uhi
    static method_1650(arg0: unknown): void {
        if (field_4054 !== null) {
            field_4054(arg0);
        }
    }

    // 858 obf: bootstrap.cap._uhk
    static method_1651(arg0: ((arg0: unknown) => void) | null): void {
        field_4055 = arg0;
    }

    // 858 obf: bootstrap.cap._uhl
    static method_1652(arg0: unknown): void {
        if (field_4055 !== null) {
            field_4055(arg0);
        }
    }

    // 858 obf: bootstrap.cap._uhn
    static method_1653(arg0: ((arg0: unknown) => void) | null): void {
        field_4056 = arg0;
    }

    // 858 obf: bootstrap.cap._uhp
    static method_1654(arg0: unknown): void {
        if (field_4056 !== null) {
            field_4056(arg0);
        }
    }

    // 858 obf: bootstrap.cap._uhr
    static method_1655(arg0: ((arg0: unknown) => void) | null): void {
        field_4057 = arg0;
    }

    // 858 obf: bootstrap.cap._uhs
    static method_1656(arg0: unknown): void {
        if (field_4057 !== null) {
            field_4057(arg0);
        }
    }

    // 858 obf: bootstrap.cap._uht
    static method_1657(arg0: number): { field_1587: string; field_1588: string } {
        return field_4058[arg0];
    }

    // 858 obf: bootstrap.cap._uhv
    static method_1658(arg0: {
        // 858 obf: bootstrap._bef
        field_1587: string;
        // 858 obf: bootstrap._bej
        field_1588: string;
    }): void {
        field_4058[field_4058.length] = arg0;
    }

    // 858 obf: bootstrap.cap._uhx
    static method_1659(arg0: number): void {
        field_4058.splice(arg0, 1);
    }

    // 858 obf: bootstrap.cap._uhz
    static method_1660(): number {
        return field_4058.length;
    }

    // 858 obf: bootstrap.cap._uib
    static readonly field_1592: number = field_1592;

    // 858 obf: bootstrap.cap._uic
    static readonly field_1593: number = field_1592;

    // 858 obf: bootstrap.cap._uie
    static readonly field_1594: number = 200;

    // 858 obf: bootstrap.cap._uig
    static method_1661(): void {
        (field_4058.sort as ((arg0: typeof method_3501) => { field_1587: string; field_1588: string }[]) & typeof field_4058.sort)(
            method_3501
        );
    }

    // 858 obf: bootstrap.cap._uii
    static method_1662(arg0: string): boolean {
        const var1 = StringTools.toBaseDisplayName(arg0, field_4052);
        if (var1 === undefined) {
            return false;
        }
        if (field_4051.getUserDetails() === undefined) {
            return false;
        }
        if (method_3500(arg0, (field_4051.getUserDetails() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_4058.length; var2++) {
            if (method_3500(arg0, field_4058[var2].field_1587)) {
                return true;
            }
            if (method_3500(arg0, field_4058[var2].field_1588)) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.cap._uij
    static method_1663(arg0: number): { field_1587: string; field_1588: string } {
        return field_4060[arg0];
    }

    // 858 obf: bootstrap.cap._uik
    static method_1664(arg0: {
        // 858 obf: bootstrap._bef
        field_1587: string;
        // 858 obf: bootstrap._bej
        field_1588: string;
    }): void {
        field_4060[field_4060.length] = arg0;
    }

    // 858 obf: bootstrap.cap._uim
    static method_1665(arg0: number): void {
        field_4060.splice(arg0, 1);
    }

    // 858 obf: bootstrap.cap._uin
    static method_1666(): number {
        return field_4060.length;
    }

    // 858 obf: bootstrap.cap._uio
    static readonly field_1595: number = field_1595;

    // 858 obf: bootstrap.cap._uiq
    static readonly field_1596: number = field_1595;

    // 858 obf: bootstrap.cap._uis
    static readonly field_1597: number = 200;

    // 858 obf: bootstrap.cap._uit
    static method_1667(arg0: string): boolean {
        const var1 = StringTools.toBaseDisplayName(arg0, field_4052);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < field_4060.length; var2++) {
            if (method_3500(arg0, field_4060[var2].field_1587)) {
                return true;
            }
            if (method_3500(arg0, field_4060[var2].field_1588)) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.cap._uiu
    static method_1668(arg0: number): { field_914: number; field_1591: number; field_1587: { concat: (arg0: unknown) => unknown } } {
        return field_4061[arg0];
    }

    // 858 obf: bootstrap.cap._uiw
    static method_1669(arg0: {
        // 858 obf: bootstrap._bee
        field_914: number;
        // 858 obf: bootstrap._beh
        field_1591: number;
        // 858 obf: bootstrap._bef
        field_1587: { concat: (arg0: unknown) => unknown };
    }): void {
        field_4061[field_4061.length] = arg0;
    }

    // 858 obf: bootstrap.cap._uiy
    static method_1670(arg0: number): void {
        field_4061.splice(arg0, 1);
    }

    // 858 obf: bootstrap.cap._uja
    static method_1671(): number {
        return field_4061.length;
    }

    // 858 obf: bootstrap.cap._ujc
    static readonly field_1598: number = 0;

    // 858 obf: bootstrap.cap._uje
    static readonly field_1599: number = 1;

    // 858 obf: bootstrap.cap._ujf
    static readonly field_1600: number = 2;

    // 858 obf: bootstrap.cap._ujh
    static method_1672(): number {
        return RelationshipManager.#field_4062;
    }

    // 858 obf: bootstrap.cap._ujj
    static method_1673(arg0: number): void {
        RelationshipManager.#field_4062 = arg0;
    }

    // 858 obf: bootstrap.cap._ujk
    static method_1674(): number {
        return RelationshipManager.#field_4063;
    }

    // 858 obf: bootstrap.cap._ujl
    static setPrivateChatFilter(arg0: number): void {
        RelationshipManager.#field_4063 = arg0;
    }

    // 858 obf: bootstrap.cap._ujm
    static method_1675(arg0: (() => void) | null): void {
        RelationshipManager.#field_4064 = arg0;
    }

    // 858 obf: bootstrap.cap._ujn
    static method_1676(): void {
        if (RelationshipManager.#field_4064 !== null) {
            RelationshipManager.#field_4064();
        }
    }

    // 858 obf: bootstrap.cap._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cmp
        worldSwitcher: { method_1645: () => { getWorldID: () => number } };

        // 858 obf: bootstrap._cll
        getUserDetails: () => unknown;
        // 858 obf: bootstrap.clientParameters
        clientParameters: { MODE_GAME: { value: unknown }; LANG: { value: { id: number } } };
    }): void {
        field_4051 = arg0;
        const selector = field_4051.clientParameters.MODE_GAME.value;
        if (selector === ModeGame.RUNESCAPE) {
            field_4052 = (StringTools.Namespacing.Namespace as { TRANSFORMERS: number } & { RUNESCAPE: number }).RUNESCAPE;
        } else if (selector === ModeGame.TRANSFORMERS) {
            field_4052 = StringTools.Namespacing.Namespace.TRANSFORMERS;
        } else {
            field_4052 = 0;
        }
    }

    // 858 obf: bootstrap.cap._ujp
    static method_1677(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.toBaseDisplayName(arg0, field_4052);
        const var2 = StringTools.toBaseDisplayName(arg1, field_4052);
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

    // 858 obf: bootstrap.cap._cbq
    // 858 obf: bootstrap.cap.t
    static changeMainState(arg0: number, arg1?: unknown): void {
        if (arg0 === ClientState.LOGINSCREEN) {
            field_4058.length = 0;
            field_4060.length = 0;
        }
    }

    // 858 obf: bootstrap.cap._rv
    // 858 obf: bootstrap.cap.s
    static mainLogic(): void {
        for (let var1 = 0; var1 < field_4061.length; var1++) {
            if (field_4061[var1].field_914 < Date.now() / 1e3 - 5) {
                if (field_4061[var1].field_1591 > 0) {
                    ChatHistory.addChat(
                        ChatType.LOGINLOGOUTNOTIFICATION,
                        0,
                        '',
                        '',
                        '',
                        field_4061[var1].field_1587.concat(LocalisedText._LOGGED_IN[field_4051.clientParameters.LANG.value.id])
                    );
                }
                if (field_4061[var1].field_1591 == 0) {
                    ChatHistory.addChat(
                        ChatType.LOGINLOGOUTNOTIFICATION,
                        0,
                        '',
                        '',
                        '',
                        field_4061[var1].field_1587.concat(LocalisedText._LOGGED_OUT[field_4051.clientParameters.LANG.value.id])
                    );
                }
                field_4061.splice(var1, 1);
            }
        }
    }

    // 858 obf: bootstrap.cap.a
    static #field_4062 = RelationshipManager.field_1598;

    // 858 obf: bootstrap.cap.i
    static #field_4063 = 0;

    // 858 obf: bootstrap.cap.b
    static #field_4064: (() => void) | null = null;
}

// 858 obf: bootstrap.cap.j
method_3500 = RelationshipManager.method_1677;
