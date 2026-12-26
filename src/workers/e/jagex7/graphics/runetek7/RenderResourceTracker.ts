import type { RenderResource } from './RenderResource';
// 780 obf: e.drc.b
// 780 obf: e.drc
export class RenderResourceTracker {
    // 780 obf: e.drc.e
    static readonly #field_7483 = false;

    // 780 obf: e.drc.d
    static #field_7484 = 1;

    // 780 obf: e.drc.h
    static #field_7485 = 0;

    // 780 obf: e.drc.g
    static #field_7486: (RenderResource | undefined)[] | null = null;

    // 780 obf: e.drc.a
    static readonly #field_7487 = {
        // 780 obf: e.drc._gou
        field_6838: 0,
        // 780 obf: e.drc._gow
        totalMemoryUsage: 0,
        // 780 obf: e.drc._gox
        texMemoryUsage: 0,
        // 780 obf: e.drc._goz
        field_6839: 0,
        // 780 obf: e.drc._gpa
        field_6840: 0,
        // 780 obf: e.drc._gpb
        vboMemoryUsage: 0,
        // 780 obf: e.drc._gpd
        field_6841: 0,
        // 780 obf: e.drc._gpe
        field_6842: 0,
        // 780 obf: e.drc._gpg
        field_6843: 0,
        // 780 obf: e.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 780 obf: e._gou
        field_6838: number;
        // 780 obf: e._gow
        totalMemoryUsage: number;
        // 780 obf: e._gox
        texMemoryUsage: number;
        // 780 obf: e._goz
        field_6839: number;
        // 780 obf: e._gpa
        field_6840: number;
        // 780 obf: e._gpb
        vboMemoryUsage: number;
        // 780 obf: e._gpd
        field_6841: number;
        // 780 obf: e._gpe
        field_6842: number;
        // 780 obf: e._gpg
        field_6843: number;
        // 780 obf: e._gpi
        fboMemoryUsage: number;
        // 780 obf: e._gpo
        allocatedResourceCount: number;
        // 780 obf: e._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 780 obf: e.drc._gol
    static readonly field_6833: number = 1;

    // 780 obf: e.drc._gom
    static readonly field_6834: number = 2;

    // 780 obf: e.drc._gon
    static readonly field_6835: number = 3;

    // 780 obf: e.drc._gop
    static readonly field_6836: number = 10;

    // 780 obf: e.drc._goq
    static readonly field_6837: number = 11;

    // 780 obf: e.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 780 obf: e.drc._gos
    static method_5200(): number {
        return RenderResourceTracker.#field_7485;
    }

    // 780 obf: e.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7486 !== null;
    }

    // 780 obf: e.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7486 = new Array<undefined>(1e4);
    }

    // 780 obf: e.drc._qf
    static service(): void {}

    // 780 obf: e.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7486![RenderResourceTracker.#field_7484] = arg0;
        RenderResourceTracker.#field_7485++;
        return RenderResourceTracker.#field_7484++;
    }

    // 780 obf: e.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7486![arg0] = undefined;
        RenderResourceTracker.#field_7485--;
    }

    // 780 obf: e.drc._gpm
    static getStats(): {
        field_6838: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_6839: number;
        field_6840: number;
        vboMemoryUsage: number;
        field_6841: number;
        field_6842: number;
        field_6843: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7487.allocatedResourceCount = RenderResourceTracker.#field_7485;
        RenderResourceTracker.#field_7487.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7487.texMemoryUsage = 0;
        RenderResourceTracker.#field_7487.field_6839 = 0;
        RenderResourceTracker.#field_7487.field_6840 = 0;
        RenderResourceTracker.#field_7487.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7487.field_6841 = 0;
        RenderResourceTracker.#field_7487.field_6842 = 0;
        RenderResourceTracker.#field_7487.field_6843 = 0;
        RenderResourceTracker.#field_7487.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7487.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7484; var1++) {
            const var2 = RenderResourceTracker.#field_7486![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7487.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_6836) {
                    RenderResourceTracker.#field_7487.field_6839 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6837) {
                    RenderResourceTracker.#field_7487.field_6840 += var3;
                }

                RenderResourceTracker.#field_7487.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_6833) {
                    RenderResourceTracker.#field_7487.field_6841 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6834) {
                    RenderResourceTracker.#field_7487.field_6842 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6835) {
                    RenderResourceTracker.#field_7487.field_6843 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7487.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7487.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7487.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7487;
    }
}
