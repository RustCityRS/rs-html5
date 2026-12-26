// 854 obf: bootstrap.ub
export class class_111 {
    // 854 obf: bootstrap.id
    readonly #id: number;

    // 854 obf: bootstrap.param
    readonly #param: number;

    // 854 obf: bootstrap._kxv
    readonly #field_1903: number;

    // 854 obf: bootstrap._kxx
    readonly #field_1904: number;

    // 854 obf: bootstrap._kxz
    readonly #field_1905: number;

    // 854 obf: bootstrap.ub.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap.param
        param: number;
        // 854 obf: bootstrap._kxv
        field_1903: number;
        // 854 obf: bootstrap._kxx
        field_1904: number;
        // 854 obf: bootstrap._kxz
        field_1905: number;
    }) {
        if (arg0.id === undefined || arg0.field_1903 === undefined) {
            throw new Error('1805 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_1903 = arg0.field_1903;
        this.#field_1904 = arg0.field_1904;
        this.#field_1905 = arg0.field_1905;
    }

    // 854 obf: bootstrap.ub._bfe
    getID(): number {
        return this.#id;
    }

    // 854 obf: bootstrap.ub.getParam
    getParam(): number {
        return this.#param;
    }

    // 854 obf: bootstrap.ub._uqp
    method_1990(): number {
        return this.#field_1903;
    }

    // 854 obf: bootstrap.ub._uqq
    method_1991(): number {
        return this.#field_1904;
    }

    // 854 obf: bootstrap.ub._uqs
    method_1992(): number {
        return this.#field_1905;
    }
}
