import { Rect } from '../../math/primitives/Rect';

// 783 obf: bootstrap.bia.g
// 783 obf: bootstrap.bia
export class ComponentDrag {
    // 783 obf: bootstrap.bia.k
    static #field_5858: unknown = null;

    // 783 obf: bootstrap.bia.i
    static #field_5859: unknown = null;

    // 783 obf: bootstrap.bia.q
    static #field_5860: {} | null = null;

    // 783 obf: bootstrap.bia.j
    static #field_5861: unknown = null;

    // 783 obf: bootstrap.bia.b
    static #field_5862 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 783 obf: bootstrap.bia._byz
        minPoint: [0, 0],
        // 783 obf: bootstrap.bia._bzb
        maxPoint: [0, 0]
    });

    // 783 obf: bootstrap.bia.h
    static readonly #field_5863: unknown[] = [];

    // 783 obf: bootstrap.bia.o
    static readonly #field_5864: number[] = [];

    // 783 obf: bootstrap.bia.e
    static #field_5865 = 0;

    // 783 obf: bootstrap.bia.d
    static #field_5866 = false;

    // 783 obf: bootstrap.bia.n
    static #field_5867 = false;

    // 783 obf: bootstrap.bia.a
    static #field_5868 = false;

    // 783 obf: bootstrap.bia.c
    static #field_5869 = false;

    // 783 obf: bootstrap.bia.m
    static readonly #field_5870: unknown[] = [];

    // 783 obf: bootstrap.bia.f
    static readonly #field_5871 = {};

    private constructor() {}

    // 783 obf: bootstrap.bia._dey
    static method_2523(): unknown {
        return ComponentDrag.#field_5858;
    }

    // 783 obf: bootstrap.bia._nex
    static method_2538(): unknown {
        return ComponentDrag.#field_5859;
    }

    // 783 obf: bootstrap.bia._ney
    static method_2540(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5858 = arg0;
        ComponentDrag.#field_5859 = arg1;
    }

    // 783 obf: bootstrap.bia._nfa
    static method_2082(): {} | null {
        return ComponentDrag.#field_5860;
    }

    // 783 obf: bootstrap.bia._nfc
    static method_2951(arg0: unknown): void {
        ComponentDrag.#field_5860 = arg0!;
    }

    // 783 obf: bootstrap.bia._nfd
    static method_2952(): unknown {
        return ComponentDrag.#field_5861;
    }

    // 783 obf: bootstrap.bia._nff
    static method_2953(arg0: unknown): void {
        ComponentDrag.#field_5861 = arg0;
    }

    // 783 obf: bootstrap.bia._nfg
    static getBounds(): Rect {
        return ComponentDrag.#field_5862;
    }

    // 783 obf: bootstrap.bia._nfi
    static method_2954(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5862 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 783 obf: bootstrap.bia._nfj
    static method_2955(): unknown[] {
        return ComponentDrag.#field_5863;
    }

    // 783 obf: bootstrap.bia._nfk
    static method_2956(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5863[0] = arg0;
        ComponentDrag.#field_5863[1] = arg1;
    }

    // 783 obf: bootstrap.bia._nfm
    static method_2957(): number[] {
        return ComponentDrag.#field_5864;
    }

    // 783 obf: bootstrap.bia._nfo
    static method_2958(arg0: number, arg1: number): void {
        ComponentDrag.#field_5864[0] = arg0;
        ComponentDrag.#field_5864[1] = arg1;
    }

    // 783 obf: bootstrap.bia._nfq
    static method_2959(): number {
        return ComponentDrag.#field_5865;
    }

    // 783 obf: bootstrap.bia._nfs
    static method_2960(arg0: number): void {
        ComponentDrag.#field_5865 = arg0;
    }

    // 783 obf: bootstrap.bia._nfu
    static method_2961(): void {
        ComponentDrag.#field_5865++;
    }

    // 783 obf: bootstrap.bia._nfw
    static method_2962(): boolean {
        return ComponentDrag.#field_5866;
    }

    // 783 obf: bootstrap.bia._nfy
    static method_2963(arg0: boolean): void {
        ComponentDrag.#field_5866 = arg0;
    }

    // 783 obf: bootstrap.bia._nga
    static method_2964(): boolean {
        return ComponentDrag.#field_5867;
    }

    // 783 obf: bootstrap.bia._ngc
    static method_2965(arg0: boolean): void {
        ComponentDrag.#field_5867 = arg0;
    }

    // 783 obf: bootstrap.bia._nge
    static method_2966(): boolean {
        return ComponentDrag.#field_5868;
    }

    // 783 obf: bootstrap.bia._ngg
    static method_2967(arg0: boolean): void {
        ComponentDrag.#field_5868 = arg0;
    }

    // 783 obf: bootstrap.bia._ngi
    static method_2968(): boolean {
        return ComponentDrag.#field_5869;
    }

    // 783 obf: bootstrap.bia._ngj
    static method_2969(arg0: boolean): void {
        ComponentDrag.#field_5869 = arg0;
    }

    // 783 obf: bootstrap.bia._ngk
    static method_2970(): unknown[] {
        return ComponentDrag.#field_5870;
    }

    // 783 obf: bootstrap.bia._ngl
    static method_2971(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5870[0] = arg0;
        ComponentDrag.#field_5870[1] = arg1;
    }

    // 783 obf: bootstrap.bia._ngn
    static method_2972(): boolean {
        return ComponentDrag.#field_5860 === ComponentDrag.#field_5871;
    }

    // 783 obf: bootstrap.bia._ngo
    static method_2973(): unknown {
        return ComponentDrag.#field_5871;
    }

    // 783 obf: bootstrap.bia._ngq
    static method_2974(): void {
        ComponentDrag.#field_5860 = ComponentDrag.#field_5871;
    }
}
