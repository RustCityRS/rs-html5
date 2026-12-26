import type { RenderResource } from './RenderResource';
// 780 obf: g.fqi.b
// 780 obf: g.fqi
export class RenderResourceTracker {
    // 780 obf: g.fqi.e
    static readonly #field_8987 = false;

    // 780 obf: g.fqi.d
    static #field_8988 = 1;

    // 780 obf: g.fqi.h
    static #field_8989 = 0;

    // 780 obf: g.fqi.g
    static #field_8990: (RenderResource | undefined)[] | null = null;

    // 780 obf: g.fqi.a
    static readonly #field_8991 = {
        // 780 obf: g.fqi._gou
        field_8344: 0,
        // 780 obf: g.fqi._gow
        totalMemoryUsage: 0,
        // 780 obf: g.fqi._gox
        texMemoryUsage: 0,
        // 780 obf: g.fqi._goz
        field_8345: 0,
        // 780 obf: g.fqi._gpa
        field_8346: 0,
        // 780 obf: g.fqi._gpb
        vboMemoryUsage: 0,
        // 780 obf: g.fqi._gpd
        field_8347: 0,
        // 780 obf: g.fqi._gpe
        field_8348: 0,
        // 780 obf: g.fqi._gpg
        field_8349: 0,
        // 780 obf: g.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 780 obf: g._gou
        field_8344: number;
        // 780 obf: g._gow
        totalMemoryUsage: number;
        // 780 obf: g._gox
        texMemoryUsage: number;
        // 780 obf: g._goz
        field_8345: number;
        // 780 obf: g._gpa
        field_8346: number;
        // 780 obf: g._gpb
        vboMemoryUsage: number;
        // 780 obf: g._gpd
        field_8347: number;
        // 780 obf: g._gpe
        field_8348: number;
        // 780 obf: g._gpg
        field_8349: number;
        // 780 obf: g._gpi
        fboMemoryUsage: number;
        // 780 obf: g._gpo
        allocatedResourceCount: number;
        // 780 obf: g._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 780 obf: g.fqi._gol
    static readonly field_8339: number = 1;

    // 780 obf: g.fqi._gom
    static readonly field_8340: number = 2;

    // 780 obf: g.fqi._gon
    static readonly field_8341: number = 3;

    // 780 obf: g.fqi._gop
    static readonly field_8342: number = 10;

    // 780 obf: g.fqi._goq
    static readonly field_8343: number = 11;

    // 780 obf: g.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 780 obf: g.fqi._gos
    static method_6199(): number {
        return RenderResourceTracker.#field_8989;
    }

    // 780 obf: g.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_8990 !== null;
    }

    // 780 obf: g.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_8990 = new Array<undefined>(1e4);
    }

    // 780 obf: g.fqi._qf
    static service(): void {}

    // 780 obf: g.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_8990![RenderResourceTracker.#field_8988] = arg0;
        RenderResourceTracker.#field_8989++;
        return RenderResourceTracker.#field_8988++;
    }

    // 780 obf: g.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_8990![arg0] = undefined;
        RenderResourceTracker.#field_8989--;
    }

    // 780 obf: g.fqi._gpm
    static getStats(): {
        field_8344: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8345: number;
        field_8346: number;
        vboMemoryUsage: number;
        field_8347: number;
        field_8348: number;
        field_8349: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_8991.allocatedResourceCount = RenderResourceTracker.#field_8989;
        RenderResourceTracker.#field_8991.totalMemoryUsage = 0;
        RenderResourceTracker.#field_8991.texMemoryUsage = 0;
        RenderResourceTracker.#field_8991.field_8345 = 0;
        RenderResourceTracker.#field_8991.field_8346 = 0;
        RenderResourceTracker.#field_8991.vboMemoryUsage = 0;
        RenderResourceTracker.#field_8991.field_8347 = 0;
        RenderResourceTracker.#field_8991.field_8348 = 0;
        RenderResourceTracker.#field_8991.field_8349 = 0;
        RenderResourceTracker.#field_8991.fboMemoryUsage = 0;
        RenderResourceTracker.#field_8991.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_8988; var1++) {
            const var2 = RenderResourceTracker.#field_8990![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_8991.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8342) {
                    RenderResourceTracker.#field_8991.field_8345 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8343) {
                    RenderResourceTracker.#field_8991.field_8346 += var3;
                }

                RenderResourceTracker.#field_8991.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8339) {
                    RenderResourceTracker.#field_8991.field_8347 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8340) {
                    RenderResourceTracker.#field_8991.field_8348 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8341) {
                    RenderResourceTracker.#field_8991.field_8349 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_8991.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_8991.fboMemoryUsage += var5;
                RenderResourceTracker.#field_8991.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_8991;
    }
}
