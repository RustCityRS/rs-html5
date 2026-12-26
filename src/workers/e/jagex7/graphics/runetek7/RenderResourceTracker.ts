import type { RenderResource } from './RenderResource';
// 822 obf: e.drc.b
// 822 obf: e.drc
export class RenderResourceTracker {
    // 822 obf: e.drc.e
    static readonly #field_7847 = false;

    // 822 obf: e.drc.d
    static #field_7848 = 1;

    // 822 obf: e.drc.h
    static #field_7849 = 0;

    // 822 obf: e.drc.g
    static #field_7850: (RenderResource | undefined)[] | null = null;

    // 822 obf: e.drc.a
    static readonly #field_7851 = {
        // 822 obf: e.drc._gou
        field_7203: 0,
        // 822 obf: e.drc._gow
        totalMemoryUsage: 0,
        // 822 obf: e.drc._gox
        texMemoryUsage: 0,
        // 822 obf: e.drc._goz
        field_7204: 0,
        // 822 obf: e.drc._gpa
        field_7205: 0,
        // 822 obf: e.drc._gpb
        vboMemoryUsage: 0,
        // 822 obf: e.drc._gpd
        field_7206: 0,
        // 822 obf: e.drc._gpe
        field_7207: 0,
        // 822 obf: e.drc._gpg
        field_7208: 0,
        // 822 obf: e.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 822 obf: e._gou
        field_7203: number;
        // 822 obf: e._gow
        totalMemoryUsage: number;
        // 822 obf: e._gox
        texMemoryUsage: number;
        // 822 obf: e._goz
        field_7204: number;
        // 822 obf: e._gpa
        field_7205: number;
        // 822 obf: e._gpb
        vboMemoryUsage: number;
        // 822 obf: e._gpd
        field_7206: number;
        // 822 obf: e._gpe
        field_7207: number;
        // 822 obf: e._gpg
        field_7208: number;
        // 822 obf: e._gpi
        fboMemoryUsage: number;
        // 822 obf: e._gpo
        allocatedResourceCount: number;
        // 822 obf: e._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 822 obf: e.drc._gol
    static readonly field_7198: number = 1;

    // 822 obf: e.drc._gom
    static readonly field_7199: number = 2;

    // 822 obf: e.drc._gon
    static readonly field_7200: number = 3;

    // 822 obf: e.drc._gop
    static readonly field_7201: number = 10;

    // 822 obf: e.drc._goq
    static readonly field_7202: number = 11;

    // 822 obf: e.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 822 obf: e.drc._gos
    static method_5465(): number {
        return RenderResourceTracker.#field_7849;
    }

    // 822 obf: e.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7850 !== null;
    }

    // 822 obf: e.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7850 = new Array<undefined>(1e4);
    }

    // 822 obf: e.drc._qf
    static service(): void {}

    // 822 obf: e.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7850![RenderResourceTracker.#field_7848] = arg0;
        RenderResourceTracker.#field_7849++;
        return RenderResourceTracker.#field_7848++;
    }

    // 822 obf: e.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7850![arg0] = undefined;
        RenderResourceTracker.#field_7849--;
    }

    // 822 obf: e.drc._gpm
    static getStats(): {
        field_7203: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_7204: number;
        field_7205: number;
        vboMemoryUsage: number;
        field_7206: number;
        field_7207: number;
        field_7208: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7851.allocatedResourceCount = RenderResourceTracker.#field_7849;
        RenderResourceTracker.#field_7851.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7851.texMemoryUsage = 0;
        RenderResourceTracker.#field_7851.field_7204 = 0;
        RenderResourceTracker.#field_7851.field_7205 = 0;
        RenderResourceTracker.#field_7851.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7851.field_7206 = 0;
        RenderResourceTracker.#field_7851.field_7207 = 0;
        RenderResourceTracker.#field_7851.field_7208 = 0;
        RenderResourceTracker.#field_7851.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7851.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7848; var1++) {
            const var2 = RenderResourceTracker.#field_7850![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7851.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_7201) {
                    RenderResourceTracker.#field_7851.field_7204 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7202) {
                    RenderResourceTracker.#field_7851.field_7205 += var3;
                }

                RenderResourceTracker.#field_7851.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_7198) {
                    RenderResourceTracker.#field_7851.field_7206 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7199) {
                    RenderResourceTracker.#field_7851.field_7207 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7200) {
                    RenderResourceTracker.#field_7851.field_7208 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7851.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7851.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7851.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7851;
    }
}
