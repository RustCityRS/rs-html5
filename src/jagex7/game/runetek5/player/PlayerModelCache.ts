import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 789 obf: bootstrap.buq.a
// 789 obf: bootstrap.buq
export class PlayerModelCache {
    readonly #field_1 = 4;
    readonly #field_2;

    // 789 obf: bootstrap.buq.<init>
    constructor() {
        this.#field_2 = new Array<{
            settings: {
                field_1559: unknown;
                field_1560: { field_1561: unknown; field_1562: unknown }[];
                field_1563: { method_41: (arg0: { method_41: unknown }) => unknown }[];
                field_1564: unknown[];
            };
            renderModel: { method_167: () => void };
            sourceModel: unknown;
        }>(this.#field_1);
    }

    // 789 obf: bootstrap.buq._nh
    method_1545(
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 789 obf: bootstrap._pju
            field_1559: number;
            // 789 obf: bootstrap._pjv
            field_1560: { field_1561: unknown; field_1562: unknown }[];
            // 789 obf: bootstrap._pjx
            field_1563: { method_41: (arg0: unknown) => unknown }[];
            // 789 obf: bootstrap._pjz
            field_1564: unknown[];
        }
    ): undefined {
        if (arg0 === null || arg1 === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            if (this.#field_2[var1_2] !== undefined && this.#method_7661(this.#field_2[var1_2].settings, arg2)) {
                this.#method_7662(var1_2);
                return;
            }
        }
        let var2_2 = this.#field_2.length;
        if (var2_2 < this.#field_1) {
            var2_2++;
        } else if (this.#field_2[var2_2 - 1] !== undefined) {
            this.#field_2[var2_2 - 1].renderModel.method_167();
        }

        this.#method_7663(var2_2 - 1);
        arg0.method_166();
        this.#field_2[0] = {
            renderModel: arg0,
            sourceModel: arg1,
            settings: arg2
        };
    }

    // 789 obf: bootstrap.buq._ns
    method_1546(arg0: {
        // 789 obf: bootstrap._pju
        field_1559: number;
        // 789 obf: bootstrap._pjv
        field_1560: { field_1561: unknown; field_1562: unknown }[];
        // 789 obf: bootstrap._pjx
        field_1563: { method_41: (arg0: unknown) => unknown }[];
        // 789 obf: bootstrap._pjz
        field_1564: unknown[];
    }): {
        settings: {
            field_1559: unknown;
            field_1560: { field_1561: unknown; field_1562: unknown }[];
            field_1563: { method_41: (arg0: { method_41: unknown }) => unknown }[];
            field_1564: unknown[];
        };
        renderModel: { method_167: () => void };
        sourceModel: unknown;
    } | null {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                if (this.#method_7661(this.#field_2[var1].settings, arg0)) {
                    this.#method_7662(var1);
                    return this.#field_2[0];
                }
            }
        }
        return null;
    }

    // 789 obf: bootstrap.buq._nv
    method_1547(): void {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_2[var1].renderModel.method_167();
            }
        }
        this.#field_2.length = 0;
    }

    // 789 obf: bootstrap.buq._jc
    method_135(): void {
        this.method_1547();
    }

    #method_7661(
        arg0: {
            // 789 obf: bootstrap._pju
            field_1559: unknown;
            // 789 obf: bootstrap._pjv
            field_1560: { field_1561: unknown; field_1562: unknown }[];
            // 789 obf: bootstrap._pjx
            field_1563: { method_41: (arg0: { method_41: unknown }) => unknown }[];
            // 789 obf: bootstrap._pjz
            field_1564: unknown[];
        },
        arg1: {
            // 789 obf: bootstrap._pju
            field_1559: number;
            // 789 obf: bootstrap._pjv
            field_1560: { field_1561: unknown; field_1562: unknown }[];
            // 789 obf: bootstrap._pjx
            field_1563: { method_41: (arg0: unknown) => unknown }[];
            // 789 obf: bootstrap._pjz
            field_1564: unknown[];
        }
    ): boolean {
        if (arg0.field_1559 !== arg1.field_1559) {
            return false;
        }
        if (!this.#method_7666(arg0.field_1560, arg1.field_1560)) {
            return false;
        }
        if (!this.#method_7664(arg0.field_1563, arg1.field_1563)) {
            return false;
        }
        if (!this.#method_7665(arg0.field_1564, arg1.field_1564)) {
            return false;
        }
        return true;
    }

    #method_7662(arg0: number) {
        if (arg0 === 0) {
            return;
        }
        const var1 = this.#field_2[arg0];
        this.#method_7663(arg0);
        this.#field_2[0] = var1;
    }

    #method_7663(arg0: number): void {
        for (let var1 = arg0; var1 > 0; var1--) {
            this.#field_2[var1] = this.#field_2[var1 - 1];
        }
    }

    #method_7664(
        arg0?: { method_41: (arg0: { method_41: unknown }) => unknown }[],
        arg1?: { method_41: (arg0: unknown) => unknown }[]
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
            } else if (!arg0[var1].method_41(arg1[var1])) {
                return false;
            }
        }
        return true;
    }

    #method_7665(arg0?: unknown[], arg1?: unknown[]): boolean {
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

    #method_7666(arg0?: { field_1561: unknown; field_1562: unknown }[], arg1?: { field_1561: unknown; field_1562: unknown }[]): boolean {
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
            if (arg0[var1].field_1561 !== arg1[var1].field_1561) {
                return false;
            }
            if (arg0[var1].field_1562 !== arg1[var1].field_1562) {
                return false;
            }
        }
        return true;
    }
}
