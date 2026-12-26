import type { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../GameStateManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { GraphicsDefaults } from '../../game/runetek5/config/defaults/GraphicsDefaults';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HardCodedSprites } from './HardCodedSprites';

// 858 obf: bootstrap.brc.H
let method_4203: (arg0: {
    // 858 obf: bootstrap._fts
    getNode: () => { getWorldTranslation: () => number[] };
    // 858 obf: bootstrap._eyb
    field_1839: number;

    // 858 obf: bootstrap._eyg
    method_2137: () => number;
}) => void;
// 858 obf: bootstrap.brc.a
let method_4204: () => void;
// 858 obf: bootstrap.brc.q
let method_4205: (arg0: { method_2581: () => NPCType; getLevel: () => number; getPosition: (arg0: Float32Array) => void }) => void;
// 858 obf: bootstrap.brc.u
let method_4206: (arg0: {
    getLevel: () => number;
    method_1930: () => boolean;
    getTeam: () => number;
    method_1962: () => { method_2150: () => boolean };
    isPlayerGroupMember: () => number;
    isFriendChatMember: () => boolean;
    isFriend: () => boolean;
    getPosition: (arg0: Float32Array) => void;
}) => void;

// 858 obf: bootstrap.brc.E
let field_5299: {
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._cou
    hintArrowList: {
        forEachHintArrow: (arg0: (arg0: { getNode: () => GraphNode; field_1839: number; method_2137: () => number }) => undefined) => void;
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        { getPlayer: () => PlayerEntity } | { getPlayer: () => { getTeam: () => unknown } } | { getPlayer: () => unknown };
    // 858 obf: bootstrap._cny
    delayedStateChange: { method_2538: (arg0: boolean) => void };
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._crn
    objStackManager: { getFirst: () => unknown; getNext: () => unknown };
};
// 858 obf: bootstrap.brc.c
const field_5300 = new Float32Array(3);
// 858 obf: bootstrap.brc.d
const field_5301 = 0;
// 858 obf: bootstrap.brc.o
const field_5302 = 1;
// 858 obf: bootstrap.brc.z
const field_5303 = 2;
// 858 obf: bootstrap.brc.F
const field_5304 = 3;
// 858 obf: bootstrap.brc.s
const field_5305 = 4;
// 858 obf: bootstrap.brc.B
const field_5306 = 5;
// 858 obf: bootstrap.brc.C
const field_5307 = 6;
// 858 obf: bootstrap.brc.i
const field_5308 = 7;
// 858 obf: bootstrap.brc.j
const field_5309 = 8;
// 858 obf: bootstrap.brc.y
const field_5310 = 0;
// 858 obf: bootstrap.brc.e
const field_5311 = 1;
// 858 obf: bootstrap.brc.r
const field_5312 = 2;
// 858 obf: bootstrap.brc.g
let field_5313 = field_5310;

// 858 obf: bootstrap.brc.n
let field_5315 = -1;
let field_5316 = -1;
// 858 obf: bootstrap.brc.h
let field_5317 = false;
// 858 obf: bootstrap.brc.b
let field_5318: {
    // 858 obf: bootstrap._igx
    method_2364: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

    // 858 obf: bootstrap._ihd
    method_2367: (arg0: number[], arg1: number) => unknown;

    // 858 obf: bootstrap._igz
    method_2365: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

    // 858 obf: bootstrap._igu
    method_2362: (arg0: number, arg1: number, arg2: number) => void;
};
// 858 obf: bootstrap.brc.m
let field_5319: {
    // 858 obf: bootstrap._gwe
    field_851: number[];
    // 858 obf: bootstrap.level
    level: unknown;
};

// 858 obf: bootstrap.brc.x
// 858 obf: bootstrap.brc
export class MinimapOverlay {
    private constructor() {}

    // 858 obf: bootstrap.brc._mwc
    static method_2834(): number {
        return field_5313;
    }

    // 858 obf: bootstrap.brc._mwe
    static method_2405(): boolean {
        return field_5313 !== field_5312;
    }

    // 858 obf: bootstrap.brc._mwf
    static method_2407(): boolean {
        return field_5313 !== field_5310;
    }

    // 858 obf: bootstrap.brc._mwg
    static method_2705(arg0: number): void {
        field_5313 = arg0;
    }

    // 858 obf: bootstrap.brc._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._od
        npcList: typeof NPCList;
        // 858 obf: bootstrap._cod
        playerList: typeof PlayerList;
        // 858 obf: bootstrap._cou
        hintArrowList: {
            forEachHintArrow: (
                arg0: (arg0: { getNode: () => GraphNode; field_1839: number; method_2137: () => number }) => undefined
            ) => void;
        };

        // 858 obf: bootstrap._cll
        getUserDetails: () =>
            | { getPlayer: () => { getPosition: (arg0: unknown) => unknown } }
            | { getPlayer: () => { getTeam: () => unknown } }
            | { getPlayer: () => unknown };
        // 858 obf: bootstrap._cny
        delayedStateChange: { method_2538: (arg0: boolean) => void };
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._crn
        objStackManager: { getFirst: () => unknown; getNext: () => unknown };
    }): void {
        field_5299 = arg0;
    }

    // 858 obf: bootstrap.brc._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_5313 = field_5310;
        field_5315 = -1;
        field_5316 = -1;
        field_5317 = false;
    }

    // 858 obf: bootstrap.brc._mwh
    static method_2537(arg0: number, arg1: number, arg2: boolean): void {
        field_5315 = arg0;
        field_5316 = arg1;
        field_5317 = arg2;
    }

    // 858 obf: bootstrap.brc._mwj
    static method_2835(): void {
        field_5315 = field_5316 = -1;
        field_5317 = false;
    }

    // 858 obf: bootstrap.brc._mwl
    // 858 obf: bootstrap.brc.t
    static method_2406(
        arg0: {
            // 858 obf: bootstrap._igx
            method_2364: (arg0: unknown, arg1: number, arg2: number, arg3?: unknown, arg4?: unknown) => void;

            // 858 obf: bootstrap._ihd
            method_2367: (arg0: number[], arg1: number) => unknown;

            // 858 obf: bootstrap._igz
            method_2365: (arg0: number, arg1: unknown, arg2: number, arg3: number, arg4: number[]) => void;

            // 858 obf: bootstrap._igu
            method_2362: (arg0: number, arg1: number, arg2: number) => void;
        },
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
            // 858 obf: bootstrap.level
            level: unknown;
        }
    ): void {
        field_5318 = arg0;
        field_5319 = arg1;
        method_4204();
        (field_5299.npcList.iterateNPCs as ((arg0: typeof method_4205) => void) & typeof field_5299.npcList.iterateNPCs)(method_4205);
        (field_5299.playerList.iteratePlayers as ((arg0: typeof method_4206) => void) & typeof field_5299.playerList.iteratePlayers)(
            method_4206
        );
        field_5299.hintArrowList.forEachHintArrow(
            method_4203 as (arg0: { getNode: () => unknown; field_1839: number; method_2137: () => unknown }) => undefined
        );
        if (field_5315 !== -1) {
            const var1 = field_5299.getUserDetails().getPlayer();
            if (var1 !== null) {
                (var1 as typeof var1 & { getPosition: (arg0: Float32Array<ArrayBuffer>) => void }).getPosition(field_5300);
                if (Math.abs(field_5300[0] - field_5315) < MapConstants.FINE_PER_TILE && Math.abs(field_5300[2] - field_5316) < MapConstants.FINE_PER_TILE) {
                    MinimapOverlay.#method_4207();
                    field_5299.delayedStateChange.method_2538(false);
                }
            }
            if (field_5315 !== -1) {
                const var2 = HardCodedSprites.method_1434(
                    HardCodedSprites.field_1435.field_1440 as {
                        field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                        groupId: number;
                    }
                );
                if (var2 !== null) {
                    const var3 = field_5299.field_1434.getGraphicsDefaults();
                    let var4: unknown;
                    let var5: unknown;
                    if (var3 !== null) {
                        var4 = var3.getMapFlagOffsetX();
                        var5 = var3.getMapFlagOffsetY();
                    }
                    if (field_5317) {
                        field_5318.method_2364(var2[1].field_923, field_5315, field_5316, var4, var5);
                    } else {
                        field_5318.method_2364(var2[0].field_923, field_5315, field_5316, var4, var5);
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.brc.v
    static readonly #method_4207 = MinimapOverlay.method_2835;
}

// 858 obf: bootstrap.brc.D
const method_4209 = (arg0: number, arg1: Float32Array): void => {
    const var1 = HardCodedSprites.method_1434(
        HardCodedSprites.field_1435.field_1441 as {
            field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
            groupId: number;
        }
    );
    if (var1 !== null) {
        field_5318.method_2364(var1[arg0].field_923, arg1[0], arg1[2]);
    }
};

// 858 obf: bootstrap.brc.H
method_4203 = (arg0) => {
    if (field_5299.field_1434.method_1634() % 20 > 10) {
        return;
    }
    const var1 = arg0.getNode().getWorldTranslation();
    const var2 = Math.atan2(var1[0] - field_5319.field_851[0], var1[2] - field_5319.field_851[2]);
    if (!field_5318.method_2367(var1, var2)) {
        const var3 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1445 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var3 !== null) {
            (
                field_5318.method_2365 as ((arg0: number, arg1: unknown, arg2: number, arg3: unknown, arg4: typeof var1) => void) &
                    typeof field_5318.method_2365
            )(var2, var3[arg0.field_1839].field_923, var3[arg0.field_1839].width as number, var3[arg0.field_1839].height, var1);
        }
    } else {
        const var4 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1444 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var4 !== null) {
            field_5318.method_2364(var4[arg0.method_2137()].field_923, var1[0], var1[2]);
        }
    }
};

// 858 obf: bootstrap.brc.a
method_4204 = (): void => {
    for (let var1 = field_5299.objStackManager.getFirst(); var1 !== undefined; var1 = field_5299.objStackManager.getNext()) {
        if ((var1 as typeof var1 & { getLevel: () => unknown }).getLevel() !== field_5319.level) {
            continue;
        }
        (var1 as typeof var1 & { getPosition: (arg0: Float32Array<ArrayBuffer>) => void }).getPosition(field_5300);
        method_4209(field_5301, field_5300);
    }
};

// 858 obf: bootstrap.brc.q
method_4205 = (arg0) => {
    const var1 = arg0.method_2581();
    if (var1 === null || var1 === undefined) {
        return;
    }
    if (!var1.getMinimap() || arg0.getLevel() !== field_5319.level || !var1.getActive()) {
        return;
    }
    arg0.getPosition(field_5300);
    const var2 = var1.getMapElement();
    if (var2 !== -1) {
        field_5318.method_2362(var2, field_5300[0], field_5300[2]);
    } else {
        method_4209(field_5302, field_5300);
    }
};

// 858 obf: bootstrap.brc.u
method_4206 = (arg0) => {
    if (arg0.getLevel() !== field_5319.level) {
        return;
    }
    if (arg0.method_1930() === true) {
        return;
    }
    const var1 = false;
    let var2 = false;
    const var3 = (field_5299.getUserDetails().getPlayer() as { getTeam: () => number }).getTeam();
    if (var3 !== 0 && var3 === arg0.getTeam()) {
        var2 = true;
    }
    let var4 = field_5303;
    if (arg0 !== field_5299.getUserDetails().getPlayer()) {
        const var5 = arg0.method_1962();
        if (var5 !== undefined && var5 !== null && var5.method_2150()) {
            var4 = field_5302;
        } else if (arg0.isPlayerGroupMember() == PlayerGroupMembershipStatus.YES) {
            var4 = field_5309;
        } else if (arg0.isPlayerGroupMember() == PlayerGroupMembershipStatus.TEAM) {
            var4 = field_5307;
        } else if (var2) {
            var4 = field_5305;
        } else if (arg0.isFriendChatMember()) {
            var4 = field_5308;
        } else if (arg0.isFriend()) {
            var4 = field_5304;
        } else if (var1) {
            var4 = field_5306;
        }
    }
    arg0.getPosition(field_5300);
    method_4209(var4, field_5300);
};
