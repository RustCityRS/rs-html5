// 831 obf: bootstrap.bhz
export class class_23 {
    // 831 obf: bootstrap.id
    readonly #id: number;

    // 831 obf: bootstrap.param
    readonly #param: number;

    // 831 obf: bootstrap._kzk
    readonly #field_2134: number;

    // 831 obf: bootstrap._kzm
    readonly #field_2135: number;

    // 831 obf: bootstrap._kzn
    readonly #field_2136: number;

    // 831 obf: bootstrap.bhz.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap.param
        param: number;
        // 831 obf: bootstrap._kzk
        field_2134: number;
        // 831 obf: bootstrap._kzm
        field_2135: number;
        // 831 obf: bootstrap._kzn
        field_2136: number;
    }) {
        if (arg0.id === undefined || arg0.field_2134 === undefined) {
            throw new Error('788 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_2134 = arg0.field_2134;
        this.#field_2135 = arg0.field_2135;
        this.#field_2136 = arg0.field_2136;
    }

    // 831 obf: bootstrap.bhz._bgb
    getID(): number {
        return this.#id;
    }

    // 831 obf: bootstrap.bhz.getParam
    getParam(): number {
        return this.#param;
    }

    // 831 obf: bootstrap.bhz._unp
    method_1598(): number {
        return this.#field_2134;
    }

    // 831 obf: bootstrap.bhz._unq
    method_1599(): number {
        return this.#field_2135;
    }

    // 831 obf: bootstrap.bhz._unr
    method_1600(): number {
        return this.#field_2136;
    }
}
