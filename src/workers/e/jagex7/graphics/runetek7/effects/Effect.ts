// 789 obf: e.dfv

// 789 obf: e.dfv.a
// 789 obf: e.dfv
export class Effect {
    // 789 obf: e.enable
    readonly enable: () => void;

    // 789 obf: e.disable
    readonly disable: () => void;

    // 789 obf: e._xv
    readonly isEnabled: () => boolean;

    // 789 obf: e._xw
    readonly method_5364: () => unknown;

    // 789 obf: e._yd
    readonly method_5366: (arg0: unknown) => void;

    // 789 obf: e._ye
    readonly method_5368: (arg0: unknown) => void;

    // 789 obf: e._yg
    readonly method_5370: () => boolean;

    // 789 obf: e._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5365?(): unknown;

    method_5367?(arg0: unknown): void;

    method_5369?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 789 obf: e.dfv._yj
        field_7207: boolean;
    }): void;

    loadStateInner?(arg0: { field_7207: boolean }): void;

    // 789 obf: e.dfv.<init>
    constructor(arg0: {
        // 789 obf: e._yl
        field_7206: number;
    }) {
        if (arg0.field_7206 === undefined) {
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

        this.method_5364 = () => {
            if (this.method_5365 !== undefined) {
                return this.method_5365();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5366 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5367 !== undefined) {
                this.method_5367(arg0);
            }
        };

        this.method_5368 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5369 !== undefined) {
                this.method_5369(arg0);
            }
        };

        this.method_5370 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7207: boolean }[]): void => {
            const var1_2: {
                // 789 obf: e.dfv._yj
                field_7207: boolean;
            } = {
                field_7207: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7207: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7207;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7206;
    }
}
