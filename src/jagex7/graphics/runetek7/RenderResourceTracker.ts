// 854 obf: bootstrap.fe.d
// 854 obf: bootstrap.fe
export class RenderResourceTracker {
    // Candidate method: _qce = getStats
    // 854 obf: bootstrap.fe.g
    static readonly #field_4484 = false;

    // 854 obf: bootstrap.fe.e
    static #field_4485 = 1;

    // 854 obf: bootstrap.fe.c
    static #field_4486 = 0;

    // 854 obf: bootstrap.fe.h
    static #field_4487: unknown[] | null = null;

    // 854 obf: bootstrap.fe.b
    static readonly #field_4488 = {
        // 854 obf: bootstrap.fe._qbj
        field_425: 0,
        // 854 obf: bootstrap.fe._qbl
        field_426: 0,
        // 854 obf: bootstrap.fe._qbn
        texMemoryUsage: 0,
        // 854 obf: bootstrap.fe._qbp
        field_427: 0,
        // 854 obf: bootstrap.fe._qbq
        field_428: 0,
        // 854 obf: bootstrap.fe._qbr
        vboMemoryUsage: 0,
        // 854 obf: bootstrap.fe._qbs
        field_429: 0,
        // 854 obf: bootstrap.fe._qbu
        field_430: 0,
        // 854 obf: bootstrap.fe._qbv
        field_431: 0,
        // 854 obf: bootstrap.fe._qca
        fboMemoryUsage: 0
    } as {
        // 854 obf: bootstrap._qbj
        field_425: number;
        // 854 obf: bootstrap._qbl
        field_426: number;
        // 854 obf: bootstrap._qbn
        texMemoryUsage: number;
        // 854 obf: bootstrap._qbp
        field_427: number;
        // 854 obf: bootstrap._qbq
        field_428: number;
        // 854 obf: bootstrap._qbr
        vboMemoryUsage: number;
        // 854 obf: bootstrap._qbs
        field_429: number;
        // 854 obf: bootstrap._qbu
        field_430: number;
        // 854 obf: bootstrap._qbv
        field_431: number;
        // 854 obf: bootstrap._qca
        fboMemoryUsage: number;
        // 854 obf: bootstrap._qcg
        field_432: number;
        // 854 obf: bootstrap._qch
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 854 obf: bootstrap.fe._qav
    static readonly field_419: number = 1;

    // 854 obf: bootstrap.fe._qba
    static readonly field_420: number = 2;

    // 854 obf: bootstrap.fe._qbc
    static readonly field_421: number = 3;

    // 854 obf: bootstrap.fe._qbe
    static readonly field_422: number = 10;

    // 854 obf: bootstrap.fe._qbf
    static readonly field_423: number = 11;

    // 854 obf: bootstrap.fe._qbg
    static readonly field_424: number = 20;

    // 854 obf: bootstrap.fe._qbi
    static method_292(): number {
        return RenderResourceTracker.#field_4486;
    }

    // 854 obf: bootstrap.fe._ogc
    static method_293(): boolean {
        return RenderResourceTracker.#field_4487 !== null;
    }

    // 854 obf: bootstrap.fe._bg
    static method_1(arg0?: unknown): void {
        RenderResourceTracker.#field_4487 = new Array<undefined>(1e4);
    }

    // 854 obf: bootstrap.fe._pu
    static service(): void {}

    // 854 obf: bootstrap.fe._qcc
    static method_294(arg0: unknown): number {
        RenderResourceTracker.#field_4487![RenderResourceTracker.#field_4485] = arg0;
        RenderResourceTracker.#field_4486++;
        return RenderResourceTracker.#field_4485++;
    }

    // 854 obf: bootstrap.fe._qcd
    static method_295(arg0: number): void {
        RenderResourceTracker.#field_4487![arg0] = undefined;
        RenderResourceTracker.#field_4486--;
    }

    // 854 obf: bootstrap.fe._qce
    static method_296(): {
        field_425: number;
        field_426: number;
        texMemoryUsage: number;
        field_427: number;
        field_428: number;
        vboMemoryUsage: number;
        field_429: number;
        field_430: number;
        field_431: number;
        fboMemoryUsage: number;
        field_432: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4488.field_432 = RenderResourceTracker.#field_4486;
        RenderResourceTracker.#field_4488.field_426 = 0;
        RenderResourceTracker.#field_4488.texMemoryUsage = 0;
        RenderResourceTracker.#field_4488.field_427 = 0;
        RenderResourceTracker.#field_4488.field_428 = 0;
        RenderResourceTracker.#field_4488.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4488.field_429 = 0;
        RenderResourceTracker.#field_4488.field_430 = 0;
        RenderResourceTracker.#field_4488.field_431 = 0;
        RenderResourceTracker.#field_4488.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4488.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4485; var1++) {
            const var2 = RenderResourceTracker.#field_4487![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_297: () => unknown }).method_297();
                const var4 = (var2 as typeof var2 & { method_298: () => unknown }).method_298();
                const var5 = (var2 as typeof var2 & { method_299: () => unknown }).method_299();
                RenderResourceTracker.#field_4488.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_422) {
                    RenderResourceTracker.#field_4488.field_427 += var3 as number;
                } else if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_423) {
                    RenderResourceTracker.#field_4488.field_428 += var3 as number;
                }

                RenderResourceTracker.#field_4488.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_419) {
                    RenderResourceTracker.#field_4488.field_429 += var4 as number;
                } else if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_420) {
                    RenderResourceTracker.#field_4488.field_430 += var4 as number;
                } else if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_421) {
                    RenderResourceTracker.#field_4488.field_431 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_300: () => number }).method_300() === RenderResourceTracker.field_424) {
                    RenderResourceTracker.#field_4488.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4488.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4488.field_426 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4488;
    }
}
