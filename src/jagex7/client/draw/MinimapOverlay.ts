import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { HardCodedSprites } from './HardCodedSprites';

// 783 obf: bootstrap.ib.F
let method_4828: (arg0: {
    // 783 obf: bootstrap._fqd
    method_1337: () => { method_1432: () => number[] };
    // 783 obf: bootstrap._evu
    field_3686: number;

    // 783 obf: bootstrap._evy
    method_3439: () => number;
}) => void;
// 783 obf: bootstrap.ib.a
let method_4829: () => void;
// 783 obf: bootstrap.ib.o
let method_4830: (arg0: { method_2283: () => NPCType; method_1628: () => number; method_745: (arg0: Float32Array) => void }) => void;
// 783 obf: bootstrap.ib.s
let method_4831: (arg0: PlayerEntity) => void;

// 783 obf: bootstrap.ib.u
let field_6004: {
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._cmn
    field_3509: {
        method_3438: (arg0: (arg0: { method_1337: () => GraphNode; field_3686: number; method_3439: () => number }) => undefined) => void;
    };

    // 783 obf: bootstrap._cjd
    method_1744: () =>
        { method_1748: () => PlayerEntity } | { method_1748: () => { method_2480: () => unknown } } | { method_1748: () => unknown };
    // 783 obf: bootstrap._cmp
    field_2236: { method_2597: (arg0: boolean) => void };
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cpo
    field_3554: { method_386: () => unknown; method_387: () => unknown };
};
// 783 obf: bootstrap.ib.b
const field_6005 = new Float32Array(3);
// 783 obf: bootstrap.ib.c
const field_6006 = 0;
// 783 obf: bootstrap.ib.n
const field_6007 = 1;
// 783 obf: bootstrap.ib.z
const field_6008 = 2;
// 783 obf: bootstrap.ib.E
const field_6009 = 3;
// 783 obf: bootstrap.ib.r
const field_6010 = 4;
// 783 obf: bootstrap.ib.B
const field_6011 = 5;
// 783 obf: bootstrap.ib.C
const field_6012 = 6;
// 783 obf: bootstrap.ib.i
const field_6013 = 7;
// 783 obf: bootstrap.ib.y
const field_6014 = 0;
// 783 obf: bootstrap.ib.d
const field_6015 = 1;
// 783 obf: bootstrap.ib.q
const field_6016 = 2;
// 783 obf: bootstrap.ib.e
let field_6017 = field_6014;

// 783 obf: bootstrap.ib.m
let field_6019 = -1;
let field_6020 = -1;
// 783 obf: bootstrap.ib.f
let field_6021 = false;
// 783 obf: bootstrap.ib.t
let field_6022: {
    // 783 obf: bootstrap._hwb
    method_3390: (arg0: unknown, arg1: number, arg2: number) => void;

    // 783 obf: bootstrap._hwj
    method_3393: (arg0: number[], arg1: number) => unknown;

    // 783 obf: bootstrap._hwd
    method_3391: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 783 obf: bootstrap._hvy
    method_3388: (arg0: number, arg1: number, arg2: number) => void;
};
// 783 obf: bootstrap.ib.k
let field_6023: {
    // 783 obf: bootstrap._gqk
    field_1452: number[];
    // 783 obf: bootstrap.level
    level: unknown;
};

// 783 obf: bootstrap.ib.v
// 783 obf: bootstrap.ib
export class MinimapOverlay {
    private constructor() {}

    // 783 obf: bootstrap.ib._mhk
    static method_3440(): number {
        return field_6017;
    }

    // 783 obf: bootstrap.ib._mhm
    static method_3441(): boolean {
        return field_6017 !== field_6016;
    }

    // 783 obf: bootstrap.ib._mhn
    static method_3442(): boolean {
        return field_6017 !== field_6014;
    }

    // 783 obf: bootstrap.ib._mhp
    static method_3443(arg0: number): void {
        field_6017 = arg0;
    }

    // 783 obf: bootstrap.ib._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._od
        field_2701: typeof NPCList;
        // 783 obf: bootstrap._clx
        field_2702: typeof PlayerList;
        // 783 obf: bootstrap._cmn
        field_3509: {
            method_3438: (
                arg0: (arg0: { method_1337: () => GraphNode; field_3686: number; method_3439: () => number }) => undefined
            ) => void;
        };

        // 783 obf: bootstrap._cjd
        method_1744: () =>
            | { method_1748: () => { method_745: (arg0: unknown) => unknown } }
            | { method_1748: () => { method_2480: () => unknown } }
            | { method_1748: () => unknown };
        // 783 obf: bootstrap._cmp
        field_2236: { method_2597: (arg0: boolean) => void };
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cpo
        field_3554: { method_386: () => unknown; method_387: () => unknown };
    }): void {
        field_6004 = arg0;
    }

    // 783 obf: bootstrap.ib._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        field_6017 = field_6014;
        field_6019 = -1;
        field_6020 = -1;
        field_6021 = false;
    }

    // 783 obf: bootstrap.ib._mhq
    static method_2596(arg0: number, arg1: number, arg2: boolean): void {
        field_6019 = arg0;
        field_6020 = arg1;
        field_6021 = arg2;
    }

    // 783 obf: bootstrap.ib._mhr
    static method_3444(): void {
        field_6019 = field_6020 = -1;
        field_6021 = false;
    }

    // 783 obf: bootstrap.ib._mht
    // 783 obf: bootstrap.ib.g
    static method_3445(
        arg0: {
            // 783 obf: bootstrap._hwb
            method_3390: (arg0: unknown, arg1: number, arg2: number) => void;

            // 783 obf: bootstrap._hwj
            method_3393: (arg0: number[], arg1: number) => unknown;

            // 783 obf: bootstrap._hwd
            method_3391: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 783 obf: bootstrap._hvy
            method_3388: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
            // 783 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_6022 = arg0;
        field_6023 = arg1;
        method_4829();
        (field_6004.field_2701.method_2280 as ((arg0: typeof method_4830) => void) & typeof field_6004.field_2701.method_2280)(method_4830);
        (field_6004.field_2702.method_2289 as ((arg0: typeof method_4831) => void) & typeof field_6004.field_2702.method_2289)(method_4831);
        field_6004.field_3509.method_3438(
            method_4828 as (arg0: { method_1337: () => unknown; field_3686: number; method_3439: () => unknown }) => undefined
        );
        if (field_6019 !== -1) {
            const var1 = field_6004.method_1744().method_1748();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_745: (arg0: Float32Array<ArrayBuffer>) => void }).method_745(field_6005);
                if (Math.abs(field_6005[0] - field_6019) < MapConstants.field_1586 && Math.abs(field_6005[2] - field_6020) < MapConstants.field_1586) {
                    MinimapOverlay.#method_4832();
                    field_6004.field_2236.method_2597(false);
                }
            }
            if (field_6019 !== -1) {
                const var2 = HardCodedSprites.method_2169(
                    HardCodedSprites.field_2635.field_2640 as {
                        field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                        field_634: unknown;
                    }
                );
                if (var2 !== null) {
                    if (field_6021) {
                        field_6022.method_3390(var2[1].field_970, field_6019, field_6020);
                    } else {
                        field_6022.method_3390(var2[0].field_970, field_6019, field_6020);
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.ib.h
    static readonly #method_4832 = MinimapOverlay.method_3444;
}

// 783 obf: bootstrap.ib.D
const method_4834 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_2169(
        HardCodedSprites.field_2635.field_2641 as {
            field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
            field_634: unknown;
        }
    );
    if (var1 !== null) {
        field_6022.method_3390(var1[arg0].field_970, arg1[0], arg1[2]);
    }
};

// 783 obf: bootstrap.ib.F
method_4828 = (arg0) => {
    if (field_6004.field_1693.method_1746() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1337().method_1432();
    const var2 = Math.atan2(var1[0] - field_6023.field_1452[0], var1[2] - field_6023.field_1452[2]);
    if (!field_6022.method_3393(var1, var2)) {
        const var3 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2647 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var3 !== null) {
            (
                field_6022.method_3391 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_6022.method_3391
            )(var2, var3[arg0.field_3686].field_970, var3[arg0.field_3686].width as number, var3[arg0.field_3686].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2646 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var4 !== null) {
            field_6022.method_3390(var4[arg0.method_3439()].field_970, var1[0], var1[2]);
        }
    }
};

// 783 obf: bootstrap.ib.a
method_4829 = (): void => {
    for (let var1 = field_6004.field_3554.method_386(); var1 !== undefined; var1 = field_6004.field_3554.method_387()) {
        if ((var1 as typeof var1 & { method_1628: () => unknown }).method_1628() !== field_6023.level) {
            continue;
        }
        (var1 as typeof var1 & { method_745: (arg0: Float32Array<ArrayBuffer>) => void }).method_745(field_6005);
        method_4834(field_6006, field_6005);
    }
};

// 783 obf: bootstrap.ib.o
method_4830 = (arg0) => {
    const var1 = arg0.method_2283();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_1868() || arg0.method_1628() !== field_6023.level || !var1.method_1864()) {
        return;
    }
    arg0.method_745(field_6005);
    const var2 = var1.method_1869();
    if (var2 !== -1) {
        field_6022.method_3388(var2, field_6005[0], field_6005[2]);
    } else {
        method_4834(field_6007, field_6005);
    }
};

// 783 obf: bootstrap.ib.s
method_4831 = (arg0: PlayerEntity) => {
    if (arg0.method_1628() !== field_6023.level) {
        return;
    }
    if (arg0.method_2284() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_6004.method_1744().method_1748() as { method_2480: () => number }).method_2480();
    if (var3 !== 0 && var3 === arg0.method_2480()) {
        var2 = true;
    }
    let var4 = field_6008;
    if (arg0 !== field_6004.method_1744().method_1748()) {
        if (arg0.method_2287()) {
            var4 = field_6012;
        } else if (var2) {
            var4 = field_6010;
        } else if (arg0.method_2387()) {
            var4 = field_6013;
        } else if (arg0.method_2479()) {
            var4 = field_6009;
        } else if (var1) {
            var4 = field_6011;
        }
    }
    arg0.method_745(field_6005);
    method_4834(var4, field_6005);
};
