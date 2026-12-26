// 783 obf: bootstrap.vr

// 783 obf: bootstrap.vr.a
// 783 obf: bootstrap.vr
export class Effect {
    // 783 obf: bootstrap.enable
    readonly enable: () => void;

    // 783 obf: bootstrap.disable
    readonly disable: () => void;

    // 783 obf: bootstrap._jxh
    readonly isEnabled: () => boolean;

    // 783 obf: bootstrap._mbj
    readonly method_701: () => unknown;

    // 783 obf: bootstrap._mbl
    readonly method_703: (arg0: unknown) => void;

    // 783 obf: bootstrap._mbm
    readonly method_705: (arg0: unknown) => void;

    // 783 obf: bootstrap._mbo
    readonly method_707: () => boolean;

    // 783 obf: bootstrap._bki
    readonly method_388: () => void;

    readonly saveState;

    readonly method_708;

    method_699?(): void;

    method_700?(): void;

    method_702?(): unknown;

    method_704?(arg0: unknown): void;

    method_706?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 783 obf: bootstrap.vr._mbp
        field_917: boolean;
    }): void;

    loadStateInner?(arg0: { field_917: boolean }): void;

    // 783 obf: bootstrap.vr.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._cxj
        field_916: number;
    }) {
        if (arg0.field_916 === undefined) {
            throw new Error('1381 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_699 !== undefined) {
                    this.method_699();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_700 !== undefined) {
                    this.method_700();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_701 = () => {
            if (this.method_702 !== undefined) {
                return this.method_702();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_703 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_704 !== undefined) {
                this.method_704(arg0);
            }
        };

        this.method_705 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_706 !== undefined) {
                this.method_706(arg0);
            }
        };

        this.method_707 = (): boolean => var4;

        this.method_388 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_917: boolean }[]): void => {
            const var1_2: {
                // 783 obf: bootstrap.vr._mbp
                field_917: boolean;
            } = {
                field_917: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_708 = (arg0: { field_917: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_917;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_916;
    }
}
