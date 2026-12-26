// 855 obf: bootstrap.bmp.c
// 855 obf: bootstrap.bmp
export class RenderResourceTracker {
    // Candidate method: _qcr = getStats
    // 855 obf: bootstrap.bmp.g
    static readonly #field_4259 = false;

    // 855 obf: bootstrap.bmp.d
    static #field_4260 = 1;

    // 855 obf: bootstrap.bmp.b
    static #field_4261 = 0;

    // 855 obf: bootstrap.bmp.h
    static #field_4262: unknown[] | null = null;

    // 855 obf: bootstrap.bmp.a
    static readonly #field_4263 = {
        // 855 obf: bootstrap.bmp._qbv
        field_117: 0,
        // 855 obf: bootstrap.bmp._qca
        field_118: 0,
        // 855 obf: bootstrap.bmp._qcc
        texMemoryUsage: 0,
        // 855 obf: bootstrap.bmp._qcd
        field_119: 0,
        // 855 obf: bootstrap.bmp._qce
        field_120: 0,
        // 855 obf: bootstrap.bmp._qcg
        vboMemoryUsage: 0,
        // 855 obf: bootstrap.bmp._qci
        field_121: 0,
        // 855 obf: bootstrap.bmp._qck
        field_122: 0,
        // 855 obf: bootstrap.bmp._qcl
        field_123: 0,
        // 855 obf: bootstrap.bmp._qcn
        fboMemoryUsage: 0
    } as {
        // 855 obf: bootstrap._qbv
        field_117: number;
        // 855 obf: bootstrap._qca
        field_118: number;
        // 855 obf: bootstrap._qcc
        texMemoryUsage: number;
        // 855 obf: bootstrap._qcd
        field_119: number;
        // 855 obf: bootstrap._qce
        field_120: number;
        // 855 obf: bootstrap._qcg
        vboMemoryUsage: number;
        // 855 obf: bootstrap._qci
        field_121: number;
        // 855 obf: bootstrap._qck
        field_122: number;
        // 855 obf: bootstrap._qcl
        field_123: number;
        // 855 obf: bootstrap._qcn
        fboMemoryUsage: number;
        // 855 obf: bootstrap._qcs
        field_124: number;
        // 855 obf: bootstrap._qct
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 855 obf: bootstrap.bmp._qbm
    static readonly field_111: number = 1;

    // 855 obf: bootstrap.bmp._qbo
    static readonly field_112: number = 2;

    // 855 obf: bootstrap.bmp._qbp
    static readonly field_113: number = 3;

    // 855 obf: bootstrap.bmp._qbr
    static readonly field_114: number = 10;

    // 855 obf: bootstrap.bmp._qbs
    static readonly field_115: number = 11;

    // 855 obf: bootstrap.bmp._qbt
    static readonly field_116: number = 20;

    // 855 obf: bootstrap.bmp._qbu
    static method_81(): number {
        return RenderResourceTracker.#field_4261;
    }

    // 855 obf: bootstrap.bmp._ogu
    static method_82(): boolean {
        return RenderResourceTracker.#field_4262 !== null;
    }

    // 855 obf: bootstrap.bmp._bg
    static method_1(arg0?: unknown): void {
        RenderResourceTracker.#field_4262 = new Array<undefined>(1e4);
    }

    // 855 obf: bootstrap.bmp._pn
    static service(): void {}

    // 855 obf: bootstrap.bmp._qco
    static method_83(arg0: unknown): number {
        RenderResourceTracker.#field_4262![RenderResourceTracker.#field_4260] = arg0;
        RenderResourceTracker.#field_4261++;
        return RenderResourceTracker.#field_4260++;
    }

    // 855 obf: bootstrap.bmp._qcp
    static method_84(arg0: number): void {
        RenderResourceTracker.#field_4262![arg0] = undefined;
        RenderResourceTracker.#field_4261--;
    }

    // 855 obf: bootstrap.bmp._qcr
    static method_85(): {
        field_117: number;
        field_118: number;
        texMemoryUsage: number;
        field_119: number;
        field_120: number;
        vboMemoryUsage: number;
        field_121: number;
        field_122: number;
        field_123: number;
        fboMemoryUsage: number;
        field_124: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4263.field_124 = RenderResourceTracker.#field_4261;
        RenderResourceTracker.#field_4263.field_118 = 0;
        RenderResourceTracker.#field_4263.texMemoryUsage = 0;
        RenderResourceTracker.#field_4263.field_119 = 0;
        RenderResourceTracker.#field_4263.field_120 = 0;
        RenderResourceTracker.#field_4263.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4263.field_121 = 0;
        RenderResourceTracker.#field_4263.field_122 = 0;
        RenderResourceTracker.#field_4263.field_123 = 0;
        RenderResourceTracker.#field_4263.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4263.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4260; var1++) {
            const var2 = RenderResourceTracker.#field_4262![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_86: () => unknown }).method_86();
                const var4 = (var2 as typeof var2 & { method_87: () => unknown }).method_87();
                const var5 = (var2 as typeof var2 & { method_88: () => unknown }).method_88();
                RenderResourceTracker.#field_4263.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_114) {
                    RenderResourceTracker.#field_4263.field_119 += var3 as number;
                } else if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_115) {
                    RenderResourceTracker.#field_4263.field_120 += var3 as number;
                }

                RenderResourceTracker.#field_4263.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_111) {
                    RenderResourceTracker.#field_4263.field_121 += var4 as number;
                } else if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_112) {
                    RenderResourceTracker.#field_4263.field_122 += var4 as number;
                } else if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_113) {
                    RenderResourceTracker.#field_4263.field_123 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_89: () => number }).method_89() === RenderResourceTracker.field_116) {
                    RenderResourceTracker.#field_4263.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4263.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4263.field_118 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4263;
    }
}
