import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { HardCodedSprites } from './HardCodedSprites';

// 780 obf: bootstrap.byz.C
let method_4629: (arg0: {
    // 780 obf: bootstrap._fqg
    method_1100: () => { method_1435: () => number[] };
    // 780 obf: bootstrap._ewk
    field_3424: number;

    // 780 obf: bootstrap._ewm
    method_3088: () => number;
}) => void;
// 780 obf: bootstrap.byz.a
let method_4630: () => void;
// 780 obf: bootstrap.byz.n
let method_4631: (arg0: { method_3062: () => NPCType; method_1394: () => number; method_842: (arg0: Float32Array) => void }) => void;
// 780 obf: bootstrap.byz.r
let method_4632: (arg0: PlayerEntity) => void;

// 780 obf: bootstrap.byz.B
let field_5817: {
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._cmy
    field_3093: {
        method_3087: (arg0: (arg0: { method_1100: () => GraphNode; field_3424: number; method_3088: () => number }) => undefined) => void;
    };

    // 780 obf: bootstrap._cjq
    method_1523: () =>
        { method_1481: () => PlayerEntity } | { method_1481: () => { method_2009: () => unknown } } | { method_1481: () => unknown };
    // 780 obf: bootstrap._cnc
    field_3142: { method_2795: (arg0: boolean) => void };
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cpw
    field_1691: { method_382: () => unknown; method_383: () => unknown };
};
// 780 obf: bootstrap.byz.b
const field_5818 = new Float32Array(3);
// 780 obf: bootstrap.byz.c
const field_5819 = 0;
// 780 obf: bootstrap.byz.m
const field_5820 = 1;
// 780 obf: bootstrap.byz.v
const field_5821 = 2;
// 780 obf: bootstrap.byz.A
const field_5822 = 3;
// 780 obf: bootstrap.byz.q
const field_5823 = 4;
// 780 obf: bootstrap.byz.x
const field_5824 = 5;
// 780 obf: bootstrap.byz.y
const field_5825 = 6;
// 780 obf: bootstrap.byz.h
const field_5826 = 7;
// 780 obf: bootstrap.byz.u
const field_5827 = 0;
// 780 obf: bootstrap.byz.d
const field_5828 = 1;
// 780 obf: bootstrap.byz.p
const field_5829 = 2;
// 780 obf: bootstrap.byz.e
let field_5830 = field_5827;

// 780 obf: bootstrap.byz.k
let field_5832 = -1;
let field_5833 = -1;
// 780 obf: bootstrap.byz.g
let field_5834 = false;
// 780 obf: bootstrap.byz.f
let field_5835: {
    // 780 obf: bootstrap._hwq
    method_2618: (arg0: unknown, arg1: number, arg2: number) => void;

    // 780 obf: bootstrap._hwx
    method_2621: (arg0: number[], arg1: number) => boolean;

    // 780 obf: bootstrap._hwr
    method_2619: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 780 obf: bootstrap._hwo
    method_2616: (arg0: number, arg1: number, arg2: number) => void;
};
// 780 obf: bootstrap.byz.j
let field_5836: {
    // 780 obf: bootstrap._gqs
    field_953: number[];
    // 780 obf: bootstrap.level
    level: unknown;
};

// 780 obf: bootstrap.byz.t
// 780 obf: bootstrap.byz
export class MinimapOverlay {
    private constructor() {}

    // 780 obf: bootstrap.byz._mhz
    static method_3089(): number {
        return field_5830;
    }

    // 780 obf: bootstrap.byz._mia
    static method_2690(): boolean {
        return field_5830 !== field_5829;
    }

    // 780 obf: bootstrap.byz._mic
    static method_2692(): boolean {
        return field_5830 !== field_5827;
    }

    // 780 obf: bootstrap.byz._mid
    static method_3090(arg0: number): void {
        field_5830 = arg0;
    }

    // 780 obf: bootstrap.byz._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._nv
        field_1461: typeof NPCList;
        // 780 obf: bootstrap._cmm
        field_1460: typeof PlayerList;
        // 780 obf: bootstrap._cmy
        field_3093: {
            method_3087: (
                arg0: (arg0: { method_1100: () => GraphNode; field_3424: number; method_3088: () => number }) => undefined
            ) => void;
        };

        // 780 obf: bootstrap._cjq
        method_1523: () =>
            | { method_1481: () => { method_842: (arg0: unknown) => unknown } }
            | { method_1481: () => { method_2009: () => unknown } }
            | { method_1481: () => unknown };
        // 780 obf: bootstrap._cnc
        field_3142: { method_2795: (arg0: boolean) => void };
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._cpw
        field_1691: { method_382: () => unknown; method_383: () => unknown };
    }): void {
        field_5817 = arg0;
    }

    // 780 obf: bootstrap.byz._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        field_5830 = field_5827;
        field_5832 = -1;
        field_5833 = -1;
        field_5834 = false;
    }

    // 780 obf: bootstrap.byz._mif
    static method_2794(arg0: number, arg1: number, arg2: boolean): void {
        field_5832 = arg0;
        field_5833 = arg1;
        field_5834 = arg2;
    }

    // 780 obf: bootstrap.byz._mig
    static method_3091(): void {
        field_5832 = field_5833 = -1;
        field_5834 = false;
    }

    // 780 obf: bootstrap.byz._mih
    // 780 obf: bootstrap.byz.D
    static method_2691(
        arg0: {
            // 780 obf: bootstrap._hwq
            method_2618: (arg0: unknown, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._hwx
            method_2621: (arg0: number[], arg1: number) => boolean;

            // 780 obf: bootstrap._hwr
            method_2619: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 780 obf: bootstrap._hwo
            method_2616: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
            // 780 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_5835 = arg0;
        field_5836 = arg1;
        method_4630();
        (field_5817.field_1461.method_3085 as ((arg0: typeof method_4631) => void) & typeof field_5817.field_1461.method_3085)(method_4631);
        (field_5817.field_1460.method_3086 as ((arg0: typeof method_4632) => void) & typeof field_5817.field_1460.method_3086)(method_4632);
        field_5817.field_3093.method_3087(
            method_4629 as (arg0: { method_1100: () => unknown; field_3424: number; method_3088: () => unknown }) => undefined
        );
        if (field_5832 !== -1) {
            const var1 = field_5817.method_1523().method_1481();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_842: (arg0: Float32Array<ArrayBuffer>) => void }).method_842(field_5818);
                if (Math.abs(field_5818[0] - field_5832) < MapConstants.field_937 && Math.abs(field_5818[2] - field_5833) < MapConstants.field_937) {
                    MinimapOverlay.#method_4633();
                    field_5817.field_3142.method_2795(false);
                }
            }
            if (field_5832 !== -1) {
                const var2 = HardCodedSprites.method_2586(
                    HardCodedSprites.field_3032.field_3037 as {
                        field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                        field_327: unknown;
                    }
                );
                if (var2 !== null) {
                    if (field_5834) {
                        field_5835.method_2618(var2[1].field_465, field_5832, field_5833);
                    } else {
                        field_5835.method_2618(var2[0].field_465, field_5832, field_5833);
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.byz.E
    static readonly #method_4633 = MinimapOverlay.method_3091;
}

// 780 obf: bootstrap.byz.z
const method_4635 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_2586(
        HardCodedSprites.field_3032.field_3038 as {
            field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
            field_327: unknown;
        }
    );
    if (var1 !== null) {
        field_5835.method_2618(var1[arg0].field_465, arg1[0], arg1[2]);
    }
};

// 780 obf: bootstrap.byz.C
method_4629 = (arg0) => {
    if (field_5817.field_1459.method_1480() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1100().method_1435();
    const var2 = Math.atan2(var1[0] - field_5836.field_953[0], var1[2] - field_5836.field_953[2]);
    if (!field_5835.method_2621(var1, var2)) {
        const var3 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3044 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var3 !== null) {
            (
                field_5835.method_2619 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_5835.method_2619
            )(var2, var3[arg0.field_3424].field_465, var3[arg0.field_3424].width as number, var3[arg0.field_3424].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3043 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var4 !== null) {
            field_5835.method_2618(var4[arg0.method_3088()].field_465, var1[0], var1[2]);
        }
    }
};

// 780 obf: bootstrap.byz.a
method_4630 = (): void => {
    for (let var1 = field_5817.field_1691.method_382(); var1 !== undefined; var1 = field_5817.field_1691.method_383()) {
        if ((var1 as typeof var1 & { method_1394: () => unknown }).method_1394() !== field_5836.level) {
            continue;
        }
        (var1 as typeof var1 & { method_842: (arg0: Float32Array<ArrayBuffer>) => void }).method_842(field_5818);
        method_4635(field_5819, field_5818);
    }
};

// 780 obf: bootstrap.byz.n
method_4631 = (arg0) => {
    const var1 = arg0.method_3062();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_2158() || arg0.method_1394() !== field_5836.level || !var1.method_1936()) {
        return;
    }
    arg0.method_842(field_5818);
    const var2 = var1.method_1941();
    if (var2 !== -1) {
        field_5835.method_2616(var2, field_5818[0], field_5818[2]);
    } else {
        method_4635(field_5820, field_5818);
    }
};

// 780 obf: bootstrap.byz.r
method_4632 = (arg0: PlayerEntity) => {
    if (arg0.method_1394() !== field_5836.level) {
        return;
    }
    if (arg0.method_3048() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_5817.method_1523().method_1481() as { method_2009: () => number }).method_2009();
    if (var3 !== 0 && var3 === arg0.method_2009()) {
        var2 = true;
    }
    let var4 = field_5821;
    if (arg0 !== field_5817.method_1523().method_1481()) {
        if (arg0.method_2999()) {
            var4 = field_5825;
        } else if (var2) {
            var4 = field_5823;
        } else if (arg0.method_3000()) {
            var4 = field_5826;
        } else if (arg0.method_3092()) {
            var4 = field_5822;
        } else if (var1) {
            var4 = field_5824;
        }
    }
    arg0.method_842(field_5818);
    method_4635(var4, field_5818);
};
