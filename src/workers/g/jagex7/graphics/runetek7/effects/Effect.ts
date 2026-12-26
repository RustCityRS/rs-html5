// 858 obf: g.enl

// 858 obf: g.enl.a
// 858 obf: g.enl
export class Effect {
    // 858 obf: g.enable
    readonly enable: () => void;

    // 858 obf: g.disable
    readonly disable: () => void;

    // 858 obf: g._xv
    readonly isEnabled: () => boolean;

    // 858 obf: g._xw
    readonly method_5362: () => unknown;

    // 858 obf: g._yd
    readonly method_5364: (arg0: unknown) => void;

    // 858 obf: g._ye
    readonly method_5366: (arg0: unknown) => void;

    // 858 obf: g._yg
    readonly method_5368: () => boolean;

    // 858 obf: g._yh
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_5363?(): unknown;

    method_5365?(arg0: unknown): void;

    method_5367?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 858 obf: g.enl._yj
        field_7125: boolean;
    }): void;

    loadStateInner?(arg0: { field_7125: boolean }): void;

    // 858 obf: g.enl.<init>
    constructor(arg0: {
        // 858 obf: g._yl
        field_7124: number;
    }) {
        if (arg0.field_7124 === undefined) {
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

        this.method_5362 = () => {
            if (this.method_5363 !== undefined) {
                return this.method_5363();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_5364 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_5365 !== undefined) {
                this.method_5365(arg0);
            }
        };

        this.method_5366 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_5367 !== undefined) {
                this.method_5367(arg0);
            }
        };

        this.method_5368 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_7125: boolean }[]): void => {
            const var1_2: {
                // 858 obf: g.enl._yj
                field_7125: boolean;
            } = {
                field_7125: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_7125: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_7125;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_7124;
    }
}
