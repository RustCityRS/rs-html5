// 822 obf: bootstrap.cu.c
// 822 obf: bootstrap.cu
export class RenderResourceTracker {
    // Candidate method: _ptg = getStats
    // 822 obf: bootstrap.cu.e
    static readonly #field_4287 = false;

    // 822 obf: bootstrap.cu.d
    static #field_4288 = 1;

    // 822 obf: bootstrap.cu.h
    static #field_4289 = 0;

    // 822 obf: bootstrap.cu.g
    static #field_4290: unknown[] | null = null;

    // 822 obf: bootstrap.cu.b
    static readonly #field_4291 = {
        // 822 obf: bootstrap.cu._pso
        field_163: 0,
        // 822 obf: bootstrap.cu._psq
        field_164: 0,
        // 822 obf: bootstrap.cu._psr
        texMemoryUsage: 0,
        // 822 obf: bootstrap.cu._pst
        field_165: 0,
        // 822 obf: bootstrap.cu._psu
        field_166: 0,
        // 822 obf: bootstrap.cu._psw
        vboMemoryUsage: 0,
        // 822 obf: bootstrap.cu._psy
        field_167: 0,
        // 822 obf: bootstrap.cu._pta
        field_168: 0,
        // 822 obf: bootstrap.cu._ptb
        field_169: 0,
        // 822 obf: bootstrap.cu._ptc
        fboMemoryUsage: 0
    } as {
        // 822 obf: bootstrap._pso
        field_163: number;
        // 822 obf: bootstrap._psq
        field_164: number;
        // 822 obf: bootstrap._psr
        texMemoryUsage: number;
        // 822 obf: bootstrap._pst
        field_165: number;
        // 822 obf: bootstrap._psu
        field_166: number;
        // 822 obf: bootstrap._psw
        vboMemoryUsage: number;
        // 822 obf: bootstrap._psy
        field_167: number;
        // 822 obf: bootstrap._pta
        field_168: number;
        // 822 obf: bootstrap._ptb
        field_169: number;
        // 822 obf: bootstrap._ptc
        fboMemoryUsage: number;
        // 822 obf: bootstrap._pti
        field_170: number;
        // 822 obf: bootstrap._ptj
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 822 obf: bootstrap.cu._psc
    static readonly field_157: number = 1;

    // 822 obf: bootstrap.cu._pse
    static readonly field_158: number = 2;

    // 822 obf: bootstrap.cu._psg
    static readonly field_159: number = 3;

    // 822 obf: bootstrap.cu._psi
    static readonly field_160: number = 10;

    // 822 obf: bootstrap.cu._psk
    static readonly field_161: number = 11;

    // 822 obf: bootstrap.cu._psm
    static readonly field_162: number = 20;

    // 822 obf: bootstrap.cu._psn
    static method_121(): number {
        return RenderResourceTracker.#field_4289;
    }

    // 822 obf: bootstrap.cu._oat
    static method_122(): boolean {
        return RenderResourceTracker.#field_4290 !== null;
    }

    // 822 obf: bootstrap.cu._bg
    static method_1(arg0?: unknown): void {
        RenderResourceTracker.#field_4290 = new Array<undefined>(1e4);
    }

    // 822 obf: bootstrap.cu._pj
    static service(): void {}

    // 822 obf: bootstrap.cu._ptd
    static method_123(arg0: unknown): number {
        RenderResourceTracker.#field_4290![RenderResourceTracker.#field_4288] = arg0;
        RenderResourceTracker.#field_4289++;
        return RenderResourceTracker.#field_4288++;
    }

    // 822 obf: bootstrap.cu._pte
    static method_124(arg0: number): void {
        RenderResourceTracker.#field_4290![arg0] = undefined;
        RenderResourceTracker.#field_4289--;
    }

    // 822 obf: bootstrap.cu._ptg
    static method_125(): {
        field_163: number;
        field_164: number;
        texMemoryUsage: number;
        field_165: number;
        field_166: number;
        vboMemoryUsage: number;
        field_167: number;
        field_168: number;
        field_169: number;
        fboMemoryUsage: number;
        field_170: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4291.field_170 = RenderResourceTracker.#field_4289;
        RenderResourceTracker.#field_4291.field_164 = 0;
        RenderResourceTracker.#field_4291.texMemoryUsage = 0;
        RenderResourceTracker.#field_4291.field_165 = 0;
        RenderResourceTracker.#field_4291.field_166 = 0;
        RenderResourceTracker.#field_4291.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4291.field_167 = 0;
        RenderResourceTracker.#field_4291.field_168 = 0;
        RenderResourceTracker.#field_4291.field_169 = 0;
        RenderResourceTracker.#field_4291.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4291.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4288; var1++) {
            const var2 = RenderResourceTracker.#field_4290![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_126: () => unknown }).method_126();
                const var4 = (var2 as typeof var2 & { method_127: () => unknown }).method_127();
                const var5 = (var2 as typeof var2 & { method_128: () => unknown }).method_128();
                RenderResourceTracker.#field_4291.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_160) {
                    RenderResourceTracker.#field_4291.field_165 += var3 as number;
                } else if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_161) {
                    RenderResourceTracker.#field_4291.field_166 += var3 as number;
                }

                RenderResourceTracker.#field_4291.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_157) {
                    RenderResourceTracker.#field_4291.field_167 += var4 as number;
                } else if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_158) {
                    RenderResourceTracker.#field_4291.field_168 += var4 as number;
                } else if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_159) {
                    RenderResourceTracker.#field_4291.field_169 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_129: () => number }).method_129() === RenderResourceTracker.field_162) {
                    RenderResourceTracker.#field_4291.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4291.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4291.field_164 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4291;
    }
}
