import type { RenderResource } from './RenderResource';
// 831 obf: f.fqi.b
// 831 obf: f.fqi
export class RenderResourceTracker {
    // 831 obf: f.fqi.e
    static readonly #field_9399 = false;

    // 831 obf: f.fqi.d
    static #field_9400 = 1;

    // 831 obf: f.fqi.h
    static #field_9401 = 0;

    // 831 obf: f.fqi.g
    static #field_9402: (RenderResource | undefined)[] | null = null;

    // 831 obf: f.fqi.a
    static readonly #field_9403 = {
        // 831 obf: f.fqi._gou
        field_8752: 0,
        // 831 obf: f.fqi._gow
        totalMemoryUsage: 0,
        // 831 obf: f.fqi._gox
        texMemoryUsage: 0,
        // 831 obf: f.fqi._goz
        field_8753: 0,
        // 831 obf: f.fqi._gpa
        field_8754: 0,
        // 831 obf: f.fqi._gpb
        vboMemoryUsage: 0,
        // 831 obf: f.fqi._gpd
        field_8755: 0,
        // 831 obf: f.fqi._gpe
        field_8756: 0,
        // 831 obf: f.fqi._gpg
        field_8757: 0,
        // 831 obf: f.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 831 obf: f._gou
        field_8752: number;
        // 831 obf: f._gow
        totalMemoryUsage: number;
        // 831 obf: f._gox
        texMemoryUsage: number;
        // 831 obf: f._goz
        field_8753: number;
        // 831 obf: f._gpa
        field_8754: number;
        // 831 obf: f._gpb
        vboMemoryUsage: number;
        // 831 obf: f._gpd
        field_8755: number;
        // 831 obf: f._gpe
        field_8756: number;
        // 831 obf: f._gpg
        field_8757: number;
        // 831 obf: f._gpi
        fboMemoryUsage: number;
        // 831 obf: f._gpo
        allocatedResourceCount: number;
        // 831 obf: f._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 831 obf: f.fqi._gol
    static readonly field_8747: number = 1;

    // 831 obf: f.fqi._gom
    static readonly field_8748: number = 2;

    // 831 obf: f.fqi._gon
    static readonly field_8749: number = 3;

    // 831 obf: f.fqi._gop
    static readonly field_8750: number = 10;

    // 831 obf: f.fqi._goq
    static readonly field_8751: number = 11;

    // 831 obf: f.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 831 obf: f.fqi._gos
    static method_6442(): number {
        return RenderResourceTracker.#field_9401;
    }

    // 831 obf: f.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9402 !== null;
    }

    // 831 obf: f.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9402 = new Array<undefined>(1e4);
    }

    // 831 obf: f.fqi._qf
    static service(): void {}

    // 831 obf: f.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9402![RenderResourceTracker.#field_9400] = arg0;
        RenderResourceTracker.#field_9401++;
        return RenderResourceTracker.#field_9400++;
    }

    // 831 obf: f.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9402![arg0] = undefined;
        RenderResourceTracker.#field_9401--;
    }

    // 831 obf: f.fqi._gpm
    static getStats(): {
        field_8752: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8753: number;
        field_8754: number;
        vboMemoryUsage: number;
        field_8755: number;
        field_8756: number;
        field_8757: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9403.allocatedResourceCount = RenderResourceTracker.#field_9401;
        RenderResourceTracker.#field_9403.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9403.texMemoryUsage = 0;
        RenderResourceTracker.#field_9403.field_8753 = 0;
        RenderResourceTracker.#field_9403.field_8754 = 0;
        RenderResourceTracker.#field_9403.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9403.field_8755 = 0;
        RenderResourceTracker.#field_9403.field_8756 = 0;
        RenderResourceTracker.#field_9403.field_8757 = 0;
        RenderResourceTracker.#field_9403.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9403.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9400; var1++) {
            const var2 = RenderResourceTracker.#field_9402![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9403.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8750) {
                    RenderResourceTracker.#field_9403.field_8753 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8751) {
                    RenderResourceTracker.#field_9403.field_8754 += var3;
                }

                RenderResourceTracker.#field_9403.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8747) {
                    RenderResourceTracker.#field_9403.field_8755 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8748) {
                    RenderResourceTracker.#field_9403.field_8756 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8749) {
                    RenderResourceTracker.#field_9403.field_8757 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9403.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9403.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9403.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9403;
    }
}
