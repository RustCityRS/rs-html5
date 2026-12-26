import { Rect } from '../../math/primitives/Rect';

// 780 obf: bootstrap.gv.f
// 780 obf: bootstrap.gv
export class ComponentDrag {
    // 780 obf: bootstrap.gv.i
    static #field_5515: unknown = null;

    // 780 obf: bootstrap.gv.h
    static #field_5516: unknown = null;

    // 780 obf: bootstrap.gv.p
    static #field_5517: {} | null = null;

    // 780 obf: bootstrap.gv.j
    static #field_5518: unknown = null;

    // 780 obf: bootstrap.gv.o
    static #field_5519 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 780 obf: bootstrap.gv._bze
        minPoint: [0, 0],
        // 780 obf: bootstrap.gv._bzg
        maxPoint: [0, 0]
    });

    // 780 obf: bootstrap.gv.g
    static readonly #field_5520: unknown[] = [];

    // 780 obf: bootstrap.gv.n
    static readonly #field_5521: number[] = [];

    // 780 obf: bootstrap.gv.d
    static #field_5522 = 0;

    // 780 obf: bootstrap.gv.c
    static #field_5523 = false;

    // 780 obf: bootstrap.gv.m
    static #field_5524 = false;

    // 780 obf: bootstrap.gv.a
    static #field_5525 = false;

    // 780 obf: bootstrap.gv.b
    static #field_5526 = false;

    // 780 obf: bootstrap.gv.k
    static readonly #field_5527: unknown[] = [];

    // 780 obf: bootstrap.gv.e
    static readonly #field_5528 = {};

    private constructor() {}

    // 780 obf: bootstrap.gv._dfg
    static method_2503(): unknown {
        return ComponentDrag.#field_5515;
    }

    // 780 obf: bootstrap.gv._nft
    static method_2504(): unknown {
        return ComponentDrag.#field_5516;
    }

    // 780 obf: bootstrap.gv._nfu
    static method_2505(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5515 = arg0;
        ComponentDrag.#field_5516 = arg1;
    }

    // 780 obf: bootstrap.gv._nfv
    static method_1508(): {} | null {
        return ComponentDrag.#field_5517;
    }

    // 780 obf: bootstrap.gv._nfx
    static method_2506(arg0: unknown): void {
        ComponentDrag.#field_5517 = arg0!;
    }

    // 780 obf: bootstrap.gv._nfz
    static method_2507(): unknown {
        return ComponentDrag.#field_5518;
    }

    // 780 obf: bootstrap.gv._nga
    static method_2508(arg0: unknown): void {
        ComponentDrag.#field_5518 = arg0;
    }

    // 780 obf: bootstrap.gv._ngb
    static getBounds(): Rect {
        return ComponentDrag.#field_5519;
    }

    // 780 obf: bootstrap.gv._ngd
    static method_2509(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5519 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 780 obf: bootstrap.gv._ngf
    static method_2510(): unknown[] {
        return ComponentDrag.#field_5520;
    }

    // 780 obf: bootstrap.gv._ngg
    static method_2511(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5520[0] = arg0;
        ComponentDrag.#field_5520[1] = arg1;
    }

    // 780 obf: bootstrap.gv._ngh
    static method_2512(): number[] {
        return ComponentDrag.#field_5521;
    }

    // 780 obf: bootstrap.gv._ngj
    static method_2513(arg0: number, arg1: number): void {
        ComponentDrag.#field_5521[0] = arg0;
        ComponentDrag.#field_5521[1] = arg1;
    }

    // 780 obf: bootstrap.gv._ngl
    static method_2514(): number {
        return ComponentDrag.#field_5522;
    }

    // 780 obf: bootstrap.gv._ngn
    static method_2515(arg0: number): void {
        ComponentDrag.#field_5522 = arg0;
    }

    // 780 obf: bootstrap.gv._ngo
    static method_2516(): void {
        ComponentDrag.#field_5522++;
    }

    // 780 obf: bootstrap.gv._ngq
    static method_2517(): boolean {
        return ComponentDrag.#field_5523;
    }

    // 780 obf: bootstrap.gv._ngs
    static method_2518(arg0: boolean): void {
        ComponentDrag.#field_5523 = arg0;
    }

    // 780 obf: bootstrap.gv._ngt
    static method_2519(): boolean {
        return ComponentDrag.#field_5524;
    }

    // 780 obf: bootstrap.gv._ngv
    static method_2520(arg0: boolean): void {
        ComponentDrag.#field_5524 = arg0;
    }

    // 780 obf: bootstrap.gv._ngw
    static method_2521(): boolean {
        return ComponentDrag.#field_5525;
    }

    // 780 obf: bootstrap.gv._ngx
    static method_2522(arg0: boolean): void {
        ComponentDrag.#field_5525 = arg0;
    }

    // 780 obf: bootstrap.gv._ngy
    static method_2523(): boolean {
        return ComponentDrag.#field_5526;
    }

    // 780 obf: bootstrap.gv._ngz
    static method_2524(arg0: boolean): void {
        ComponentDrag.#field_5526 = arg0;
    }

    // 780 obf: bootstrap.gv._nha
    static method_2525(): unknown[] {
        return ComponentDrag.#field_5527;
    }

    // 780 obf: bootstrap.gv._nhb
    static method_2526(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5527[0] = arg0;
        ComponentDrag.#field_5527[1] = arg1;
    }

    // 780 obf: bootstrap.gv._nhc
    static method_2527(): boolean {
        return ComponentDrag.#field_5517 === ComponentDrag.#field_5528;
    }

    // 780 obf: bootstrap.gv._nhd
    static method_2528(): unknown {
        return ComponentDrag.#field_5528;
    }

    // 780 obf: bootstrap.gv._nhe
    static method_2529(): void {
        ComponentDrag.#field_5517 = ComponentDrag.#field_5528;
    }
}
