import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { class_79 } from '../../unidentified/class_79';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HardCodedSprites } from './HardCodedSprites';

// 855 obf: bootstrap.sh.H
let method_5416: (arg0: {
    // 855 obf: bootstrap._fue
    method_1336: () => { method_1335: () => number[] };
    // 855 obf: bootstrap._exr
    field_4044: number;

    // 855 obf: bootstrap._exw
    method_3953: () => number;
}) => void;
// 855 obf: bootstrap.sh.a
let method_5417: () => void;
// 855 obf: bootstrap.sh.s
let method_5418: (arg0: { method_1346: () => NPCType; method_1151: () => number; method_229: (arg0: Float32Array) => void }) => void;
// 855 obf: bootstrap.sh.x
let method_5419: (arg0: {
    method_1151: () => number;
    method_3049: () => boolean;
    method_1321: () => number;
    method_1342: () => { method_1343: () => boolean };
    method_2996: () => number;
    method_1345: () => boolean;
    method_3076: () => boolean;
    method_229: (arg0: Float32Array) => void;
}) => void;

// 855 obf: bootstrap.sh.u
let field_7041: {
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._cnl
    field_2488: {
        method_3956: (arg0: (arg0: { method_1336: () => GraphNode; field_4044: number; method_3953: () => number }) => undefined) => void;
    };

    // 855 obf: bootstrap._cka
    method_1149: () =>
        { method_1150: () => PlayerEntity } | { method_1150: () => { method_1321: () => unknown } } | { method_1150: () => unknown };
    // 855 obf: bootstrap._cmp
    field_1581: { method_1159: (arg0: boolean) => void };
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._cqq
    field_2485: { getFirst: () => unknown; getNext: () => unknown };
};
// 855 obf: bootstrap.sh.b
const field_7042 = new Float32Array(3);
// 855 obf: bootstrap.sh.c
const field_7043 = 0;
// 855 obf: bootstrap.sh.r
const field_7044 = 1;
// 855 obf: bootstrap.sh.B
const field_7045 = 2;
// 855 obf: bootstrap.sh.G
const field_7046 = 3;
// 855 obf: bootstrap.sh.v
const field_7047 = 4;
// 855 obf: bootstrap.sh.D
const field_7048 = 5;
// 855 obf: bootstrap.sh.E
const field_7049 = 6;
// 855 obf: bootstrap.sh.h
const field_7050 = 7;
// 855 obf: bootstrap.sh.i
const field_7051 = 8;
// 855 obf: bootstrap.sh.A
const field_7052 = 0;
// 855 obf: bootstrap.sh.d
const field_7053 = 1;
// 855 obf: bootstrap.sh.t
const field_7054 = 2;
// 855 obf: bootstrap.sh.e
let field_7055 = field_7052;

// 855 obf: bootstrap.sh.n
let field_7057 = -1;
let field_7058 = -1;
// 855 obf: bootstrap.sh.g
let field_7059 = false;
// 855 obf: bootstrap.sh.k
let field_7060: {
    // 855 obf: bootstrap._ihj
    method_3201: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

    // 855 obf: bootstrap._ihp
    method_3204: (arg0: number[], arg1: number) => unknown;

    // 855 obf: bootstrap._ihk
    method_3202: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 855 obf: bootstrap._ihe
    method_3199: (arg0: number, arg1: number, arg2: number) => void;
};
// 855 obf: bootstrap.sh.m
let field_7061: {
    // 855 obf: bootstrap._gxm
    field_1638: number[];
    // 855 obf: bootstrap.level
    level: unknown;
};

// 855 obf: bootstrap.sh.y
// 855 obf: bootstrap.sh
export class MinimapOverlay {
    private constructor() {}

    // 855 obf: bootstrap.sh._mwg
    static method_4019(): number {
        return field_7055;
    }

    // 855 obf: bootstrap.sh._mwi
    static method_3241(): boolean {
        return field_7055 !== field_7054;
    }

    // 855 obf: bootstrap.sh._mwk
    static method_3244(): boolean {
        return field_7055 !== field_7052;
    }

    // 855 obf: bootstrap.sh._mwl
    static method_3348(arg0: number): void {
        field_7055 = arg0;
    }

    // 855 obf: bootstrap.sh._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ol
        field_2318: typeof NPCList;
        // 855 obf: bootstrap._cmw
        field_1583: typeof PlayerList;
        // 855 obf: bootstrap._cnl
        field_2488: {
            method_3956: (
                arg0: (arg0: { method_1336: () => GraphNode; field_4044: number; method_3953: () => number }) => undefined
            ) => void;
        };

        // 855 obf: bootstrap._cka
        method_1149: () =>
            | { method_1150: () => { method_229: (arg0: unknown) => unknown } }
            | { method_1150: () => { method_1321: () => unknown } }
            | { method_1150: () => unknown };
        // 855 obf: bootstrap._cmp
        field_1581: { method_1159: (arg0: boolean) => void };
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._cqq
        field_2485: { getFirst: () => unknown; getNext: () => unknown };
    }): void {
        field_7041 = arg0;
    }

    // 855 obf: bootstrap.sh._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_7055 = field_7052;
        field_7057 = -1;
        field_7058 = -1;
        field_7059 = false;
    }

    // 855 obf: bootstrap.sh._mwn
    static method_1158(arg0: number, arg1: number, arg2: boolean): void {
        field_7057 = arg0;
        field_7058 = arg1;
        field_7059 = arg2;
    }

    // 855 obf: bootstrap.sh._mwp
    static method_4020(): void {
        field_7057 = field_7058 = -1;
        field_7059 = false;
    }

    // 855 obf: bootstrap.sh._mwr
    // 855 obf: bootstrap.sh.o
    static method_3242(
        arg0: {
            // 855 obf: bootstrap._ihj
            method_3201: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

            // 855 obf: bootstrap._ihp
            method_3204: (arg0: number[], arg1: number) => unknown;

            // 855 obf: bootstrap._ihk
            method_3202: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 855 obf: bootstrap._ihe
            method_3199: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
            // 855 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_7060 = arg0;
        field_7061 = arg1;
        method_5417();
        (field_7041.field_2318.method_3164 as ((arg0: typeof method_5418) => void) & typeof field_7041.field_2318.method_3164)(method_5418);
        (field_7041.field_1583.method_2475 as ((arg0: typeof method_5419) => void) & typeof field_7041.field_1583.method_2475)(method_5419);
        field_7041.field_2488.method_3956(
            method_5416 as (arg0: { method_1336: () => unknown; field_4044: number; method_3953: () => unknown }) => undefined
        );
        if (field_7057 !== -1) {
            const var1 = field_7041.method_1149().method_1150();
            if (var1 !== null) {
                (var1 as typeof var1 & { method_229: (arg0: Float32Array<ArrayBuffer>) => void }).method_229(field_7042);
                if (Math.abs(field_7042[0] - field_7057) < MapConstants.field_1418 && Math.abs(field_7042[2] - field_7058) < MapConstants.field_1418) {
                    MinimapOverlay.#method_5420();
                    field_7041.field_1581.method_1159(false);
                }
            }
            if (field_7057 !== -1) {
                const var2 = HardCodedSprites.method_1125(
                    HardCodedSprites.field_1324.field_1329 as {
                        field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                        field_330: number;
                    }
                );
                if (var2 !== null) {
                    const var3 = field_7041.field_1322.getGraphicsDefaults();
                    let var4: unknown;
                    let var5: unknown;
                    if (var3 !== null) {
                        var4 = var3.method_3532();
                        var5 = var3.method_3533();
                    }
                    if (field_7059) {
                        field_7060.method_3201(var2[1].field_1323, field_7057, field_7058, var4, var5);
                    } else {
                        field_7060.method_3201(var2[0].field_1323, field_7057, field_7058, var4, var5);
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.sh.q
    static readonly #method_5420 = MinimapOverlay.method_4020;
}

// 855 obf: bootstrap.sh.F
const method_5422 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_1125(
        HardCodedSprites.field_1324.field_1330 as {
            field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
            field_330: number;
        }
    );
    if (var1 !== null) {
        field_7060.method_3201(var1[arg0].field_1323, arg1[0], arg1[2]);
    }
};

// 855 obf: bootstrap.sh.H
method_5416 = (arg0) => {
    if (field_7041.field_1322.method_2287() % 20 > 10) {
        return;
    }
    const var1 = arg0.method_1336().method_1335();
    const var2 = Math.atan2(var1[0] - field_7061.field_1638[0], var1[2] - field_7061.field_1638[2]);
    if (!field_7060.method_3204(var1, var2)) {
        const var3 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1334 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var3 !== null) {
            (
                field_7060.method_3202 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_7060.method_3202
            )(var2, var3[arg0.field_4044].field_1323, var3[arg0.field_4044].width as number, var3[arg0.field_4044].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1333 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var4 !== null) {
            field_7060.method_3201(var4[arg0.method_3953()].field_1323, var1[0], var1[2]);
        }
    }
};

// 855 obf: bootstrap.sh.a
method_5417 = (): void => {
    for (let var1 = field_7041.field_2485.getFirst(); var1 !== undefined; var1 = field_7041.field_2485.getNext()) {
        if ((var1 as typeof var1 & { method_1151: () => unknown }).method_1151() !== field_7061.level) {
            continue;
        }
        (var1 as typeof var1 & { method_229: (arg0: Float32Array<ArrayBuffer>) => void }).method_229(field_7042);
        method_5422(field_7043, field_7042);
    }
};

// 855 obf: bootstrap.sh.s
method_5418 = (arg0) => {
    const var1 = arg0.method_1346();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.method_3210() || arg0.method_1151() !== field_7061.level || !var1.method_1347()) {
        return;
    }
    arg0.method_229(field_7042);
    const var2 = var1.method_1988();
    if (var2 !== -1) {
        field_7060.method_3199(var2, field_7042[0], field_7042[2]);
    } else {
        method_5422(field_7044, field_7042);
    }
};

// 855 obf: bootstrap.sh.x
method_5419 = (arg0) => {
    if (arg0.method_1151() !== field_7061.level) {
        return;
    }
    if (arg0.method_3049() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_7041.method_1149().method_1150() as { method_1321: () => number }).method_1321();
    if (var3 !== 0 && var3 === arg0.method_1321()) {
        var2 = true;
    }
    let var4 = field_7045;
    if (arg0 !== field_7041.method_1149().method_1150()) {
        const var5 = arg0.method_1342();
        if (var5 !== undefined && var5 !== null && var5.method_1343()) {
            var4 = field_7044;
        } else if (arg0.method_2996() == PlayerGroupMembershipStatus.field_3160) {
            var4 = field_7051;
        } else if (arg0.method_2996() == PlayerGroupMembershipStatus.field_3161) {
            var4 = field_7049;
        } else if (var2) {
            var4 = field_7047;
        } else if (arg0.method_1345()) {
            var4 = field_7050;
        } else if (arg0.method_3076()) {
            var4 = field_7046;
        } else if (var1) {
            var4 = field_7048;
        }
    }
    arg0.method_229(field_7042);
    method_5422(var4, field_7042);
};
