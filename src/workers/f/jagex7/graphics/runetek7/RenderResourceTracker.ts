import type { RenderResource } from './RenderResource';
// 789 obf: f.fqi.b
// 789 obf: f.fqi
export class RenderResourceTracker {
    // 789 obf: f.fqi.e
    static readonly #field_9127 = false;

    // 789 obf: f.fqi.d
    static #field_9128 = 1;

    // 789 obf: f.fqi.h
    static #field_9129 = 0;

    // 789 obf: f.fqi.g
    static #field_9130: (RenderResource | undefined)[] | null = null;

    // 789 obf: f.fqi.a
    static readonly #field_9131 = {
        // 789 obf: f.fqi._gou
        field_8480: 0,
        // 789 obf: f.fqi._gow
        totalMemoryUsage: 0,
        // 789 obf: f.fqi._gox
        texMemoryUsage: 0,
        // 789 obf: f.fqi._goz
        field_8481: 0,
        // 789 obf: f.fqi._gpa
        field_8482: 0,
        // 789 obf: f.fqi._gpb
        vboMemoryUsage: 0,
        // 789 obf: f.fqi._gpd
        field_8483: 0,
        // 789 obf: f.fqi._gpe
        field_8484: 0,
        // 789 obf: f.fqi._gpg
        field_8485: 0,
        // 789 obf: f.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 789 obf: f._gou
        field_8480: number;
        // 789 obf: f._gow
        totalMemoryUsage: number;
        // 789 obf: f._gox
        texMemoryUsage: number;
        // 789 obf: f._goz
        field_8481: number;
        // 789 obf: f._gpa
        field_8482: number;
        // 789 obf: f._gpb
        vboMemoryUsage: number;
        // 789 obf: f._gpd
        field_8483: number;
        // 789 obf: f._gpe
        field_8484: number;
        // 789 obf: f._gpg
        field_8485: number;
        // 789 obf: f._gpi
        fboMemoryUsage: number;
        // 789 obf: f._gpo
        allocatedResourceCount: number;
        // 789 obf: f._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 789 obf: f.fqi._gol
    static readonly field_8475: number = 1;

    // 789 obf: f.fqi._gom
    static readonly field_8476: number = 2;

    // 789 obf: f.fqi._gon
    static readonly field_8477: number = 3;

    // 789 obf: f.fqi._gop
    static readonly field_8478: number = 10;

    // 789 obf: f.fqi._goq
    static readonly field_8479: number = 11;

    // 789 obf: f.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 789 obf: f.fqi._gos
    static method_6310(): number {
        return RenderResourceTracker.#field_9129;
    }

    // 789 obf: f.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9130 !== null;
    }

    // 789 obf: f.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9130 = new Array<undefined>(1e4);
    }

    // 789 obf: f.fqi._qf
    static service(): void {}

    // 789 obf: f.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9130![RenderResourceTracker.#field_9128] = arg0;
        RenderResourceTracker.#field_9129++;
        return RenderResourceTracker.#field_9128++;
    }

    // 789 obf: f.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9130![arg0] = undefined;
        RenderResourceTracker.#field_9129--;
    }

    // 789 obf: f.fqi._gpm
    static getStats(): {
        field_8480: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8481: number;
        field_8482: number;
        vboMemoryUsage: number;
        field_8483: number;
        field_8484: number;
        field_8485: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9131.allocatedResourceCount = RenderResourceTracker.#field_9129;
        RenderResourceTracker.#field_9131.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9131.texMemoryUsage = 0;
        RenderResourceTracker.#field_9131.field_8481 = 0;
        RenderResourceTracker.#field_9131.field_8482 = 0;
        RenderResourceTracker.#field_9131.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9131.field_8483 = 0;
        RenderResourceTracker.#field_9131.field_8484 = 0;
        RenderResourceTracker.#field_9131.field_8485 = 0;
        RenderResourceTracker.#field_9131.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9131.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9128; var1++) {
            const var2 = RenderResourceTracker.#field_9130![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9131.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8478) {
                    RenderResourceTracker.#field_9131.field_8481 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8479) {
                    RenderResourceTracker.#field_9131.field_8482 += var3;
                }

                RenderResourceTracker.#field_9131.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8475) {
                    RenderResourceTracker.#field_9131.field_8483 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8476) {
                    RenderResourceTracker.#field_9131.field_8484 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8477) {
                    RenderResourceTracker.#field_9131.field_8485 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9131.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9131.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9131.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9131;
    }
}
