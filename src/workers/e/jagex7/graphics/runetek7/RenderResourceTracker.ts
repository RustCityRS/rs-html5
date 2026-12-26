import type { RenderResource } from './RenderResource';
// 783 obf: e.drc.b
// 783 obf: e.drc
export class RenderResourceTracker {
    // 783 obf: e.drc.e
    static readonly #field_7511 = false;

    // 783 obf: e.drc.d
    static #field_7512 = 1;

    // 783 obf: e.drc.h
    static #field_7513 = 0;

    // 783 obf: e.drc.g
    static #field_7514: (RenderResource | undefined)[] | null = null;

    // 783 obf: e.drc.a
    static readonly #field_7515 = {
        // 783 obf: e.drc._gou
        field_6865: 0,
        // 783 obf: e.drc._gow
        totalMemoryUsage: 0,
        // 783 obf: e.drc._gox
        texMemoryUsage: 0,
        // 783 obf: e.drc._goz
        field_6866: 0,
        // 783 obf: e.drc._gpa
        field_6867: 0,
        // 783 obf: e.drc._gpb
        vboMemoryUsage: 0,
        // 783 obf: e.drc._gpd
        field_6868: 0,
        // 783 obf: e.drc._gpe
        field_6869: 0,
        // 783 obf: e.drc._gpg
        field_6870: 0,
        // 783 obf: e.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 783 obf: e._gou
        field_6865: number;
        // 783 obf: e._gow
        totalMemoryUsage: number;
        // 783 obf: e._gox
        texMemoryUsage: number;
        // 783 obf: e._goz
        field_6866: number;
        // 783 obf: e._gpa
        field_6867: number;
        // 783 obf: e._gpb
        vboMemoryUsage: number;
        // 783 obf: e._gpd
        field_6868: number;
        // 783 obf: e._gpe
        field_6869: number;
        // 783 obf: e._gpg
        field_6870: number;
        // 783 obf: e._gpi
        fboMemoryUsage: number;
        // 783 obf: e._gpo
        allocatedResourceCount: number;
        // 783 obf: e._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 783 obf: e.drc._gol
    static readonly field_6860: number = 1;

    // 783 obf: e.drc._gom
    static readonly field_6861: number = 2;

    // 783 obf: e.drc._gon
    static readonly field_6862: number = 3;

    // 783 obf: e.drc._gop
    static readonly field_6863: number = 10;

    // 783 obf: e.drc._goq
    static readonly field_6864: number = 11;

    // 783 obf: e.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 783 obf: e.drc._gos
    static method_5230(): number {
        return RenderResourceTracker.#field_7513;
    }

    // 783 obf: e.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7514 !== null;
    }

    // 783 obf: e.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7514 = new Array<undefined>(1e4);
    }

    // 783 obf: e.drc._qf
    static service(): void {}

    // 783 obf: e.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7514![RenderResourceTracker.#field_7512] = arg0;
        RenderResourceTracker.#field_7513++;
        return RenderResourceTracker.#field_7512++;
    }

    // 783 obf: e.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7514![arg0] = undefined;
        RenderResourceTracker.#field_7513--;
    }

    // 783 obf: e.drc._gpm
    static getStats(): {
        field_6865: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_6866: number;
        field_6867: number;
        vboMemoryUsage: number;
        field_6868: number;
        field_6869: number;
        field_6870: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7515.allocatedResourceCount = RenderResourceTracker.#field_7513;
        RenderResourceTracker.#field_7515.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7515.texMemoryUsage = 0;
        RenderResourceTracker.#field_7515.field_6866 = 0;
        RenderResourceTracker.#field_7515.field_6867 = 0;
        RenderResourceTracker.#field_7515.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7515.field_6868 = 0;
        RenderResourceTracker.#field_7515.field_6869 = 0;
        RenderResourceTracker.#field_7515.field_6870 = 0;
        RenderResourceTracker.#field_7515.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7515.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7512; var1++) {
            const var2 = RenderResourceTracker.#field_7514![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7515.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_6863) {
                    RenderResourceTracker.#field_7515.field_6866 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6864) {
                    RenderResourceTracker.#field_7515.field_6867 += var3;
                }

                RenderResourceTracker.#field_7515.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_6860) {
                    RenderResourceTracker.#field_7515.field_6868 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6861) {
                    RenderResourceTracker.#field_7515.field_6869 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6862) {
                    RenderResourceTracker.#field_7515.field_6870 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7515.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7515.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7515.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7515;
    }
}
