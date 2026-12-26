// 822 obf: e.dfv

// 822 obf: e.dfv.a
// 822 obf: e.dfv
export class Effect {
    // 822 obf: e.enable
    readonly enable: () => void;

    // 822 obf: e.disable
    readonly disable: () => void;

    // 822 obf: e._xv
    readonly isEnabled: () => boolean;

    // 822 obf: e._xw
    readonly method_5516: () => unknown;

    // 822 obf: e._yd
    readonly method_5518: (arg0: unknown) => void;

    // 822 obf: e._ye
    readonly method_5520: (arg0: unknown) => void;

    // 822 obf: e._yg
    readonly method_5522: () => boolean;

    // 822 obf: e._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5517?(): unknown;

    method_5519?(arg0: unknown): void;

    method_5521?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 822 obf: e.dfv._yj
        field_7430: boolean;
    }): void;

    loadStateInner?(arg0: { field_7430: boolean }): void;

    // 822 obf: e.dfv.<init>
    constructor(arg0: {
        // 822 obf: e._yl
        field_7429: number;
    }) {
        if (arg0.field_7429 === undefined) {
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

        this.method_5516 = () => {
            if (this.method_5517 !== undefined) {
                return this.method_5517();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5518 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5519 !== undefined) {
                this.method_5519(arg0);
            }
        };

        this.method_5520 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5521 !== undefined) {
                this.method_5521(arg0);
            }
        };

        this.method_5522 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7430: boolean }[]): void => {
            const var1_2: {
                // 822 obf: e.dfv._yj
                field_7430: boolean;
            } = {
                field_7430: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7430: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7430;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7429;
    }
}
