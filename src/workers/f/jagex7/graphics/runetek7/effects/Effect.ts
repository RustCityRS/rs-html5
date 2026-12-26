// 789 obf: f.enl

// 789 obf: f.enl.a
// 789 obf: f.enl
export class Effect {
    // 789 obf: f.enable
    readonly enable: () => void;

    // 789 obf: f.disable
    readonly disable: () => void;

    // 789 obf: f._xv
    readonly isEnabled: () => boolean;

    // 789 obf: f._xw
    readonly method_6406: () => unknown;

    // 789 obf: f._yd
    readonly method_6408: (arg0: unknown) => void;

    // 789 obf: f._ye
    readonly method_6410: (arg0: unknown) => void;

    // 789 obf: f._yg
    readonly method_6412: () => boolean;

    // 789 obf: f._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_6407?(): unknown;

    method_6409?(arg0: unknown): void;

    method_6411?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 789 obf: f.enl._yj
        field_8641: boolean;
    }): void;

    loadStateInner?(arg0: { field_8641: boolean }): void;

    // 789 obf: f.enl.<init>
    constructor(arg0: {
        // 789 obf: f._yl
        field_8640: number;
    }) {
        if (arg0.field_8640 === undefined) {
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

        this.method_6406 = () => {
            if (this.method_6407 !== undefined) {
                return this.method_6407();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_6408 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_6409 !== undefined) {
                this.method_6409(arg0);
            }
        };

        this.method_6410 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_6411 !== undefined) {
                this.method_6411(arg0);
            }
        };

        this.method_6412 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_8641: boolean }[]): void => {
            const var1_2: {
                // 789 obf: f.enl._yj
                field_8641: boolean;
            } = {
                field_8641: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_8641: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_8641;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_8640;
    }
}
