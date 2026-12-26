// 831 obf: bootstrap.dk.c
// 831 obf: bootstrap.dk
export class RenderResourceTracker {
    // Candidate method: _qan = getStats
    // 831 obf: bootstrap.dk.g
    static readonly #field_4526 = false;

    // 831 obf: bootstrap.dk.e
    static #field_4527 = 1;

    // 831 obf: bootstrap.dk.b
    static #field_4528 = 0;

    // 831 obf: bootstrap.dk.h
    static #field_4529: unknown[] | null = null;

    // 831 obf: bootstrap.dk.a
    static readonly #field_4530 = {
        // 831 obf: bootstrap.dk._pzv
        field_864: 0,
        // 831 obf: bootstrap.dk._pzw
        field_865: 0,
        // 831 obf: bootstrap.dk._pzx
        texMemoryUsage: 0,
        // 831 obf: bootstrap.dk._pzz
        field_866: 0,
        // 831 obf: bootstrap.dk._qab
        field_867: 0,
        // 831 obf: bootstrap.dk._qad
        vboMemoryUsage: 0,
        // 831 obf: bootstrap.dk._qaf
        field_868: 0,
        // 831 obf: bootstrap.dk._qag
        field_869: 0,
        // 831 obf: bootstrap.dk._qah
        field_870: 0,
        // 831 obf: bootstrap.dk._qai
        fboMemoryUsage: 0
    } as {
        // 831 obf: bootstrap._pzv
        field_864: number;
        // 831 obf: bootstrap._pzw
        field_865: number;
        // 831 obf: bootstrap._pzx
        texMemoryUsage: number;
        // 831 obf: bootstrap._pzz
        field_866: number;
        // 831 obf: bootstrap._qab
        field_867: number;
        // 831 obf: bootstrap._qad
        vboMemoryUsage: number;
        // 831 obf: bootstrap._qaf
        field_868: number;
        // 831 obf: bootstrap._qag
        field_869: number;
        // 831 obf: bootstrap._qah
        field_870: number;
        // 831 obf: bootstrap._qai
        fboMemoryUsage: number;
        // 831 obf: bootstrap._qap
        field_871: number;
        // 831 obf: bootstrap._qaq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 831 obf: bootstrap.dk._pzm
    static readonly field_858: number = 1;

    // 831 obf: bootstrap.dk._pzo
    static readonly field_859: number = 2;

    // 831 obf: bootstrap.dk._pzp
    static readonly field_860: number = 3;

    // 831 obf: bootstrap.dk._pzq
    static readonly field_861: number = 10;

    // 831 obf: bootstrap.dk._pzr
    static readonly field_862: number = 11;

    // 831 obf: bootstrap.dk._pzs
    static readonly field_863: number = 20;

    // 831 obf: bootstrap.dk._pzt
    static method_173(): number {
        return RenderResourceTracker.#field_4528;
    }

    // 831 obf: bootstrap.dk._ogr
    static method_174(): boolean {
        return RenderResourceTracker.#field_4529 !== null;
    }

    // 831 obf: bootstrap.dk._bg
    static method_21(arg0?: unknown): void {
        RenderResourceTracker.#field_4529 = new Array<undefined>(1e4);
    }

    // 831 obf: bootstrap.dk._pz
    static service(): void {}

    // 831 obf: bootstrap.dk._qaj
    static method_175(arg0: unknown): number {
        RenderResourceTracker.#field_4529![RenderResourceTracker.#field_4527] = arg0;
        RenderResourceTracker.#field_4528++;
        return RenderResourceTracker.#field_4527++;
    }

    // 831 obf: bootstrap.dk._qal
    static method_176(arg0: number): void {
        RenderResourceTracker.#field_4529![arg0] = undefined;
        RenderResourceTracker.#field_4528--;
    }

    // 831 obf: bootstrap.dk._qan
    static method_177(): {
        field_864: number;
        field_865: number;
        texMemoryUsage: number;
        field_866: number;
        field_867: number;
        vboMemoryUsage: number;
        field_868: number;
        field_869: number;
        field_870: number;
        fboMemoryUsage: number;
        field_871: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4530.field_871 = RenderResourceTracker.#field_4528;
        RenderResourceTracker.#field_4530.field_865 = 0;
        RenderResourceTracker.#field_4530.texMemoryUsage = 0;
        RenderResourceTracker.#field_4530.field_866 = 0;
        RenderResourceTracker.#field_4530.field_867 = 0;
        RenderResourceTracker.#field_4530.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4530.field_868 = 0;
        RenderResourceTracker.#field_4530.field_869 = 0;
        RenderResourceTracker.#field_4530.field_870 = 0;
        RenderResourceTracker.#field_4530.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4530.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4527; var1++) {
            const var2 = RenderResourceTracker.#field_4529![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_178: () => unknown }).method_178();
                const var4 = (var2 as typeof var2 & { method_179: () => unknown }).method_179();
                const var5 = (var2 as typeof var2 & { method_180: () => unknown }).method_180();
                RenderResourceTracker.#field_4530.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_861) {
                    RenderResourceTracker.#field_4530.field_866 += var3 as number;
                } else if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_862) {
                    RenderResourceTracker.#field_4530.field_867 += var3 as number;
                }

                RenderResourceTracker.#field_4530.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_858) {
                    RenderResourceTracker.#field_4530.field_868 += var4 as number;
                } else if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_859) {
                    RenderResourceTracker.#field_4530.field_869 += var4 as number;
                } else if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_860) {
                    RenderResourceTracker.#field_4530.field_870 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_181: () => number }).method_181() === RenderResourceTracker.field_863) {
                    RenderResourceTracker.#field_4530.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4530.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4530.field_865 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4530;
    }
}
