import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 783 obf: bootstrap.fw.a
// 783 obf: bootstrap.fw
export class PlayerModelCache {
    readonly #field_1 = 4;
    readonly #field_2;

    // 783 obf: bootstrap.fw.<init>
    constructor() {
        this.#field_2 = new Array<{
            settings: {
                field_2881: unknown;
                field_2882: { field_2883: unknown; field_2884: unknown }[];
                field_2885: { method_1759: (arg0: { method_1759: unknown }) => unknown }[];
                field_2886: unknown[];
            };
            renderModel: { method_66: () => void };
            sourceModel: unknown;
        }>(this.#field_1);
    }

    // 783 obf: bootstrap.fw._nh
    method_2453(
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 783 obf: bootstrap._pci
            field_2881: number;
            // 783 obf: bootstrap._pck
            field_2882: { field_2883: unknown; field_2884: unknown }[];
            // 783 obf: bootstrap._pcm
            field_2885: { method_1759: (arg0: unknown) => unknown }[];
            // 783 obf: bootstrap._pco
            field_2886: unknown[];
        }
    ): undefined {
        if (arg0 === null || arg1 === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            if (this.#field_2[var1_2] !== undefined && this.#method_7588(this.#field_2[var1_2].settings, arg2)) {
                this.#method_7589(var1_2);
                return;
            }
        }
        let var2_2 = this.#field_2.length;
        if (var2_2 < this.#field_1) {
            var2_2++;
        } else if (this.#field_2[var2_2 - 1] !== undefined) {
            this.#field_2[var2_2 - 1].renderModel.method_66();
        }

        this.#method_7590(var2_2 - 1);
        arg0.method_65();
        this.#field_2[0] = {
            renderModel: arg0,
            sourceModel: arg1,
            settings: arg2
        };
    }

    // 783 obf: bootstrap.fw._ns
    method_2454(arg0: {
        // 783 obf: bootstrap._pci
        field_2881: number;
        // 783 obf: bootstrap._pck
        field_2882: { field_2883: unknown; field_2884: unknown }[];
        // 783 obf: bootstrap._pcm
        field_2885: { method_1759: (arg0: unknown) => unknown }[];
        // 783 obf: bootstrap._pco
        field_2886: unknown[];
    }): {
        settings: {
            field_2881: unknown;
            field_2882: { field_2883: unknown; field_2884: unknown }[];
            field_2885: { method_1759: (arg0: { method_1759: unknown }) => unknown }[];
            field_2886: unknown[];
        };
        renderModel: { method_66: () => void };
        sourceModel: unknown;
    } | null {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                if (this.#method_7588(this.#field_2[var1].settings, arg0)) {
                    this.#method_7589(var1);
                    return this.#field_2[0];
                }
            }
        }
        return null;
    }

    // 783 obf: bootstrap.fw._nu
    method_2455(): void {
        for (let var1 = 0; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_2[var1].renderModel.method_66();
            }
        }
        this.#field_2.length = 0;
    }

    // 783 obf: bootstrap.fw._it
    method_68(): void {
        this.method_2455();
    }

    #method_7588(
        arg0: {
            // 783 obf: bootstrap._pci
            field_2881: unknown;
            // 783 obf: bootstrap._pck
            field_2882: { field_2883: unknown; field_2884: unknown }[];
            // 783 obf: bootstrap._pcm
            field_2885: { method_1759: (arg0: { method_1759: unknown }) => unknown }[];
            // 783 obf: bootstrap._pco
            field_2886: unknown[];
        },
        arg1: {
            // 783 obf: bootstrap._pci
            field_2881: number;
            // 783 obf: bootstrap._pck
            field_2882: { field_2883: unknown; field_2884: unknown }[];
            // 783 obf: bootstrap._pcm
            field_2885: { method_1759: (arg0: unknown) => unknown }[];
            // 783 obf: bootstrap._pco
            field_2886: unknown[];
        }
    ): boolean {
        if (arg0.field_2881 !== arg1.field_2881) {
            return false;
        }
        if (!this.#method_7593(arg0.field_2882, arg1.field_2882)) {
            return false;
        }
        if (!this.#method_7591(arg0.field_2885, arg1.field_2885)) {
            return false;
        }
        if (!this.#method_7592(arg0.field_2886, arg1.field_2886)) {
            return false;
        }
        return true;
    }

    #method_7589(arg0: number) {
        if (arg0 === 0) {
            return;
        }
        const var1 = this.#field_2[arg0];
        this.#method_7590(arg0);
        this.#field_2[0] = var1;
    }

    #method_7590(arg0: number): void {
        for (let var1 = arg0; var1 > 0; var1--) {
            this.#field_2[var1] = this.#field_2[var1 - 1];
        }
    }

    #method_7591(
        arg0?: { method_1759: (arg0: { method_1759: unknown }) => unknown }[],
        arg1?: { method_1759: (arg0: unknown) => unknown }[]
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
            } else if (!arg0[var1].method_1759(arg1[var1])) {
                return false;
            }
        }
        return true;
    }

    #method_7592(arg0?: unknown[], arg1?: unknown[]): boolean {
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

    #method_7593(arg0?: { field_2883: unknown; field_2884: unknown }[], arg1?: { field_2883: unknown; field_2884: unknown }[]): boolean {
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
            if (arg0[var1].field_2883 !== arg1[var1].field_2883) {
                return false;
            }
            if (arg0[var1].field_2884 !== arg1[var1].field_2884) {
                return false;
            }
        }
        return true;
    }
}
