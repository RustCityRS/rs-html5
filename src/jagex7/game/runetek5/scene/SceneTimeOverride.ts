// 783 obf: bootstrap.blh.c
// 783 obf: bootstrap.blh
export class SceneTimeOverride {
    // 783 obf: bootstrap.blh.e
    static #field_6192 = -1;

    private constructor() {}

    // 783 obf: bootstrap.blh._bg
    static method_1(): void {}

    // 783 obf: bootstrap.blh._pnv
    static method_3638(arg0: number): void {
        SceneTimeOverride.#field_6192 = arg0;
    }

    // 783 obf: bootstrap.blh._pnw
    static method_3639(): number {
        return SceneTimeOverride.#field_6192;
    }
}
