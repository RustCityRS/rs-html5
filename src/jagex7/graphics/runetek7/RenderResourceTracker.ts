// 789 obf: bootstrap.bxm.d
// 789 obf: bootstrap.bxm
export class RenderResourceTracker {
    // Candidate method: _pli = getStats
    // 789 obf: bootstrap.bxm.f
    static readonly #field_4364 = false;

    // 789 obf: bootstrap.bxm.e
    static #field_4365 = 1;

    // 789 obf: bootstrap.bxm.a
    static #field_4366 = 0;

    // 789 obf: bootstrap.bxm.g
    static #field_4367: unknown[] | null = null;

    // 789 obf: bootstrap.bxm.c
    static readonly #field_4368 = {
        // 789 obf: bootstrap.bxm._pkr
        field_225: 0,
        // 789 obf: bootstrap.bxm._pkt
        field_226: 0,
        // 789 obf: bootstrap.bxm._pku
        texMemoryUsage: 0,
        // 789 obf: bootstrap.bxm._pkv
        field_227: 0,
        // 789 obf: bootstrap.bxm._pkw
        field_228: 0,
        // 789 obf: bootstrap.bxm._pkx
        vboMemoryUsage: 0,
        // 789 obf: bootstrap.bxm._pkz
        field_229: 0,
        // 789 obf: bootstrap.bxm._plb
        field_230: 0,
        // 789 obf: bootstrap.bxm._pld
        field_231: 0,
        // 789 obf: bootstrap.bxm._plf
        fboMemoryUsage: 0
    } as {
        // 789 obf: bootstrap._pkr
        field_225: number;
        // 789 obf: bootstrap._pkt
        field_226: number;
        // 789 obf: bootstrap._pku
        texMemoryUsage: number;
        // 789 obf: bootstrap._pkv
        field_227: number;
        // 789 obf: bootstrap._pkw
        field_228: number;
        // 789 obf: bootstrap._pkx
        vboMemoryUsage: number;
        // 789 obf: bootstrap._pkz
        field_229: number;
        // 789 obf: bootstrap._plb
        field_230: number;
        // 789 obf: bootstrap._pld
        field_231: number;
        // 789 obf: bootstrap._plf
        fboMemoryUsage: number;
        // 789 obf: bootstrap._plk
        field_232: number;
        // 789 obf: bootstrap._pll
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 789 obf: bootstrap.bxm._pkf
    static readonly field_219: number = 1;

    // 789 obf: bootstrap.bxm._pkh
    static readonly field_220: number = 2;

    // 789 obf: bootstrap.bxm._pkj
    static readonly field_221: number = 3;

    // 789 obf: bootstrap.bxm._pkk
    static readonly field_222: number = 10;

    // 789 obf: bootstrap.bxm._pkm
    static readonly field_223: number = 11;

    // 789 obf: bootstrap.bxm._pko
    static readonly field_224: number = 20;

    // 789 obf: bootstrap.bxm._pkp
    static method_157(): number {
        return RenderResourceTracker.#field_4366;
    }

    // 789 obf: bootstrap.bxm._nsx
    static method_158(): boolean {
        return RenderResourceTracker.#field_4367 !== null;
    }

    // 789 obf: bootstrap.bxm._bi
    static method_27(arg0?: unknown): void {
        RenderResourceTracker.#field_4367 = new Array<undefined>(1e4);
    }

    // 789 obf: bootstrap.bxm._ph
    static method_138(): void {}

    // 789 obf: bootstrap.bxm._plg
    static method_159(arg0: unknown): number {
        RenderResourceTracker.#field_4367![RenderResourceTracker.#field_4365] = arg0;
        RenderResourceTracker.#field_4366++;
        return RenderResourceTracker.#field_4365++;
    }

    // 789 obf: bootstrap.bxm._plh
    static method_160(arg0: number): void {
        RenderResourceTracker.#field_4367![arg0] = undefined;
        RenderResourceTracker.#field_4366--;
    }

    // 789 obf: bootstrap.bxm._pli
    static method_161(): {
        field_225: number;
        field_226: number;
        texMemoryUsage: number;
        field_227: number;
        field_228: number;
        vboMemoryUsage: number;
        field_229: number;
        field_230: number;
        field_231: number;
        fboMemoryUsage: number;
        field_232: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4368.field_232 = RenderResourceTracker.#field_4366;
        RenderResourceTracker.#field_4368.field_226 = 0;
        RenderResourceTracker.#field_4368.texMemoryUsage = 0;
        RenderResourceTracker.#field_4368.field_227 = 0;
        RenderResourceTracker.#field_4368.field_228 = 0;
        RenderResourceTracker.#field_4368.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4368.field_229 = 0;
        RenderResourceTracker.#field_4368.field_230 = 0;
        RenderResourceTracker.#field_4368.field_231 = 0;
        RenderResourceTracker.#field_4368.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4368.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4365; var1++) {
            const var2 = RenderResourceTracker.#field_4367![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_162: () => unknown }).method_162();
                const var4 = (var2 as typeof var2 & { method_163: () => unknown }).method_163();
                const var5 = (var2 as typeof var2 & { method_164: () => unknown }).method_164();
                RenderResourceTracker.#field_4368.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_222) {
                    RenderResourceTracker.#field_4368.field_227 += var3 as number;
                } else if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_223) {
                    RenderResourceTracker.#field_4368.field_228 += var3 as number;
                }

                RenderResourceTracker.#field_4368.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_219) {
                    RenderResourceTracker.#field_4368.field_229 += var4 as number;
                } else if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_220) {
                    RenderResourceTracker.#field_4368.field_230 += var4 as number;
                } else if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_221) {
                    RenderResourceTracker.#field_4368.field_231 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_165: () => number }).method_165() === RenderResourceTracker.field_224) {
                    RenderResourceTracker.#field_4368.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4368.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4368.field_226 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4368;
    }
}
