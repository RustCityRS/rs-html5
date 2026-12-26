import type { RenderResource } from './RenderResource';
// 783 obf: g.fqi.b
// 783 obf: g.fqi
export class RenderResourceTracker {
    // 783 obf: g.fqi.e
    static readonly #field_9016 = false;

    // 783 obf: g.fqi.d
    static #field_9017 = 1;

    // 783 obf: g.fqi.h
    static #field_9018 = 0;

    // 783 obf: g.fqi.g
    static #field_9019: (RenderResource | undefined)[] | null = null;

    // 783 obf: g.fqi.a
    static readonly #field_9020 = {
        // 783 obf: g.fqi._gou
        field_8372: 0,
        // 783 obf: g.fqi._gow
        totalMemoryUsage: 0,
        // 783 obf: g.fqi._gox
        texMemoryUsage: 0,
        // 783 obf: g.fqi._goz
        field_8373: 0,
        // 783 obf: g.fqi._gpa
        field_8374: 0,
        // 783 obf: g.fqi._gpb
        vboMemoryUsage: 0,
        // 783 obf: g.fqi._gpd
        field_8375: 0,
        // 783 obf: g.fqi._gpe
        field_8376: 0,
        // 783 obf: g.fqi._gpg
        field_8377: 0,
        // 783 obf: g.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 783 obf: g._gou
        field_8372: number;
        // 783 obf: g._gow
        totalMemoryUsage: number;
        // 783 obf: g._gox
        texMemoryUsage: number;
        // 783 obf: g._goz
        field_8373: number;
        // 783 obf: g._gpa
        field_8374: number;
        // 783 obf: g._gpb
        vboMemoryUsage: number;
        // 783 obf: g._gpd
        field_8375: number;
        // 783 obf: g._gpe
        field_8376: number;
        // 783 obf: g._gpg
        field_8377: number;
        // 783 obf: g._gpi
        fboMemoryUsage: number;
        // 783 obf: g._gpo
        allocatedResourceCount: number;
        // 783 obf: g._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 783 obf: g.fqi._gol
    static readonly field_8367: number = 1;

    // 783 obf: g.fqi._gom
    static readonly field_8368: number = 2;

    // 783 obf: g.fqi._gon
    static readonly field_8369: number = 3;

    // 783 obf: g.fqi._gop
    static readonly field_8370: number = 10;

    // 783 obf: g.fqi._goq
    static readonly field_8371: number = 11;

    // 783 obf: g.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 783 obf: g.fqi._gos
    static method_6226(): number {
        return RenderResourceTracker.#field_9018;
    }

    // 783 obf: g.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9019 !== null;
    }

    // 783 obf: g.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9019 = new Array<undefined>(1e4);
    }

    // 783 obf: g.fqi._qf
    static service(): void {}

    // 783 obf: g.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9019![RenderResourceTracker.#field_9017] = arg0;
        RenderResourceTracker.#field_9018++;
        return RenderResourceTracker.#field_9017++;
    }

    // 783 obf: g.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9019![arg0] = undefined;
        RenderResourceTracker.#field_9018--;
    }

    // 783 obf: g.fqi._gpm
    static getStats(): {
        field_8372: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8373: number;
        field_8374: number;
        vboMemoryUsage: number;
        field_8375: number;
        field_8376: number;
        field_8377: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9020.allocatedResourceCount = RenderResourceTracker.#field_9018;
        RenderResourceTracker.#field_9020.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9020.texMemoryUsage = 0;
        RenderResourceTracker.#field_9020.field_8373 = 0;
        RenderResourceTracker.#field_9020.field_8374 = 0;
        RenderResourceTracker.#field_9020.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9020.field_8375 = 0;
        RenderResourceTracker.#field_9020.field_8376 = 0;
        RenderResourceTracker.#field_9020.field_8377 = 0;
        RenderResourceTracker.#field_9020.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9020.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9017; var1++) {
            const var2 = RenderResourceTracker.#field_9019![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9020.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8370) {
                    RenderResourceTracker.#field_9020.field_8373 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8371) {
                    RenderResourceTracker.#field_9020.field_8374 += var3;
                }

                RenderResourceTracker.#field_9020.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8367) {
                    RenderResourceTracker.#field_9020.field_8375 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8368) {
                    RenderResourceTracker.#field_9020.field_8376 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8369) {
                    RenderResourceTracker.#field_9020.field_8377 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9020.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9020.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9020.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9020;
    }
}
