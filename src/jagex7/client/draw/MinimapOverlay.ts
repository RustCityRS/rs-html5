import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { HardCodedSprites } from './HardCodedSprites';

// 789 obf: bootstrap.cr.F
let method_5171: (arg0: {
    // 789 obf: bootstrap._fsp
    method_1266: () => { method_1435: () => number[] };
    // 789 obf: bootstrap._exv
    field_3544: number;

    // 789 obf: bootstrap._exy
    method_3197: () => number;
}) => void;
// 789 obf: bootstrap.cr.a
let method_5172: () => void;
// 789 obf: bootstrap.cr.r
let method_5173: (arg0: { method_3610: () => NPCType; method_1393: () => number; method_573: (arg0: Float32Array) => void }) => void;
// 789 obf: bootstrap.cr.u
let method_5174: (arg0: PlayerEntity) => void;

// 789 obf: bootstrap.cr.x
let field_6563: {
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._cnj
    field_3353: {
        method_3880: (arg0: (arg0: { method_1266: () => GraphNode; field_3544: number; method_3197: () => number }) => undefined) => void;
    };

    // 789 obf: bootstrap._ckb
    method_1784: () =>
        { method_1629: () => PlayerEntity } | { method_1629: () => { method_1810: () => unknown } } | { method_1629: () => unknown };
    // 789 obf: bootstrap._cmm
    field_3250: { method_2097: (arg0: boolean) => void };
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cqk
    field_2691: { method_150: () => unknown; method_151: () => unknown };
};
// 789 obf: bootstrap.cr.d
const field_6564 = new Float32Array(3);
// 789 obf: bootstrap.cr.e
const field_6565 = 0;
// 789 obf: bootstrap.cr.q
const field_6566 = 1;
// 789 obf: bootstrap.cr.A
const field_6567 = 2;
// 789 obf: bootstrap.cr.E
const field_6568 = 3;
// 789 obf: bootstrap.cr.t
const field_6569 = 4;
// 789 obf: bootstrap.cr.B
const field_6570 = 5;
// 789 obf: bootstrap.cr.C
const field_6571 = 6;
// 789 obf: bootstrap.cr.k
const field_6572 = 7;
// 789 obf: bootstrap.cr.z
const field_6573 = 0;
// 789 obf: bootstrap.cr.g
const field_6574 = 1;
// 789 obf: bootstrap.cr.s
const field_6575 = 2;
// 789 obf: bootstrap.cr.h
let field_6576 = field_6573;

// 789 obf: bootstrap.cr.o
let field_6578 = -1;
let field_6579 = -1;
// 789 obf: bootstrap.cr.i
let field_6580 = false;
// 789 obf: bootstrap.cr.f
let field_6581: {
    // 789 obf: bootstrap._hyu
    method_2059: (arg0: unknown, arg1: number, arg2: number) => void;

    // 789 obf: bootstrap._hyz
    method_2062: (arg0: number[], arg1: number) => unknown;

    // 789 obf: bootstrap._hyv
    method_2060: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 789 obf: bootstrap._hyq
    method_2057: (arg0: number, arg1: number, arg2: number) => void;
};
// 789 obf: bootstrap.cr.n
let field_6582: {
    // 789 obf: bootstrap._gsz
    field_117: number[];
    // 789 obf: bootstrap.level
    level: unknown;
};

// 789 obf: bootstrap.cr.y
// 789 obf: bootstrap.cr
export class MinimapOverlay {
    private constructor() {}

    // 789 obf: bootstrap.cr._mmj
    static method_3881(): number {
        return field_6576;
    }

    // 789 obf: bootstrap.cr._mmk
    static method_2650(): boolean {
        return field_6576 !== field_6575;
    }

    // 789 obf: bootstrap.cr._mmm
    static method_2653(): boolean {
        return field_6576 !== field_6573;
    }

    // 789 obf: bootstrap.cr._mmo
    static method_3588(arg0: number): void {
        field_6576 = arg0;
    }

    // 789 obf: bootstrap.cr._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._oc
        field_1662: typeof NPCList;
        // 789 obf: bootstrap._cms
        field_1663: typeof PlayerList;
        // 789 obf: bootstrap._cnj
        field_3353: {
            method_3880: (
                arg0: (arg0: { method_1266: () => GraphNode; field_3544: number; method_3197: () => number }) => undefined
            ) => void;
        };

        // 789 obf: bootstrap._ckb
        method_1784: () =>
            | { method_1629: () => { method_573: (arg0: unknown) => unknown } }
            | { method_1629: () => { method_1810: () => unknown } }
            | { method_1629: () => unknown };
        // 789 obf: bootstrap._cmm
        field_3250: { method_2097: (arg0: boolean) => void };
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._cqk
        field_2691: { method_150: () => unknown; method_151: () => unknown };
    }): void {
        field_6563 = arg0;
    }

    // 789 obf: bootstrap.cr._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        field_6576 = field_6573;
        field_6578 = -1;
        field_6579 = -1;
        field_6580 = false;
    }

    // 789 obf: bootstrap.cr._mmp
    static method_2087(arg0: number, arg1: number, arg2: boolean): void {
        field_6578 = arg0;
        field_6579 = arg1;
        field_6580 = arg2;
    }

    // 789 obf: bootstrap.cr._mmq
    static method_3882(): void {
        field_6578 = field_6579 = -1;
        field_6580 = false;
    }

    // 789 obf: bootstrap.cr._mms
    // 789 obf: bootstrap.cr.b
    static method_2651(
        arg0: {
            // 789 obf: bootstrap._hyu
            method_2059: (arg0: unknown, arg1: number, arg2: number) => void;

            // 789 obf: bootstrap._hyz
            method_2062: (arg0: number[], arg1: number) => unknown;

            // 789 obf: bootstrap._hyv
            method_2060: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 789 obf: bootstrap._hyq
            method_2057: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
            // 789 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_6581 = arg0;
        field_6582 = arg1;
        method_5172();
        (field_6563.field_1662.method_3590 as ((arg0: typeof method_5173) => void) & typeof field_6563.field_1662.method_3590)(method_5173);
        (field_6563.field_1663.method_3591 as ((arg0: typeof method_5174) => void) & typeof field_6563.field_1663.method_3591)(method_5174);
        field_6563.field_3353.method_3880(
            method_5171 as (arg0: { method_1266: () => unknown; field_3544: number; method_3197: () => unknown }) => undefined
        );
        if (field_6578 !== -1) {
            const var1 = field_6563.method_1784().method_1629();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_573: (arg0: Float32Array<ArrayBuffer>) => void }).method_573(field_6564);
                if (Math.abs(field_6564[0] - field_6578) < MapConstants.field_101 && Math.abs(field_6564[2] - field_6579) < MapConstants.field_101) {
                    MinimapOverlay.#method_5175();
                    field_6563.field_3250.method_2097(false);
                }
            }
            if (field_6578 !== -1) {
                const var2 = HardCodedSprites.method_1481(
                    HardCodedSprites.field_1498.field_1503 as {
                        field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                        field_480: number;
                    }
                );
                if (var2 !== null) {
                    if (field_6580) {
                        field_6581.method_2059(var2[1].field_855, field_6578, field_6579);
                    } else {
                        field_6581.method_2059(var2[0].field_855, field_6578, field_6579);
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.cr.c
    static readonly #method_5175 = MinimapOverlay.method_3882;
}

// 789 obf: bootstrap.cr.D
const method_5177 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_1481(
        HardCodedSprites.field_1498.field_1504 as {
            field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
            field_480: number;
        }
    );
    if (var1 !== null) {
        field_6581.method_2059(var1[arg0].field_855, arg1[0], arg1[2]);
    }
};

// 789 obf: bootstrap.cr.F
method_5171 = (arg0) => {
    if (field_6563.field_1482.method_1492() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1266().method_1435();
    const var2 = Math.atan2(var1[0] - field_6582.field_117[0], var1[2] - field_6582.field_117[2]);
    if (!field_6581.method_2062(var1, var2)) {
        const var3 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1508 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var3 !== null) {
            (
                field_6581.method_2060 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_6581.method_2060
            )(var2, var3[arg0.field_3544].field_855, var3[arg0.field_3544].width as number, var3[arg0.field_3544].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1507 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var4 !== null) {
            field_6581.method_2059(var4[arg0.method_3197()].field_855, var1[0], var1[2]);
        }
    }
};

// 789 obf: bootstrap.cr.a
method_5172 = (): void => {
    for (let var1 = field_6563.field_2691.method_150(); var1 !== undefined; var1 = field_6563.field_2691.method_151()) {
        if ((var1 as typeof var1 & { method_1393: () => unknown }).method_1393() !== field_6582.level) {
            continue;
        }
        (var1 as typeof var1 & { method_573: (arg0: Float32Array<ArrayBuffer>) => void }).method_573(field_6564);
        method_5177(field_6565, field_6564);
    }
};

// 789 obf: bootstrap.cr.r
method_5173 = (arg0) => {
    const var1 = arg0.method_3610();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_1880() || arg0.method_1393() !== field_6582.level || !var1.method_1942()) {
        return;
    }
    arg0.method_573(field_6564);
    const var2 = var1.method_1943();
    if (var2 !== -1) {
        field_6581.method_2057(var2, field_6564[0], field_6564[2]);
    } else {
        method_5177(field_6566, field_6564);
    }
};

// 789 obf: bootstrap.cr.u
method_5174 = (arg0: PlayerEntity) => {
    if (arg0.method_1393() !== field_6582.level) {
        return;
    }
    if (arg0.method_1792() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_6563.method_1784().method_1629() as { method_1810: () => number }).method_1810();
    if (var3 !== 0 && var3 === arg0.method_1810()) {
        var2 = true;
    }
    let var4 = field_6567;
    if (arg0 !== field_6563.method_1784().method_1629()) {
        if (arg0.method_1727()) {
            var4 = field_6571;
        } else if (var2) {
            var4 = field_6569;
        } else if (arg0.method_1728()) {
            var4 = field_6572;
        } else if (arg0.method_1809()) {
            var4 = field_6568;
        } else if (var1) {
            var4 = field_6570;
        }
    }
    arg0.method_573(field_6564);
    method_5177(var4, field_6564);
};
