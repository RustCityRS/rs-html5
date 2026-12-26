import { Rect } from '../../math/primitives/Rect';

// 831 obf: bootstrap.ju.k
// 831 obf: bootstrap.ju
export class ComponentDrag {
    // 831 obf: bootstrap.ju.d
    static #field_5559: unknown = null;

    // 831 obf: bootstrap.ju.c
    static #field_5560: unknown = null;

    // 831 obf: bootstrap.ju.b
    static #field_5561: {} | null = null;

    // 831 obf: bootstrap.ju.n
    static #field_5562: unknown = null;

    // 831 obf: bootstrap.ju.i
    static #field_5563 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 831 obf: bootstrap.ju._caf
        minPoint: [0, 0],
        // 831 obf: bootstrap.ju._cag
        maxPoint: [0, 0]
    });

    // 831 obf: bootstrap.ju.m
    static readonly #field_5564: unknown[] = [];

    // 831 obf: bootstrap.ju.r
    static readonly #field_5565: number[] = [];

    // 831 obf: bootstrap.ju.h
    static #field_5566 = 0;

    // 831 obf: bootstrap.ju.g
    static #field_5567 = false;

    // 831 obf: bootstrap.ju.q
    static #field_5568 = false;

    // 831 obf: bootstrap.ju.a
    static #field_5569 = false;

    // 831 obf: bootstrap.ju.e
    static #field_5570 = false;

    // 831 obf: bootstrap.ju.o
    static readonly #field_5571: unknown[] = [];

    // 831 obf: bootstrap.ju.j
    static readonly #field_5572 = {};

    private constructor() {}

    // 831 obf: bootstrap.ju._dhi
    static method_1917(): unknown {
        return ComponentDrag.#field_5559;
    }

    // 831 obf: bootstrap.ju._oad
    static method_1918(): unknown {
        return ComponentDrag.#field_5560;
    }

    // 831 obf: bootstrap.ju._oae
    static method_1919(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5559 = arg0;
        ComponentDrag.#field_5560 = arg1;
    }

    // 831 obf: bootstrap.ju._oag
    static getLayer(): {} | null {
        return ComponentDrag.#field_5561;
    }

    // 831 obf: bootstrap.ju._oai
    static method_1920(arg0: unknown): void {
        ComponentDrag.#field_5561 = arg0!;
    }

    // 831 obf: bootstrap.ju._oaj
    static method_1921(): unknown {
        return ComponentDrag.#field_5562;
    }

    // 831 obf: bootstrap.ju._oal
    static method_1922(arg0: unknown): void {
        ComponentDrag.#field_5562 = arg0;
    }

    // 831 obf: bootstrap.ju._oam
    static getBounds(): Rect {
        return ComponentDrag.#field_5563;
    }

    // 831 obf: bootstrap.ju._oan
    static method_1923(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5563 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 831 obf: bootstrap.ju._oap
    static method_1924(): unknown[] {
        return ComponentDrag.#field_5564;
    }

    // 831 obf: bootstrap.ju._oar
    static method_1925(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5564[0] = arg0;
        ComponentDrag.#field_5564[1] = arg1;
    }

    // 831 obf: bootstrap.ju._oas
    static method_1926(): number[] {
        return ComponentDrag.#field_5565;
    }

    // 831 obf: bootstrap.ju._oat
    static method_1927(arg0: number, arg1: number): void {
        ComponentDrag.#field_5565[0] = arg0;
        ComponentDrag.#field_5565[1] = arg1;
    }

    // 831 obf: bootstrap.ju._oav
    static method_1928(): number {
        return ComponentDrag.#field_5566;
    }

    // 831 obf: bootstrap.ju._oaw
    static method_1929(arg0: number): void {
        ComponentDrag.#field_5566 = arg0;
    }

    // 831 obf: bootstrap.ju._oay
    static method_1930(): void {
        ComponentDrag.#field_5566++;
    }

    // 831 obf: bootstrap.ju._oaz
    static method_1931(): boolean {
        return ComponentDrag.#field_5567;
    }

    // 831 obf: bootstrap.ju._obc
    static method_1932(arg0: boolean): void {
        ComponentDrag.#field_5567 = arg0;
    }

    // 831 obf: bootstrap.ju._obe
    static method_1933(): boolean {
        return ComponentDrag.#field_5568;
    }

    // 831 obf: bootstrap.ju._obf
    static method_1934(arg0: boolean): void {
        ComponentDrag.#field_5568 = arg0;
    }

    // 831 obf: bootstrap.ju._obh
    static method_1935(): boolean {
        return ComponentDrag.#field_5569;
    }

    // 831 obf: bootstrap.ju._obl
    static method_1936(arg0: boolean): void {
        ComponentDrag.#field_5569 = arg0;
    }

    // 831 obf: bootstrap.ju._obn
    static method_1937(): boolean {
        return ComponentDrag.#field_5570;
    }

    // 831 obf: bootstrap.ju._obo
    static method_1938(arg0: boolean): void {
        ComponentDrag.#field_5570 = arg0;
    }

    // 831 obf: bootstrap.ju._obq
    static method_1939(): unknown[] {
        return ComponentDrag.#field_5571;
    }

    // 831 obf: bootstrap.ju._obr
    static method_1940(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5571[0] = arg0;
        ComponentDrag.#field_5571[1] = arg1;
    }

    // 831 obf: bootstrap.ju._obt
    static method_1941(): boolean {
        return ComponentDrag.#field_5561 === ComponentDrag.#field_5572;
    }

    // 831 obf: bootstrap.ju._obv
    static method_1942(): unknown {
        return ComponentDrag.#field_5572;
    }

    // 831 obf: bootstrap.ju._obw
    static method_1943(): void {
        ComponentDrag.#field_5561 = ComponentDrag.#field_5572;
    }
}
