// 789 obf: bootstrap.bbn
export class class_7 {
    // 789 obf: bootstrap.id
    readonly #id: number;

    // 789 obf: bootstrap.param
    readonly #param: number;

    // 789 obf: bootstrap._kpf
    readonly #field_1518: number;

    // 789 obf: bootstrap._kpg
    readonly #field_1519: number;

    // 789 obf: bootstrap._kpi
    readonly #field_1520: number;

    // 789 obf: bootstrap.bbn.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap.param
        param: number;
        // 789 obf: bootstrap._kpf
        field_1518: number;
        // 789 obf: bootstrap._kpg
        field_1519: number;
        // 789 obf: bootstrap._kpi
        field_1520: number;
    }) {
        if (arg0.id === undefined || arg0.field_1518 === undefined) {
            throw new Error('1209 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_1518 = arg0.field_1518;
        this.#field_1519 = arg0.field_1519;
        this.#field_1520 = arg0.field_1520;
    }

    // 789 obf: bootstrap.bbn._ber
    getID(): number {
        return this.#id;
    }

    // 789 obf: bootstrap.bbn.getParam
    getParam(): number {
        return this.#param;
    }

    // 789 obf: bootstrap.bbn._tos
    method_1483(): number {
        return this.#field_1518;
    }

    // 789 obf: bootstrap.bbn._tou
    method_1484(): number {
        return this.#field_1519;
    }

    // 789 obf: bootstrap.bbn._tow
    method_1485(): number {
        return this.#field_1520;
    }
}
