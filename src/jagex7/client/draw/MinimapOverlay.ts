import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HardCodedSprites } from './HardCodedSprites';

// 822 obf: bootstrap.brg.H
let method_4790: (arg0: {
    // 822 obf: bootstrap._fvx
    method_1355: () => { method_1671: () => number[] };
    // 822 obf: bootstrap._fbl
    field_3260: number;

    // 822 obf: bootstrap._fbn
    method_2969: () => number;
}) => void;
// 822 obf: bootstrap.brg.a
let method_4791: () => void;
// 822 obf: bootstrap.brg.r
let method_4792: (arg0: { method_2978: () => NPCType; method_1630: () => number; method_347: (arg0: Float32Array) => void }) => void;
// 822 obf: bootstrap.brg.v
let method_4793: (arg0: {
    method_1630: () => number;
    method_1817: () => boolean;
    method_1839: () => number;
    method_1844: () => { method_2449: () => boolean };
    method_1752: () => number;
    method_1753: () => boolean;
    method_1838: () => boolean;
    method_347: (arg0: Float32Array) => void;
}) => void;

// 822 obf: bootstrap.brg.t
let field_5960: {
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._cnv
    field_3259: {
        method_2968: (arg0: (arg0: { method_1355: () => GraphNode; field_3260: number; method_2969: () => number }) => undefined) => void;
    };

    // 822 obf: bootstrap._cke
    method_1809: () =>
        { method_1608: () => PlayerEntity } | { method_1608: () => { method_1839: () => unknown } } | { method_1608: () => unknown };
    // 822 obf: bootstrap._cmv
    field_3261: { method_2970: (arg0: boolean) => void };
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cqz
    field_2997: { method_474: () => unknown; method_475: () => unknown };
};
// 822 obf: bootstrap.brg.b
const field_5961 = new Float32Array(3);
// 822 obf: bootstrap.brg.d
const field_5962 = 0;
// 822 obf: bootstrap.brg.q
const field_5963 = 1;
// 822 obf: bootstrap.brg.A
const field_5964 = 2;
// 822 obf: bootstrap.brg.E
const field_5965 = 3;
// 822 obf: bootstrap.brg.u
const field_5966 = 4;
// 822 obf: bootstrap.brg.B
const field_5967 = 5;
// 822 obf: bootstrap.brg.C
const field_5968 = 6;
// 822 obf: bootstrap.brg.i
const field_5969 = 7;
// 822 obf: bootstrap.brg.j
const field_5970 = 8;
// 822 obf: bootstrap.brg.z
const field_5971 = 0;
// 822 obf: bootstrap.brg.e
const field_5972 = 1;
// 822 obf: bootstrap.brg.s
const field_5973 = 2;
// 822 obf: bootstrap.brg.g
let field_5974 = field_5971;

// 822 obf: bootstrap.brg.o
let field_5976 = -1;
let field_5977 = -1;
// 822 obf: bootstrap.brg.h
let field_5978 = false;
// 822 obf: bootstrap.brg.c
let field_5979: {
    // 822 obf: bootstrap._idh
    method_2383: (arg0: unknown, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap._idn
    method_2386: (arg0: number[], arg1: number) => unknown;

    // 822 obf: bootstrap._idj
    method_2384: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 822 obf: bootstrap._idc
    method_2381: (arg0: number, arg1: number, arg2: number) => void;
};
// 822 obf: bootstrap.brg.n
let field_5980: {
    // 822 obf: bootstrap._gxd
    field_1460: number[];
    // 822 obf: bootstrap.level
    level: unknown;
};

// 822 obf: bootstrap.brg.x
// 822 obf: bootstrap.brg
export class MinimapOverlay {
    private constructor() {}

    // 822 obf: bootstrap.brg._mrg
    static method_2971(): number {
        return field_5974;
    }

    // 822 obf: bootstrap.brg._mrh
    static method_2972(): boolean {
        return field_5974 !== field_5973;
    }

    // 822 obf: bootstrap.brg._mrj
    static method_2973(): boolean {
        return field_5974 !== field_5971;
    }

    // 822 obf: bootstrap.brg._mrl
    static method_2974(arg0: number): void {
        field_5974 = arg0;
    }

    // 822 obf: bootstrap.brg._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._oe
        field_1591: typeof NPCList;
        // 822 obf: bootstrap._cnc
        field_1592: typeof PlayerList;
        // 822 obf: bootstrap._cnv
        field_3259: {
            method_2968: (
                arg0: (arg0: { method_1355: () => GraphNode; field_3260: number; method_2969: () => number }) => undefined
            ) => void;
        };

        // 822 obf: bootstrap._cke
        method_1809: () =>
            | { method_1608: () => { method_347: (arg0: unknown) => unknown } }
            | { method_1608: () => { method_1839: () => unknown } }
            | { method_1608: () => unknown };
        // 822 obf: bootstrap._cmv
        field_3261: { method_2970: (arg0: boolean) => void };
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cqz
        field_2997: { method_474: () => unknown; method_475: () => unknown };
    }): void {
        field_5960 = arg0;
    }

    // 822 obf: bootstrap.brg._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        field_5974 = field_5971;
        field_5976 = -1;
        field_5977 = -1;
        field_5978 = false;
    }

    // 822 obf: bootstrap.brg._mrm
    static method_2975(arg0: number, arg1: number, arg2: boolean): void {
        field_5976 = arg0;
        field_5977 = arg1;
        field_5978 = arg2;
    }

    // 822 obf: bootstrap.brg._mrn
    static method_2976(): void {
        field_5976 = field_5977 = -1;
        field_5978 = false;
    }

    // 822 obf: bootstrap.brg._mro
    // 822 obf: bootstrap.brg.F
    static method_2977(
        arg0: {
            // 822 obf: bootstrap._idh
            method_2383: (arg0: unknown, arg1: number, arg2: number) => void;

            // 822 obf: bootstrap._idn
            method_2386: (arg0: number[], arg1: number) => unknown;

            // 822 obf: bootstrap._idj
            method_2384: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 822 obf: bootstrap._idc
            method_2381: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
            // 822 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_5979 = arg0;
        field_5980 = arg1;
        method_4791();
        (field_5960.field_1591.method_2966 as ((arg0: typeof method_4792) => void) & typeof field_5960.field_1591.method_2966)(method_4792);
        (field_5960.field_1592.method_2967 as ((arg0: typeof method_4793) => void) & typeof field_5960.field_1592.method_2967)(method_4793);
        field_5960.field_3259.method_2968(
            method_4790 as (arg0: { method_1355: () => unknown; field_3260: number; method_2969: () => unknown }) => undefined
        );
        if (field_5976 !== -1) {
            const var1 = field_5960.method_1809().method_1608();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_347: (arg0: Float32Array<ArrayBuffer>) => void }).method_347(field_5961);
                if (Math.abs(field_5961[0] - field_5976) < MapConstants.field_1133 && Math.abs(field_5961[2] - field_5977) < MapConstants.field_1133) {
                    MinimapOverlay.#method_4794();
                    field_5960.field_3261.method_2970(false);
                }
            }
            if (field_5976 !== -1) {
                const var2 = HardCodedSprites.method_1834(
                    HardCodedSprites.field_1746.field_1751 as {
                        field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                        field_614: number;
                    }
                );
                if (var2 !== null) {
                    if (field_5978) {
                        field_5979.method_2383(var2[1].field_837, field_5976, field_5977);
                    } else {
                        field_5979.method_2383(var2[0].field_837, field_5976, field_5977);
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.brg.G
    static readonly #method_4794 = MinimapOverlay.method_2976;
}

// 822 obf: bootstrap.brg.D
const method_4796 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_1834(
        HardCodedSprites.field_1746.field_1752 as {
            field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
            field_614: number;
        }
    );
    if (var1 !== null) {
        field_5979.method_2383(var1[arg0].field_837, arg1[0], arg1[2]);
    }
};

// 822 obf: bootstrap.brg.H
method_4790 = (arg0) => {
    if (field_5960.field_1612.method_1681() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1355().method_1671();
    const var2 = Math.atan2(var1[0] - field_5980.field_1460[0], var1[2] - field_5980.field_1460[2]);
    if (!field_5979.method_2386(var1, var2)) {
        const var3 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1756 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var3 !== null) {
            (
                field_5979.method_2384 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_5979.method_2384
            )(var2, var3[arg0.field_3260].field_837, var3[arg0.field_3260].width as number, var3[arg0.field_3260].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1755 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var4 !== null) {
            field_5979.method_2383(var4[arg0.method_2969()].field_837, var1[0], var1[2]);
        }
    }
};

// 822 obf: bootstrap.brg.a
method_4791 = (): void => {
    for (let var1 = field_5960.field_2997.method_474(); var1 !== undefined; var1 = field_5960.field_2997.method_475()) {
        if ((var1 as typeof var1 & { method_1630: () => unknown }).method_1630() !== field_5980.level) {
            continue;
        }
        (var1 as typeof var1 & { method_347: (arg0: Float32Array<ArrayBuffer>) => void }).method_347(field_5961);
        method_4796(field_5962, field_5961);
    }
};

// 822 obf: bootstrap.brg.r
method_4792 = (arg0) => {
    const var1 = arg0.method_2978();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_2398() || arg0.method_1630() !== field_5980.level || !var1.method_2006()) {
        return;
    }
    arg0.method_347(field_5961);
    const var2 = var1.method_2388();
    if (var2 !== -1) {
        field_5979.method_2381(var2, field_5961[0], field_5961[2]);
    } else {
        method_4796(field_5963, field_5961);
    }
};

// 822 obf: bootstrap.brg.v
method_4793 = (arg0) => {
    if (arg0.method_1630() !== field_5980.level) {
        return;
    }
    if (arg0.method_1817() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_5960.method_1809().method_1608() as { method_1839: () => number }).method_1839();
    if (var3 !== 0 && var3 === arg0.method_1839()) {
        var2 = true;
    }
    let var4 = field_5964;
    if (arg0 !== field_5960.method_1809().method_1608()) {
        const var5 = arg0.method_1844();
        if (var5 !== undefined && var5 !== null && var5.method_2449()) {
            var4 = field_5963;
        } else if (arg0.method_1752() == PlayerGroupMembershipStatus.field_1637) {
            var4 = field_5970;
        } else if (arg0.method_1752() == PlayerGroupMembershipStatus.field_1638) {
            var4 = field_5968;
        } else if (var2) {
            var4 = field_5966;
        } else if (arg0.method_1753()) {
            var4 = field_5969;
        } else if (arg0.method_1838()) {
            var4 = field_5965;
        } else if (var1) {
            var4 = field_5967;
        }
    }
    arg0.method_347(field_5961);
    method_4796(var4, field_5961);
};
