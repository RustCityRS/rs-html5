import type { class_44 } from './class_44';

// 783 obf: bootstrap.bfs.b
// 783 obf: bootstrap.bfs
export class class_19 {
    // 783 obf: bootstrap.bfs._lav
    readonly method_1883: (arg0: {
        // 783 obf: bootstrap._he
        method_2309: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._gy
        method_2310: () => { getID: () => number };
    }) => unknown;
    #field_1: Record<number, unknown>;

    // 783 obf: bootstrap.bfs.<init>
    constructor(arg0?: unknown) {
        this.#field_1 = {};
        this.method_1883 = (arg0: {
            // 783 obf: bootstrap._he
            method_2309: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._gy
            method_2310: () => { getID: () => number };
        }) => arg0.method_2309(this.#field_1[arg0.method_2310().getID()]);
    }

    // 783 obf: bootstrap.bfs._lao
    method_1885(arg0: { getID: () => number; method_1833: () => unknown }): unknown {
        const var1_2 = this.#field_1[arg0.getID()];
        if (var1_2 === undefined) {
            return arg0.method_1833();
        } else {
            return var1_2;
        }
    }

    // 783 obf: bootstrap.bfs._las
    method_2312(
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1: unknown
    ): void {
        this.#field_1[arg0.getID()] = arg1;
    }

    // 783 obf: bootstrap.bfs._maw
    method_2313(arg0: number): unknown {
        return this.#field_1[arg0];
    }

    // 783 obf: bootstrap.bfs._may
    method_1918(arg0: number, arg1: unknown): void {
        this.#field_1[arg0] = arg1;
    }

    // 783 obf: bootstrap.bfs._lax
    method_2314(
        arg0: {
            // 783 obf: bootstrap._gy
            method_2310: () => class_44;

            // 783 obf: bootstrap._hf
            method_2311: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg1: unknown
    ): void {
        const var1 = arg0.method_2310();
        this.method_2312(var1, arg0.method_2311(this.method_1885(var1), arg1));
    }

    // 783 obf: bootstrap.bfs.clear
    clear(): void {
        this.#field_1 = {};
    }
}
