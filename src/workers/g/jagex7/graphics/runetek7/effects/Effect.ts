// 854 obf: g.enl

// 854 obf: g.enl.a
// 854 obf: g.enl
export class Effect {
    // 854 obf: g.enable
    readonly enable: () => void;

    // 854 obf: g.disable
    readonly disable: () => void;

    // 854 obf: g._xv
    readonly isEnabled: () => boolean;

    // 854 obf: g._xw
    readonly method_6545: () => unknown;

    // 854 obf: g._yd
    readonly method_6547: (arg0: unknown) => void;

    // 854 obf: g._ye
    readonly method_6549: (arg0: unknown) => void;

    // 854 obf: g._yg
    readonly method_6551: () => boolean;

    // 854 obf: g._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_6546?(): unknown;

    method_6548?(arg0: unknown): void;

    method_6550?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 854 obf: g.enl._yj
        field_8847: boolean;
    }): void;

    loadStateInner?(arg0: { field_8847: boolean }): void;

    // 854 obf: g.enl.<init>
    constructor(arg0: {
        // 854 obf: g._yl
        field_8846: number;
    }) {
        if (arg0.field_8846 === undefined) {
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

        this.method_6545 = () => {
            if (this.method_6546 !== undefined) {
                return this.method_6546();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_6547 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_6548 !== undefined) {
                this.method_6548(arg0);
            }
        };

        this.method_6549 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_6550 !== undefined) {
                this.method_6550(arg0);
            }
        };

        this.method_6551 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_8847: boolean }[]): void => {
            const var1_2: {
                // 854 obf: g.enl._yj
                field_8847: boolean;
            } = {
                field_8847: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_8847: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_8847;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_8846;
    }
}
