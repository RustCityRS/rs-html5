// 858 obf: f.dfv

// 858 obf: f.dfv.a
// 858 obf: f.dfv
export class Effect {
    // 858 obf: f.enable
    readonly enable: () => void;

    // 858 obf: f.disable
    readonly disable: () => void;

    // 858 obf: f._xv
    readonly isEnabled: () => boolean;

    // 858 obf: f._xw
    readonly method_4311: () => unknown;

    // 858 obf: f._yd
    readonly method_4313: (arg0: unknown) => void;

    // 858 obf: f._ye
    readonly method_4315: (arg0: unknown) => void;

    // 858 obf: f._yg
    readonly method_4317: () => boolean;

    // 858 obf: f._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_4312?(): unknown;

    method_4314?(arg0: unknown): void;

    method_4316?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 858 obf: f.dfv._yj
        field_5679: boolean;
    }): void;

    loadStateInner?(arg0: { field_5679: boolean }): void;

    // 858 obf: f.dfv.<init>
    constructor(arg0: {
        // 858 obf: f._yl
        field_5678: number;
    }) {
        if (arg0.field_5678 === undefined) {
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

        this.method_4311 = () => {
            if (this.method_4312 !== undefined) {
                return this.method_4312();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_4313 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_4314 !== undefined) {
                this.method_4314(arg0);
            }
        };

        this.method_4315 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_4316 !== undefined) {
                this.method_4316(arg0);
            }
        };

        this.method_4317 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_5679: boolean }[]): void => {
            const var1_2: {
                // 858 obf: f.dfv._yj
                field_5679: boolean;
            } = {
                field_5679: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_5679: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_5679;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_5678;
    }
}
