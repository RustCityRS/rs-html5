import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { class_22 } from '../../unidentified/class_22';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HardCodedSprites } from './HardCodedSprites';

// 854 obf: bootstrap.yt.H
let method_4772: (arg0: {
    // 854 obf: bootstrap._fue
    method_1079: () => { method_1488: () => number[] };
    // 854 obf: bootstrap._eyp
    field_2837: number;

    // 854 obf: bootstrap._eys
    method_2318: () => number;
}) => void;
// 854 obf: bootstrap.yt.a
let method_4773: () => void;
// 854 obf: bootstrap.yt.r
let method_4774: (arg0: { method_2114: () => NPCType; method_1446: () => number; method_828: (arg0: Float32Array) => void }) => void;
// 854 obf: bootstrap.yt.x
let method_4775: (arg0: {
    method_1446: () => number;
    method_2115: () => boolean;
    method_2547: () => number;
    method_2562: () => { method_2059: () => boolean };
    method_2118: () => number;
    method_2563: () => boolean;
    method_2564: () => boolean;
    method_828: (arg0: Float32Array) => void;
}) => void;

// 854 obf: bootstrap.yt.o
let field_5963: {
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._coi
    field_3215: {
        method_2321: (arg0: (arg0: { method_1079: () => GraphNode; field_2837: number; method_2318: () => number }) => undefined) => void;
    };

    // 854 obf: bootstrap._ckq
    method_2311: () =>
        { method_2315: () => PlayerEntity } | { method_2315: () => { method_2547: () => unknown } } | { method_2315: () => unknown };
    // 854 obf: bootstrap._cnm
    field_3216: { method_2548: (arg0: boolean) => void };
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._cri
    field_2811: { method_517: () => unknown; method_518: () => unknown };
};
// 854 obf: bootstrap.yt.b
const field_5964 = new Float32Array(3);
// 854 obf: bootstrap.yt.c
const field_5965 = 0;
// 854 obf: bootstrap.yt.q
const field_5966 = 1;
// 854 obf: bootstrap.yt.B
const field_5967 = 2;
// 854 obf: bootstrap.yt.G
const field_5968 = 3;
// 854 obf: bootstrap.yt.v
const field_5969 = 4;
// 854 obf: bootstrap.yt.D
const field_5970 = 5;
// 854 obf: bootstrap.yt.E
const field_5971 = 6;
// 854 obf: bootstrap.yt.i
const field_5972 = 7;
// 854 obf: bootstrap.yt.j
const field_5973 = 8;
// 854 obf: bootstrap.yt.A
const field_5974 = 0;
// 854 obf: bootstrap.yt.d
const field_5975 = 1;
// 854 obf: bootstrap.yt.t
const field_5976 = 2;
// 854 obf: bootstrap.yt.e
let field_5977 = field_5974;

// 854 obf: bootstrap.yt.n
let field_5979 = -1;
let field_5980 = -1;
// 854 obf: bootstrap.yt.g
let field_5981 = false;
// 854 obf: bootstrap.yt.C
let field_5982: {
    // 854 obf: bootstrap._igz
    method_2551: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

    // 854 obf: bootstrap._ihe
    method_2552: (arg0: number[], arg1: number) => unknown;

    // 854 obf: bootstrap._ihb
    method_2553: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 854 obf: bootstrap._igt
    method_2554: (arg0: number, arg1: number, arg2: number) => void;
};
// 854 obf: bootstrap.yt.m
let field_5983: {
    // 854 obf: bootstrap._gxi
    field_1468: number[];
    // 854 obf: bootstrap.level
    level: unknown;
};

// 854 obf: bootstrap.yt.y
// 854 obf: bootstrap.yt
export class MinimapOverlay {
    private constructor() {}

    // 854 obf: bootstrap.yt._mwe
    static method_2555(): number {
        return field_5977;
    }

    // 854 obf: bootstrap.yt._mwf
    static method_2556(): boolean {
        return field_5977 !== field_5976;
    }

    // 854 obf: bootstrap.yt._mwg
    static method_2557(): boolean {
        return field_5977 !== field_5974;
    }

    // 854 obf: bootstrap.yt._mwi
    static method_2558(arg0: number): void {
        field_5977 = arg0;
    }

    // 854 obf: bootstrap.yt._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._oi
        field_2341: typeof NPCList;
        // 854 obf: bootstrap._cns
        field_2342: typeof PlayerList;
        // 854 obf: bootstrap._coi
        field_3215: {
            method_2321: (
                arg0: (arg0: { method_1079: () => GraphNode; field_2837: number; method_2318: () => number }) => undefined
            ) => void;
        };

        // 854 obf: bootstrap._ckq
        method_2311: () =>
            | { method_2315: () => { method_828: (arg0: unknown) => unknown } }
            | { method_2315: () => { method_2547: () => unknown } }
            | { method_2315: () => unknown };
        // 854 obf: bootstrap._cnm
        field_3216: { method_2548: (arg0: boolean) => void };
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._cri
        field_2811: { method_517: () => unknown; method_518: () => unknown };
    }): void {
        field_5963 = arg0;
    }

    // 854 obf: bootstrap.yt._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_5977 = field_5974;
        field_5979 = -1;
        field_5980 = -1;
        field_5981 = false;
    }

    // 854 obf: bootstrap.yt._mwk
    static method_2559(arg0: number, arg1: number, arg2: boolean): void {
        field_5979 = arg0;
        field_5980 = arg1;
        field_5981 = arg2;
    }

    // 854 obf: bootstrap.yt._mwm
    static method_2560(): void {
        field_5979 = field_5980 = -1;
        field_5981 = false;
    }

    // 854 obf: bootstrap.yt._mwn
    // 854 obf: bootstrap.yt.s
    static method_2561(
        arg0: {
            // 854 obf: bootstrap._igz
            method_2551: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

            // 854 obf: bootstrap._ihe
            method_2552: (arg0: number[], arg1: number) => unknown;

            // 854 obf: bootstrap._ihb
            method_2553: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 854 obf: bootstrap._igt
            method_2554: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
            // 854 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_5982 = arg0;
        field_5983 = arg1;
        method_4773();
        (field_5963.field_2341.method_2110 as ((arg0: typeof method_4774) => void) & typeof field_5963.field_2341.method_2110)(method_4774);
        (field_5963.field_2342.method_2120 as ((arg0: typeof method_4775) => void) & typeof field_5963.field_2342.method_2120)(method_4775);
        field_5963.field_3215.method_2321(
            method_4772 as (arg0: { method_1079: () => unknown; field_2837: number; method_2318: () => unknown }) => undefined
        );
        if (field_5979 !== -1) {
            const var1 = field_5963.method_2311().method_2315();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_828: (arg0: Float32Array<ArrayBuffer>) => void }).method_828(field_5964);
                if (Math.abs(field_5964[0] - field_5979) < MapConstants.field_982 && Math.abs(field_5964[2] - field_5980) < MapConstants.field_982) {
                    MinimapOverlay.#method_4776();
                    field_5963.field_3216.method_2548(false);
                }
            }
            if (field_5979 !== -1) {
                const var2 = HardCodedSprites.method_2105(
                    HardCodedSprites.field_2330.field_2335 as {
                        field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                        field_587: number;
                    }
                );
                if (var2 !== null) {
                    const var3 = field_5963.field_2329.getGraphicsDefaults();
                    let var4: unknown;
                    let var5: unknown;
                    if (var3 !== null) {
                        var4 = var3.method_2549();
                        var5 = var3.method_2550();
                    }
                    if (field_5981) {
                        field_5982.method_2551(var2[1].field_1378, field_5979, field_5980, var4, var5);
                    } else {
                        field_5982.method_2551(var2[0].field_1378, field_5979, field_5980, var4, var5);
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.yt.u
    static readonly #method_4776 = MinimapOverlay.method_2560;
}

// 854 obf: bootstrap.yt.F
const method_4778 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_2105(
        HardCodedSprites.field_2330.field_2336 as {
            field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
            field_587: number;
        }
    );
    if (var1 !== null) {
        field_5982.method_2551(var1[arg0].field_1378, arg1[0], arg1[2]);
    }
};

// 854 obf: bootstrap.yt.H
method_4772 = (arg0) => {
    if (field_5963.field_2329.method_2107() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1079().method_1488();
    const var2 = Math.atan2(var1[0] - field_5983.field_1468[0], var1[2] - field_5983.field_1468[2]);
    if (!field_5982.method_2552(var1, var2)) {
        const var3 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2340 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var3 !== null) {
            (
                field_5982.method_2553 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_5982.method_2553
            )(var2, var3[arg0.field_2837].field_1378, var3[arg0.field_2837].width as number, var3[arg0.field_2837].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2339 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var4 !== null) {
            field_5982.method_2551(var4[arg0.method_2318()].field_1378, var1[0], var1[2]);
        }
    }
};

// 854 obf: bootstrap.yt.a
method_4773 = (): void => {
    for (let var1 = field_5963.field_2811.method_517(); var1 !== undefined; var1 = field_5963.field_2811.method_518()) {
        if ((var1 as typeof var1 & { method_1446: () => unknown }).method_1446() !== field_5983.level) {
            continue;
        }
        (var1 as typeof var1 & { method_828: (arg0: Float32Array<ArrayBuffer>) => void }).method_828(field_5964);
        method_4778(field_5965, field_5964);
    }
};

// 854 obf: bootstrap.yt.r
method_4774 = (arg0) => {
    const var1 = arg0.method_2114();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_2048() || arg0.method_1446() !== field_5983.level || !var1.method_1557()) {
        return;
    }
    arg0.method_828(field_5964);
    const var2 = var1.method_2049();
    if (var2 !== -1) {
        field_5982.method_2554(var2, field_5964[0], field_5964[2]);
    } else {
        method_4778(field_5966, field_5964);
    }
};

// 854 obf: bootstrap.yt.x
method_4775 = (arg0) => {
    if (arg0.method_1446() !== field_5983.level) {
        return;
    }
    if (arg0.method_2115() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_5963.method_2311().method_2315() as { method_2547: () => number }).method_2547();
    if (var3 !== 0 && var3 === arg0.method_2547()) {
        var2 = true;
    }
    let var4 = field_5967;
    if (arg0 !== field_5963.method_2311().method_2315()) {
        const var5 = arg0.method_2562();
        if (var5 !== undefined && var5 !== null && var5.method_2059()) {
            var4 = field_5966;
        } else if (arg0.method_2118() == PlayerGroupMembershipStatus.field_2327) {
            var4 = field_5973;
        } else if (arg0.method_2118() == PlayerGroupMembershipStatus.field_2328) {
            var4 = field_5971;
        } else if (var2) {
            var4 = field_5969;
        } else if (arg0.method_2563()) {
            var4 = field_5972;
        } else if (arg0.method_2564()) {
            var4 = field_5968;
        } else if (var1) {
            var4 = field_5970;
        }
    }
    arg0.method_828(field_5964);
    method_4778(var4, field_5964);
};
