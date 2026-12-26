// 854 obf: f.dfv

// 854 obf: f.dfv.a
// 854 obf: f.dfv
export class Effect {
    // 854 obf: f.enable
    readonly enable: () => void;

    // 854 obf: f.disable
    readonly disable: () => void;

    // 854 obf: f._xv
    readonly isEnabled: () => boolean;

    // 854 obf: f._xw
    readonly method_5503: () => unknown;

    // 854 obf: f._yd
    readonly method_5505: (arg0: unknown) => void;

    // 854 obf: f._ye
    readonly method_5507: (arg0: unknown) => void;

    // 854 obf: f._yg
    readonly method_5509: () => boolean;

    // 854 obf: f._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5504?(): unknown;

    method_5506?(arg0: unknown): void;

    method_5508?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 854 obf: f.dfv._yj
        field_7407: boolean;
    }): void;

    loadStateInner?(arg0: { field_7407: boolean }): void;

    // 854 obf: f.dfv.<init>
    constructor(arg0: {
        // 854 obf: f._yl
        field_7406: number;
    }) {
        if (arg0.field_7406 === undefined) {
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

        this.method_5503 = () => {
            if (this.method_5504 !== undefined) {
                return this.method_5504();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5505 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5506 !== undefined) {
                this.method_5506(arg0);
            }
        };

        this.method_5507 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5508 !== undefined) {
                this.method_5508(arg0);
            }
        };

        this.method_5509 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7407: boolean }[]): void => {
            const var1_2: {
                // 854 obf: f.dfv._yj
                field_7407: boolean;
            } = {
                field_7407: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7407: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7407;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7406;
    }
}
