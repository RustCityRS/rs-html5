// 822 obf: g.enl

// 822 obf: g.enl.a
// 822 obf: g.enl
export class Effect {
    // 822 obf: g.enable
    readonly enable: () => void;

    // 822 obf: g.disable
    readonly disable: () => void;

    // 822 obf: g._xv
    readonly isEnabled: () => boolean;

    // 822 obf: g._xw
    readonly method_6561: () => unknown;

    // 822 obf: g._yd
    readonly method_6563: (arg0: unknown) => void;

    // 822 obf: g._ye
    readonly method_6565: (arg0: unknown) => void;

    // 822 obf: g._yg
    readonly method_6567: () => boolean;

    // 822 obf: g._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_6562?(): unknown;

    method_6564?(arg0: unknown): void;

    method_6566?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 822 obf: g.enl._yj
        field_8868: boolean;
    }): void;

    loadStateInner?(arg0: { field_8868: boolean }): void;

    // 822 obf: g.enl.<init>
    constructor(arg0: {
        // 822 obf: g._yl
        field_8867: number;
    }) {
        if (arg0.field_8867 === undefined) {
            throw new Error('2259 ');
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

        this.method_6561 = () => {
            if (this.method_6562 !== undefined) {
                return this.method_6562();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_6563 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_6564 !== undefined) {
                this.method_6564(arg0);
            }
        };

        this.method_6565 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_6566 !== undefined) {
                this.method_6566(arg0);
            }
        };

        this.method_6567 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_8868: boolean }[]): void => {
            const var1_2: {
                // 822 obf: g.enl._yj
                field_8868: boolean;
            } = {
                field_8868: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_8868: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_8868;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_8867;
    }
}
