// 780 obf: bootstrap.bpg

// 780 obf: bootstrap.bpg.a
// 780 obf: bootstrap.bpg
export class Effect {
    // 780 obf: bootstrap.enable
    readonly enable: () => void;

    // 780 obf: bootstrap.disable
    readonly disable: () => void;

    // 780 obf: bootstrap._jws
    readonly isEnabled: () => boolean;

    // 780 obf: bootstrap._mcd
    readonly method_172: () => unknown;

    // 780 obf: bootstrap._mce
    readonly method_174: (arg0: unknown) => void;

    // 780 obf: bootstrap._mcf
    readonly method_176: (arg0: unknown) => void;

    // 780 obf: bootstrap._mch
    readonly method_178: () => boolean;

    // 780 obf: bootstrap._bkr
    readonly method_179: () => void;

    readonly saveState;

    readonly method_180;

    method_170?(): void;

    method_171?(): void;

    method_173?(): unknown;

    method_175?(arg0: unknown): void;

    method_177?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 780 obf: bootstrap.bpg._mci
        field_398: boolean;
    }): void;

    loadStateInner?(arg0: { field_398: boolean }): void;

    // 780 obf: bootstrap.bpg.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._cxh
        field_397: number;
    }) {
        if (arg0.field_397 === undefined) {
            throw new Error('1104 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_170 !== undefined) {
                    this.method_170();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_171 !== undefined) {
                    this.method_171();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_172 = () => {
            if (this.method_173 !== undefined) {
                return this.method_173();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_174 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_175 !== undefined) {
                this.method_175(arg0);
            }
        };

        this.method_176 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_177 !== undefined) {
                this.method_177(arg0);
            }
        };

        this.method_178 = (): boolean => var4;

        this.method_179 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_398: boolean }[]): void => {
            const var1_2: {
                // 780 obf: bootstrap.bpg._mci
                field_398: boolean;
            } = {
                field_398: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_180 = (arg0: { field_398: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_398;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_397;
    }
}
