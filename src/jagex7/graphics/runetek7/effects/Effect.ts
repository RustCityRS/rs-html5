// 789 obf: bootstrap.bkh

// 789 obf: bootstrap.bkh.a
// 789 obf: bootstrap.bkh
export class Effect {
    // 789 obf: bootstrap.enable
    readonly enable: () => void;

    // 789 obf: bootstrap.disable
    readonly disable: () => void;

    // 789 obf: bootstrap._jzu
    readonly isEnabled: () => boolean;

    // 789 obf: bootstrap._mgy
    readonly method_453: () => unknown;

    // 789 obf: bootstrap._mha
    readonly method_455: (arg0: unknown) => void;

    // 789 obf: bootstrap._mhb
    readonly method_457: (arg0: unknown) => void;

    // 789 obf: bootstrap._mhc
    readonly method_459: () => boolean;

    // 789 obf: bootstrap._bkh
    readonly method_444: () => void;

    readonly saveState;

    readonly method_460;

    method_451?(): void;

    method_452?(): void;

    method_454?(): unknown;

    method_456?(arg0: unknown): void;

    method_458?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 789 obf: bootstrap.bkh._mhe
        field_629: boolean;
    }): void;

    loadStateInner?(arg0: { field_629: boolean }): void;

    // 789 obf: bootstrap.bkh.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._cyh
        field_628: number;
    }) {
        if (arg0.field_628 === undefined) {
            throw new Error('920 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_451 !== undefined) {
                    this.method_451();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_452 !== undefined) {
                    this.method_452();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_453 = () => {
            if (this.method_454 !== undefined) {
                return this.method_454();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_455 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_456 !== undefined) {
                this.method_456(arg0);
            }
        };

        this.method_457 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_458 !== undefined) {
                this.method_458(arg0);
            }
        };

        this.method_459 = (): boolean => var4;

        this.method_444 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_629: boolean }[]): void => {
            const var1_2: {
                // 789 obf: bootstrap.bkh._mhe
                field_629: boolean;
            } = {
                field_629: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_460 = (arg0: { field_629: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_629;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_628;
    }
}
