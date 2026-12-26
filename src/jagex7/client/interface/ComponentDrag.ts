import { Rect } from '../../math/primitives/Rect';

// 822 obf: bootstrap.nu.g
// 822 obf: bootstrap.nu
export class ComponentDrag {
    // 822 obf: bootstrap.nu.r
    static #field_6123: unknown = null;

    // 822 obf: bootstrap.nu.q
    static #field_6124: unknown = null;

    // 822 obf: bootstrap.nu.o
    static #field_6125: {} | null = null;

    // 822 obf: bootstrap.nu.i
    static #field_6126: unknown = null;

    // 822 obf: bootstrap.nu.j
    static #field_6127 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 822 obf: bootstrap.nu._bzo
        minPoint: [0, 0],
        // 822 obf: bootstrap.nu._bzp
        maxPoint: [0, 0]
    });

    // 822 obf: bootstrap.nu.h
    static readonly #field_6128: unknown[] = [];

    // 822 obf: bootstrap.nu.n
    static readonly #field_6129: number[] = [];

    // 822 obf: bootstrap.nu.d
    static #field_6130 = 0;

    // 822 obf: bootstrap.nu.c
    static #field_6131 = false;

    // 822 obf: bootstrap.nu.m
    static #field_6132 = false;

    // 822 obf: bootstrap.nu.a
    static #field_6133 = false;

    // 822 obf: bootstrap.nu.b
    static #field_6134 = false;

    // 822 obf: bootstrap.nu.k
    static readonly #field_6135: unknown[] = [];

    // 822 obf: bootstrap.nu.e
    static readonly #field_6136 = {};

    private constructor() {}

    // 822 obf: bootstrap.nu._dhf
    static method_3218(): unknown {
        return ComponentDrag.#field_6123;
    }

    // 822 obf: bootstrap.nu._nuq
    static method_3252(): unknown {
        return ComponentDrag.#field_6124;
    }

    // 822 obf: bootstrap.nu._nur
    static method_3253(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_6123 = arg0;
        ComponentDrag.#field_6124 = arg1;
    }

    // 822 obf: bootstrap.nu._nut
    static getLayer(): {} | null {
        return ComponentDrag.#field_6125;
    }

    // 822 obf: bootstrap.nu._nuu
    static method_3254(arg0: unknown): void {
        ComponentDrag.#field_6125 = arg0!;
    }

    // 822 obf: bootstrap.nu._nuv
    static method_3255(): unknown {
        return ComponentDrag.#field_6126;
    }

    // 822 obf: bootstrap.nu._nuw
    static method_3256(arg0: unknown): void {
        ComponentDrag.#field_6126 = arg0;
    }

    // 822 obf: bootstrap.nu._nuy
    static getBounds(): Rect {
        return ComponentDrag.#field_6127;
    }

    // 822 obf: bootstrap.nu._nuz
    static method_3257(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_6127 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 822 obf: bootstrap.nu._nvb
    static method_3258(): unknown[] {
        return ComponentDrag.#field_6128;
    }

    // 822 obf: bootstrap.nu._nvd
    static method_3259(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_6128[0] = arg0;
        ComponentDrag.#field_6128[1] = arg1;
    }

    // 822 obf: bootstrap.nu._nve
    static method_3260(): number[] {
        return ComponentDrag.#field_6129;
    }

    // 822 obf: bootstrap.nu._nvg
    static method_3261(arg0: number, arg1: number): void {
        ComponentDrag.#field_6129[0] = arg0;
        ComponentDrag.#field_6129[1] = arg1;
    }

    // 822 obf: bootstrap.nu._nvi
    static method_3262(): number {
        return ComponentDrag.#field_6130;
    }

    // 822 obf: bootstrap.nu._nvk
    static method_3263(arg0: number): void {
        ComponentDrag.#field_6130 = arg0;
    }

    // 822 obf: bootstrap.nu._nvm
    static method_3264(): void {
        ComponentDrag.#field_6130++;
    }

    // 822 obf: bootstrap.nu._nvo
    static method_3265(): boolean {
        return ComponentDrag.#field_6131;
    }

    // 822 obf: bootstrap.nu._nvp
    static method_3266(arg0: boolean): void {
        ComponentDrag.#field_6131 = arg0;
    }

    // 822 obf: bootstrap.nu._nvr
    static method_3267(): boolean {
        return ComponentDrag.#field_6132;
    }

    // 822 obf: bootstrap.nu._nvt
    static method_3268(arg0: boolean): void {
        ComponentDrag.#field_6132 = arg0;
    }

    // 822 obf: bootstrap.nu._nvv
    static method_3269(): boolean {
        return ComponentDrag.#field_6133;
    }

    // 822 obf: bootstrap.nu._nvw
    static method_3270(arg0: boolean): void {
        ComponentDrag.#field_6133 = arg0;
    }

    // 822 obf: bootstrap.nu._nvx
    static method_3271(): boolean {
        return ComponentDrag.#field_6134;
    }

    // 822 obf: bootstrap.nu._nvy
    static method_3272(arg0: boolean): void {
        ComponentDrag.#field_6134 = arg0;
    }

    // 822 obf: bootstrap.nu._nvz
    static method_3273(): unknown[] {
        return ComponentDrag.#field_6135;
    }

    // 822 obf: bootstrap.nu._nwa
    static method_3274(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_6135[0] = arg0;
        ComponentDrag.#field_6135[1] = arg1;
    }

    // 822 obf: bootstrap.nu._nwb
    static method_3275(): boolean {
        return ComponentDrag.#field_6125 === ComponentDrag.#field_6136;
    }

    // 822 obf: bootstrap.nu._nwc
    static method_3276(): unknown {
        return ComponentDrag.#field_6136;
    }

    // 822 obf: bootstrap.nu._nwd
    static method_3277(): void {
        ComponentDrag.#field_6125 = ComponentDrag.#field_6136;
    }
}
