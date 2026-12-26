// 831 obf: bootstrap.btr

// 831 obf: bootstrap.btr.a
// 831 obf: bootstrap.btr
export class Effect {
    // 831 obf: bootstrap.enable
    readonly enable: () => void;

    // 831 obf: bootstrap.disable
    readonly disable: () => void;

    // 831 obf: bootstrap._kkl
    readonly isEnabled: () => boolean;

    // 831 obf: bootstrap._msm
    readonly method_350: () => unknown;

    // 831 obf: bootstrap._msn
    readonly method_352: (arg0: unknown) => void;

    // 831 obf: bootstrap._msp
    readonly method_354: (arg0: unknown) => void;

    // 831 obf: bootstrap._msq
    readonly method_356: () => boolean;

    // 831 obf: bootstrap._bfn
    readonly method_154: () => void;

    readonly saveState;

    readonly method_357;

    method_348?(): void;

    method_349?(): void;

    method_351?(): unknown;

    method_353?(arg0: unknown): void;

    method_355?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 831 obf: bootstrap.btr._mss
        field_935: boolean;
    }): void;

    loadStateInner?(arg0: { field_935: boolean }): void;

    // 831 obf: bootstrap.btr.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cza
        field_934: number;
    }) {
        if (arg0.field_934 === undefined) {
            throw new Error('488 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_348 !== undefined) {
                    this.method_348();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_349 !== undefined) {
                    this.method_349();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_350 = () => {
            if (this.method_351 !== undefined) {
                return this.method_351();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_352 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_353 !== undefined) {
                this.method_353(arg0);
            }
        };

        this.method_354 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_355 !== undefined) {
                this.method_355(arg0);
            }
        };

        this.method_356 = (): boolean => var4;

        this.method_154 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_935: boolean }[]): void => {
            const var1_2: {
                // 831 obf: bootstrap.btr._mss
                field_935: boolean;
            } = {
                field_935: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_357 = (arg0: { field_935: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_935;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_934;
    }
}
