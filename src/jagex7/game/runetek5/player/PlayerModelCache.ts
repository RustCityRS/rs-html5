import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 822 obf: bootstrap.wk.a
// 822 obf: bootstrap.wk
export class PlayerModelCache {
    readonly #field_1 = 4;
    readonly #field_2;

    // 822 obf: bootstrap.wk.<init>
    constructor() {
        this.#field_2 = new Array<{
            settings: {
                field_1092: unknown;
                field_1093: { field_1094: unknown; field_1095: unknown }[];
                field_1096: { method_1124: (arg0: { method_1124: unknown }) => unknown }[];
                field_1097: unknown[];
            };
            renderModel: { method_156: () => void };
            sourceModel: unknown;
        }>(this.#field_1);
    }

    // 822 obf: bootstrap.wk._nj
    method_1126(
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 822 obf: bootstrap._prs
            field_1092: number;
            // 822 obf: bootstrap._prt
            field_1093: { field_1094: unknown; field_1095: unknown }[];
            // 822 obf: bootstrap._prv
            field_1096: { method_1124: (arg0: unknown) => unknown }[];
            // 822 obf: bootstrap._prw
            field_1097: unknown[];
        }
    ): undefined {
        if (arg0 === null || arg1 === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            if (this.#field_2[var1_2] !== undefined && this.#method_7668(this.#field_2[var1_2].settings, arg2)) {
                this.#method_7669(var1_2);
                return;
            }
        }
        let var2_2 = this.#field_2.length;
        if (var2_2 < this.#field_1) {
            var2_2++;
        } else if (this.#field_2[var2_2 - 1] !== undefined) {
            this.#field_2[var2_2 - 1].renderModel.method_156();
        }

        this.#method_7670(var2_2 - 1);
        arg0.method_155();
        this.#field_2[0] = {
            renderModel: arg0,
            sourceModel: arg1,
            settings: arg2
        };
    }

    // 822 obf: bootstrap.wk._oa
    method_1127(arg0: {
        // 822 obf: bootstrap._prs
        field_1092: number;
        // 822 obf: bootstrap._prt
        field_1093: { field_1094: unknown; field_1095: unknown }[];
        // 822 obf: bootstrap._prv
        field_1096: { method_1124: (arg0: unknown) => unknown }[];
        // 822 obf: bootstrap._prw
        field_1097: unknown[];
    }): {
        settings: {
            field_1092: unknown;
            field_1093: { field_1094: unknown; field_1095: unknown }[];
            field_1096: { method_1124: (arg0: { method_1124: unknown }) => unknown }[];
            field_1097: unknown[];
        };
        renderModel: { method_156: () => void };
        sourceModel: unknown;
    } | null {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                if (this.#method_7668(this.#field_2[var1].settings, arg0)) {
                    this.#method_7669(var1);
                    return this.#field_2[0];
                }
            }
        }
        return null;
    }

    // 822 obf: bootstrap.wk._ob
    method_1128(): void {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_2[var1].renderModel.method_156();
            }
        }
        this.#field_2.length = 0;
    }

    // 822 obf: bootstrap.wk._jk
    method_150(): void {
        this.method_1128();
    }

    #method_7668(
        arg0: {
            // 822 obf: bootstrap._prs
            field_1092: unknown;
            // 822 obf: bootstrap._prt
            field_1093: { field_1094: unknown; field_1095: unknown }[];
            // 822 obf: bootstrap._prv
            field_1096: { method_1124: (arg0: { method_1124: unknown }) => unknown }[];
            // 822 obf: bootstrap._prw
            field_1097: unknown[];
        },
        arg1: {
            // 822 obf: bootstrap._prs
            field_1092: number;
            // 822 obf: bootstrap._prt
            field_1093: { field_1094: unknown; field_1095: unknown }[];
            // 822 obf: bootstrap._prv
            field_1096: { method_1124: (arg0: unknown) => unknown }[];
            // 822 obf: bootstrap._prw
            field_1097: unknown[];
        }
    ): boolean {
        if (arg0.field_1092 !== arg1.field_1092) {
            return false;
        }
        if (!this.#method_7673(arg0.field_1093, arg1.field_1093)) {
            return false;
        }
        if (!this.#method_7671(arg0.field_1096, arg1.field_1096)) {
            return false;
        }
        if (!this.#method_7672(arg0.field_1097, arg1.field_1097)) {
            return false;
        }
        return true;
    }

    #method_7669(arg0: number) {
        if (arg0 === 0) {
            return;
        }
        const var1 = this.#field_2[arg0];
        this.#method_7670(arg0);
        this.#field_2[0] = var1;
    }

    #method_7670(arg0: number): void {
        for (let var1 = arg0; var1 > 0; var1--) {
            this.#field_2[var1] = this.#field_2[var1 - 1];
        }
    }

    #method_7671(
        arg0?: { method_1124: (arg0: { method_1124: unknown }) => unknown }[],
        arg1?: { method_1124: (arg0: unknown) => unknown }[]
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
            } else if (!arg0[var1].method_1124(arg1[var1])) {
                return false;
            }
        }
        return true;
    }

    #method_7672(arg0?: unknown[], arg1?: unknown[]): boolean {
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

    #method_7673(arg0?: { field_1094: unknown; field_1095: unknown }[], arg1?: { field_1094: unknown; field_1095: unknown }[]): boolean {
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
            if (arg0[var1].field_1094 !== arg1[var1].field_1094) {
                return false;
            }
            if (arg0[var1].field_1095 !== arg1[var1].field_1095) {
                return false;
            }
        }
        return true;
    }
}
