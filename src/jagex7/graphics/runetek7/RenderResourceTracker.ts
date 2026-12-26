// 780 obf: bootstrap.bv.c
// 780 obf: bootstrap.bv
export class RenderResourceTracker {
    // Candidate method: _pem = getStats
    // 780 obf: bootstrap.bv.f
    static readonly #field_4603 = false;

    // 780 obf: bootstrap.bv.e
    static #field_4604 = 1;

    // 780 obf: bootstrap.bv.d
    static #field_4605 = 0;

    // 780 obf: bootstrap.bv.g
    static #field_4606: unknown[] | null = null;

    // 780 obf: bootstrap.bv.a
    static readonly #field_4607 = {
        // 780 obf: bootstrap.bv._pdt
        field_838: 0,
        // 780 obf: bootstrap.bv._pdv
        field_839: 0,
        // 780 obf: bootstrap.bv._pdw
        texMemoryUsage: 0,
        // 780 obf: bootstrap.bv._pdy
        field_840: 0,
        // 780 obf: bootstrap.bv._pea
        field_841: 0,
        // 780 obf: bootstrap.bv._peb
        vboMemoryUsage: 0,
        // 780 obf: bootstrap.bv._pec
        field_842: 0,
        // 780 obf: bootstrap.bv._ped
        field_843: 0,
        // 780 obf: bootstrap.bv._pef
        field_844: 0,
        // 780 obf: bootstrap.bv._peh
        fboMemoryUsage: 0
    } as {
        // 780 obf: bootstrap._pdt
        field_838: number;
        // 780 obf: bootstrap._pdv
        field_839: number;
        // 780 obf: bootstrap._pdw
        texMemoryUsage: number;
        // 780 obf: bootstrap._pdy
        field_840: number;
        // 780 obf: bootstrap._pea
        field_841: number;
        // 780 obf: bootstrap._peb
        vboMemoryUsage: number;
        // 780 obf: bootstrap._pec
        field_842: number;
        // 780 obf: bootstrap._ped
        field_843: number;
        // 780 obf: bootstrap._pef
        field_844: number;
        // 780 obf: bootstrap._peh
        fboMemoryUsage: number;
        // 780 obf: bootstrap._pen
        field_845: number;
        // 780 obf: bootstrap._pep
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 780 obf: bootstrap.bv._pdi
    static readonly field_832: number = 1;

    // 780 obf: bootstrap.bv._pdj
    static readonly field_833: number = 2;

    // 780 obf: bootstrap.bv._pdl
    static readonly field_834: number = 3;

    // 780 obf: bootstrap.bv._pdn
    static readonly field_835: number = 10;

    // 780 obf: bootstrap.bv._pdo
    static readonly field_836: number = 11;

    // 780 obf: bootstrap.bv._pdq
    static readonly field_837: number = 20;

    // 780 obf: bootstrap.bv._pdr
    static method_596(): number {
        return RenderResourceTracker.#field_4605;
    }

    // 780 obf: bootstrap.bv._nly
    static method_597(): boolean {
        return RenderResourceTracker.#field_4606 !== null;
    }

    // 780 obf: bootstrap.bv._bi
    static method_7(arg0?: unknown): void {
        RenderResourceTracker.#field_4606 = new Array<undefined>(1e4);
    }

    // 780 obf: bootstrap.bv._oy
    static method_452(): void {}

    // 780 obf: bootstrap.bv._pei
    static method_598(arg0: unknown): number {
        RenderResourceTracker.#field_4606![RenderResourceTracker.#field_4604] = arg0;
        RenderResourceTracker.#field_4605++;
        return RenderResourceTracker.#field_4604++;
    }

    // 780 obf: bootstrap.bv._pek
    static method_599(arg0: number): void {
        RenderResourceTracker.#field_4606![arg0] = undefined;
        RenderResourceTracker.#field_4605--;
    }

    // 780 obf: bootstrap.bv._pem
    static method_600(): {
        field_838: number;
        field_839: number;
        texMemoryUsage: number;
        field_840: number;
        field_841: number;
        vboMemoryUsage: number;
        field_842: number;
        field_843: number;
        field_844: number;
        fboMemoryUsage: number;
        field_845: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_4607.field_845 = RenderResourceTracker.#field_4605;
        RenderResourceTracker.#field_4607.field_839 = 0;
        RenderResourceTracker.#field_4607.texMemoryUsage = 0;
        RenderResourceTracker.#field_4607.field_840 = 0;
        RenderResourceTracker.#field_4607.field_841 = 0;
        RenderResourceTracker.#field_4607.vboMemoryUsage = 0;
        RenderResourceTracker.#field_4607.field_842 = 0;
        RenderResourceTracker.#field_4607.field_843 = 0;
        RenderResourceTracker.#field_4607.field_844 = 0;
        RenderResourceTracker.#field_4607.fboMemoryUsage = 0;
        RenderResourceTracker.#field_4607.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_4604; var1++) {
            const var2 = RenderResourceTracker.#field_4606![var1];
            if (var2 !== undefined) {
                const var3 = (var2 as typeof var2 & { method_601: () => unknown }).method_601();
                const var4 = (var2 as typeof var2 & { method_602: () => unknown }).method_602();
                const var5 = (var2 as typeof var2 & { method_603: () => unknown }).method_603();
                RenderResourceTracker.#field_4607.texMemoryUsage += var3 as number;
                if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_835) {
                    RenderResourceTracker.#field_4607.field_840 += var3 as number;
                } else if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_836) {
                    RenderResourceTracker.#field_4607.field_841 += var3 as number;
                }

                RenderResourceTracker.#field_4607.vboMemoryUsage += var4 as number;
                if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_832) {
                    RenderResourceTracker.#field_4607.field_842 += var4 as number;
                } else if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_833) {
                    RenderResourceTracker.#field_4607.field_843 += var4 as number;
                } else if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_834) {
                    RenderResourceTracker.#field_4607.field_844 += var4 as number;
                }

                if ((var2 as typeof var2 & { method_604: () => number }).method_604() === RenderResourceTracker.field_837) {
                    RenderResourceTracker.#field_4607.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_4607.fboMemoryUsage += var5 as number;
                RenderResourceTracker.#field_4607.field_839 += (var3 as number) + (var4 as number) + (var5 as number);
            }
        }
        return RenderResourceTracker.#field_4607;
    }
}
