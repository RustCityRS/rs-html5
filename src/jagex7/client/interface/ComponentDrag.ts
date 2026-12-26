import { Rect } from '../../math/primitives/Rect';

// 855 obf: bootstrap.ban.h
// 855 obf: bootstrap.ban
export class ComponentDrag {
    // 855 obf: bootstrap.ban.m
    static #field_5202: unknown = null;

    // 855 obf: bootstrap.ban.i
    static #field_5203: unknown = null;

    // 855 obf: bootstrap.ban.b
    static #field_5204: {} | null = null;

    // 855 obf: bootstrap.ban.n
    static #field_5205: unknown = null;

    // 855 obf: bootstrap.ban.j
    static #field_5206 = (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
        // 855 obf: bootstrap.ban._byz
        minPoint: [0, 0],
        // 855 obf: bootstrap.ban._bza
        maxPoint: [0, 0]
    });

    // 855 obf: bootstrap.ban.k
    static readonly #field_5207: unknown[] = [];

    // 855 obf: bootstrap.ban.r
    static readonly #field_5208: number[] = [];

    // 855 obf: bootstrap.ban.e
    static #field_5209 = 0;

    // 855 obf: bootstrap.ban.d
    static #field_5210 = false;

    // 855 obf: bootstrap.ban.q
    static #field_5211 = false;

    // 855 obf: bootstrap.ban.a
    static #field_5212 = false;

    // 855 obf: bootstrap.ban.c
    static #field_5213 = false;

    // 855 obf: bootstrap.ban.o
    static readonly #field_5214: unknown[] = [];

    // 855 obf: bootstrap.ban.g
    static readonly #field_5215 = {};

    private constructor() {}

    // 855 obf: bootstrap.ban._deq
    static method_1247(): unknown {
        return ComponentDrag.#field_5202;
    }

    // 855 obf: bootstrap.ban._nzn
    static method_1260(): unknown {
        return ComponentDrag.#field_5203;
    }

    // 855 obf: bootstrap.ban._nzp
    static method_1261(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5202 = arg0;
        ComponentDrag.#field_5203 = arg1;
    }

    // 855 obf: bootstrap.ban._nzr
    static getLayer(): {} | null {
        return ComponentDrag.#field_5204;
    }

    // 855 obf: bootstrap.ban._nzs
    static method_1262(arg0: unknown): void {
        ComponentDrag.#field_5204 = arg0!;
    }

    // 855 obf: bootstrap.ban._nzu
    static method_1263(): unknown {
        return ComponentDrag.#field_5205;
    }

    // 855 obf: bootstrap.ban._nzv
    static method_1264(arg0: unknown): void {
        ComponentDrag.#field_5205 = arg0;
    }

    // 855 obf: bootstrap.ban._nzx
    static getBounds(): Rect {
        return ComponentDrag.#field_5206;
    }

    // 855 obf: bootstrap.ban._nzz
    static method_1265(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5206 = (Rect as ((arg0: { minPoint: unknown; maxPoint: unknown }) => Rect) & typeof Rect)({
            minPoint: arg0,
            maxPoint: arg1
        });
    }

    // 855 obf: bootstrap.ban._oaa
    static method_1266(): unknown[] {
        return ComponentDrag.#field_5207;
    }

    // 855 obf: bootstrap.ban._oac
    static method_1267(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5207[0] = arg0;
        ComponentDrag.#field_5207[1] = arg1;
    }

    // 855 obf: bootstrap.ban._oad
    static method_1268(): number[] {
        return ComponentDrag.#field_5208;
    }

    // 855 obf: bootstrap.ban._oaf
    static method_1269(arg0: number, arg1: number): void {
        ComponentDrag.#field_5208[0] = arg0;
        ComponentDrag.#field_5208[1] = arg1;
    }

    // 855 obf: bootstrap.ban._oag
    static method_1270(): number {
        return ComponentDrag.#field_5209;
    }

    // 855 obf: bootstrap.ban._oah
    static method_1271(arg0: number): void {
        ComponentDrag.#field_5209 = arg0;
    }

    // 855 obf: bootstrap.ban._oai
    static method_1272(): void {
        ComponentDrag.#field_5209++;
    }

    // 855 obf: bootstrap.ban._oak
    static method_1273(): boolean {
        return ComponentDrag.#field_5210;
    }

    // 855 obf: bootstrap.ban._oal
    static method_1274(arg0: boolean): void {
        ComponentDrag.#field_5210 = arg0;
    }

    // 855 obf: bootstrap.ban._oam
    static method_1275(): boolean {
        return ComponentDrag.#field_5211;
    }

    // 855 obf: bootstrap.ban._oan
    static method_1276(arg0: boolean): void {
        ComponentDrag.#field_5211 = arg0;
    }

    // 855 obf: bootstrap.ban._oao
    static method_1277(): boolean {
        return ComponentDrag.#field_5212;
    }

    // 855 obf: bootstrap.ban._oap
    static method_1278(arg0: boolean): void {
        ComponentDrag.#field_5212 = arg0;
    }

    // 855 obf: bootstrap.ban._oaq
    static method_1279(): boolean {
        return ComponentDrag.#field_5213;
    }

    // 855 obf: bootstrap.ban._oar
    static method_1280(arg0: boolean): void {
        ComponentDrag.#field_5213 = arg0;
    }

    // 855 obf: bootstrap.ban._oat
    static method_1281(): unknown[] {
        return ComponentDrag.#field_5214;
    }

    // 855 obf: bootstrap.ban._oav
    static method_1282(arg0: unknown, arg1: unknown): void {
        ComponentDrag.#field_5214[0] = arg0;
        ComponentDrag.#field_5214[1] = arg1;
    }

    // 855 obf: bootstrap.ban._oax
    static method_1283(): boolean {
        return ComponentDrag.#field_5204 === ComponentDrag.#field_5215;
    }

    // 855 obf: bootstrap.ban._oay
    static method_1284(): unknown {
        return ComponentDrag.#field_5215;
    }

    // 855 obf: bootstrap.ban._oba
    static method_1285(): void {
        ComponentDrag.#field_5204 = ComponentDrag.#field_5215;
    }
}
