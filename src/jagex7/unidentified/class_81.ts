// 855 obf: bootstrap.ht
export class class_81 {
    // 855 obf: bootstrap.id
    readonly #id: number;

    // 855 obf: bootstrap.param
    readonly #param: number;

    // 855 obf: bootstrap._kyi
    readonly #field_3173: number;

    // 855 obf: bootstrap._kyk
    readonly #field_3174: number;

    // 855 obf: bootstrap._kym
    readonly #field_3175: number;

    // 855 obf: bootstrap.ht.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap.param
        param: number;
        // 855 obf: bootstrap._kyi
        field_3173: number;
        // 855 obf: bootstrap._kyk
        field_3174: number;
        // 855 obf: bootstrap._kym
        field_3175: number;
    }) {
        if (arg0.id === undefined || arg0.field_3173 === undefined) {
            throw new Error('1596 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_3173 = arg0.field_3173;
        this.#field_3174 = arg0.field_3174;
        this.#field_3175 = arg0.field_3175;
    }

    // 855 obf: bootstrap.ht._bfd
    getID(): number {
        return this.#id;
    }

    // 855 obf: bootstrap.ht.getParam
    getParam(): number {
        return this.#param;
    }

    // 855 obf: bootstrap.ht._uqp
    method_2933(): number {
        return this.#field_3173;
    }

    // 855 obf: bootstrap.ht._uqq
    method_2934(): number {
        return this.#field_3174;
    }

    // 855 obf: bootstrap.ht._uqs
    method_2935(): number {
        return this.#field_3175;
    }
}
