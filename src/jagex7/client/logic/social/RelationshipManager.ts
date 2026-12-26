import { ModeGame } from '../../../constants/ModeGame';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ChatHistory } from '../../chat/ChatHistory';

// 783 obf: bootstrap.bos.d
let method_4950: (arg0?: string, arg1?: string) => boolean;

// 783 obf: bootstrap.bos.m
let field_6252: {
    // 783 obf: bootstrap._ckm
    field_3224: { method_2175: () => { getWorldID: () => number } };

    // 783 obf: bootstrap._cjd
    method_1744: () => unknown;
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2270: { value: unknown }; field_2271: { value: { id: number } } };
};
// 783 obf: bootstrap.bos.f
let field_6253 = -1;

// 783 obf: bootstrap.bos.e
const field_6254: { field_2586: string; field_3775: string }[] = [];

// 783 obf: bootstrap.bos.c
const method_4951 = (
    arg0: {
        // 783 obf: bootstrap.status
        status: number;
        // 783 obf: bootstrap._bec
        field_3776: boolean;
        // 783 obf: bootstrap._bed
        field_3777: boolean;
    },
    arg1: {
        // 783 obf: bootstrap.status
        status: number;
        // 783 obf: bootstrap._bec
        field_3776: boolean;
        // 783 obf: bootstrap._bed
        field_3777: boolean;
    }
): number => {
    if (arg0.status !== field_6252.field_3224.method_2175().getWorldID() && arg1.status === field_6252.field_3224.method_2175().getWorldID()) {
        return 1;
    }
    if (arg0.status === field_6252.field_3224.method_2175().getWorldID() && arg1.status !== field_6252.field_3224.method_2175().getWorldID()) {
        return -1;
    }
    if (arg0.status === 0 && arg1.status !== 0) {
        return 1;
    }
    if (arg0.status !== 0 && arg1.status === 0) {
        return -1;
    }
    if (!arg0.field_3776 && arg1.field_3776) {
        return 1;
    }
    if (arg0.field_3776 && !arg1.field_3776) {
        return -1;
    }
    if (!arg0.field_3777 && arg1.field_3777) {
        return 1;
    }
    if (arg0.field_3777 && !arg1.field_3777) {
        return -1;
    }
    return 0;
};

// 783 obf: bootstrap.bos.h
// 783 obf: bootstrap.bos
export class RelationshipManager {
    // 783 obf: bootstrap.bos.g
    static readonly #field_6255: { field_2586: string; field_3775: string }[] = [];

    // 783 obf: bootstrap.bos.o
    static readonly #field_6256: { field_515: number; field_3778: number; field_2586: { concat: (arg0: unknown) => unknown } }[] = [];

    private constructor() {}

    // 783 obf: bootstrap.bos._sxd
    static method_3705(): number {
        return field_6253;
    }

    // 783 obf: bootstrap.bos._sxf
    static method_3706(arg0: number): { field_2586: string; field_3775: string } {
        return field_6254[arg0];
    }

    // 783 obf: bootstrap.bos._sxg
    static method_3707(arg0: {
        // 783 obf: bootstrap._bdv
        field_2586: string;
        // 783 obf: bootstrap._bdy
        field_3775: string;
    }): void {
        field_6254[field_6254.length] = arg0;
    }

    // 783 obf: bootstrap.bos._sxi
    static method_3708(arg0: number): void {
        field_6254.splice(arg0, 1);
    }

    // 783 obf: bootstrap.bos._sxj
    static method_3709(): number {
        return field_6254.length;
    }

    // 783 obf: bootstrap.bos._sxl
    static readonly field_3779: number = 400;

    // 783 obf: bootstrap.bos._sxm
    static method_3710(): void {
        (field_6254.sort as ((arg0: typeof method_4951) => { field_2586: string; field_3775: string }[]) & typeof field_6254.sort)(
            method_4951
        );
    }

    // 783 obf: bootstrap.bos._sxo
    static method_2494(arg0: string): boolean {
        const var1 = StringTools.method_412(arg0, field_6253);
        if (var1 === undefined) {
            return false;
        }
        if (field_6252.method_1744() === undefined) {
            return false;
        }
        if (method_4950(arg0, (field_6252.method_1744() as { getDisplayName: () => string | undefined }).getDisplayName())) {
            return true;
        }
        for (let var2 = 0; var2 < field_6254.length; var2++) {
            if (method_4950(arg0, field_6254[var2].field_2586)) {
                return true;
            }
            if (method_4950(arg0, field_6254[var2].field_3775)) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bos._sxp
    static method_3711(arg0: number): { field_2586: string; field_3775: string } {
        return RelationshipManager.#field_6255[arg0];
    }

    // 783 obf: bootstrap.bos._sxr
    static method_3712(arg0: {
        // 783 obf: bootstrap._bdv
        field_2586: string;
        // 783 obf: bootstrap._bdy
        field_3775: string;
    }): void {
        RelationshipManager.#field_6255[RelationshipManager.#field_6255.length] = arg0;
    }

    // 783 obf: bootstrap.bos._sxs
    static method_3713(arg0: number): void {
        RelationshipManager.#field_6255.splice(arg0, 1);
    }

    // 783 obf: bootstrap.bos._sxt
    static method_3714(): number {
        return RelationshipManager.#field_6255.length;
    }

    // 783 obf: bootstrap.bos._sxv
    static readonly field_3780: number = 400;

    // 783 obf: bootstrap.bos._sxw
    static method_3715(arg0: string): boolean {
        const var1 = StringTools.method_412(arg0, field_6253);
        if (var1 === null) {
            return false;
        }
        for (let var2 = 0; var2 < RelationshipManager.#field_6255.length; var2++) {
            if (method_4950(arg0, RelationshipManager.#field_6255[var2].field_2586)) {
                return true;
            }
            if (method_4950(arg0, RelationshipManager.#field_6255[var2].field_3775)) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bos._sxy
    static method_3716(arg0: number): { field_515: number; field_3778: number; field_2586: { concat: (arg0: unknown) => unknown } } {
        return RelationshipManager.#field_6256[arg0];
    }

    // 783 obf: bootstrap.bos._sya
    static method_3717(arg0: {
        // 783 obf: bootstrap._bdt
        field_515: number;
        // 783 obf: bootstrap._bdx
        field_3778: number;
        // 783 obf: bootstrap._bdv
        field_2586: { concat: (arg0: unknown) => unknown };
    }): void {
        RelationshipManager.#field_6256[RelationshipManager.#field_6256.length] = arg0;
    }

    // 783 obf: bootstrap.bos._syb
    static method_3718(arg0: number): void {
        RelationshipManager.#field_6256.splice(arg0, 1);
    }

    // 783 obf: bootstrap.bos._syc
    static method_3719(): number {
        return RelationshipManager.#field_6256.length;
    }

    // 783 obf: bootstrap.bos._syd
    static readonly field_3781: number = 0;

    // 783 obf: bootstrap.bos._sye
    static readonly field_3782: number = 1;

    // 783 obf: bootstrap.bos._syf
    static readonly field_3783: number = 2;

    // 783 obf: bootstrap.bos._syg
    static method_3720(): number {
        return RelationshipManager.#field_6258;
    }

    // 783 obf: bootstrap.bos._syi
    static method_3721(arg0: number): void {
        RelationshipManager.#field_6258 = arg0;
    }

    // 783 obf: bootstrap.bos._syk
    static method_3469(): number {
        return RelationshipManager.#field_6259;
    }

    // 783 obf: bootstrap.bos._sym
    static method_3470(arg0: number): void {
        RelationshipManager.#field_6259 = arg0;
    }

    // 783 obf: bootstrap.bos._syo
    static method_3604(): number {
        return RelationshipManager.#field_6260;
    }

    // 783 obf: bootstrap.bos._syp
    static method_3722(arg0: number): void {
        RelationshipManager.#field_6260 = arg0;
    }

    // 783 obf: bootstrap.bos._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckm
        field_3224: { method_2175: () => { getWorldID: () => number } };

        // 783 obf: bootstrap._cjd
        method_1744: () => unknown;
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2270: { value: unknown }; field_2271: { value: { id: number } } };
    }): void {
        field_6252 = arg0;
        const selector = field_6252.clientParameters.field_2270.value;
        if (selector === ModeGame.field_573) {
            field_6253 = (StringTools.field_566.field_570 as { field_571: number } & { field_573: number }).field_573;
        } else if (selector === ModeGame.field_571) {
            field_6253 = StringTools.field_566.field_570.field_571;
        } else {
            field_6253 = 0;
        }
    }

    // 783 obf: bootstrap.bos._syr
    static method_3723(arg0?: string, arg1?: string): boolean {
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        const var1 = StringTools.method_412(arg0, field_6253);
        const var2 = StringTools.method_412(arg1, field_6253);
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

    // 783 obf: bootstrap.bos._cag
    // 783 obf: bootstrap.bos.j
    static method_2501(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: bootstrap.bos._rq
    // 783 obf: bootstrap.bos.a
    static method_698(): void {
        for (let var1 = 0; var1 < RelationshipManager.#field_6256.length; var1++) {
            if (RelationshipManager.#field_6256[var1].field_515 < Date.now() / 1e3 - 5) {
                if (RelationshipManager.#field_6256[var1].field_3778 > 0) {
                    ChatHistory.method_2498(
                        ChatType.field_2895,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6256[var1].field_2586.concat(
                            LocalisedText.field_2001[field_6252.clientParameters.field_2271.value.id]
                        )
                    );
                }
                if (RelationshipManager.#field_6256[var1].field_3778 == 0) {
                    ChatHistory.method_2498(
                        ChatType.field_2895,
                        0,
                        '',
                        '',
                        '',
                        RelationshipManager.#field_6256[var1].field_2586.concat(
                            LocalisedText.field_2002[field_6252.clientParameters.field_2271.value.id]
                        )
                    );
                }
                RelationshipManager.#field_6256.splice(var1, 1);
            }
        }
    }

    // 783 obf: bootstrap.bos.i
    static #field_6258 = RelationshipManager.field_3781;

    // 783 obf: bootstrap.bos.k
    static #field_6259 = 0;

    // 783 obf: bootstrap.bos.n
    static #field_6260 = 0;
}

// 783 obf: bootstrap.bos.d
method_4950 = RelationshipManager.method_3723;
