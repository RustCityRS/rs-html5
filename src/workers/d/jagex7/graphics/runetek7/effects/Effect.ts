// 831 obf: d.dfv

// 831 obf: d.dfv.a
// 831 obf: d.dfv
export class Effect {
    // 831 obf: d.enable
    readonly enable: () => void;

    // 831 obf: d.disable
    readonly disable: () => void;

    // 831 obf: d._xv
    readonly isEnabled: () => boolean;

    // 831 obf: d._xw
    readonly method_5493: () => unknown;

    // 831 obf: d._yd
    readonly method_5495: (arg0: unknown) => void;

    // 831 obf: d._ye
    readonly method_5497: (arg0: unknown) => void;

    // 831 obf: d._yg
    readonly method_5499: () => boolean;

    // 831 obf: d._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5494?(): unknown;

    method_5496?(arg0: unknown): void;

    method_5498?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 831 obf: d.dfv._yj
        field_7474: boolean;
    }): void;

    loadStateInner?(arg0: { field_7474: boolean }): void;

    // 831 obf: d.dfv.<init>
    constructor(arg0: {
        // 831 obf: d._yl
        field_7473: number;
    }) {
        if (arg0.field_7473 === undefined) {
            throw new Error('1535 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.enableInner !== undefined) {
                    this.enableInner();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.disableInner !== undefined) {
                    this.disableInner();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_5493 = () => {
            if (this.method_5494 !== undefined) {
                return this.method_5494();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5495 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5496 !== undefined) {
                this.method_5496(arg0);
            }
        };

        this.method_5497 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5498 !== undefined) {
                this.method_5498(arg0);
            }
        };

        this.method_5499 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7474: boolean }[]): void => {
            const var1_2: {
                // 831 obf: d.dfv._yj
                field_7474: boolean;
            } = {
                field_7474: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7474: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7474;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7473;
    }
}
