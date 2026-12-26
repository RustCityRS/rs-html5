// 855 obf: f.dfv

// 855 obf: f.dfv.a
// 855 obf: f.dfv
export class Effect {
    // 855 obf: f.enable
    readonly enable: () => void;

    // 855 obf: f.disable
    readonly disable: () => void;

    // 855 obf: f._xv
    readonly isEnabled: () => boolean;

    // 855 obf: f._xw
    readonly method_5512: () => unknown;

    // 855 obf: f._yd
    readonly method_5514: (arg0: unknown) => void;

    // 855 obf: f._ye
    readonly method_5516: (arg0: unknown) => void;

    // 855 obf: f._yg
    readonly method_5518: () => boolean;

    // 855 obf: f._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5513?(): unknown;

    method_5515?(arg0: unknown): void;

    method_5517?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 855 obf: f.dfv._yj
        field_7397: boolean;
    }): void;

    loadStateInner?(arg0: { field_7397: boolean }): void;

    // 855 obf: f.dfv.<init>
    constructor(arg0: {
        // 855 obf: f._yl
        field_7396: number;
    }) {
        if (arg0.field_7396 === undefined) {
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

        this.method_5512 = () => {
            if (this.method_5513 !== undefined) {
                return this.method_5513();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5514 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5515 !== undefined) {
                this.method_5515(arg0);
            }
        };

        this.method_5516 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5517 !== undefined) {
                this.method_5517(arg0);
            }
        };

        this.method_5518 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7397: boolean }[]): void => {
            const var1_2: {
                // 855 obf: f.dfv._yj
                field_7397: boolean;
            } = {
                field_7397: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7397: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7397;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7396;
    }
}
