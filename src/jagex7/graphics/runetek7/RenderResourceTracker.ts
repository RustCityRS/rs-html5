import type { RenderResource } from './RenderResource';
// 858 obf: bootstrap.bsf.c
// 858 obf: bootstrap.bsf
export class RenderResourceTracker {
    // 858 obf: bootstrap.bsf.g
    static readonly #field_2746 = false;

    // 858 obf: bootstrap.bsf.d
    static #field_2747 = 1;

    // 858 obf: bootstrap.bsf.e
    static #field_2748 = 0;

    // 858 obf: bootstrap.bsf.h
    static #field_2749: (RenderResource | undefined)[] | null = null;

    // 858 obf: bootstrap.bsf.b
    static readonly #field_2750 = {
        // 858 obf: bootstrap.bsf._qam
        field_255: 0,
        // 858 obf: bootstrap.bsf._qan
        totalMemoryUsage: 0,
        // 858 obf: bootstrap.bsf._qao
        texMemoryUsage: 0,
        // 858 obf: bootstrap.bsf._qaq
        field_256: 0,
        // 858 obf: bootstrap.bsf._qas
        field_257: 0,
        // 858 obf: bootstrap.bsf._qau
        vboMemoryUsage: 0,
        // 858 obf: bootstrap.bsf._qba
        field_258: 0,
        // 858 obf: bootstrap.bsf._qbc
        field_259: 0,
        // 858 obf: bootstrap.bsf._qbe
        field_260: 0,
        // 858 obf: bootstrap.bsf._qbg
        fboMemoryUsage: 0
    } as {
        // 858 obf: bootstrap._qam
        field_255: number;
        // 858 obf: bootstrap._qan
        totalMemoryUsage: number;
        // 858 obf: bootstrap._qao
        texMemoryUsage: number;
        // 858 obf: bootstrap._qaq
        field_256: number;
        // 858 obf: bootstrap._qas
        field_257: number;
        // 858 obf: bootstrap._qau
        vboMemoryUsage: number;
        // 858 obf: bootstrap._qba
        field_258: number;
        // 858 obf: bootstrap._qbc
        field_259: number;
        // 858 obf: bootstrap._qbe
        field_260: number;
        // 858 obf: bootstrap._qbg
        fboMemoryUsage: number;
        // 858 obf: bootstrap._qbn
        allocatedResourceCount: number;
        // 858 obf: bootstrap._qbo
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 858 obf: bootstrap.bsf._qac
    static readonly field_250: number = 1;

    // 858 obf: bootstrap.bsf._qad
    static readonly field_251: number = 2;

    // 858 obf: bootstrap.bsf._qae
    static readonly field_252: number = 3;

    // 858 obf: bootstrap.bsf._qag
    static readonly field_253: number = 10;

    // 858 obf: bootstrap.bsf._qai
    static readonly field_254: number = 11;

    // 858 obf: bootstrap.bsf._qaj
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 858 obf: bootstrap.bsf._qal
    static method_137(): number {
        return RenderResourceTracker.#field_2748;
    }

    // 858 obf: bootstrap.bsf._ofv
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_2749 !== null;
    }

    // 858 obf: bootstrap.bsf._bf
    static method_7(arg0?: unknown): void {
        RenderResourceTracker.#field_2749 = new Array<undefined>(1e4);
    }

    // 858 obf: bootstrap.bsf._pk
    static service(): void {}

    // 858 obf: bootstrap.bsf._qbi
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_2749![RenderResourceTracker.#field_2747] = arg0;
        RenderResourceTracker.#field_2748++;
        return RenderResourceTracker.#field_2747++;
    }

    // 858 obf: bootstrap.bsf._qbk
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_2749![arg0] = undefined;
        RenderResourceTracker.#field_2748--;
    }

    // 858 obf: bootstrap.bsf._qbm
    static getStats(): {
        field_255: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_256: number;
        field_257: number;
        vboMemoryUsage: number;
        field_258: number;
        field_259: number;
        field_260: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_2750.allocatedResourceCount = RenderResourceTracker.#field_2748;
        RenderResourceTracker.#field_2750.totalMemoryUsage = 0;
        RenderResourceTracker.#field_2750.texMemoryUsage = 0;
        RenderResourceTracker.#field_2750.field_256 = 0;
        RenderResourceTracker.#field_2750.field_257 = 0;
        RenderResourceTracker.#field_2750.vboMemoryUsage = 0;
        RenderResourceTracker.#field_2750.field_258 = 0;
        RenderResourceTracker.#field_2750.field_259 = 0;
        RenderResourceTracker.#field_2750.field_260 = 0;
        RenderResourceTracker.#field_2750.fboMemoryUsage = 0;
        RenderResourceTracker.#field_2750.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_2747; var1++) {
            const var2 = RenderResourceTracker.#field_2749![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_2750.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_253) {
                    RenderResourceTracker.#field_2750.field_256 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_254) {
                    RenderResourceTracker.#field_2750.field_257 += var3;
                }

                RenderResourceTracker.#field_2750.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_250) {
                    RenderResourceTracker.#field_2750.field_258 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_251) {
                    RenderResourceTracker.#field_2750.field_259 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_252) {
                    RenderResourceTracker.#field_2750.field_260 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_2750.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_2750.fboMemoryUsage += var5;
                RenderResourceTracker.#field_2750.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_2750;
    }
}
