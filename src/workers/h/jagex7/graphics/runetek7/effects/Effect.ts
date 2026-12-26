// 855 obf: h.enl

// 855 obf: h.enl.a
// 855 obf: h.enl
export class Effect {
    // 855 obf: h.enable
    readonly enable: () => void;

    // 855 obf: h.disable
    readonly disable: () => void;

    // 855 obf: h._xv
    readonly isEnabled: () => boolean;

    // 855 obf: h._xw
    readonly method_6550: () => unknown;

    // 855 obf: h._yd
    readonly method_6552: (arg0: unknown) => void;

    // 855 obf: h._ye
    readonly method_6554: (arg0: unknown) => void;

    // 855 obf: h._yg
    readonly method_6556: () => boolean;

    // 855 obf: h._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_6551?(): unknown;

    method_6553?(arg0: unknown): void;

    method_6555?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 855 obf: h.enl._yj
        field_8841: boolean;
    }): void;

    loadStateInner?(arg0: { field_8841: boolean }): void;

    // 855 obf: h.enl.<init>
    constructor(arg0: {
        // 855 obf: h._yl
        field_8840: number;
    }) {
        if (arg0.field_8840 === undefined) {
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

        this.method_6550 = () => {
            if (this.method_6551 !== undefined) {
                return this.method_6551();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_6552 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_6553 !== undefined) {
                this.method_6553(arg0);
            }
        };

        this.method_6554 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_6555 !== undefined) {
                this.method_6555(arg0);
            }
        };

        this.method_6556 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_8841: boolean }[]): void => {
            const var1_2: {
                // 855 obf: h.enl._yj
                field_8841: boolean;
            } = {
                field_8841: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_8841: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_8841;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_8840;
    }
}
