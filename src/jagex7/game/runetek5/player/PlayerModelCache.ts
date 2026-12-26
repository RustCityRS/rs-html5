import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 780 obf: bootstrap.bst.a
// 780 obf: bootstrap.bst
export class PlayerModelCache {
    readonly #field_1 = 4;
    readonly #field_2;

    // 780 obf: bootstrap.bst.<init>
    constructor() {
        this.#field_2 = new Array<{
            settings: {
                field_2718: unknown;
                field_2719: { field_2720: unknown; field_2721: unknown }[];
                field_2722: { method_779: (arg0: { method_779: unknown }) => unknown }[];
                field_2723: unknown[];
            };
            renderModel: { method_582: () => void };
            sourceModel: unknown;
        }>(this.#field_1);
    }

    // 780 obf: bootstrap.bst._mw
    method_2051(
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 780 obf: bootstrap._pcy
            field_2718: number;
            // 780 obf: bootstrap._pcz
            field_2719: { field_2720: unknown; field_2721: unknown }[];
            // 780 obf: bootstrap._pdb
            field_2722: { method_779: (arg0: unknown) => unknown }[];
            // 780 obf: bootstrap._pdc
            field_2723: unknown[];
        }
    ): undefined {
        if (arg0 === null || arg1 === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            if (this.#field_2[var1_2] !== undefined && this.#method_7575(this.#field_2[var1_2].settings, arg2)) {
                this.#method_7576(var1_2);
                return;
            }
        }
        let var2_2 = this.#field_2.length;
        if (var2_2 < this.#field_1) {
            var2_2++;
        } else if (this.#field_2[var2_2 - 1] !== undefined) {
            this.#field_2[var2_2 - 1].renderModel.method_582();
        }

        this.#method_7577(var2_2 - 1);
        arg0.method_574();
        this.#field_2[0] = {
            renderModel: arg0,
            sourceModel: arg1,
            settings: arg2
        };
    }

    // 780 obf: bootstrap.bst._ng
    method_2052(arg0: {
        // 780 obf: bootstrap._pcy
        field_2718: number;
        // 780 obf: bootstrap._pcz
        field_2719: { field_2720: unknown; field_2721: unknown }[];
        // 780 obf: bootstrap._pdb
        field_2722: { method_779: (arg0: unknown) => unknown }[];
        // 780 obf: bootstrap._pdc
        field_2723: unknown[];
    }): {
        settings: {
            field_2718: unknown;
            field_2719: { field_2720: unknown; field_2721: unknown }[];
            field_2722: { method_779: (arg0: { method_779: unknown }) => unknown }[];
            field_2723: unknown[];
        };
        renderModel: { method_582: () => void };
        sourceModel: unknown;
    } | null {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                if (this.#method_7575(this.#field_2[var1].settings, arg0)) {
                    this.#method_7576(var1);
                    return this.#field_2[0];
                }
            }
        }
        return null;
    }

    // 780 obf: bootstrap.bst._ni
    method_2053(): void {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_2[var1].renderModel.method_582();
            }
        }
        this.#field_2.length = 0;
    }

    // 780 obf: bootstrap.bst._iq
    method_607(): void {
        this.method_2053();
    }

    #method_7575(
        arg0: {
            // 780 obf: bootstrap._pcy
            field_2718: unknown;
            // 780 obf: bootstrap._pcz
            field_2719: { field_2720: unknown; field_2721: unknown }[];
            // 780 obf: bootstrap._pdb
            field_2722: { method_779: (arg0: { method_779: unknown }) => unknown }[];
            // 780 obf: bootstrap._pdc
            field_2723: unknown[];
        },
        arg1: {
            // 780 obf: bootstrap._pcy
            field_2718: number;
            // 780 obf: bootstrap._pcz
            field_2719: { field_2720: unknown; field_2721: unknown }[];
            // 780 obf: bootstrap._pdb
            field_2722: { method_779: (arg0: unknown) => unknown }[];
            // 780 obf: bootstrap._pdc
            field_2723: unknown[];
        }
    ): boolean {
        if (arg0.field_2718 !== arg1.field_2718) {
            return false;
        }
        if (!this.#method_7580(arg0.field_2719, arg1.field_2719)) {
            return false;
        }
        if (!this.#method_7578(arg0.field_2722, arg1.field_2722)) {
            return false;
        }
        if (!this.#method_7579(arg0.field_2723, arg1.field_2723)) {
            return false;
        }
        return true;
    }

    #method_7576(arg0: number) {
        if (arg0 === 0) {
            return;
        }
        const var1 = this.#field_2[arg0];
        this.#method_7577(arg0);
        this.#field_2[0] = var1;
    }

    #method_7577(arg0: number): void {
        for (let var1 = arg0; var1 > 0; var1--) {
            this.#field_2[var1] = this.#field_2[var1 - 1];
        }
    }

    #method_7578(
        arg0?: { method_779: (arg0: { method_779: unknown }) => unknown }[],
        arg1?: { method_779: (arg0: unknown) => unknown }[]
    ): boolean {
        if (arg0 === undefined) {
            return arg1 === undefined;
        }
        if (arg1 === undefined) {
            return false;
        }
        if (arg0 === null) {
            return arg1 === null;
        }
        if (arg1 === null) {
            return false;
        }
        if (arg0.length !== arg1.length) {
            return false;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (arg0[var1] === undefined || arg0[var1] === null || arg1[var1] === undefined || arg1[var1] === null) {
                if (arg0[var1] !== arg1[var1]) {
                    return false;
                }
            } else if (!arg0[var1].method_779(arg1[var1])) {
                return false;
            }
        }
        return true;
    }

    #method_7579(arg0?: unknown[], arg1?: unknown[]): boolean {
        if (arg0 === undefined) {
            return arg1 === undefined;
        }
        if (arg1 === undefined) {
            return false;
        }
        if (arg0 === null) {
            return arg1 === null;
        }
        if (arg1 === null) {
            return false;
        }
        if (arg0.length !== arg1.length) {
            return false;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (arg0[var1] !== arg1[var1]) {
                return false;
            }
        }
        return true;
    }

    #method_7580(arg0?: { field_2720: unknown; field_2721: unknown }[], arg1?: { field_2720: unknown; field_2721: unknown }[]): boolean {
        if (arg0 === undefined) {
            return arg1 === undefined;
        }
        if (arg1 === undefined) {
            return false;
        }
        if (arg0 === null) {
            return arg1 === null;
        }
        if (arg1 === null) {
            return false;
        }
        if (arg0.length !== arg1.length) {
            return false;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (arg0[var1] === undefined) {
                if (arg1[var1] !== undefined) {
                    return false;
                } else {
                    continue;
                }
            }
            if (arg1[var1] === undefined) {
                return false;
            }
            if (arg0[var1].field_2720 !== arg1[var1].field_2720) {
                return false;
            }
            if (arg0[var1].field_2721 !== arg1[var1].field_2721) {
                return false;
            }
        }
        return true;
    }
}
