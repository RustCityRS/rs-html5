// 780 obf: bootstrap.bzh
export class class_106 {
    // 780 obf: bootstrap.id
    readonly #id: number;

    // 780 obf: bootstrap.param
    readonly #param: number;

    // 780 obf: bootstrap._kly
    readonly #field_3300: number;

    // 780 obf: bootstrap._klz
    readonly #field_3301: number;

    // 780 obf: bootstrap._kma
    readonly #field_3302: number;

    // 780 obf: bootstrap.bzh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap.param
        param: number;
        // 780 obf: bootstrap._kly
        field_3300: number;
        // 780 obf: bootstrap._klz
        field_3301: number;
        // 780 obf: bootstrap._kma
        field_3302: number;
    }) {
        if (arg0.id === undefined || arg0.field_3300 === undefined) {
            throw new Error('1383 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_3300 = arg0.field_3300;
        this.#field_3301 = arg0.field_3301;
        this.#field_3302 = arg0.field_3302;
    }

    // 780 obf: bootstrap.bzh._bfj
    getID(): number {
        return this.#id;
    }

    // 780 obf: bootstrap.bzh.getParam
    getParam(): number {
        return this.#param;
    }

    // 780 obf: bootstrap.bzh._tcr
    method_2964(): number {
        return this.#field_3300;
    }

    // 780 obf: bootstrap.bzh._tcs
    method_2965(): number {
        return this.#field_3301;
    }

    // 780 obf: bootstrap.bzh._tct
    method_2966(): number {
        return this.#field_3302;
    }
}
