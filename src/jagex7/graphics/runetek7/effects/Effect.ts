// 854 obf: bootstrap.kz

// 854 obf: bootstrap.kz.a
// 854 obf: bootstrap.kz
export class Effect {
    // 854 obf: bootstrap.enable
    readonly enable: () => void;

    // 854 obf: bootstrap.disable
    readonly disable: () => void;

    // 854 obf: bootstrap._khw
    readonly isEnabled: () => boolean;

    // 854 obf: bootstrap._mqf
    readonly method_120: () => unknown;

    // 854 obf: bootstrap._mqh
    readonly method_122: (arg0: unknown) => void;

    // 854 obf: bootstrap._mqj
    readonly method_124: (arg0: unknown) => void;

    // 854 obf: bootstrap._mqk
    readonly method_126: () => boolean;

    // 854 obf: bootstrap._beq
    readonly method_64: () => void;

    readonly saveState;

    readonly method_127;

    method_118?(): void;

    method_119?(): void;

    method_121?(): unknown;

    method_123?(arg0: unknown): void;

    method_125?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 854 obf: bootstrap.kz._mqm
        field_84: boolean;
    }): void;

    loadStateInner?(arg0: { field_84: boolean }): void;

    // 854 obf: bootstrap.kz.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._czi
        field_83: number;
    }) {
        if (arg0.field_83 === undefined) {
            throw new Error('1489 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_118 !== undefined) {
                    this.method_118();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_119 !== undefined) {
                    this.method_119();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_120 = () => {
            if (this.method_121 !== undefined) {
                return this.method_121();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_122 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_123 !== undefined) {
                this.method_123(arg0);
            }
        };

        this.method_124 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_125 !== undefined) {
                this.method_125(arg0);
            }
        };

        this.method_126 = (): boolean => var4;

        this.method_64 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_84: boolean }[]): void => {
            const var1_2: {
                // 854 obf: bootstrap.kz._mqm
                field_84: boolean;
            } = {
                field_84: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_127 = (arg0: { field_84: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_84;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_83;
    }
}
