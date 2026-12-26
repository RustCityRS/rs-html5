// 822 obf: bootstrap.bjp
export class class_28 {
    // 822 obf: bootstrap.id
    readonly #id: number;

    // 822 obf: bootstrap.param
    readonly #param: number;

    // 822 obf: bootstrap._kth
    readonly #field_1639: number;

    // 822 obf: bootstrap._kti
    readonly #field_1640: number;

    // 822 obf: bootstrap._ktk
    readonly #field_1641: number;

    // 822 obf: bootstrap.bjp.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap.param
        param: number;
        // 822 obf: bootstrap._kth
        field_1639: number;
        // 822 obf: bootstrap._kti
        field_1640: number;
        // 822 obf: bootstrap._ktk
        field_1641: number;
    }) {
        if (arg0.id === undefined || arg0.field_1639 === undefined) {
            throw new Error('1526 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_1639 = arg0.field_1639;
        this.#field_1640 = arg0.field_1640;
        this.#field_1641 = arg0.field_1641;
    }

    // 822 obf: bootstrap.bjp._bfm
    getID(): number {
        return this.#id;
    }

    // 822 obf: bootstrap.bjp.getParam
    getParam(): number {
        return this.#param;
    }

    // 822 obf: bootstrap.bjp._udn
    method_1676(): number {
        return this.#field_1639;
    }

    // 822 obf: bootstrap.bjp._udp
    method_1677(): number {
        return this.#field_1640;
    }

    // 822 obf: bootstrap.bjp._udq
    method_1678(): number {
        return this.#field_1641;
    }
}
