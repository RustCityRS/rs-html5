import type { RenderResource } from './RenderResource';
// 855 obf: f.drc.b
// 855 obf: f.drc
export class RenderResourceTracker {
    // 855 obf: f.drc.e
    static readonly #field_7819 = false;

    // 855 obf: f.drc.d
    static #field_7820 = 1;

    // 855 obf: f.drc.h
    static #field_7821 = 0;

    // 855 obf: f.drc.g
    static #field_7822: (RenderResource | undefined)[] | null = null;

    // 855 obf: f.drc.a
    static readonly #field_7823 = {
        // 855 obf: f.drc._gou
        field_7172: 0,
        // 855 obf: f.drc._gow
        totalMemoryUsage: 0,
        // 855 obf: f.drc._gox
        texMemoryUsage: 0,
        // 855 obf: f.drc._goz
        field_7173: 0,
        // 855 obf: f.drc._gpa
        field_7174: 0,
        // 855 obf: f.drc._gpb
        vboMemoryUsage: 0,
        // 855 obf: f.drc._gpd
        field_7175: 0,
        // 855 obf: f.drc._gpe
        field_7176: 0,
        // 855 obf: f.drc._gpg
        field_7177: 0,
        // 855 obf: f.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 855 obf: f._gou
        field_7172: number;
        // 855 obf: f._gow
        totalMemoryUsage: number;
        // 855 obf: f._gox
        texMemoryUsage: number;
        // 855 obf: f._goz
        field_7173: number;
        // 855 obf: f._gpa
        field_7174: number;
        // 855 obf: f._gpb
        vboMemoryUsage: number;
        // 855 obf: f._gpd
        field_7175: number;
        // 855 obf: f._gpe
        field_7176: number;
        // 855 obf: f._gpg
        field_7177: number;
        // 855 obf: f._gpi
        fboMemoryUsage: number;
        // 855 obf: f._gpo
        allocatedResourceCount: number;
        // 855 obf: f._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 855 obf: f.drc._gol
    static readonly field_7167: number = 1;

    // 855 obf: f.drc._gom
    static readonly field_7168: number = 2;

    // 855 obf: f.drc._gon
    static readonly field_7169: number = 3;

    // 855 obf: f.drc._gop
    static readonly field_7170: number = 10;

    // 855 obf: f.drc._goq
    static readonly field_7171: number = 11;

    // 855 obf: f.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 855 obf: f.drc._gos
    static method_5461(): number {
        return RenderResourceTracker.#field_7821;
    }

    // 855 obf: f.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7822 !== null;
    }

    // 855 obf: f.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7822 = new Array<undefined>(1e4);
    }

    // 855 obf: f.drc._qf
    static service(): void {}

    // 855 obf: f.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7822![RenderResourceTracker.#field_7820] = arg0;
        RenderResourceTracker.#field_7821++;
        return RenderResourceTracker.#field_7820++;
    }

    // 855 obf: f.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7822![arg0] = undefined;
        RenderResourceTracker.#field_7821--;
    }

    // 855 obf: f.drc._gpm
    static getStats(): {
        field_7172: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_7173: number;
        field_7174: number;
        vboMemoryUsage: number;
        field_7175: number;
        field_7176: number;
        field_7177: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7823.allocatedResourceCount = RenderResourceTracker.#field_7821;
        RenderResourceTracker.#field_7823.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7823.texMemoryUsage = 0;
        RenderResourceTracker.#field_7823.field_7173 = 0;
        RenderResourceTracker.#field_7823.field_7174 = 0;
        RenderResourceTracker.#field_7823.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7823.field_7175 = 0;
        RenderResourceTracker.#field_7823.field_7176 = 0;
        RenderResourceTracker.#field_7823.field_7177 = 0;
        RenderResourceTracker.#field_7823.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7823.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7820; var1++) {
            const var2 = RenderResourceTracker.#field_7822![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7823.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_7170) {
                    RenderResourceTracker.#field_7823.field_7173 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7171) {
                    RenderResourceTracker.#field_7823.field_7174 += var3;
                }

                RenderResourceTracker.#field_7823.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_7167) {
                    RenderResourceTracker.#field_7823.field_7175 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7168) {
                    RenderResourceTracker.#field_7823.field_7176 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7169) {
                    RenderResourceTracker.#field_7823.field_7177 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7823.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7823.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7823.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7823;
    }
}
