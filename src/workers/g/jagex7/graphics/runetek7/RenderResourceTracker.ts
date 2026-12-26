import type { RenderResource } from './RenderResource';
// 854 obf: g.fqi.b
// 854 obf: g.fqi
export class RenderResourceTracker {
    // 854 obf: g.fqi.e
    static readonly #field_9335 = false;

    // 854 obf: g.fqi.d
    static #field_9336 = 1;

    // 854 obf: g.fqi.h
    static #field_9337 = 0;

    // 854 obf: g.fqi.g
    static #field_9338: (RenderResource | undefined)[] | null = null;

    // 854 obf: g.fqi.a
    static readonly #field_9339 = {
        // 854 obf: g.fqi._gou
        field_8687: 0,
        // 854 obf: g.fqi._gow
        totalMemoryUsage: 0,
        // 854 obf: g.fqi._gox
        texMemoryUsage: 0,
        // 854 obf: g.fqi._goz
        field_8688: 0,
        // 854 obf: g.fqi._gpa
        field_8689: 0,
        // 854 obf: g.fqi._gpb
        vboMemoryUsage: 0,
        // 854 obf: g.fqi._gpd
        field_8690: 0,
        // 854 obf: g.fqi._gpe
        field_8691: 0,
        // 854 obf: g.fqi._gpg
        field_8692: 0,
        // 854 obf: g.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 854 obf: g._gou
        field_8687: number;
        // 854 obf: g._gow
        totalMemoryUsage: number;
        // 854 obf: g._gox
        texMemoryUsage: number;
        // 854 obf: g._goz
        field_8688: number;
        // 854 obf: g._gpa
        field_8689: number;
        // 854 obf: g._gpb
        vboMemoryUsage: number;
        // 854 obf: g._gpd
        field_8690: number;
        // 854 obf: g._gpe
        field_8691: number;
        // 854 obf: g._gpg
        field_8692: number;
        // 854 obf: g._gpi
        fboMemoryUsage: number;
        // 854 obf: g._gpo
        allocatedResourceCount: number;
        // 854 obf: g._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 854 obf: g.fqi._gol
    static readonly field_8682: number = 1;

    // 854 obf: g.fqi._gom
    static readonly field_8683: number = 2;

    // 854 obf: g.fqi._gon
    static readonly field_8684: number = 3;

    // 854 obf: g.fqi._gop
    static readonly field_8685: number = 10;

    // 854 obf: g.fqi._goq
    static readonly field_8686: number = 11;

    // 854 obf: g.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 854 obf: g.fqi._gos
    static method_6449(): number {
        return RenderResourceTracker.#field_9337;
    }

    // 854 obf: g.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9338 !== null;
    }

    // 854 obf: g.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9338 = new Array<undefined>(1e4);
    }

    // 854 obf: g.fqi._qf
    static service(): void {}

    // 854 obf: g.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9338![RenderResourceTracker.#field_9336] = arg0;
        RenderResourceTracker.#field_9337++;
        return RenderResourceTracker.#field_9336++;
    }

    // 854 obf: g.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9338![arg0] = undefined;
        RenderResourceTracker.#field_9337--;
    }

    // 854 obf: g.fqi._gpm
    static getStats(): {
        field_8687: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8688: number;
        field_8689: number;
        vboMemoryUsage: number;
        field_8690: number;
        field_8691: number;
        field_8692: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9339.allocatedResourceCount = RenderResourceTracker.#field_9337;
        RenderResourceTracker.#field_9339.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9339.texMemoryUsage = 0;
        RenderResourceTracker.#field_9339.field_8688 = 0;
        RenderResourceTracker.#field_9339.field_8689 = 0;
        RenderResourceTracker.#field_9339.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9339.field_8690 = 0;
        RenderResourceTracker.#field_9339.field_8691 = 0;
        RenderResourceTracker.#field_9339.field_8692 = 0;
        RenderResourceTracker.#field_9339.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9339.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9336; var1++) {
            const var2 = RenderResourceTracker.#field_9338![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9339.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8685) {
                    RenderResourceTracker.#field_9339.field_8688 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8686) {
                    RenderResourceTracker.#field_9339.field_8689 += var3;
                }

                RenderResourceTracker.#field_9339.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8682) {
                    RenderResourceTracker.#field_9339.field_8690 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8683) {
                    RenderResourceTracker.#field_9339.field_8691 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8684) {
                    RenderResourceTracker.#field_9339.field_8692 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9339.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9339.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9339.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9339;
    }
}
