// 858 obf: bootstrap.wa
export class ChangeLocationRequest {
    readonly #field_1: unknown;
    readonly #field_2: unknown;
    readonly #field_3: unknown;
    readonly #field_4: unknown;
    readonly #field_5: unknown;
    #field_6: number | undefined;
    readonly #field_7: {} | null | undefined;
    readonly #field_8: {} | null | undefined;
    readonly #field_9: number = 0;

    // 858 obf: bootstrap.wa.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._zw
        field_1126?: number;
        // 858 obf: bootstrap.level
        level: unknown;
        // 858 obf: bootstrap._hxg
        tileX$0: unknown;
        // 858 obf: bootstrap._hxi
        tileZ$0: unknown;
        // 858 obf: bootstrap._dtv
        angle: unknown;
        // 858 obf: bootstrap._dtu
        shape: unknown;
        // 858 obf: bootstrap._hxk
        layer$0: number;
        // 858 obf: bootstrap._fqs
        customisation?: unknown;
        // 858 obf: bootstrap._bka
        seq?: unknown;
        // 858 obf: bootstrap._hxo
        delay?: number;
    }) {
        if (arg0.field_1126 === undefined || arg0.level === undefined || arg0.tileX$0 === undefined || arg0.tileZ$0 === undefined || arg0.angle === undefined || arg0.shape === undefined || arg0.layer$0 === undefined) {
            if (arg0.seq === undefined || arg0.level === undefined || arg0.tileX$0 === undefined || arg0.tileZ$0 === undefined || arg0.angle === undefined || arg0.shape === undefined || arg0.layer$0 === undefined) {
                throw new Error('1573 ');
            } else {
                this.#field_8 = arg0.seq;
                this.#field_1 = arg0.level;
                this.#field_2 = arg0.tileX$0;
                this.#field_3 = arg0.tileZ$0;
                this.#field_4 = arg0.angle;
                this.#field_5 = arg0.shape;
                const var12 = arg0.layer$0;
                if (arg0.delay !== undefined) {
                    this.#field_9 = arg0.delay;
                }
            }
        } else {
            this.#field_6 = arg0.field_1126;
            this.#field_1 = arg0.level;
            this.#field_2 = arg0.tileX$0;
            this.#field_3 = arg0.tileZ$0;
            this.#field_4 = arg0.angle;
            this.#field_5 = arg0.shape;
            const var11 = arg0.layer$0;
            if (arg0.customisation !== undefined) {
                this.#field_7 = arg0.customisation;
            }
        }
    }

    // 858 obf: bootstrap.wa._ftz
    getLevel(): unknown {
        return this.#field_1;
    }

    // 858 obf: bootstrap.wa._qbp
    getTileX(): unknown {
        return this.#field_2;
    }

    // 858 obf: bootstrap.wa._qbr
    getTileZ(): unknown {
        return this.#field_3;
    }

    // 858 obf: bootstrap.wa._fsj
    getAngle(): unknown {
        return this.#field_4;
    }

    // 858 obf: bootstrap.wa._fsl
    getShape(): unknown {
        return this.#field_5;
    }

    // 858 obf: bootstrap.wa._baf
    getType(): number | undefined {
        return this.#field_6;
    }

    // 858 obf: bootstrap.wa._qbt
    setType(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 858 obf: bootstrap.wa._qbv
    getCustomisation(): {} | null | undefined {
        return this.#field_7;
    }

    // 858 obf: bootstrap.wa._nts
    getSeq(): {} | null | undefined {
        return this.#field_8;
    }

    // 858 obf: bootstrap.wa._qca
    getDelay(): number {
        return this.#field_9;
    }

    // 858 obf: bootstrap.wa._qcb
    applyToLocationContainer(arg0: {
        applyAddLocation: (arg0: {
            getLevel: () => unknown;
            getTileX: () => unknown;
            getTileZ: () => unknown;
            getAngle: () => unknown;
            getShape: () => unknown;
            getType: () => number | undefined;
            setType: (arg0: number) => void;
            getCustomisation: () => undefined;
            getSeq: () => undefined;
            getDelay: () => number;
            applyToLocationContainer: (arg0: unknown) => void;
        }) => void;
        applyRemoveLocation: (arg0: {
            getLevel: () => unknown;
            getTileX: () => unknown;
            getTileZ: () => unknown;
            getAngle: () => unknown;
            getShape: () => unknown;
            getType: () => number | undefined;
            setType: (arg0: number) => void;
            getCustomisation: () => undefined;
            getSeq: () => undefined;
            getDelay: () => number;
            applyToLocationContainer: (arg0: unknown) => void;
        }) => void;
        applyAnimateLocation: (arg0: {
            getLevel: () => unknown;
            getTileX: () => unknown;
            getTileZ: () => unknown;
            getAngle: () => unknown;
            getShape: () => unknown;
            getType: () => number | undefined;
            setType: (arg0: number) => void;
            getCustomisation: () => undefined;
            getSeq: () => undefined;
            getDelay: () => number;
            applyToLocationContainer: (arg0: unknown) => void;
        }) => void;
    }): void {
        if (this.#field_6 !== undefined) {
            if (this.#field_6 !== -1) {
                arg0.applyAddLocation(
                    this as {
                        getLevel: () => unknown;
                        getTileX: () => unknown;
                        getTileZ: () => unknown;
                        getAngle: () => unknown;
                        getShape: () => unknown;
                        getType: () => number | undefined;
                        setType: (arg0: number) => void;
                        getCustomisation: () => undefined;
                        getSeq: () => undefined;
                        getDelay: () => number;
                        applyToLocationContainer: (arg0: unknown) => void;
                    }
                );
            } else {
                arg0.applyRemoveLocation(
                    this as {
                        getLevel: () => unknown;
                        getTileX: () => unknown;
                        getTileZ: () => unknown;
                        getAngle: () => unknown;
                        getShape: () => unknown;
                        getType: () => number | undefined;
                        setType: (arg0: number) => void;
                        getCustomisation: () => undefined;
                        getSeq: () => undefined;
                        getDelay: () => number;
                        applyToLocationContainer: (arg0: unknown) => void;
                    }
                );
            }
        } else if (this.#field_8 !== undefined) {
            arg0.applyAnimateLocation(
                this as {
                    getLevel: () => unknown;
                    getTileX: () => unknown;
                    getTileZ: () => unknown;
                    getAngle: () => unknown;
                    getShape: () => unknown;
                    getType: () => number | undefined;
                    setType: (arg0: number) => void;
                    getCustomisation: () => undefined;
                    getSeq: () => undefined;
                    getDelay: () => number;
                    applyToLocationContainer: (arg0: unknown) => void;
                }
            );
        }
    }
}
