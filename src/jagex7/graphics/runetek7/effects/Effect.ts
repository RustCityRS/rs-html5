// 855 obf: bootstrap.bsg

// 855 obf: bootstrap.bsg.a
// 855 obf: bootstrap.bsg
export class Effect {
    // 855 obf: bootstrap.enable
    readonly enable: () => void;

    // 855 obf: bootstrap.disable
    readonly disable: () => void;

    // 855 obf: bootstrap._kik
    readonly isEnabled: () => boolean;

    // 855 obf: bootstrap._mqs
    readonly method_373: () => unknown;

    // 855 obf: bootstrap._mqu
    readonly method_375: (arg0: unknown) => void;

    // 855 obf: bootstrap._mqw
    readonly method_377: (arg0: unknown) => void;

    // 855 obf: bootstrap._mqx
    readonly method_379: () => boolean;

    // 855 obf: bootstrap._bel
    readonly method_380: () => void;

    readonly saveState;

    readonly method_381;

    method_371?(): void;

    method_372?(): void;

    method_374?(): unknown;

    method_376?(arg0: unknown): void;

    method_378?(arg0: unknown): void;

    clearInner?(): void;

    saveStateInner?(arg0: {
        // 855 obf: bootstrap.bsg._mqz
        field_663: boolean;
    }): void;

    loadStateInner?(arg0: { field_663: boolean }): void;

    // 855 obf: bootstrap.bsg.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cza
        field_662: number;
    }) {
        if (arg0.field_662 === undefined) {
            throw new Error('1280 ');
        }

        let var2: number;
        let var3 = false;
        this.enable = (): void => {
            if (!var3) {
                var3 = true;
                if (this.method_371 !== undefined) {
                    this.method_371();
                }
            }
        };

        this.disable = (): void => {
            if (var3) {
                var3 = false;
                if (this.method_372 !== undefined) {
                    this.method_372();
                }
            }
        };

        this.isEnabled = (): boolean => var3;

        this.method_373 = () => {
            if (this.method_374 !== undefined) {
                return this.method_374();
            } else {
                return false;
            }
        };
        let var4 = false;
        this.method_375 = (arg0: unknown): void => {
            var4 = true;
            if (this.method_376 !== undefined) {
                this.method_376(arg0);
            }
        };

        this.method_377 = (arg0: unknown): void => {
            var4 = false;
            if (this.method_378 !== undefined) {
                this.method_378(arg0);
            }
        };

        this.method_379 = (): boolean => var4;

        this.method_380 = (): void => {
            var3 = false;
            var4 = false;
            if (this.clearInner !== undefined) {
                this.clearInner();
            }
        };

        this.saveState = (arg0: { field_663: boolean }[]): void => {
            const var1_2: {
                // 855 obf: bootstrap.bsg._mqz
                field_663: boolean;
            } = {
                field_663: var3
            };

            if (this.saveStateInner !== undefined) {
                this.saveStateInner(var1_2);
            }
            arg0[var2] = var1_2;
        };

        this.method_381 = (arg0: { field_663: boolean }[]): void => {
            const var1_2 = arg0[var2];
            var3 = var1_2.field_663;
            if (this.loadStateInner !== undefined) {
                this.loadStateInner(var1_2);
            }
        };
        var2 = arg0.field_662;
    }
}
