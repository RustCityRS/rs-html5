import type { RenderResource } from './RenderResource';
// 855 obf: h.fqi.b
// 855 obf: h.fqi
export class RenderResourceTracker {
    // 855 obf: h.fqi.e
    static readonly #field_9329 = false;

    // 855 obf: h.fqi.d
    static #field_9330 = 1;

    // 855 obf: h.fqi.h
    static #field_9331 = 0;

    // 855 obf: h.fqi.g
    static #field_9332: (RenderResource | undefined)[] | null = null;

    // 855 obf: h.fqi.a
    static readonly #field_9333 = {
        // 855 obf: h.fqi._gou
        field_8680: 0,
        // 855 obf: h.fqi._gow
        totalMemoryUsage: 0,
        // 855 obf: h.fqi._gox
        texMemoryUsage: 0,
        // 855 obf: h.fqi._goz
        field_8681: 0,
        // 855 obf: h.fqi._gpa
        field_8682: 0,
        // 855 obf: h.fqi._gpb
        vboMemoryUsage: 0,
        // 855 obf: h.fqi._gpd
        field_8683: 0,
        // 855 obf: h.fqi._gpe
        field_8684: 0,
        // 855 obf: h.fqi._gpg
        field_8685: 0,
        // 855 obf: h.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 855 obf: h._gou
        field_8680: number;
        // 855 obf: h._gow
        totalMemoryUsage: number;
        // 855 obf: h._gox
        texMemoryUsage: number;
        // 855 obf: h._goz
        field_8681: number;
        // 855 obf: h._gpa
        field_8682: number;
        // 855 obf: h._gpb
        vboMemoryUsage: number;
        // 855 obf: h._gpd
        field_8683: number;
        // 855 obf: h._gpe
        field_8684: number;
        // 855 obf: h._gpg
        field_8685: number;
        // 855 obf: h._gpi
        fboMemoryUsage: number;
        // 855 obf: h._gpo
        allocatedResourceCount: number;
        // 855 obf: h._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 855 obf: h.fqi._gol
    static readonly field_8675: number = 1;

    // 855 obf: h.fqi._gom
    static readonly field_8676: number = 2;

    // 855 obf: h.fqi._gon
    static readonly field_8677: number = 3;

    // 855 obf: h.fqi._gop
    static readonly field_8678: number = 10;

    // 855 obf: h.fqi._goq
    static readonly field_8679: number = 11;

    // 855 obf: h.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 855 obf: h.fqi._gos
    static method_6454(): number {
        return RenderResourceTracker.#field_9331;
    }

    // 855 obf: h.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9332 !== null;
    }

    // 855 obf: h.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9332 = new Array<undefined>(1e4);
    }

    // 855 obf: h.fqi._qf
    static service(): void {}

    // 855 obf: h.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9332![RenderResourceTracker.#field_9330] = arg0;
        RenderResourceTracker.#field_9331++;
        return RenderResourceTracker.#field_9330++;
    }

    // 855 obf: h.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9332![arg0] = undefined;
        RenderResourceTracker.#field_9331--;
    }

    // 855 obf: h.fqi._gpm
    static getStats(): {
        field_8680: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8681: number;
        field_8682: number;
        vboMemoryUsage: number;
        field_8683: number;
        field_8684: number;
        field_8685: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9333.allocatedResourceCount = RenderResourceTracker.#field_9331;
        RenderResourceTracker.#field_9333.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9333.texMemoryUsage = 0;
        RenderResourceTracker.#field_9333.field_8681 = 0;
        RenderResourceTracker.#field_9333.field_8682 = 0;
        RenderResourceTracker.#field_9333.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9333.field_8683 = 0;
        RenderResourceTracker.#field_9333.field_8684 = 0;
        RenderResourceTracker.#field_9333.field_8685 = 0;
        RenderResourceTracker.#field_9333.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9333.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9330; var1++) {
            const var2 = RenderResourceTracker.#field_9332![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9333.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8678) {
                    RenderResourceTracker.#field_9333.field_8681 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8679) {
                    RenderResourceTracker.#field_9333.field_8682 += var3;
                }

                RenderResourceTracker.#field_9333.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8675) {
                    RenderResourceTracker.#field_9333.field_8683 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8676) {
                    RenderResourceTracker.#field_9333.field_8684 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8677) {
                    RenderResourceTracker.#field_9333.field_8685 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9333.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9333.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9333.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9333;
    }
}
