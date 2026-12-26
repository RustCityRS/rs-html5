import type { RenderResource } from './RenderResource';
// 789 obf: e.drc.b
// 789 obf: e.drc
export class RenderResourceTracker {
    // 789 obf: e.drc.e
    static readonly #field_7620 = false;

    // 789 obf: e.drc.d
    static #field_7621 = 1;

    // 789 obf: e.drc.h
    static #field_7622 = 0;

    // 789 obf: e.drc.g
    static #field_7623: (RenderResource | undefined)[] | null = null;

    // 789 obf: e.drc.a
    static readonly #field_7624 = {
        // 789 obf: e.drc._gou
        field_6980: 0,
        // 789 obf: e.drc._gow
        totalMemoryUsage: 0,
        // 789 obf: e.drc._gox
        texMemoryUsage: 0,
        // 789 obf: e.drc._goz
        field_6981: 0,
        // 789 obf: e.drc._gpa
        field_6982: 0,
        // 789 obf: e.drc._gpb
        vboMemoryUsage: 0,
        // 789 obf: e.drc._gpd
        field_6983: 0,
        // 789 obf: e.drc._gpe
        field_6984: 0,
        // 789 obf: e.drc._gpg
        field_6985: 0,
        // 789 obf: e.drc._gpi
        fboMemoryUsage: 0
    } as {
        // 789 obf: e._gou
        field_6980: number;
        // 789 obf: e._gow
        totalMemoryUsage: number;
        // 789 obf: e._gox
        texMemoryUsage: number;
        // 789 obf: e._goz
        field_6981: number;
        // 789 obf: e._gpa
        field_6982: number;
        // 789 obf: e._gpb
        vboMemoryUsage: number;
        // 789 obf: e._gpd
        field_6983: number;
        // 789 obf: e._gpe
        field_6984: number;
        // 789 obf: e._gpg
        field_6985: number;
        // 789 obf: e._gpi
        fboMemoryUsage: number;
        // 789 obf: e._gpo
        allocatedResourceCount: number;
        // 789 obf: e._gpq
        allocatedFramebufferCount: number;
    };

    private constructor() {}

    // 789 obf: e.drc._gol
    static readonly field_6975: number = 1;

    // 789 obf: e.drc._gom
    static readonly field_6976: number = 2;

    // 789 obf: e.drc._gon
    static readonly field_6977: number = 3;

    // 789 obf: e.drc._gop
    static readonly field_6978: number = 10;

    // 789 obf: e.drc._goq
    static readonly field_6979: number = 11;

    // 789 obf: e.drc._gor
    static readonly TYPE_FRAMEBUFFER: number = 20;

    // 789 obf: e.drc._gos
    static method_5313(): number {
        return RenderResourceTracker.#field_7622;
    }

    // 789 obf: e.drc._ekd
    static hasResourceAllocator(): boolean {
        return RenderResourceTracker.#field_7623 !== null;
    }

    // 789 obf: e.drc._bg
    static init(arg0?: unknown): void {
        RenderResourceTracker.#field_7623 = new Array<undefined>(1e4);
    }

    // 789 obf: e.drc._qf
    static service(): void {}

    // 789 obf: e.drc._gpj
    static allocateResource(arg0: RenderResource): number {
        RenderResourceTracker.#field_7623![RenderResourceTracker.#field_7621] = arg0;
        RenderResourceTracker.#field_7622++;
        return RenderResourceTracker.#field_7621++;
    }

    // 789 obf: e.drc._gpl
    static deallocateResource(arg0: number): void {
        RenderResourceTracker.#field_7623![arg0] = undefined;
        RenderResourceTracker.#field_7622--;
    }

    // 789 obf: e.drc._gpm
    static getStats(): {
        field_6980: number;
        totalMemoryUsage: number;
        texMemoryUsage: number;
        field_6981: number;
        field_6982: number;
        vboMemoryUsage: number;
        field_6983: number;
        field_6984: number;
        field_6985: number;
        fboMemoryUsage: number;
        allocatedResourceCount: number;
        allocatedFramebufferCount: number;
    } {
        RenderResourceTracker.#field_7624.allocatedResourceCount = RenderResourceTracker.#field_7622;
        RenderResourceTracker.#field_7624.totalMemoryUsage = 0;
        RenderResourceTracker.#field_7624.texMemoryUsage = 0;
        RenderResourceTracker.#field_7624.field_6981 = 0;
        RenderResourceTracker.#field_7624.field_6982 = 0;
        RenderResourceTracker.#field_7624.vboMemoryUsage = 0;
        RenderResourceTracker.#field_7624.field_6983 = 0;
        RenderResourceTracker.#field_7624.field_6984 = 0;
        RenderResourceTracker.#field_7624.field_6985 = 0;
        RenderResourceTracker.#field_7624.fboMemoryUsage = 0;
        RenderResourceTracker.#field_7624.allocatedFramebufferCount = 0;
        for (let var1 = 0; var1 < RenderResourceTracker.#field_7621; var1++) {
            const var2 = RenderResourceTracker.#field_7623![var1];
            if (var2 !== undefined) {
                const var3 = var2.getTexMemoryUsage();
                const var4 = var2.getVboMemoryUsage();
                const var5 = var2.getFboMemoryUsage();
                RenderResourceTracker.#field_7624.texMemoryUsage += var3;
                if (var2.getEntityType() === RenderResourceTracker.field_6978) {
                    RenderResourceTracker.#field_7624.field_6981 += var3;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6979) {
                    RenderResourceTracker.#field_7624.field_6982 += var3;
                }

                RenderResourceTracker.#field_7624.vboMemoryUsage += var4;
                if (var2.getEntityType() === RenderResourceTracker.field_6975) {
                    RenderResourceTracker.#field_7624.field_6983 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6976) {
                    RenderResourceTracker.#field_7624.field_6984 += var4;
                } else if (var2.getEntityType() === RenderResourceTracker.field_6977) {
                    RenderResourceTracker.#field_7624.field_6985 += var4;
                }

                if (var2.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    RenderResourceTracker.#field_7624.allocatedFramebufferCount++;
                }
                RenderResourceTracker.#field_7624.fboMemoryUsage += var5;
                RenderResourceTracker.#field_7624.totalMemoryUsage += var3 + var4 + var5;
            }
        }
        return RenderResourceTracker.#field_7624;
    }
}
