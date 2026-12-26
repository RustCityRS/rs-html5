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

// 831 obf: bootstrap.bri.H
let method_4861: (arg0: {
    // 831 obf: bootstrap._fwu
    method_1290: () => { method_1678: () => number[] };
    // 831 obf: bootstrap._fbs
    field_3374: number;

    // 831 obf: bootstrap._fbv
    method_2803: () => number;
}) => void;
// 831 obf: bootstrap.bri.a
let method_4862: () => void;
// 831 obf: bootstrap.bri.s
let method_4863: (arg0: { method_3257: () => NPCType; method_1637: () => number; method_942: (arg0: Float32Array) => void }) => void;
// 831 obf: bootstrap.bri.x
let method_4864: (arg0: {
    method_1637: () => number;
    method_1818: () => boolean;
    method_1854: () => number;
    method_1859: () => { method_2657: () => boolean };
    method_1753: () => number;
    method_1754: () => boolean;
    method_1853: () => boolean;
    method_942: (arg0: Float32Array) => void;
}) => void;

// 831 obf: bootstrap.bri.u
let field_6247: {
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._cop
    field_3534: {
        method_3248: (arg0: (arg0: { method_1290: () => GraphNode; field_3374: number; method_2803: () => number }) => undefined) => void;
    };

    // 831 obf: bootstrap._clb
    method_1810: () =>
        { method_1690: () => PlayerEntity } | { method_1690: () => { method_1854: () => unknown } } | { method_1690: () => unknown };
    // 831 obf: bootstrap._cnq
    field_287: { method_3249: (arg0: boolean) => void };
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._crv
    field_2377: { getFirst: () => unknown; getNext: () => unknown };
};
// 831 obf: bootstrap.bri.b
const field_6248 = new Float32Array(3);
// 831 obf: bootstrap.bri.c
const field_6249 = 0;
// 831 obf: bootstrap.bri.r
const field_6250 = 1;
// 831 obf: bootstrap.bri.B
const field_6251 = 2;
// 831 obf: bootstrap.bri.F
const field_6252 = 3;
// 831 obf: bootstrap.bri.v
const field_6253 = 4;
// 831 obf: bootstrap.bri.C
const field_6254 = 5;
// 831 obf: bootstrap.bri.D
const field_6255 = 6;
// 831 obf: bootstrap.bri.h
const field_6256 = 7;
// 831 obf: bootstrap.bri.i
const field_6257 = 8;
// 831 obf: bootstrap.bri.A
const field_6258 = 0;
// 831 obf: bootstrap.bri.d
const field_6259 = 1;
// 831 obf: bootstrap.bri.t
const field_6260 = 2;
// 831 obf: bootstrap.bri.e
let field_6261 = field_6258;

// 831 obf: bootstrap.bri.n
let field_6263 = -1;
let field_6264 = -1;
// 831 obf: bootstrap.bri.g
let field_6265 = false;
// 831 obf: bootstrap.bri.m
let field_6266: {
    // 831 obf: bootstrap._iiw
    method_2869: (arg0: unknown, arg1: number, arg2: number) => void;

    // 831 obf: bootstrap._ija
    method_2872: (arg0: number[], arg1: number) => unknown;

    // 831 obf: bootstrap._iix
    method_2870: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 831 obf: bootstrap._iir
    method_2867: (arg0: number, arg1: number, arg2: number) => void;
};
// 831 obf: bootstrap.bri.k
let field_6267: {
    // 831 obf: bootstrap._gzb
    field_1920: number[];
    // 831 obf: bootstrap.level
    level: unknown;
};

// 831 obf: bootstrap.bri.y
// 831 obf: bootstrap.bri
export class MinimapOverlay {
    private constructor() {}

    // 831 obf: bootstrap.bri._mxs
    static method_3250(): number {
        return field_6261;
    }

    // 831 obf: bootstrap.bri._mxu
    static method_3251(): boolean {
        return field_6261 !== field_6260;
    }

    // 831 obf: bootstrap.bri._mxw
    static method_3252(): boolean {
        return field_6261 !== field_6258;
    }

    // 831 obf: bootstrap.bri._mxx
    static method_3253(arg0: number): void {
        field_6261 = arg0;
    }

    // 831 obf: bootstrap.bri._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._om
        field_2177: typeof NPCList;
        // 831 obf: bootstrap._cnv
        field_2178: typeof PlayerList;
        // 831 obf: bootstrap._cop
        field_3534: {
            method_3248: (
                arg0: (arg0: { method_1290: () => GraphNode; field_3374: number; method_2803: () => number }) => undefined
            ) => void;
        };

        // 831 obf: bootstrap._clb
        method_1810: () =>
            | { method_1690: () => { method_942: (arg0: unknown) => unknown } }
            | { method_1690: () => { method_1854: () => unknown } }
            | { method_1690: () => unknown };
        // 831 obf: bootstrap._cnq
        field_287: { method_3249: (arg0: boolean) => void };
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._crv
        field_2377: { getFirst: () => unknown; getNext: () => unknown };
    }): void {
        field_6247 = arg0;
    }

    // 831 obf: bootstrap.bri._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        field_6261 = field_6258;
        field_6263 = -1;
        field_6264 = -1;
        field_6265 = false;
    }

    // 831 obf: bootstrap.bri._mxz
    static method_3254(arg0: number, arg1: number, arg2: boolean): void {
        field_6263 = arg0;
        field_6264 = arg1;
        field_6265 = arg2;
    }

    // 831 obf: bootstrap.bri._mya
    static method_3255(): void {
        field_6263 = field_6264 = -1;
        field_6265 = false;
    }

    // 831 obf: bootstrap.bri._myb
    // 831 obf: bootstrap.bri.o
    static method_3256(
        arg0: {
            // 831 obf: bootstrap._iiw
            method_2869: (arg0: unknown, arg1: number, arg2: number) => void;

            // 831 obf: bootstrap._ija
            method_2872: (arg0: number[], arg1: number) => unknown;

            // 831 obf: bootstrap._iix
            method_2870: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 831 obf: bootstrap._iir
            method_2867: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
            // 831 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_6266 = arg0;
        field_6267 = arg1;
        method_4862();
        (field_6247.field_2177.method_1961 as ((arg0: typeof method_4863) => void) & typeof field_6247.field_2177.method_1961)(method_4863);
        (field_6247.field_2178.method_1899 as ((arg0: typeof method_4864) => void) & typeof field_6247.field_2178.method_1899)(method_4864);
        field_6247.field_3534.method_3248(
            method_4861 as (arg0: { method_1290: () => unknown; field_3374: number; method_2803: () => unknown }) => undefined
        );
        if (field_6263 !== -1) {
            const var1 = field_6247.method_1810().method_1690();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_942: (arg0: Float32Array<ArrayBuffer>) => void }).method_942(field_6248);
                if (Math.abs(field_6248[0] - field_6263) < MapConstants.field_912 && Math.abs(field_6248[2] - field_6264) < MapConstants.field_912) {
                    MinimapOverlay.#method_4865();
                    field_6247.field_287.method_3249(false);
                }
            }
            if (field_6263 !== -1) {
                const var2 = HardCodedSprites.method_1700(
                    HardCodedSprites.field_2179.field_2184 as {
                        field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                        field_1267: number;
                    }
                );
                if (var2 !== null) {
                    if (field_6265) {
                        field_6266.method_2869(var2[1].field_1838, field_6263, field_6264);
                    } else {
                        field_6266.method_2869(var2[0].field_1838, field_6263, field_6264);
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.bri.q
    static readonly #method_4865 = MinimapOverlay.method_3255;
}

// 831 obf: bootstrap.bri.E
const method_4867 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_1700(
        HardCodedSprites.field_2179.field_2185 as {
            field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
            field_1267: number;
        }
    );
    if (var1 !== null) {
        field_6266.method_2869(var1[arg0].field_1838, arg1[0], arg1[2]);
    }
};

// 831 obf: bootstrap.bri.H
method_4861 = (arg0) => {
    if (field_6247.field_2119.method_1607() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1290().method_1678();
    const var2 = Math.atan2(var1[0] - field_6267.field_1920[0], var1[2] - field_6267.field_1920[2]);
    if (!field_6266.method_2872(var1, var2)) {
        const var3 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2189 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var3 !== null) {
            (
                field_6266.method_2870 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_6266.method_2870
            )(var2, var3[arg0.field_3374].field_1838, var3[arg0.field_3374].width as number, var3[arg0.field_3374].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2188 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var4 !== null) {
            field_6266.method_2869(var4[arg0.method_2803()].field_1838, var1[0], var1[2]);
        }
    }
};

// 831 obf: bootstrap.bri.a
method_4862 = (): void => {
    for (let var1 = field_6247.field_2377.getFirst(); var1 !== undefined; var1 = field_6247.field_2377.getNext()) {
        if ((var1 as typeof var1 & { method_1637: () => unknown }).method_1637() !== field_6267.level) {
            continue;
        }
        (var1 as typeof var1 & { method_942: (arg0: Float32Array<ArrayBuffer>) => void }).method_942(field_6248);
        method_4867(field_6249, field_6248);
    }
};

// 831 obf: bootstrap.bri.s
method_4863 = (arg0) => {
    const var1 = arg0.method_3257();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_2403() || arg0.method_1637() !== field_6267.level || !var1.method_2472()) {
        return;
    }
    arg0.method_942(field_6248);
    const var2 = var1.method_2473();
    if (var2 !== -1) {
        field_6266.method_2867(var2, field_6248[0], field_6248[2]);
    } else {
        method_4867(field_6250, field_6248);
    }
};

// 831 obf: bootstrap.bri.x
method_4864 = (arg0) => {
    if (arg0.method_1637() !== field_6267.level) {
        return;
    }
    if (arg0.method_1818() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_6247.method_1810().method_1690() as { method_1854: () => number }).method_1854();
    if (var3 !== 0 && var3 === arg0.method_1854()) {
        var2 = true;
    }
    let var4 = field_6251;
    if (arg0 !== field_6247.method_1810().method_1690()) {
        const var5 = arg0.method_1859();
        if (var5 !== undefined && var5 !== null && var5.method_2657()) {
            var4 = field_6250;
        } else if (arg0.method_1753() == PlayerGroupMembershipStatus.field_2121) {
            var4 = field_6257;
        } else if (arg0.method_1753() == PlayerGroupMembershipStatus.field_2122) {
            var4 = field_6255;
        } else if (var2) {
            var4 = field_6253;
        } else if (arg0.method_1754()) {
            var4 = field_6256;
        } else if (arg0.method_1853()) {
            var4 = field_6252;
        } else if (var1) {
            var4 = field_6254;
        }
    }
    arg0.method_942(field_6248);
    method_4867(var4, field_6248);
};
