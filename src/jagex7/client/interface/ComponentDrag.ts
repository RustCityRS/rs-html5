import { Rect } from '../../math/primitives/Rect';

// 789 obf: bootstrap.gg.h
// 789 obf: bootstrap.gg
export class ComponentDrag {
    // 789 obf: bootstrap.gg.q
    static #field_5890: unknown = null;

    // 789 obf: bootstrap.gg.o
    static #field_5891: unknown = null;

    // 789 obf: bootstrap.gg.f
    static #field_5892: {} | null = null;

    // 789 obf: bootstrap.gg.j
    static #field_5893: unknown = null;

    // 789 obf: bootstrap.gg.d
    static #field_5894 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 789 obf: bootstrap.gg._bzn
        minPoint: [0, 0],
        // 789 obf: bootstrap.gg._bzp
        maxPoint: [0, 0]
    });

    // 789 obf: bootstrap.gg.i
    static readonly #field_5895: unknown[] = [];

    // 789 obf: bootstrap.gg.n
    static readonly #field_5896: number[] = [];

    // 789 obf: bootstrap.gg.e
    static #field_5897 = 0;

    // 789 obf: bootstrap.gg.c
    static #field_5898 = false;

    // 789 obf: bootstrap.gg.m
    static #field_5899 = false;

    // 789 obf: bootstrap.gg.a
    static #field_5900 = false;

    // 789 obf: bootstrap.gg.b
    static #field_5901 = false;

    // 789 obf: bootstrap.gg.k
    static readonly #field_5902: unknown[] = [];

    // 789 obf: bootstrap.gg.g
    static readonly #field_5903 = {};

    private constructor() {}

    // 789 obf: bootstrap.gg._dgh
    static method_2902(): unknown {
        return ComponentDrag.#field_5890;
    }

    // 789 obf: bootstrap.gg._nmu
    static method_2903(): unknown {
        return ComponentDrag.#field_5891;
    }

    // 789 obf: bootstrap.gg._nmw
    static method_2904(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5890 = arg0;
        ComponentDrag.#field_5891 = arg1;
    }

    // 789 obf: bootstrap.gg._nmx
    static getLayer(): {} | null {
        return ComponentDrag.#field_5892;
    }

    // 789 obf: bootstrap.gg._nmz
    static method_2905(arg0: unknown): void {
        ComponentDrag.#field_5892 = arg0!;
    }

    // 789 obf: bootstrap.gg._nna
    static method_2906(): unknown {
        return ComponentDrag.#field_5893;
    }

    // 789 obf: bootstrap.gg._nnc
    static method_2907(arg0: unknown): void {
        ComponentDrag.#field_5893 = arg0;
    }

    // 789 obf: bootstrap.gg._nnd
    static getBounds(): Rect {
        return ComponentDrag.#field_5894;
    }

    // 789 obf: bootstrap.gg._nne
    static method_2908(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5894 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 789 obf: bootstrap.gg._nng
    static method_2909(): unknown[] {
        return ComponentDrag.#field_5895;
    }

    // 789 obf: bootstrap.gg._nnh
    static method_2910(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5895[0] = arg0;
        ComponentDrag.#field_5895[1] = arg1;
    }

    // 789 obf: bootstrap.gg._nnj
    static method_2911(): number[] {
        return ComponentDrag.#field_5896;
    }

    // 789 obf: bootstrap.gg._nnk
    static method_2912(arg0: number, arg1: number): void {
        ComponentDrag.#field_5896[0] = arg0;
        ComponentDrag.#field_5896[1] = arg1;
    }

    // 789 obf: bootstrap.gg._nnm
    static method_2913(): number {
        return ComponentDrag.#field_5897;
    }

    // 789 obf: bootstrap.gg._nnp
    static method_2914(arg0: number): void {
        ComponentDrag.#field_5897 = arg0;
    }

    // 789 obf: bootstrap.gg._nnq
    static method_2915(): void {
        ComponentDrag.#field_5897++;
    }

    // 789 obf: bootstrap.gg._nns
    static method_2916(): boolean {
        return ComponentDrag.#field_5898;
    }

    // 789 obf: bootstrap.gg._nnu
    static method_2917(arg0: boolean): void {
        ComponentDrag.#field_5898 = arg0;
    }

    // 789 obf: bootstrap.gg._nnv
    static method_2918(): boolean {
        return ComponentDrag.#field_5899;
    }

    // 789 obf: bootstrap.gg._nnw
    static method_2919(arg0: boolean): void {
        ComponentDrag.#field_5899 = arg0;
    }

    // 789 obf: bootstrap.gg._nny
    static method_2920(): boolean {
        return ComponentDrag.#field_5900;
    }

    // 789 obf: bootstrap.gg._noa
    static method_2921(arg0: boolean): void {
        ComponentDrag.#field_5900 = arg0;
    }

    // 789 obf: bootstrap.gg._nob
    static method_2922(): boolean {
        return ComponentDrag.#field_5901;
    }

    // 789 obf: bootstrap.gg._nod
    static method_2923(arg0: boolean): void {
        ComponentDrag.#field_5901 = arg0;
    }

    // 789 obf: bootstrap.gg._nof
    static method_2924(): unknown[] {
        return ComponentDrag.#field_5902;
    }

    // 789 obf: bootstrap.gg._nog
    static method_2925(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5902[0] = arg0;
        ComponentDrag.#field_5902[1] = arg1;
    }

    // 789 obf: bootstrap.gg._noh
    static method_2926(): boolean {
        return ComponentDrag.#field_5892 === ComponentDrag.#field_5903;
    }

    // 789 obf: bootstrap.gg._noi
    static method_2927(): unknown {
        return ComponentDrag.#field_5903;
    }

    // 789 obf: bootstrap.gg._noj
    static method_2928(): void {
        ComponentDrag.#field_5892 = ComponentDrag.#field_5903;
    }
}
