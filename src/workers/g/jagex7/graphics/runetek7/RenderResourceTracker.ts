import type { RenderResource } from './RenderResource';
// 822 obf: g.fqi.b
// 822 obf: g.fqi
export class RenderResourceTracker {
    // 822 obf: g.fqi.e
    static readonly #field_9356 = false;

    // 822 obf: g.fqi.d
    static #field_9357 = 1;

    // 822 obf: g.fqi.h
    static #field_9358 = 0;

    // 822 obf: g.fqi.g
    static #field_9359: (RenderResource | undefined)[] | null = null;

    // 822 obf: g.fqi.a
    static readonly #field_9360 = {
        // 822 obf: g.fqi._gou
        field_8707: 0,
        // 822 obf: g.fqi._gow
        totalMemoryUsage: 0,
        // 822 obf: g.fqi._gox
        texMemoryUsage: 0,
        // 822 obf: g.fqi._goz
        field_8708: 0,
        // 822 obf: g.fqi._gpa
        field_8709: 0,
        // 822 obf: g.fqi._gpb
        vboMemoryUsage: 0,
        // 822 obf: g.fqi._gpd
        field_8710: 0,
        // 822 obf: g.fqi._gpe
        field_8711: 0,
        // 822 obf: g.fqi._gpg
        field_8712: 0,
        // 822 obf: g.fqi._gpi
        fboMemoryUsage: 0
    } as {
        // 822 obf: g._gou
        field_8707: number;
        // 822 obf: g._gow
        totalMemoryUsage: number;
        // 822 obf: g._gox
        texMemoryUsage: number;
        // 822 obf: g._goz
        field_8708: number;
        // 822 obf: g._gpa
        field_8709: number;
        // 822 obf: g._gpb
        vboMemoryUsage: number;
        // 822 obf: g._gpd
        field_8710: number;
        // 822 obf: g._gpe
        field_8711: number;
        // 822 obf: g._gpg
        field_8712: number;
        // 822 obf: g._gpi
        fboMemoryUsage: number;
        // 822 obf: g._gpo
        allocatedResourceCount: number;
        // 822 obf: g._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 822 obf: g.fqi._gol
    static readonly field_8702: number = 1;

    // 822 obf: g.fqi._gom
    static readonly field_8703: number = 2;

    // 822 obf: g.fqi._gon
    static readonly field_8704: number = 3;

    // 822 obf: g.fqi._gop
    static readonly field_8705: number = 10;

    // 822 obf: g.fqi._goq
    static readonly field_8706: number = 11;

    // 822 obf: g.fqi._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 822 obf: g.fqi._gos
    static method_6465(): number {
        return RenderResourceTracker.#field_9358;
    }

    // 822 obf: g.fqi._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_9359 !== null;
    }

    // 822 obf: g.fqi._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_9359 = new Array<undefined>(1e4);
    }

    // 822 obf: g.fqi._qf
    static service(): void {}

    // 822 obf: g.fqi._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_9359![RenderResourceTracker.#field_9357] = arg0;
        RenderResourceTracker.#field_9358++;
        return RenderResourceTracker.#field_9357++;
    }

    // 822 obf: g.fqi._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_9359![arg0] = undefined;
        RenderResourceTracker.#field_9358--;
    }

    // 822 obf: g.fqi._gpm
    static getStats(): {
        field_8707: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_8708: number;
        field_8709: number;
        vboMemoryUsage: number;
        field_8710: number;
        field_8711: number;
        field_8712: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_9360.allocatedResourceCount = RenderResourceTracker.#field_9358;
        RenderResourceTracker.#field_9360.totalMemoryUsage = 0;
        RenderResourceTracker.#field_9360.texMemoryUsage = 0;
        RenderResourceTracker.#field_9360.field_8708 = 0;
        RenderResourceTracker.#field_9360.field_8709 = 0;
        RenderResourceTracker.#field_9360.vboMemoryUsage = 0;
        RenderResourceTracker.#field_9360.field_8710 = 0;
        RenderResourceTracker.#field_9360.field_8711 = 0;
        RenderResourceTracker.#field_9360.field_8712 = 0;
        RenderResourceTracker.#field_9360.fboMemoryUsage = 0;
        RenderResourceTracker.#field_9360.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_9357; var1++) {
            const var2 = RenderResourceTracker.#field_9359![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_9360.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_8705) {
                    RenderResourceTracker.#field_9360.field_8708 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8706) {
                    RenderResourceTracker.#field_9360.field_8709 += var3;
                }

                RenderResourceTracker.#field_9360.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_8702) {
                    RenderResourceTracker.#field_9360.field_8710 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8703) {
                    RenderResourceTracker.#field_9360.field_8711 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_8704) {
                    RenderResourceTracker.#field_9360.field_8712 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_9360.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_9360.fboMemoryUsage += var5;
                RenderResourceTracker.#field_9360.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_9360;
    }
}
