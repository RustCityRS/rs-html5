// 783 obf: bootstrap.bip.d
// 783 obf: bootstrap.bip
export class RenderResourceTracker {
    // Candidate method: _pdw = getStats
    // 783 obf: bootstrap.bip.f
    static readonly #field_4140 = false;

    // 783 obf: bootstrap.bip.e
    static #field_4141 = 1;

    // 783 obf: bootstrap.bip.c
    static #field_4142 = 0;

    // 783 obf: bootstrap.bip.g
    static #field_4143: unknown[] | null = null;

    // 783 obf: bootstrap.bip.a
    static readonly #field_4144 = {
        // 783 obf: bootstrap.bip._pdd
        field_64: 0,
        // 783 obf: bootstrap.bip._pdf
        field_65: 0,
        // 783 obf: bootstrap.bip._pdh
        texMemoryUsage: 0,
        // 783 obf: bootstrap.bip._pdi
        field_66: 0,
        // 783 obf: bootstrap.bip._pdk
        field_67: 0,
        // 783 obf: bootstrap.bip._pdl
        vboMemoryUsage: 0,
        // 783 obf: bootstrap.bip._pdm
        field_68: 0,
        // 783 obf: bootstrap.bip._pdo
        field_69: 0,
        // 783 obf: bootstrap.bip._pdq
        field_70: 0,
        // 783 obf: bootstrap.bip._pdr
        fboMemoryUsage: 0
    } as {
        // 783 obf: bootstrap._pdd
        field_64: number;
        // 783 obf: bootstrap._pdf
        field_65: number;
        // 783 obf: bootstrap._pdh
        texMemoryUsage: number;
        // 783 obf: bootstrap._pdi
        field_66: number;
        // 783 obf: bootstrap._pdk
        field_67: number;
        // 783 obf: bootstrap._pdl
        vboMemoryUsage: number;
        // 783 obf: bootstrap._pdm
        field_68: number;
        // 783 obf: bootstrap._pdo
        field_69: number;
        // 783 obf: bootstrap._pdq
        field_70: number;
        // 783 obf: bootstrap._pdr
        fboMemoryUsage: number;
        // 783 obf: bootstrap._pdy
        field_71: number;
        // 783 obf: bootstrap._pea
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 783 obf: bootstrap.bip._pct
    static readonly field_58: number = 1;

    // 783 obf: bootstrap.bip._pcv
    static readonly field_59: number = 2;

    // 783 obf: bootstrap.bip._pcw
    static readonly field_60: number = 3;

    // 783 obf: bootstrap.bip._pcy
    static readonly field_61: number = 10;

    // 783 obf: bootstrap.bip._pda
    static readonly field_62: number = 11;

    // 783 obf: bootstrap.bip._pdb
    static readonly field_63: number = 20;

    // 783 obf: bootstrap.bip._pdc
    static method_44(): number {
        return RenderResourceTracker.#field_4142;
    }

    // 783 obf: bootstrap.bip._nlp
    static method_45(): boolean {
        return RenderResourceTracker.#field_4143 !== null;
    }

    // 783 obf: bootstrap.bip._bg
    static method_1(arg0?: unknown): void {
        RenderResourceTracker.#field_4143 = new Array<undefined>(1e4);
    }

    // 783 obf: bootstrap.bip._pf
    static method_46(): void {}

    // 783 obf: bootstrap.bip._pdt
    static method_47(arg0: unknown): number {
        RenderResourceTracker.#field_4143![RenderResourceTracker.#field_4141] = arg0;
        RenderResourceTracker.#field_4142++;
        return RenderResourceTracker.#field_4141++;
    }

    // 783 obf: bootstrap.bip._pdu
    static method_48(arg0: number): void {
        RenderResourceTracker.#field_4143![arg0] = undefined;
        RenderResourceTracker.#field_4142--;
    }

    // 783 obf: bootstrap.bip._pdw
    static method_49(): {
        field_64: number;
        field_65: number;
        texMemoryUsage: number;
        field_66: number;
        field_67: number;
        vboMemoryUsage: number;
        field_68: number;
        field_69: number;
        field_70: number;
        fboMemoryUsage: number;
        field_71: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4144.field_71 = RenderResourceTracker.#field_4142;
        RenderResourceTracker.#field_4144.field_65 = 0;
        RenderResourceTracker.#field_4144.texMemoryUsage = 0;
        RenderResourceTracker.#field_4144.field_66 = 0;
        RenderResourceTracker.#field_4144.field_67 = 0;
        RenderResourceTracker.#field_4144.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4144.field_68 = 0;
        RenderResourceTracker.#field_4144.field_69 = 0;
        RenderResourceTracker.#field_4144.field_70 = 0;
        RenderResourceTracker.#field_4144.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4144.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4141; var1++) {
            const var2 = RenderResourceTracker.#field_4143![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_50: () => unknown }).method_50();
                const var4 = (var2 as typeof var2 & { method_51: () => unknown }).method_51();
                const var5 = (var2 as typeof var2 & { method_52: () => unknown }).method_52();
                RenderResourceTracker.#field_4144.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_61) {
                    RenderResourceTracker.#field_4144.field_66 += var3 as number;
                } else if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_62) {
                    RenderResourceTracker.#field_4144.field_67 += var3 as number;
                }

                RenderResourceTracker.#field_4144.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_58) {
                    RenderResourceTracker.#field_4144.field_68 += var4 as number;
                } else if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_59) {
                    RenderResourceTracker.#field_4144.field_69 += var4 as number;
                } else if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_60) {
                    RenderResourceTracker.#field_4144.field_70 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_53: () => number }).method_53() === RenderResourceTracker.field_63) {
                    RenderResourceTracker.#field_4144.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4144.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4144.field_65 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4144;
    }
}
