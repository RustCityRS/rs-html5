import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 831 obf: bootstrap.bfc.a
// 831 obf: bootstrap.bfc
export class PlayerModelCache {
    readonly #field_1 = 4;
    readonly #field_2;

    // 831 obf: bootstrap.bfc.<init>
    constructor() {
        this.#field_2 = new Array<{
            settings: {
                field_2191: unknown;
                field_2192: { field_2193: unknown; field_2194: unknown }[];
                field_2195: { method_336: (arg0: { method_336: unknown }) => unknown }[];
                field_2196: unknown[];
            };
            renderModel: { method_418: () => void };
            sourceModel: unknown;
        }>(this.#field_1);
    }

    // 831 obf: bootstrap.bfc._oc
    method_1704(
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 831 obf: bootstrap._pzd
            field_2191: number;
            // 831 obf: bootstrap._pze
            field_2192: { field_2193: unknown; field_2194: unknown }[];
            // 831 obf: bootstrap._pzf
            field_2195: { method_336: (arg0: unknown) => unknown }[];
            // 831 obf: bootstrap._pzg
            field_2196: unknown[];
        }
    ): undefined {
        if (arg0 === null || arg1 === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            if (this.#field_2[var1_2] !== undefined && this.#method_7816(this.#field_2[var1_2].settings, arg2)) {
                this.#method_7817(var1_2);
                return;
            }
        }
        let var2_2 = this.#field_2.length;
        if (var2_2 < this.#field_1) {
            var2_2++;
        } else if (this.#field_2[var2_2 - 1] !== undefined) {
            this.#field_2[var2_2 - 1].renderModel.method_418();
        }

        this.#method_7818(var2_2 - 1);
        arg0.method_417();
        this.#field_2[0] = {
            renderModel: arg0,
            sourceModel: arg1,
            settings: arg2
        };
    }

    // 831 obf: bootstrap.bfc._oi
    method_1705(arg0: {
        // 831 obf: bootstrap._pzd
        field_2191: number;
        // 831 obf: bootstrap._pze
        field_2192: { field_2193: unknown; field_2194: unknown }[];
        // 831 obf: bootstrap._pzf
        field_2195: { method_336: (arg0: unknown) => unknown }[];
        // 831 obf: bootstrap._pzg
        field_2196: unknown[];
    }): {
        settings: {
            field_2191: unknown;
            field_2192: { field_2193: unknown; field_2194: unknown }[];
            field_2195: { method_336: (arg0: { method_336: unknown }) => unknown }[];
            field_2196: unknown[];
        };
        renderModel: { method_418: () => void };
        sourceModel: unknown;
    } | null {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                if (this.#method_7816(this.#field_2[var1].settings, arg0)) {
                    this.#method_7817(var1);
                    return this.#field_2[0];
                }
            }
        }
        return null;
    }

    // 831 obf: bootstrap.bfc._oj
    method_1706(): void {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_2[var1].renderModel.method_418();
            }
        }
        this.#field_2.length = 0;
    }

    // 831 obf: bootstrap.bfc._je
    method_420(): void {
        this.method_1706();
    }

    #method_7816(
        arg0: {
            // 831 obf: bootstrap._pzd
            field_2191: unknown;
            // 831 obf: bootstrap._pze
            field_2192: { field_2193: unknown; field_2194: unknown }[];
            // 831 obf: bootstrap._pzf
            field_2195: { method_336: (arg0: { method_336: unknown }) => unknown }[];
            // 831 obf: bootstrap._pzg
            field_2196: unknown[];
        },
        arg1: {
            // 831 obf: bootstrap._pzd
            field_2191: number;
            // 831 obf: bootstrap._pze
            field_2192: { field_2193: unknown; field_2194: unknown }[];
            // 831 obf: bootstrap._pzf
            field_2195: { method_336: (arg0: unknown) => unknown }[];
            // 831 obf: bootstrap._pzg
            field_2196: unknown[];
        }
    ): boolean {
        if (arg0.field_2191 !== arg1.field_2191) {
            return false;
        }
        if (!this.#method_7821(arg0.field_2192, arg1.field_2192)) {
            return false;
        }
        if (!this.#method_7819(arg0.field_2195, arg1.field_2195)) {
            return false;
        }
        if (!this.#method_7820(arg0.field_2196, arg1.field_2196)) {
            return false;
        }
        return true;
    }

    #method_7817(arg0: number) {
        if (arg0 === 0) {
            return;
        }
        const var1 = this.#field_2[arg0];
        this.#method_7818(arg0);
        this.#field_2[0] = var1;
    }

    #method_7818(arg0: number): void {
        for (let var1 = arg0; var1 > 0; var1--) {
            this.#field_2[var1] = this.#field_2[var1 - 1];
        }
    }

    #method_7819(
        arg0?: { method_336: (arg0: { method_336: unknown }) => unknown }[],
        arg1?: { method_336: (arg0: unknown) => unknown }[]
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
            } else if (!arg0[var1].method_336(arg1[var1])) {
                return false;
            }
        }
        return true;
    }

    #method_7820(arg0?: unknown[], arg1?: unknown[]): boolean {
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

    #method_7821(arg0?: { field_2193: unknown; field_2194: unknown }[], arg1?: { field_2193: unknown; field_2194: unknown }[]): boolean {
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
            if (arg0[var1].field_2193 !== arg1[var1].field_2193) {
                return false;
            }
            if (arg0[var1].field_2194 !== arg1[var1].field_2194) {
                return false;
            }
        }
        return true;
    }
}
