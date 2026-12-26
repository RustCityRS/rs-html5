import type { RenderResource } from './RenderResource';
// 858 obf: f.drc.b
// 858 obf: f.drc
export class RenderResourceTracker {
    // 858 obf: f.drc.e
    static readonly #field_6103 = false;

    // 858 obf: f.drc.d
    static #field_6104 = 1;

    // 858 obf: f.drc.h
    static #field_6105 = 0;

    // 858 obf: f.drc.g
    static #field_6106: (RenderResource | undefined)[] | null = null;

    // 858 obf: f.drc.a
    static readonly #field_6107 = {
        // 858 obf: f.drc._gou
        field_5451: 0,
        // 858 obf: f.drc._gow
        totalMemoryUsage: 0,
        // 858 obf: f.drc._gox
        texMemoryUsage: 0,
        // 858 obf: f.drc._goz
        field_5452: 0,
        // 858 obf: f.drc._gpa
        field_5453: 0,
        // 858 obf: f.drc._gpb
        vboMemoryUsage: 0,
        // 858 obf: f.drc._gpd
        field_5454: 0,
        // 858 obf: f.drc._gpe
        field_5455: 0,
        // 858 obf: f.drc._gpg
        field_5456: 0,
        // 858 obf: f.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 858 obf: f._gou
        field_5451: number;
        // 858 obf: f._gow
        totalMemoryUsage: number;
        // 858 obf: f._gox
        texMemoryUsage: number;
        // 858 obf: f._goz
        field_5452: number;
        // 858 obf: f._gpa
        field_5453: number;
        // 858 obf: f._gpb
        vboMemoryUsage: number;
        // 858 obf: f._gpd
        field_5454: number;
        // 858 obf: f._gpe
        field_5455: number;
        // 858 obf: f._gpg
        field_5456: number;
        // 858 obf: f._gpi
        fboMemoryUsage: number;
        // 858 obf: f._gpo
        allocatedResourceCount: number;
        // 858 obf: f._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 858 obf: f.drc._gol
    static readonly field_5446: number = 1;

    // 858 obf: f.drc._gom
    static readonly field_5447: number = 2;

    // 858 obf: f.drc._gon
    static readonly field_5448: number = 3;

    // 858 obf: f.drc._gop
    static readonly field_5449: number = 10;

    // 858 obf: f.drc._goq
    static readonly field_5450: number = 11;

    // 858 obf: f.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 858 obf: f.drc._gos
    static method_4260(): number {
        return RenderResourceTracker.#field_6105;
    }

    // 858 obf: f.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_6106 !== null;
    }

    // 858 obf: f.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_6106 = new Array<undefined>(1e4);
    }

    // 858 obf: f.drc._qf
    static service(): void {}

    // 858 obf: f.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_6106![RenderResourceTracker.#field_6104] = arg0;
        RenderResourceTracker.#field_6105++;
        return RenderResourceTracker.#field_6104++;
    }

    // 858 obf: f.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_6106![arg0] = undefined;
        RenderResourceTracker.#field_6105--;
    }

    // 858 obf: f.drc._gpm
    static getStats(): {
        field_5451: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_5452: number;
        field_5453: number;
        vboMemoryUsage: number;
        field_5454: number;
        field_5455: number;
        field_5456: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_6107.allocatedResourceCount = RenderResourceTracker.#field_6105;
        RenderResourceTracker.#field_6107.totalMemoryUsage = 0;
        RenderResourceTracker.#field_6107.texMemoryUsage = 0;
        RenderResourceTracker.#field_6107.field_5452 = 0;
        RenderResourceTracker.#field_6107.field_5453 = 0;
        RenderResourceTracker.#field_6107.vboMemoryUsage = 0;
        RenderResourceTracker.#field_6107.field_5454 = 0;
        RenderResourceTracker.#field_6107.field_5455 = 0;
        RenderResourceTracker.#field_6107.field_5456 = 0;
        RenderResourceTracker.#field_6107.fboMemoryUsage = 0;
        RenderResourceTracker.#field_6107.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_6104; var1++) {
            const var2 = RenderResourceTracker.#field_6106![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_6107.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_5449) {
                    RenderResourceTracker.#field_6107.field_5452 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_5450) {
                    RenderResourceTracker.#field_6107.field_5453 += var3;
                }

                RenderResourceTracker.#field_6107.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_5446) {
                    RenderResourceTracker.#field_6107.field_5454 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_5447) {
                    RenderResourceTracker.#field_6107.field_5455 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_5448) {
                    RenderResourceTracker.#field_6107.field_5456 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_6107.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_6107.fboMemoryUsage += var5;
                RenderResourceTracker.#field_6107.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_6107;
    }
}
