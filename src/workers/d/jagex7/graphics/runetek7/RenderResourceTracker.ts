import type { RenderResource } from './RenderResource';
// 831 obf: d.drc.b
// 831 obf: d.drc
export class RenderResourceTracker {
    // 831 obf: d.drc.e
    static readonly #field_7891 = false;

    // 831 obf: d.drc.d
    static #field_7892 = 1;

    // 831 obf: d.drc.h
    static #field_7893 = 0;

    // 831 obf: d.drc.g
    static #field_7894: (RenderResource | undefined)[] | null = null;

    // 831 obf: d.drc.a
    static readonly #field_7895 = {
        // 831 obf: d.drc._gou
        field_7247: 0,
        // 831 obf: d.drc._gow
        totalMemoryUsage: 0,
        // 831 obf: d.drc._gox
        texMemoryUsage: 0,
        // 831 obf: d.drc._goz
        field_7248: 0,
        // 831 obf: d.drc._gpa
        field_7249: 0,
        // 831 obf: d.drc._gpb
        vboMemoryUsage: 0,
        // 831 obf: d.drc._gpd
        field_7250: 0,
        // 831 obf: d.drc._gpe
        field_7251: 0,
        // 831 obf: d.drc._gpg
        field_7252: 0,
        // 831 obf: d.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 831 obf: d._gou
        field_7247: number;
        // 831 obf: d._gow
        totalMemoryUsage: number;
        // 831 obf: d._gox
        texMemoryUsage: number;
        // 831 obf: d._goz
        field_7248: number;
        // 831 obf: d._gpa
        field_7249: number;
        // 831 obf: d._gpb
        vboMemoryUsage: number;
        // 831 obf: d._gpd
        field_7250: number;
        // 831 obf: d._gpe
        field_7251: number;
        // 831 obf: d._gpg
        field_7252: number;
        // 831 obf: d._gpi
        fboMemoryUsage: number;
        // 831 obf: d._gpo
        allocatedResourceCount: number;
        // 831 obf: d._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 831 obf: d.drc._gol
    static readonly field_7242: number = 1;

    // 831 obf: d.drc._gom
    static readonly field_7243: number = 2;

    // 831 obf: d.drc._gon
    static readonly field_7244: number = 3;

    // 831 obf: d.drc._gop
    static readonly field_7245: number = 10;

    // 831 obf: d.drc._goq
    static readonly field_7246: number = 11;

    // 831 obf: d.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 831 obf: d.drc._gos
    static method_5444(): number {
        return RenderResourceTracker.#field_7893;
    }

    // 831 obf: d.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7894 !== null;
    }

    // 831 obf: d.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7894 = new Array<undefined>(1e4);
    }

    // 831 obf: d.drc._qf
    static service(): void {}

    // 831 obf: d.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7894![RenderResourceTracker.#field_7892] = arg0;
        RenderResourceTracker.#field_7893++;
        return RenderResourceTracker.#field_7892++;
    }

    // 831 obf: d.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7894![arg0] = undefined;
        RenderResourceTracker.#field_7893--;
    }

    // 831 obf: d.drc._gpm
    static getStats(): {
        field_7247: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_7248: number;
        field_7249: number;
        vboMemoryUsage: number;
        field_7250: number;
        field_7251: number;
        field_7252: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7895.allocatedResourceCount = RenderResourceTracker.#field_7893;
        RenderResourceTracker.#field_7895.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7895.texMemoryUsage = 0;
        RenderResourceTracker.#field_7895.field_7248 = 0;
        RenderResourceTracker.#field_7895.field_7249 = 0;
        RenderResourceTracker.#field_7895.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7895.field_7250 = 0;
        RenderResourceTracker.#field_7895.field_7251 = 0;
        RenderResourceTracker.#field_7895.field_7252 = 0;
        RenderResourceTracker.#field_7895.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7895.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7892; var1++) {
            const var2 = RenderResourceTracker.#field_7894![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7895.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_7245) {
                    RenderResourceTracker.#field_7895.field_7248 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7246) {
                    RenderResourceTracker.#field_7895.field_7249 += var3;
                }

                RenderResourceTracker.#field_7895.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_7242) {
                    RenderResourceTracker.#field_7895.field_7250 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7243) {
                    RenderResourceTracker.#field_7895.field_7251 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7244) {
                    RenderResourceTracker.#field_7895.field_7252 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7895.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7895.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7895.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7895;
    }
}
