// 783 obf: bootstrap.yq
export class class_169 {
    // 783 obf: bootstrap.id
    readonly #id: number;

    // 783 obf: bootstrap.param
    readonly #param: number;

    // 783 obf: bootstrap._klg
    readonly #field_2822: number;

    // 783 obf: bootstrap._klh
    readonly #field_2823: number;

    // 783 obf: bootstrap._klj
    readonly #field_2824: number;

    // 783 obf: bootstrap.yq.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap.param
        param: number;
        // 783 obf: bootstrap._klg
        field_2822: number;
        // 783 obf: bootstrap._klh
        field_2823: number;
        // 783 obf: bootstrap._klj
        field_2824: number;
    }) {
        if (arg0.id === undefined || arg0.field_2822 === undefined) {
            throw new Error('1668 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#field_2822 = arg0.field_2822;
        this.#field_2823 = arg0.field_2823;
        this.#field_2824 = arg0.field_2824;
    }

    // 783 obf: bootstrap.yq._bev
    getID(): number {
        return this.#id;
    }

    // 783 obf: bootstrap.yq.getParam
    getParam(): number {
        return this.#param;
    }

    // 783 obf: bootstrap.yq._tea
    method_2292(): number {
        return this.#field_2822;
    }

    // 783 obf: bootstrap.yq._tec
    method_2293(): number {
        return this.#field_2823;
    }

    // 783 obf: bootstrap.yq._ted
    method_2294(): number {
        return this.#field_2824;
    }
}
