import { Rect } from '../../math/primitives/Rect';

// 858 obf: bootstrap.bgz.h
// 858 obf: bootstrap.bgz
export class ComponentDrag {
    // 858 obf: bootstrap.bgz.n
    static #field_4021: unknown = null;

    // 858 obf: bootstrap.bgz.k
    static #field_4022: unknown = null;

    // 858 obf: bootstrap.bgz.j
    static #field_4023: {} | null = null;

    // 858 obf: bootstrap.bgz.m
    static #field_4024: unknown = null;

    // 858 obf: bootstrap.bgz.e
    static #field_4025 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 858 obf: bootstrap.bgz._cai
        minPoint: [0, 0],
        // 858 obf: bootstrap.bgz._caj
        maxPoint: [0, 0]
    });

    // 858 obf: bootstrap.bgz.i
    static readonly #field_4026: unknown[] = [];

    // 858 obf: bootstrap.bgz.r
    static readonly #field_4027: number[] = [];

    // 858 obf: bootstrap.bgz.d
    static #field_4028 = 0;

    // 858 obf: bootstrap.bgz.c
    static #field_4029 = false;

    // 858 obf: bootstrap.bgz.q
    static #field_4030 = false;

    // 858 obf: bootstrap.bgz.a
    static #field_4031 = false;

    // 858 obf: bootstrap.bgz.b
    static #field_4032 = false;

    // 858 obf: bootstrap.bgz.o
    static readonly #field_4033: unknown[] = [];

    // 858 obf: bootstrap.bgz.g
    static readonly #field_4034 = {};

    private constructor() {}

    // 858 obf: bootstrap.bgz._dfe
    static method_1606(): unknown {
        return ComponentDrag.#field_4021;
    }

    // 858 obf: bootstrap.bgz._nzf
    static method_1607(): unknown {
        return ComponentDrag.#field_4022;
    }

    // 858 obf: bootstrap.bgz._nzh
    static method_1608(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_4021 = arg0;
        ComponentDrag.#field_4022 = arg1;
    }

    // 858 obf: bootstrap.bgz._nzj
    static getLayer(): {} | null {
        return ComponentDrag.#field_4023;
    }

    // 858 obf: bootstrap.bgz._nzl
    static method_1609(arg0: unknown): void {
        ComponentDrag.#field_4023 = arg0!;
    }

    // 858 obf: bootstrap.bgz._nzn
    static method_1610(): unknown {
        return ComponentDrag.#field_4024;
    }

    // 858 obf: bootstrap.bgz._nzo
    static method_1611(arg0: unknown): void {
        ComponentDrag.#field_4024 = arg0;
    }

    // 858 obf: bootstrap.bgz._nzp
    static getBounds(): Rect {
        return ComponentDrag.#field_4025;
    }

    // 858 obf: bootstrap.bgz._nzq
    static method_1612(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_4025 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 858 obf: bootstrap.bgz._nzs
    static method_1613(): unknown[] {
        return ComponentDrag.#field_4026;
    }

    // 858 obf: bootstrap.bgz._nzu
    static method_1614(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_4026[0] = arg0;
        ComponentDrag.#field_4026[1] = arg1;
    }

    // 858 obf: bootstrap.bgz._nzv
    static method_1615(): number[] {
        return ComponentDrag.#field_4027;
    }

    // 858 obf: bootstrap.bgz._nzx
    static method_1616(arg0: number, arg1: number): void {
        ComponentDrag.#field_4027[0] = arg0;
        ComponentDrag.#field_4027[1] = arg1;
    }

    // 858 obf: bootstrap.bgz._nzz
    static method_1617(): number {
        return ComponentDrag.#field_4028;
    }

    // 858 obf: bootstrap.bgz._oab
    static method_1618(arg0: number): void {
        ComponentDrag.#field_4028 = arg0;
    }

    // 858 obf: bootstrap.bgz._oac
    static method_1619(): void {
        ComponentDrag.#field_4028++;
    }

    // 858 obf: bootstrap.bgz._oae
    static method_1620(): boolean {
        return ComponentDrag.#field_4029;
    }

    // 858 obf: bootstrap.bgz._oag
    static method_1621(arg0: boolean): void {
        ComponentDrag.#field_4029 = arg0;
    }

    // 858 obf: bootstrap.bgz._oai
    static method_1622(): boolean {
        return ComponentDrag.#field_4030;
    }

    // 858 obf: bootstrap.bgz._oaj
    static method_1623(arg0: boolean): void {
        ComponentDrag.#field_4030 = arg0;
    }

    // 858 obf: bootstrap.bgz._oal
    static method_1624(): boolean {
        return ComponentDrag.#field_4031;
    }

    // 858 obf: bootstrap.bgz._oan
    static method_1625(arg0: boolean): void {
        ComponentDrag.#field_4031 = arg0;
    }

    // 858 obf: bootstrap.bgz._oao
    static method_1626(): boolean {
        return ComponentDrag.#field_4032;
    }

    // 858 obf: bootstrap.bgz._oaq
    static method_1627(arg0: boolean): void {
        ComponentDrag.#field_4032 = arg0;
    }

    // 858 obf: bootstrap.bgz._oas
    static method_1628(): unknown[] {
        return ComponentDrag.#field_4033;
    }

    // 858 obf: bootstrap.bgz._oat
    static method_1629(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_4033[0] = arg0;
        ComponentDrag.#field_4033[1] = arg1;
    }

    // 858 obf: bootstrap.bgz._oau
    static method_1630(): boolean {
        return ComponentDrag.#field_4023 === ComponentDrag.#field_4034;
    }

    // 858 obf: bootstrap.bgz._oav
    static method_1631(): unknown {
        return ComponentDrag.#field_4034;
    }

    // 858 obf: bootstrap.bgz._oaw
    static method_1632(): void {
        ComponentDrag.#field_4023 = ComponentDrag.#field_4034;
    }
}
