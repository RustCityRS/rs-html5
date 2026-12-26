// 858 obf: bootstrap.byj

// 858 obf: bootstrap.byj.a
// 858 obf: bootstrap.byj
export class Effect {
    // 858 obf: bootstrap.enable
    readonly enable: () => void;

    // 858 obf: bootstrap.disable
    readonly disable: () => void;

    // 858 obf: bootstrap._kik
    readonly isEnabled: () => boolean;

    // 858 obf: bootstrap._mqo
    readonly method_179: () => unknown;

    // 858 obf: bootstrap._mqq
    readonly method_181: (arg0: unknown) => void;

    // 858 obf: bootstrap._mqs
    readonly method_183: (arg0: unknown) => void;

    // 858 obf: bootstrap._mqu
    readonly method_185: () => boolean;

    // 858 obf: bootstrap._bff
    readonly reset: () => void;

    readonly saveState;

    readonly loadState;

    enableInner?(): void;

    disableInner?(): void;

    method_180?(): unknown;

    method_182?(arg0: unknown): void;

    method_184?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 858 obf: bootstrap.byj._mqv
        field_340: boolean;
    }): void;

    loadStateInner?(arg0: { field_340: boolean }): void;

    // 858 obf: bootstrap.byj.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._czr
        field_339: number;
    }) {
        if (arg0.field_339 === undefined) {
            throw new Error('1353 ');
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

        this.method_179 = () => {
            if (this.method_180 !== undefined) {
                return this.method_180();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_181 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_182 !== undefined) {
                this.method_182(arg0);
            }
        };

        this.method_183 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_184 !== undefined) {
                this.method_184(arg0);
            }
        };

        this.method_185 = (): boolean => var4;

        this.reset = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_340: boolean }[]): void => {
            const var1_2: {
                // 858 obf: bootstrap.byj._mqv
                field_340: boolean;
            } = {
                field_340: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.loadState = (arg0: { field_340: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_340;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_339;
    }
}
