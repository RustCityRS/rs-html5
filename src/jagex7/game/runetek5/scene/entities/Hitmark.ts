// 858 obf: bootstrap.bxm
export class Hitmark {
    // 858 obf: bootstrap.id
    readonly #id: number;

    // 858 obf: bootstrap.param
    readonly #param: number;

    // 858 obf: bootstrap._kxv
    readonly #expiryTime: number;

    // 858 obf: bootstrap._kxw
    readonly #secondaryHitmarkId: number;

    // 858 obf: bootstrap._kxx
    readonly #secondaryHitmarkParam: number;

    // 858 obf: bootstrap.bxm.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap.param
        param: number;
        // 858 obf: bootstrap._kxv
        expiryTime: number;
        // 858 obf: bootstrap._kxw
        secondaryHitmarkId: number;
        // 858 obf: bootstrap._kxx
        secondaryHitmarkParam: number;
    }) {
        if (arg0.id === undefined || arg0.expiryTime === undefined) {
            throw new Error('1669 ');
        }

        this.#id = arg0.id;
        this.#param = arg0.param;
        this.#expiryTime = arg0.expiryTime;
        this.#secondaryHitmarkId = arg0.secondaryHitmarkId;
        this.#secondaryHitmarkParam = arg0.secondaryHitmarkParam;
    }

    // 858 obf: bootstrap.bxm._bfv
    getID(): number {
        return this.#id;
    }

    // 858 obf: bootstrap.bxm.getParam
    getParam(): number {
        return this.#param;
    }

    // 858 obf: bootstrap.bxm._upc
    method_1818(): number {
        return this.#expiryTime;
    }

    // 858 obf: bootstrap.bxm._upd
    method_1819(): number {
        return this.#secondaryHitmarkId;
    }

    // 858 obf: bootstrap.bxm._upe
    method_1820(): number {
        return this.#secondaryHitmarkParam;
    }
}
