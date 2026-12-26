import type { RenderResource } from './RenderResource';
// 858 obf: g.fqi.b
// 858 obf: g.fqi
export class RenderResourceTracker {
    // 858 obf: g.fqi.e
    static readonly #field_7613 = false;

    // 858 obf: g.fqi.d
    static #field_7614 = 1;

    // 858 obf: g.fqi.h
    static #field_7615 = 0;

    // 858 obf: g.fqi.g
    static #field_7616: (RenderResource | undefined)[] | null = null;

    // 858 obf: g.fqi.a
    static readonly #field_7617 = {
        // 858 obf: g.fqi._gou
        field_6964: 0,
        // 858 obf: g.fqi._gow
        totalMemoryUsage: 0,
        // 858 obf: g.fqi._gox
        texMemoryUsage: 0,
        // 858 obf: g.fqi._goz
        field_6965: 0,
        // 858 obf: g.fqi._gpa
        field_6966: 0,
        // 858 obf: g.fqi._gpb
        vboMemoryUsage: 0,
        // 858 obf: g.fqi._gpd
        field_6967: 0,
        // 858 obf: g.fqi._gpe
        field_6968: 0,
        // 858 obf: g.fqi._gpg
        field_6969: 0,
        // 858 obf: g.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 858 obf: g._gou
        field_6964: number;
        // 858 obf: g._gow
        totalMemoryUsage: number;
        // 858 obf: g._gox
        texMemoryUsage: number;
        // 858 obf: g._goz
        field_6965: number;
        // 858 obf: g._gpa
        field_6966: number;
        // 858 obf: g._gpb
        vboMemoryUsage: number;
        // 858 obf: g._gpd
        field_6967: number;
        // 858 obf: g._gpe
        field_6968: number;
        // 858 obf: g._gpg
        field_6969: number;
        // 858 obf: g._gpi
        fboMemoryUsage: number;
        // 858 obf: g._gpo
        allocatedResourceCount: number;
        // 858 obf: g._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 858 obf: g.fqi._gol
    static readonly field_6959: number = 1;

    // 858 obf: g.fqi._gom
    static readonly field_6960: number = 2;

    // 858 obf: g.fqi._gon
    static readonly field_6961: number = 3;

    // 858 obf: g.fqi._gop
    static readonly field_6962: number = 10;

    // 858 obf: g.fqi._goq
    static readonly field_6963: number = 11;

    // 858 obf: g.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 858 obf: g.fqi._gos
    static method_5266(): number {
        return RenderResourceTracker.#field_7615;
    }

    // 858 obf: g.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7616 !== null;
    }

    // 858 obf: g.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7616 = new Array<undefined>(1e4);
    }

    // 858 obf: g.fqi._qf
    static service(): void {}

    // 858 obf: g.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7616![RenderResourceTracker.#field_7614] = arg0;
        RenderResourceTracker.#field_7615++;
        return RenderResourceTracker.#field_7614++;
    }

    // 858 obf: g.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7616![arg0] = undefined;
        RenderResourceTracker.#field_7615--;
    }

    // 858 obf: g.fqi._gpm
    static getStats(): {
        field_6964: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_6965: number;
        field_6966: number;
        vboMemoryUsage: number;
        field_6967: number;
        field_6968: number;
        field_6969: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7617.allocatedResourceCount = RenderResourceTracker.#field_7615;
        RenderResourceTracker.#field_7617.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7617.texMemoryUsage = 0;
        RenderResourceTracker.#field_7617.field_6965 = 0;
        RenderResourceTracker.#field_7617.field_6966 = 0;
        RenderResourceTracker.#field_7617.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7617.field_6967 = 0;
        RenderResourceTracker.#field_7617.field_6968 = 0;
        RenderResourceTracker.#field_7617.field_6969 = 0;
        RenderResourceTracker.#field_7617.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7617.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7614; var1++) {
            const var2 = RenderResourceTracker.#field_7616![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7617.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_6962) {
                    RenderResourceTracker.#field_7617.field_6965 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6963) {
                    RenderResourceTracker.#field_7617.field_6966 += var3;
                }

                RenderResourceTracker.#field_7617.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_6959) {
                    RenderResourceTracker.#field_7617.field_6967 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6960) {
                    RenderResourceTracker.#field_7617.field_6968 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6961) {
                    RenderResourceTracker.#field_7617.field_6969 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7617.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7617.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7617.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7617;
    }
}
