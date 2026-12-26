// 780 obf: e.dfv

// 780 obf: e.dfv.a
// 780 obf: e.dfv
export class Effect {
    // 780 obf: e.enable
    readonly enable: () => void;

    // 780 obf: e.disable
    readonly disable: () => void;

    // 780 obf: e._xv
    readonly isEnabled: () => boolean;

    // 780 obf: e._xw
    readonly method_5251: () => unknown;

    // 780 obf: e._yd
    readonly method_5253: (arg0: unknown) => void;

    // 780 obf: e._ye
    readonly method_5255: (arg0: unknown) => void;

    // 780 obf: e._yg
    readonly method_5257: () => boolean;

    // 780 obf: e._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5252?(): unknown;

    method_5254?(arg0: unknown): void;

    method_5256?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 780 obf: e.dfv._yj
        field_7063: boolean;
    }): void;

    loadStateInner?(arg0: { field_7063: boolean }): void;

    // 780 obf: e.dfv.<init>
    constructor(arg0: {
        // 780 obf: e._yl
        field_7062: number;
    }) {
        if (arg0.field_7062 === undefined) {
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

        this.method_5251 = () => {
            if (this.method_5252 !== undefined) {
                return this.method_5252();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5253 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5254 !== undefined) {
                this.method_5254(arg0);
            }
        };

        this.method_5255 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5256 !== undefined) {
                this.method_5256(arg0);
            }
        };

        this.method_5257 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7063: boolean }[]): void => {
            const var1_2: {
                // 780 obf: e.dfv._yj
                field_7063: boolean;
            } = {
                field_7063: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7063: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7063;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7062;
    }
}
