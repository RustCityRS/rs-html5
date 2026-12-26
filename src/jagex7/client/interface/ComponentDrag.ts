import { Rect } from '../../math/primitives/Rect';

// 854 obf: bootstrap.ns.h
// 854 obf: bootstrap.ns
export class ComponentDrag {
    // 854 obf: bootstrap.ns.k
    static #field_5944: unknown = null;

    // 854 obf: bootstrap.ns.j
    static #field_5945: unknown = null;

    // 854 obf: bootstrap.ns.e
    static #field_5946: {} | null = null;

    // 854 obf: bootstrap.ns.m
    static #field_5947: unknown = null;

    // 854 obf: bootstrap.ns.r
    static #field_5948 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 854 obf: bootstrap.ns._bzk
        minPoint: [0, 0],
        // 854 obf: bootstrap.ns._bzm
        maxPoint: [0, 0]
    });

    // 854 obf: bootstrap.ns.i
    static readonly #field_5949: unknown[] = [];

    // 854 obf: bootstrap.ns.q
    static readonly #field_5950: number[] = [];

    // 854 obf: bootstrap.ns.d
    static #field_5951 = 0;

    // 854 obf: bootstrap.ns.c
    static #field_5952 = false;

    // 854 obf: bootstrap.ns.o
    static #field_5953 = false;

    // 854 obf: bootstrap.ns.a
    static #field_5954 = false;

    // 854 obf: bootstrap.ns.b
    static #field_5955 = false;

    // 854 obf: bootstrap.ns.n
    static readonly #field_5956: unknown[] = [];

    // 854 obf: bootstrap.ns.g
    static readonly #field_5957 = {};

    private constructor() {}

    // 854 obf: bootstrap.ns._dfa
    static method_2520(): unknown {
        return ComponentDrag.#field_5944;
    }

    // 854 obf: bootstrap.ns._nzg
    static method_2521(): unknown {
        return ComponentDrag.#field_5945;
    }

    // 854 obf: bootstrap.ns._nzh
    static method_2522(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5944 = arg0;
        ComponentDrag.#field_5945 = arg1;
    }

    // 854 obf: bootstrap.ns._nzi
    static getLayer(): {} | null {
        return ComponentDrag.#field_5946;
    }

    // 854 obf: bootstrap.ns._nzk
    static method_2523(arg0: unknown): void {
        ComponentDrag.#field_5946 = arg0!;
    }

    // 854 obf: bootstrap.ns._nzl
    static method_2524(): unknown {
        return ComponentDrag.#field_5947;
    }

    // 854 obf: bootstrap.ns._nzm
    static method_2525(arg0: unknown): void {
        ComponentDrag.#field_5947 = arg0;
    }

    // 854 obf: bootstrap.ns._nzo
    static getBounds(): Rect {
        return ComponentDrag.#field_5948;
    }

    // 854 obf: bootstrap.ns._nzp
    static method_2526(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5948 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 854 obf: bootstrap.ns._nzr
    static method_2527(): unknown[] {
        return ComponentDrag.#field_5949;
    }

    // 854 obf: bootstrap.ns._nzt
    static method_2528(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5949[0] = arg0;
        ComponentDrag.#field_5949[1] = arg1;
    }

    // 854 obf: bootstrap.ns._nzv
    static method_2529(): number[] {
        return ComponentDrag.#field_5950;
    }

    // 854 obf: bootstrap.ns._nzw
    static method_2530(arg0: number, arg1: number): void {
        ComponentDrag.#field_5950[0] = arg0;
        ComponentDrag.#field_5950[1] = arg1;
    }

    // 854 obf: bootstrap.ns._nzx
    static method_2531(): number {
        return ComponentDrag.#field_5951;
    }

    // 854 obf: bootstrap.ns._nzz
    static method_2532(arg0: number): void {
        ComponentDrag.#field_5951 = arg0;
    }

    // 854 obf: bootstrap.ns._oab
    static method_2533(): void {
        ComponentDrag.#field_5951++;
    }

    // 854 obf: bootstrap.ns._oac
    static method_2534(): boolean {
        return ComponentDrag.#field_5952;
    }

    // 854 obf: bootstrap.ns._oae
    static method_2535(arg0: boolean): void {
        ComponentDrag.#field_5952 = arg0;
    }

    // 854 obf: bootstrap.ns._oag
    static method_2536(): boolean {
        return ComponentDrag.#field_5953;
    }

    // 854 obf: bootstrap.ns._oai
    static method_2537(arg0: boolean): void {
        ComponentDrag.#field_5953 = arg0;
    }

    // 854 obf: bootstrap.ns._oak
    static method_2538(): boolean {
        return ComponentDrag.#field_5954;
    }

    // 854 obf: bootstrap.ns._oal
    static method_2539(arg0: boolean): void {
        ComponentDrag.#field_5954 = arg0;
    }

    // 854 obf: bootstrap.ns._oam
    static method_2540(): boolean {
        return ComponentDrag.#field_5955;
    }

    // 854 obf: bootstrap.ns._oao
    static method_2541(arg0: boolean): void {
        ComponentDrag.#field_5955 = arg0;
    }

    // 854 obf: bootstrap.ns._oap
    static method_2542(): unknown[] {
        return ComponentDrag.#field_5956;
    }

    // 854 obf: bootstrap.ns._oar
    static method_2543(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5956[0] = arg0;
        ComponentDrag.#field_5956[1] = arg1;
    }

    // 854 obf: bootstrap.ns._oat
    static method_2544(): boolean {
        return ComponentDrag.#field_5946 === ComponentDrag.#field_5957;
    }

    // 854 obf: bootstrap.ns._oav
    static method_2545(): unknown {
        return ComponentDrag.#field_5957;
    }

    // 854 obf: bootstrap.ns._oaw
    static method_2546(): void {
        ComponentDrag.#field_5946 = ComponentDrag.#field_5957;
    }
}
