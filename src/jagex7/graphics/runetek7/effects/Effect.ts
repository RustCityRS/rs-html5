// 822 obf: bootstrap.rc

// 822 obf: bootstrap.rc.a
// 822 obf: bootstrap.rc
export class Effect {
    // 822 obf: bootstrap.enable
    readonly enable: () => void;

    // 822 obf: bootstrap.disable
    readonly disable: () => void;

    // 822 obf: bootstrap._keg
    readonly isEnabled: () => boolean;

    // 822 obf: bootstrap._mmf
    readonly method_279: () => unknown;

    // 822 obf: bootstrap._mmh
    readonly method_281: (arg0: unknown) => void;

    // 822 obf: bootstrap._mmj
    readonly method_283: (arg0: unknown) => void;

    // 822 obf: bootstrap._mmk
    readonly method_285: () => boolean;

    // 822 obf: bootstrap._bkr
    readonly method_33: () => void;

    readonly saveState;

    readonly method_286;

    method_277?(): void;

    method_278?(): void;

    method_280?(): unknown;

    method_282?(arg0: unknown): void;

    method_284?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 822 obf: bootstrap.rc._mml
        field_478: boolean;
    }): void;

    loadStateInner?(arg0: { field_478: boolean }): void;

    // 822 obf: bootstrap.rc.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cyr
        field_477: number;
    }) {
        if (arg0.field_477 === undefined) {
            throw new Error('1225 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_277 !== undefined) {
                    this.method_277();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_278 !== undefined) {
                    this.method_278();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_279 = () => {
            if (this.method_280 !== undefined) {
                return this.method_280();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_281 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_282 !== undefined) {
                this.method_282(arg0);
            }
        };

        this.method_283 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_284 !== undefined) {
                this.method_284(arg0);
            }
        };

        this.method_285 = (): boolean => var4;

        this.method_33 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_478: boolean }[]): void => {
            const var1_2: {
                // 822 obf: bootstrap.rc._mml
                field_478: boolean;
            } = {
                field_478: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_286 = (arg0: { field_478: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_478;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_477;
    }
}
