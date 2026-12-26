import type { RenderResource } from './RenderResource';
// 854 obf: f.drc.b
// 854 obf: f.drc
export class RenderResourceTracker {
    // 854 obf: f.drc.e
    static readonly #field_7827 = false;

    // 854 obf: f.drc.d
    static #field_7828 = 1;

    // 854 obf: f.drc.h
    static #field_7829 = 0;

    // 854 obf: f.drc.g
    static #field_7830: (RenderResource | undefined)[] | null = null;

    // 854 obf: f.drc.a
    static readonly #field_7831 = {
        // 854 obf: f.drc._gou
        field_7182: 0,
        // 854 obf: f.drc._gow
        totalMemoryUsage: 0,
        // 854 obf: f.drc._gox
        texMemoryUsage: 0,
        // 854 obf: f.drc._goz
        field_7183: 0,
        // 854 obf: f.drc._gpa
        field_7184: 0,
        // 854 obf: f.drc._gpb
        vboMemoryUsage: 0,
        // 854 obf: f.drc._gpd
        field_7185: 0,
        // 854 obf: f.drc._gpe
        field_7186: 0,
        // 854 obf: f.drc._gpg
        field_7187: 0,
        // 854 obf: f.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 854 obf: f._gou
        field_7182: number;
        // 854 obf: f._gow
        totalMemoryUsage: number;
        // 854 obf: f._gox
        texMemoryUsage: number;
        // 854 obf: f._goz
        field_7183: number;
        // 854 obf: f._gpa
        field_7184: number;
        // 854 obf: f._gpb
        vboMemoryUsage: number;
        // 854 obf: f._gpd
        field_7185: number;
        // 854 obf: f._gpe
        field_7186: number;
        // 854 obf: f._gpg
        field_7187: number;
        // 854 obf: f._gpi
        fboMemoryUsage: number;
        // 854 obf: f._gpo
        allocatedResourceCount: number;
        // 854 obf: f._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 854 obf: f.drc._gol
    static readonly field_7177: number = 1;

    // 854 obf: f.drc._gom
    static readonly field_7178: number = 2;

    // 854 obf: f.drc._gon
    static readonly field_7179: number = 3;

    // 854 obf: f.drc._gop
    static readonly field_7180: number = 10;

    // 854 obf: f.drc._goq
    static readonly field_7181: number = 11;

    // 854 obf: f.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 854 obf: f.drc._gos
    static method_5453(): number {
        return RenderResourceTracker.#field_7829;
    }

    // 854 obf: f.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7830 !== null;
    }

    // 854 obf: f.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7830 = new Array<undefined>(1e4);
    }

    // 854 obf: f.drc._qf
    static service(): void {}

    // 854 obf: f.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7830![RenderResourceTracker.#field_7828] = arg0;
        RenderResourceTracker.#field_7829++;
        return RenderResourceTracker.#field_7828++;
    }

    // 854 obf: f.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7830![arg0] = undefined;
        RenderResourceTracker.#field_7829--;
    }

    // 854 obf: f.drc._gpm
    static getStats(): {
        field_7182: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_7183: number;
        field_7184: number;
        vboMemoryUsage: number;
        field_7185: number;
        field_7186: number;
        field_7187: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7831.allocatedResourceCount = RenderResourceTracker.#field_7829;
        RenderResourceTracker.#field_7831.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7831.texMemoryUsage = 0;
        RenderResourceTracker.#field_7831.field_7183 = 0;
        RenderResourceTracker.#field_7831.field_7184 = 0;
        RenderResourceTracker.#field_7831.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7831.field_7185 = 0;
        RenderResourceTracker.#field_7831.field_7186 = 0;
        RenderResourceTracker.#field_7831.field_7187 = 0;
        RenderResourceTracker.#field_7831.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7831.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7828; var1++) {
            const var2 = RenderResourceTracker.#field_7830![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7831.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_7180) {
                    RenderResourceTracker.#field_7831.field_7183 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7181) {
                    RenderResourceTracker.#field_7831.field_7184 += var3;
                }

                RenderResourceTracker.#field_7831.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_7177) {
                    RenderResourceTracker.#field_7831.field_7185 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7178) {
                    RenderResourceTracker.#field_7831.field_7186 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_7179) {
                    RenderResourceTracker.#field_7831.field_7187 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7831.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7831.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7831.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7831;
    }
}
