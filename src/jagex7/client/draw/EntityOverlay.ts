import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { GUIBase } from '../../graphics/runetek7/gui/GUIBase';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { HeadbarConstants } from '../../game/runetek5/config/headbartype/HeadbarConstants';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Rect } from '../../math/primitives/Rect';
import { FontProvider } from './FontProvider';
import { HardCodedSprites } from './HardCodedSprites';

// 858 obf: bootstrap.blw.o
let method_4210: (arg0: {
    method_2581: () => unknown;
    method_1930: () => boolean;
    getHeadIcons: () => { field_923: SpriteAtlasReference }[];
    getPosition: (arg0: Float32Array) => void;
    getOverlayHeight: () => number;
    getWorld: () => unknown;
    method_1878: () => {
        method_1829: () => { getID: unknown; method_1818: unknown; method_1819: unknown; getParam: unknown; method_1820: unknown }[];
    };
    isPlayerGroupMember: () => unknown;
    method_1880: () => {
        method_909: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_883: () => unknown }, arg4: number) => void;
    };
}) => void;
// 858 obf: bootstrap.blw.B
let method_4211: (arg0: {
    method_1930: () => boolean;
    getHeadIcons: () => { field_923: SpriteAtlasReference }[];
    getPosition: (arg0: Float32Array) => void;
    getOverlayHeight: () => number;
    getWorld: () => unknown;
    method_1878: () => {
        method_1829: () => { getID: unknown; method_1818: unknown; method_1819: unknown; getParam: unknown; method_1820: unknown }[];
    };
    isPlayerGroupMember: () => unknown;
    method_1880: () => {
        method_909: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_883: () => unknown }, arg4: number) => void;
    };
}) => void;
// 858 obf: bootstrap.blw.G
let method_4212: (arg0: {
    method_2754: () => {
        method_2747: () => unknown;
        field_2282: number;
        field_2283: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_2749: () => boolean;
        getPosition: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_2748: () => { method_409: () => unknown } | { method_394: () => unknown };
    };
    method_1900: (arg0: CoordGrid) => void;
    method_1886: () => unknown;
    getPosition: (arg0: Float32Array) => void;
    getOverlayHeight: () => number;
    getWorld: () => unknown;
}) => void;
// 858 obf: bootstrap.blw.k
let method_4213: () => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.blw.F
let field_5320: {
    // 858 obf: bootstrap._bxu
    field_1434: {
        method_1634: () => number;
        getGraphicsDefaults: () => { method_2179: (arg0: number) => number } | { method_2180: (arg0: number) => number };
    };
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: GUIBase;
    };
    // 858 obf: bootstrap._od
    npcList: {
        iterateNPCs: (
            arg0:
                | ((arg0: {
                      method_2754: () => unknown;
                      method_1900: (arg0: unknown) => unknown;
                      method_1886: () => unknown;
                      getPosition: (arg0: unknown) => unknown;
                      getOverlayHeight: () => unknown;
                      getWorld: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_2581: () => unknown;
                      method_1930: () => unknown;
                      getHeadIcons: () => unknown;
                      getPosition: (arg0: unknown) => unknown;
                      getOverlayHeight: () => unknown;
                      getWorld: () => unknown;
                      method_1878: () => unknown;
                      isPlayerGroupMember: () => unknown;
                      method_1880: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 858 obf: bootstrap._cod
    playerList: {
        iteratePlayers: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 858 obf: bootstrap._cmh
    field_1582: {
        method_904: (
            arg0: number
        ) =>
            | { method_883: () => { method_884: unknown } | { method_890: unknown } }
            | { method_883: () => { method_890: unknown } | { method_884: unknown } };
    };
    // 858 obf: bootstrap._cof
    miniMenu: {
        method_2664: (arg0: {
            method_2754: () => {
                method_2747: unknown;
                field_2282: unknown;
                field_2283: unknown;
                setPosition: unknown;
                method_2749: unknown;
                getPosition: unknown;
                method_2748: unknown;
            };
            method_1900: (arg0: CoordGrid) => void;
            method_1886: () => unknown;
            getPosition: (arg0: Float32Array) => void;
            getOverlayHeight: () => number;
            getWorld: () => unknown;
        }) => void;
    };
};
// 858 obf: bootstrap.blw.x
let field_5321: {
    // 858 obf: bootstrap._cas
    method_1634: () => number;

    // 858 obf: bootstrap._cau
    getGraphicsDefaults: () => { method_2179: (arg0: number) => number } | { method_2180: (arg0: number) => number };
};
// 858 obf: bootstrap.blw.e
let field_5322: {
    // 858 obf: bootstrap._enn
    getConfigType: (arg0: number, arg1: unknown) => unknown;
};
// 858 obf: bootstrap.blw.A
let field_5323: {
    // 858 obf: bootstrap._mhf
    field_930: {
        method_880: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: unknown,
            arg10: boolean
        ) => void;
        method_882: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number,
            arg9:
                | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 858 obf: bootstrap.blw.D
let field_5324 = false;
// 858 obf: bootstrap.blw.n
const field_5325 = {
    // 858 obf: bootstrap.blw.x
    x: 0,
    // 858 obf: bootstrap.blw.y
    y: 0
};
// 858 obf: bootstrap.blw.c
const field_5326 = new Float32Array(3);
// 858 obf: bootstrap.blw.i
const field_5327 = mat4.identity();
// 858 obf: bootstrap.blw.h
const field_5328 = {
    // 858 obf: bootstrap.blw.x
    x: 0,
    // 858 obf: bootstrap.blw.y
    y: 0,
    // 858 obf: bootstrap.blw.w
    w: 0,
    // 858 obf: bootstrap.blw._bxp
    h: 0
};
// 858 obf: bootstrap.blw.d
const field_5329 = new CoordGrid();
// 858 obf: bootstrap.blw.r
const field_5330: {
    field_2462: Float32Array<ArrayBuffer>;
    field_2463: number[] | Float32Array<ArrayBufferLike>;
    field_2467?: number;
    x?: number;
    y?: number;
    field_2481?: number;
    field_2483?: number;
    field_2484?: number;
    field_2485?: number;
    width?: number;
    field_2486?: number;
    field_2487?: number;
    field_2488?: number;
    field_2489?: number;
    field_2490?: number;
    field_2491?: number;
    field_2493?: number;
    field_2494?: number;
    field_2495?: number;
    field_2496?: number;
    field_2498?: number;
    field_2499?: number;
    field_2500?: number;
    field_2501?: number;
    field_2502?: number;
    field_2503?: number;
    field_2504?: number;
    field_2505?: number;
    alpha?: number;
    field_2506?: number;
    field_2465?: unknown;
    field_2466?: unknown;
    duration?: number;
    field_2468?: unknown;
    field_2469?: unknown;
    field_2470?: unknown;
    field_2471?: unknown;
    field_2472?: number;
    field_2473?: unknown;
    field_2474?: unknown;
    field_2475?: unknown;
    field_2476?: unknown;
    field_2477?: unknown;
    field_2478?: unknown;
    field_2479?: number;
    field_2480?: unknown;
    field_2482?: unknown;
    field_2492?: number;
    field_2497?: number;
} = {
    // 858 obf: bootstrap.blw._bxr
    field_2462: new Float32Array(3),
    // 858 obf: bootstrap.blw._bxs
    field_2463: mat4.identity()
};
// 858 obf: bootstrap.blw.E
let field_5331: number | undefined = undefined;
// 858 obf: bootstrap.blw.y
let field_5332: { getMaxPoint: () => number[] }[] = [];
// 858 obf: bootstrap.blw.v
const field_5333 = {
    // 858 obf: bootstrap.blw._bxr
    field_2462: new Float32Array(3),
    // 858 obf: bootstrap.blw._bxs
    field_2463: mat4.identity()
} as {
    // 858 obf: bootstrap._bxr
    field_2462: Float32Array;
    // 858 obf: bootstrap._bxs
    field_2463: unknown;
    // 858 obf: bootstrap.x
    x: number;
    // 858 obf: bootstrap.y
    y: number;
    // 858 obf: bootstrap.width
    width: number;
    // 858 obf: bootstrap.rect
    rect: { method_1605: (arg0: { getMaxPoint: () => unknown[] }) => unknown; getMaxPoint: () => number[] };
};
// 858 obf: bootstrap.blw.z
let field_5334: number[] = [];
// 858 obf: bootstrap.blw.u
const field_5335 = 256;
// 858 obf: bootstrap.blw.a
let field_5336 = 0;
// 858 obf: bootstrap.blw.q
const field_5337 = new Array<{
    field_2464: number;
    icon: {
        getPosition: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_2282: number;
        method_2748: () => { method_409: () => { method_321: unknown; method_315: unknown } } | { method_394: () => unknown };
    };
    isHidden: unknown;
}>(field_5335);

// 858 obf: bootstrap.blw.t
// 858 obf: bootstrap.blw
export class EntityOverlay {
    private constructor() {}

    // 858 obf: bootstrap.blw.C
    // 858 obf: bootstrap.blw._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: {
            method_1634: () => number;
            getGraphicsDefaults: () => { method_2179: (arg0: number) => number } | { method_2180: (arg0: number) => number };
        };
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: GUIBase;
        };
        // 858 obf: bootstrap._od
        npcList: {
            iterateNPCs: (
                arg0:
                    | ((arg0: {
                          method_2754: () => unknown;
                          method_1900: (arg0: unknown) => unknown;
                          method_1886: () => unknown;
                          getPosition: (arg0: unknown) => unknown;
                          getOverlayHeight: () => unknown;
                          getWorld: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_2581: () => unknown;
                          method_1930: () => unknown;
                          getHeadIcons: () => unknown;
                          getPosition: (arg0: unknown) => unknown;
                          getOverlayHeight: () => unknown;
                          getWorld: () => unknown;
                          method_1878: () => unknown;
                          isPlayerGroupMember: () => unknown;
                          method_1880: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 858 obf: bootstrap._cod
        playerList: {
            iteratePlayers: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 858 obf: bootstrap._cmh
        field_1582: {
            method_904: (
                arg0: number
            ) =>
                | { method_883: () => { method_884: unknown } | { method_890: unknown } }
                | { method_883: () => { method_890: unknown } | { method_884: unknown } };
        };
        // 858 obf: bootstrap._cof
        miniMenu: {
            method_2664: (arg0: {
                method_2754: () => {
                    method_2747: unknown;
                    field_2282: unknown;
                    field_2283: unknown;
                    setPosition: unknown;
                    method_2749: unknown;
                    getPosition: unknown;
                    method_2748: unknown;
                };
                method_1900: (arg0: CoordGrid) => void;
                method_1886: () => unknown;
                getPosition: (arg0: Float32Array) => void;
                getOverlayHeight: () => number;
                getWorld: () => unknown;
            }) => void;
        };
    }): void {
        field_5320 = arg0;
        field_5321 = field_5320.field_1434;
        field_5322 = field_5320.configProvider;
        field_5323 = field_5320.field_33;
    }

    // 858 obf: bootstrap.blw._rv
    static mainLogic(arg0?: unknown): void {
        if (field_5334.length > 0) {
            field_5334 = [];
        }
        field_5336 = 0;
        (field_5320.npcList.iterateNPCs as ((arg0: typeof method_4212) => void) & typeof field_5320.npcList.iterateNPCs)(method_4212);
    }

    // 858 obf: bootstrap.blw.I
    // 858 obf: bootstrap.blw._il
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap.w
            w: number;
            // 858 obf: bootstrap._bxp
            h: number;
        }
    ): void {
        field_5328.x = arg2.x;
        field_5328.y = arg2.y;
        field_5328.w = arg2.w;
        field_5328.h = arg2.h;
        (field_5320.npcList.iterateNPCs as ((arg0: typeof method_4210) => void) & typeof field_5320.npcList.iterateNPCs)(method_4210);
        method_4213();
        (field_5320.playerList.iteratePlayers as ((arg0: typeof method_4211) => void) & typeof field_5320.playerList.iteratePlayers)(
            method_4211
        );
        field_5332 = [];
    }
}

// 858 obf: bootstrap.blw.o
method_4210 = (arg0) => {
    const var1 = arg0.method_2581();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_4211(arg0);
};

// 858 obf: bootstrap.blw.b
const method_4216 = (arg0: {
    getPosition: (arg0: Float32Array) => void;
    getOverlayHeight: () => number;
    getWorld: () => unknown;
}): boolean => {
    if (field_5324) {
        if (field_5325.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.getPosition(field_5326);
    field_5326[1] += arg0.getOverlayHeight();
    (
        ScreenSpace.method_2032 as ((arg0: typeof field_5326, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2032>) &
            typeof ScreenSpace.method_2032
    )(field_5326, arg0.getWorld());
    if (!ScreenSpace.method_2033(field_5326)) {
        return false;
    }
    field_5325.x = field_5328.x + ((field_5326[0] + 1) * field_5328.w) / 2;
    field_5325.y = field_5328.y + ((field_5326[1] + 1) * field_5328.h) / 2;
    field_5324 = true;
    return true;
};

// 858 obf: bootstrap.blw.B
method_4211 = (arg0) => {
    if (field_5331 === undefined) {
        const var1 = HardCodedSprites.field_1435.field_1438.groupId;
        if (var1 !== -1) {
            const var2 = field_5320.field_1582.method_904(var1);
            if (var2 !== null) {
                field_5331 =
                    (var2.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_884: () => number }).method_884() +
                    (var2.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }).method_890();
            }
        }
    }
    field_5324 = false;
    const var3 = field_5321.method_1634();
    method_4219(arg0, var3);
    if (!method_4221(arg0, var3) || !(method_4220 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_4220)(arg0, var3) || !method_4217(arg0)) {
        return;
    }
};

// 858 obf: bootstrap.blw.j
const method_4217 = (arg0: {
    method_1930: () => boolean;
    getHeadIcons: () => { field_923: { method_409: () => unknown; method_394: () => unknown } }[];
    getPosition: (arg0: Float32Array) => void;
    getOverlayHeight: () => number;
    getWorld: () => unknown;
}): boolean => {
    if (arg0.method_1930 !== undefined && arg0.method_1930() === true) {
        return true;
    }
    const var1 = arg0.getHeadIcons();
    if (var1 === null) {
        return true;
    }
    if (!method_4216(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_5325.y -=
                method_4218(
                    var1[var2] as {
                        // 858 obf: bootstrap._cgg
                        field_923: {
                            method_409: () => {
                                method_321: (arg0: unknown) => {
                                    field_406: number;
                                    field_407: number;
                                    field_314: unknown;
                                    field_315: unknown;
                                    field_316: unknown;
                                    field_317: unknown;
                                };
                                method_315: () => unknown;
                            };
                            method_394: () => unknown;
                        };
                    },
                    field_5325.x,
                    field_5325.y
                ) + 2;
        }
    }
    return true;
};

// 858 obf: bootstrap.blw.m
const method_4218 = (
    arg0: {
        // 858 obf: bootstrap._cgg
        field_923: {
            method_409: () => {
                method_321: (arg0: unknown) => {
                    field_406: number;
                    field_407: number;
                    field_314: unknown;
                    field_315: unknown;
                    field_316: unknown;
                    field_317: unknown;
                };
                method_315: () => unknown;
            };
            method_394: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_923.method_409();
    const var2 = var1.method_321(arg0.field_923.method_394());

    field_5323.field_930.method_880(
        arg1 - var2.field_406 / 2,
        arg2 - var2.field_407,
        var2.field_406,
        var2.field_407,
        0xffffffff,
        var2.field_314,
        var2.field_315,
        var2.field_316,
        var2.field_317,
        var1.method_315(),
        false
    );
    return var2.field_407;
};

// 858 obf: bootstrap.blw.H
const method_4219 = (
    arg0: {
        method_1878: () => {
            method_1829: () => { getID: unknown; method_1818: unknown; method_1819: unknown; getParam: unknown; method_1820: unknown }[];
        };
        getOverlayHeight: () => number;
        getPosition: (arg0: Float32Array) => void;
        getWorld: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_1878().method_1829();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_5330.field_2465 = null;
        field_5330.field_2466 = null;
        field_5330.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_1818 as () => number)() <= arg1) {
                continue;
            }
            field_5330.field_2465 = field_5322.getConfigType(Js5ConfigGroup_.HITMARKTYPE.groupId, (var3.getID as () => unknown)());
            if (field_5330.field_2465 === null) {
                continue;
            }
            if ((field_5330.field_2465 as HitmarkType).isMultiMark()) {
                field_5330.field_2465 = (field_5330.field_2465 as HitmarkType).getMultiMark();
                if (field_5330.field_2465 === null) {
                    continue;
                }
            }
            field_5330.duration = (field_5330.field_2465 as HitmarkType).getStickTime$0();
        }
        if ((var3.method_1819 as () => number)() >= 0) {
            field_5330.field_2466 = field_5322.getConfigType(Js5ConfigGroup_.HITMARKTYPE.groupId, (var3.method_1819 as () => unknown)());
            if (field_5330.field_2466 === null) {
                continue;
            }
            if ((field_5330.field_2466 as HitmarkType).isMultiMark()) {
                field_5330.field_2466 = (field_5330.field_2466 as HitmarkType).getMultiMark();
                if (field_5330.field_2466 === null) {
                    continue;
                }
            }
        }
        if (field_5330.field_2465 === null || (var3.method_1818 as () => number)() - field_5330.duration > arg1) {
            continue;
        }
        field_5330.field_2467 = arg0.getOverlayHeight();
        arg0.getPosition(field_5330.field_2462);
        field_5330.field_2462[1] += field_5330.field_2467;
        (
            ScreenSpace.method_2032 as ((arg0: Float32Array<ArrayBuffer>, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2032>) &
                typeof ScreenSpace.method_2032
        )(field_5330.field_2462, arg0.getWorld());
        if (!ScreenSpace.method_2033(field_5330.field_2462)) {
            continue;
        }
        field_5330.x = field_5328.x + ((field_5330.field_2462[0] + 1) * field_5328.w) / 2;
        field_5330.y = field_5328.y + ((field_5330.field_2462[1] + 1) * field_5328.h) / 2;
        field_5330.x += (
            field_5321.getGraphicsDefaults() as ({ method_2179: (arg0: number) => number } | { method_2180: (arg0: number) => number }) & {
                method_2179: (arg0: number) => number;
            }
        ).method_2179(var2);
        field_5330.y += (
            field_5321.getGraphicsDefaults() as ({ method_2179: (arg0: number) => number } | { method_2180: (arg0: number) => number }) & {
                method_2180: (arg0: number) => number;
            }
        ).method_2180(var2);
        field_5330.field_2468 = (
            field_5330 as typeof field_5330 & {
                field_2465: {
                    method_2816: (arg0: {
                        // 858 obf: bootstrap._mhf
                        field_930: {
                            method_880: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_882: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                    | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2465.method_2816(field_5323);
        if (field_5330.field_2468 !== null) {
            (field_5330 as typeof field_5330 & { field_2468: { incRefCount: () => void } }).field_2468.incRefCount();
        }
        field_5330.field_2469 = (
            field_5330 as typeof field_5330 & {
                field_2465: {
                    method_2817: (arg0: {
                        // 858 obf: bootstrap._mhf
                        field_930: {
                            method_880: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_882: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                    | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2465.method_2817(field_5323);
        if (field_5330.field_2469 !== null) {
            (field_5330 as typeof field_5330 & { field_2469: { incRefCount: () => void } }).field_2469.incRefCount();
        }
        field_5330.field_2470 = (
            field_5330 as typeof field_5330 & {
                field_2465: {
                    method_2818: (arg0: {
                        // 858 obf: bootstrap._mhf
                        field_930: {
                            method_880: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_882: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                    | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2465.method_2818(field_5323);
        if (field_5330.field_2470 !== null) {
            (field_5330 as typeof field_5330 & { field_2470: { incRefCount: () => void } }).field_2470.incRefCount();
        }
        field_5330.field_2471 = (
            field_5330 as typeof field_5330 & {
                field_2465: {
                    method_2819: (arg0: {
                        // 858 obf: bootstrap._mhf
                        field_930: {
                            method_880: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_882: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                    | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2465.method_2819(field_5323);
        if (field_5330.field_2471 !== null) {
            (field_5330 as typeof field_5330 & { field_2471: { incRefCount: () => void } }).field_2471.incRefCount();
        }
        field_5330.field_2472 = (field_5330.field_2465 as HitmarkType).getDamageFont();
        if (field_5330.field_2472 === -1) {
            field_5330.field_2472 = HardCodedSprites.field_1435.field_1436.groupId;
        }
        field_5330.field_2473 = FontProvider.method_904(field_5330.field_2472);
        field_5330.field_2474 = null;
        field_5330.field_2475 = null;
        field_5330.field_2476 = null;
        field_5330.field_2477 = null;
        field_5330.field_2478 = null;
        if (field_5330.field_2466 !== null) {
            field_5330.field_2474 = (
                field_5330 as typeof field_5330 & {
                    field_2466: {
                        method_2816: (arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2466.method_2816(field_5323);
            if (field_5330.field_2474 !== null) {
                (field_5330 as typeof field_5330 & { field_2474: { incRefCount: () => void } }).field_2474.incRefCount();
            }
            field_5330.field_2475 = (
                field_5330 as typeof field_5330 & {
                    field_2466: {
                        method_2817: (arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2466.method_2817(field_5323);
            if (field_5330.field_2475 !== null) {
                (field_5330 as typeof field_5330 & { field_2475: { incRefCount: () => void } }).field_2475.incRefCount();
            }
            field_5330.field_2476 = (
                field_5330 as typeof field_5330 & {
                    field_2466: {
                        method_2818: (arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2466.method_2818(field_5323);
            if (field_5330.field_2476 !== null) {
                (field_5330 as typeof field_5330 & { field_2476: { incRefCount: () => void } }).field_2476.incRefCount();
            }
            field_5330.field_2477 = (
                field_5330 as typeof field_5330 & {
                    field_2466: {
                        method_2819: (arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2466.method_2819(field_5323);
            if (field_5330.field_2477 !== null) {
                (field_5330 as typeof field_5330 & { field_2477: { incRefCount: () => void } }).field_2477.incRefCount();
            }
            field_5330.field_2479 = (field_5330.field_2466 as HitmarkType).getDamageFont();
            if (field_5330.field_2479 === -1) {
                field_5330.field_2479 = HardCodedSprites.field_1435.field_1436.groupId;
            }
            field_5330.field_2478 = FontProvider.method_904(field_5330.field_2479);
        }
        field_5330.field_2480 = null;
        field_5330.field_2481 = 0;
        field_5330.field_2482 = null;
        field_5330.field_2483 = 0;
        if (field_5330.field_2473 !== null) {
            field_5330.field_2480 = (
                field_5330 as typeof field_5330 & { field_2465: { method_909: (arg0: unknown) => unknown } }
            ).field_2465.method_909((var3.getParam as () => unknown)());
            field_5330.field_2481 = (
                FontRenderer.method_896 as ((
                    arg0: string,
                    arg1: {
                        method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_896
            )(
                (field_5330 as typeof field_5330 & { field_2480: string }).field_2480,
                (
                    field_5330 as typeof field_5330 & {
                        field_2473: {
                            method_883: () => {
                                method_891: (arg0: unknown) => unknown;
                                method_892: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_2473
            );
        }
        if (field_5330.field_2478 != null) {
            field_5330.field_2482 = (
                field_5330 as typeof field_5330 & { field_2466: { method_909: (arg0: unknown) => unknown } }
            ).field_2466.method_909((var3.method_1820 as () => unknown)());
            field_5330.field_2483 = (
                FontRenderer.method_896 as ((
                    arg0: string,
                    arg1: {
                        method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_896
            )(
                (field_5330 as typeof field_5330 & { field_2482: string }).field_2482,
                (
                    field_5330 as typeof field_5330 & {
                        field_2478: {
                            method_883: () => {
                                method_891: (arg0: unknown) => unknown;
                                method_892: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_2478
            );
        }
        field_5330.field_2484 = 0;
        field_5330.field_2485 = 0;
        if (field_5330.field_2469 !== null) {
            field_5330.field_2484 = Math.ceil(
                field_5330.field_2481 / (field_5330 as typeof field_5330 & { field_2469: { getWidth: () => number } }).field_2469.getWidth()
            );
        }
        if (field_5330.field_2475 !== null) {
            field_5330.field_2485 = Math.ceil(
                field_5330.field_2483 / (field_5330 as typeof field_5330 & { field_2475: { getWidth: () => number } }).field_2475.getWidth()
            );
        }
        field_5330.width = 0;
        field_5330.field_2486 = field_5330.width;
        if (field_5330.field_2468 !== null) {
            field_5330.width += (field_5330 as typeof field_5330 & { field_2468: { getWidth: () => number } }).field_2468.getWidth();
        }
        field_5330.width += HitmarkConstants.field_1683;
        field_5330.field_2487 = field_5330.width;
        if (field_5330.field_2470 !== null) {
            field_5330.width += (field_5330 as typeof field_5330 & { field_2470: { getWidth: () => number } }).field_2470.getWidth();
        }
        field_5330.field_2488 = field_5330.width;
        field_5330.field_2489 = field_5330.width;
        field_5330.field_2489 += field_5330.field_2481 / 2;
        if (field_5330.field_2469 !== null) {
            field_5330.field_2490 =
                (field_5330 as typeof field_5330 & { field_2469: { getWidth: () => number } }).field_2469.getWidth() *
                field_5330.field_2484;
            field_5330.width += field_5330.field_2490;
        } else {
            field_5330.width += field_5330.field_2481;
        }
        field_5330.field_2491 = field_5330.width;
        if (field_5330.field_2471 !== null) {
            field_5330.width += (field_5330 as typeof field_5330 & { field_2471: { getWidth: () => number } }).field_2471.getWidth();
        }
        const var4 = (field_5330.field_2465 as HitmarkType).getGraphicOffsetX();
        field_5330.field_2487 += var4;
        field_5330.field_2488 += var4;
        field_5330.field_2491 += var4;
        field_5330.field_2492 = (field_5330.field_2465 as HitmarkType).getGraphicOffsetY();
        field_5330.field_2493 = 0;
        field_5330.field_2494 = 0;
        field_5330.field_2495 = 0;
        field_5330.field_2496 = 0;
        field_5330.field_2497 = 0;
        field_5330.field_2498 = 0;
        if (field_5330.field_2466 !== null) {
            field_5330.width += HitmarkConstants.field_1683;
            field_5330.field_2493 = field_5330.width;
            if (field_5330.field_2474 !== null) {
                field_5330.width += (field_5330 as typeof field_5330 & { field_2474: { getWidth: () => number } }).field_2474.getWidth();
            }
            field_5330.width += HitmarkConstants.field_1683;
            field_5330.field_2494 = field_5330.width;
            if (field_5330.field_2476 !== null) {
                field_5330.width += (field_5330 as typeof field_5330 & { field_2476: { getWidth: () => number } }).field_2476.getWidth();
            }
            field_5330.field_2495 = field_5330.width;
            field_5330.field_2498 = field_5330.width;
            field_5330.field_2498 += field_5330.field_2483 / 2;
            if (field_5330.field_2475 !== null) {
                field_5330.field_2490 =
                    (field_5330 as typeof field_5330 & { field_2475: { getWidth: () => number } }).field_2475.getWidth() *
                    field_5330.field_2485;
                field_5330.width += field_5330.field_2490;
            } else {
                field_5330.width += field_5330.field_2483;
            }
            field_5330.field_2496 = field_5330.width;
            if (field_5330.field_2477 !== null) {
                field_5330.width += (field_5330 as typeof field_5330 & { field_2477: { getWidth: () => number } }).field_2477.getWidth();
            }
            const var5 = (field_5330.field_2466 as HitmarkType).getGraphicOffsetX();
            field_5330.field_2494 += var5;
            field_5330.field_2495 += var5;
            field_5330.field_2496 += var5;
            field_5330.field_2497 = (field_5330.field_2466 as HitmarkType).getGraphicOffsetY();
        }
        field_5330.field_2499 = (var3.method_1818 as () => number)() - arg1;
        field_5330.field_2500 =
            (field_5330.field_2465 as HitmarkType).getScrollToOffsetX() -
            ((field_5330.field_2465 as HitmarkType).getScrollToOffsetX() * field_5330.field_2499) /
                (field_5330.field_2465 as HitmarkType).getStickTime$0();
        field_5330.field_2501 =
            (field_5330.field_2465 as HitmarkType).getScrollToOffsetY() +
            ((field_5330.field_2465 as HitmarkType).getScrollToOffsetY() * field_5330.field_2499) /
                (field_5330.field_2465 as HitmarkType).getStickTime$0();
        field_5330.field_2502 = field_5330.x - (field_5330.width >> 1) + field_5330.field_2500;
        field_5330.field_2503 = field_5330.y + HitmarkConstants.field_1684 + field_5330.field_2501;
        field_5330.field_2504 =
            field_5330.field_2503 + HitmarkConstants.field_1685 + (field_5330.field_2465 as HitmarkType).getDamageOffsetY();
        field_5330.field_2505 = 0;
        if (field_5330.field_2466 !== null) {
            field_5330.field_2505 =
                field_5330.field_2503 + HitmarkConstants.field_1685 + (field_5330.field_2466 as HitmarkType).getDamageOffsetY();
        }
        field_5330.alpha = 255;
        if ((field_5330.field_2465 as HitmarkType).getFadeOut() >= 0) {
            field_5330.alpha = (field_5330.field_2499 * 255) / (field_5330.duration - (field_5330.field_2465 as HitmarkType).getFadeOut());
            if (field_5330.alpha > 255) {
                field_5330.alpha = 255;
            }
            if (field_5330.alpha < 0) {
                field_5330.alpha = 0;
            }
        }
        field_5330.field_2506 = field_5330.alpha + 0xffffff00;
        let var6 = 0;
        if (field_5330.field_2468 !== null) {
            var6 = (field_5330 as typeof field_5330 & { field_2468: { getWidth: () => number } }).field_2468.getWidth();
            field_5323.field_930.method_882(
                field_5330.field_2502 + field_5330.field_2486,
                field_5330.field_2503,
                field_5330.field_2502 + field_5330.field_2486 + var6,
                field_5330.field_2503 +
                    (field_5330 as typeof field_5330 & { field_2468: { getHeight: () => number } }).field_2468.getHeight(),
                field_5330.field_2506,
                0,
                0,
                1,
                1,
                (
                    field_5330 as typeof field_5330 & {
                        field_2468:
                            | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                            | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                            | null;
                    }
                ).field_2468,
                false
            );
            (field_5330 as typeof field_5330 & { field_2468: { decRefCount: () => void } }).field_2468.decRefCount();
        }
        if (field_5330.field_2470 !== null) {
            field_5323.field_930.method_882(
                field_5330.field_2502 + field_5330.field_2487,
                var6 > 0
                    ? field_5330.field_2503 -
                          ((field_5330 as typeof field_5330 & { field_2470: { getHeight: () => number } }).field_2470.getHeight() / 2 -
                              var6 / 2)
                    : field_5330.field_2503,
                field_5330.field_2502 +
                    field_5330.field_2487 +
                    (field_5330 as typeof field_5330 & { field_2470: { getWidth: () => number } }).field_2470.getWidth() +
                    (field_5330 as typeof field_5330 & { backgroundOffsetX: number }).backgroundOffsetX,
                field_5330.field_2503 +
                    field_5330.field_2492 +
                    (field_5330 as typeof field_5330 & { field_2470: { getHeight: () => number } }).field_2470.getHeight(),
                field_5330.field_2506,
                0,
                0,
                1,
                1,
                (
                    field_5330 as typeof field_5330 & {
                        field_2470:
                            | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                            | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                            | null;
                    }
                ).field_2470,
                false
            );
            (field_5330 as typeof field_5330 & { field_2470: { decRefCount: () => void } }).field_2470.decRefCount();
        }
        if (field_5330.field_2469 !== null) {
            for (let var7 = 0; var7 < field_5330.field_2484; var7++) {
                field_5323.field_930.method_882(
                    field_5330.field_2502 +
                        field_5330.field_2488 +
                        var7 * (field_5330 as typeof field_5330 & { field_2469: { getWidth: () => number } }).field_2469.getWidth(),
                    var6 > 0
                        ? field_5330.field_2503 -
                              ((field_5330 as typeof field_5330 & { field_2469: { getHeight: () => number } }).field_2469.getHeight() / 2 -
                                  var6 / 2)
                        : field_5330.field_2503,
                    field_5330.field_2502 +
                        field_5330.field_2488 +
                        (var7 + 1) * (field_5330 as typeof field_5330 & { field_2469: { getWidth: () => number } }).field_2469.getWidth(),
                    field_5330.field_2503 +
                        field_5330.field_2492 +
                        (field_5330 as typeof field_5330 & { field_2469: { getHeight: () => number } }).field_2469.getHeight(),
                    field_5330.field_2506,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5330 as typeof field_5330 & {
                            field_2469:
                                | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                | null;
                        }
                    ).field_2469,
                    false
                );
            }
            (field_5330 as typeof field_5330 & { field_2469: { decRefCount: () => void } }).field_2469.decRefCount();
        }
        if (field_5330.field_2471 !== null) {
            field_5323.field_930.method_882(
                field_5330.field_2502 + field_5330.field_2491,
                var6 > 0
                    ? field_5330.field_2503 -
                          ((field_5330 as typeof field_5330 & { field_2471: { getHeight: () => number } }).field_2471.getHeight() / 2 -
                              var6 / 2)
                    : field_5330.field_2503,
                field_5330.field_2502 +
                    field_5330.field_2491 +
                    (field_5330 as typeof field_5330 & { field_2471: { getWidth: () => number } }).field_2471.getWidth(),
                field_5330.field_2503 +
                    field_5330.field_2492 +
                    (field_5330 as typeof field_5330 & { field_2471: { getHeight: () => number } }).field_2471.getHeight(),
                field_5330.field_2506,
                0,
                0,
                1,
                1,
                (
                    field_5330 as typeof field_5330 & {
                        field_2471:
                            | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                            | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                            | null;
                    }
                ).field_2471,
                false
            );
            (field_5330 as typeof field_5330 & { field_2471: { decRefCount: () => void } }).field_2471.decRefCount();
        }
        if (field_5330.field_2473 !== null) {
            let var8 = 0;
            if (field_5330.field_2468 !== null) {
                var8 = field_5330.field_2503 - field_5330.field_2504;
            }
            (
                FontRenderer.method_893 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_883: () => { method_884: () => unknown };
                        method_885: () => unknown;
                        method_886: (arg0: number) => unknown;
                        method_887: (
                            arg0: number,
                            arg1: number
                        ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                        method_888: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_893
            )(
                (field_5330 as typeof field_5330 & { field_2480: string }).field_2480,
                field_5330.field_2502 + field_5330.field_2489,
                field_5330.field_2504 + var8,
                (
                    field_5330 as typeof field_5330 & {
                        field_2473: {
                            method_883: () => { method_884: () => unknown };
                            method_885: () => unknown;
                            method_886: (arg0: number) => unknown;
                            method_887: (
                                arg0: number,
                                arg1: number
                            ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                            method_888: (arg0: number) => { left: number; top: number };
                        };
                    }
                ).field_2473,
                0,
                TextAlignment.field_920,
                ((field_5330.field_2465 as HitmarkType).getRGB() << 8) | field_5330.alpha
            );
        }
        if (field_5330.field_2466 !== null) {
            let var9 = 0;
            if (field_5330.field_2474 !== null) {
                var9 = (field_5330 as typeof field_5330 & { field_2474: { getWidth: () => number } }).field_2474.getWidth();
                field_5323.field_930.method_882(
                    field_5330.field_2502 + field_5330.field_2493,
                    field_5330.field_2503,
                    field_5330.field_2502 + field_5330.field_2493 + var9,
                    field_5330.field_2503 +
                        (field_5330 as typeof field_5330 & { field_2474: { getHeight: () => number } }).field_2474.getHeight(),
                    field_5330.field_2506,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5330 as typeof field_5330 & {
                            field_2474:
                                | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                | null;
                        }
                    ).field_2474,
                    false
                );
                (field_5330 as typeof field_5330 & { field_2474: { decRefCount: () => void } }).field_2474.decRefCount();
            }
            if (field_5330.field_2476 !== null) {
                field_5323.field_930.method_882(
                    field_5330.field_2502 + field_5330.field_2494,
                    var9 > 0
                        ? field_5330.field_2503 -
                              ((field_5330 as typeof field_5330 & { field_2476: { getHeight: () => number } }).field_2476.getHeight() / 2 -
                                  (field_5330 as typeof field_5330 & { field_2474: { getHeight: () => number } }).field_2474.getHeight() /
                                      2)
                        : field_5330.field_2503,
                    field_5330.field_2502 + field_5330.field_2494 + var9,
                    field_5330.field_2503 +
                        field_5330.field_2497 +
                        (field_5330 as typeof field_5330 & { field_2476: { getHeight: () => number } }).field_2476.getHeight(),
                    field_5330.field_2506,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5330 as typeof field_5330 & {
                            field_2476:
                                | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                | null;
                        }
                    ).field_2476,
                    false
                );
                (field_5330 as typeof field_5330 & { field_2476: { decRefCount: () => void } }).field_2476.decRefCount();
            }
            if (field_5330.field_2475 !== null) {
                for (let var10 = 0; var10 < field_5330.field_2485; var10++) {
                    field_5323.field_930.method_882(
                        field_5330.field_2502 +
                            field_5330.field_2495 +
                            var10 * (field_5330 as typeof field_5330 & { field_2475: { getWidth: () => number } }).field_2475.getWidth(),
                        var9 > 0
                            ? field_5330.field_2503 -
                                  ((field_5330 as typeof field_5330 & { field_2475: { getHeight: () => number } }).field_2475.getHeight() /
                                      2 -
                                      var9 / 2)
                            : field_5330.field_2503,
                        field_5330.field_2502 +
                            field_5330.field_2495 +
                            (var10 + 1) *
                                (field_5330 as typeof field_5330 & { field_2475: { getWidth: () => number } }).field_2475.getWidth(),
                        field_5330.field_2503 +
                            field_5330.field_2497 +
                            (field_5330 as typeof field_5330 & { field_2475: { getHeight: () => number } }).field_2475.getHeight(),
                        field_5330.field_2506,
                        0,
                        0,
                        1,
                        1,
                        (
                            field_5330 as typeof field_5330 & {
                                field_2475:
                                    | {
                                          incRefCount: () => void;
                                          getWidth: () => number;
                                          getHeight: () => number;
                                          decRefCount: () => void;
                                      }
                                    | {
                                          incRefCount: () => void;
                                          getHeight: () => number;
                                          getWidth: () => number;
                                          decRefCount: () => void;
                                      }
                                    | null;
                            }
                        ).field_2475,
                        false
                    );
                }
                (field_5330 as typeof field_5330 & { field_2475: { decRefCount: () => void } }).field_2475.decRefCount();
            }
            if (field_5330.field_2477 !== null) {
                field_5323.field_930.method_882(
                    field_5330.field_2502 + field_5330.field_2496,
                    var9 > 0
                        ? field_5330.field_2503 -
                              ((field_5330 as typeof field_5330 & { field_2477: { getHeight: () => number } }).field_2477.getHeight() / 2 -
                                  var9 / 2)
                        : field_5330.field_2503,
                    field_5330.field_2502 +
                        field_5330.field_2496 +
                        (field_5330 as typeof field_5330 & { field_2477: { getWidth: () => number } }).field_2477.getWidth(),
                    field_5330.field_2503 +
                        field_5330.field_2497 +
                        (field_5330 as typeof field_5330 & { field_2477: { getHeight: () => number } }).field_2477.getHeight(),
                    field_5330.field_2506,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5330 as typeof field_5330 & {
                            field_2477:
                                | { incRefCount: () => void; getWidth: () => number; getHeight: () => number; decRefCount: () => void }
                                | { incRefCount: () => void; getHeight: () => number; getWidth: () => number; decRefCount: () => void }
                                | null;
                        }
                    ).field_2477,
                    false
                );
                (field_5330 as typeof field_5330 & { field_2477: { decRefCount: () => void } }).field_2477.decRefCount();
            }
            if (field_5330.field_2478 !== null) {
                let var11 = 0;
                if (field_5330.field_2474 !== null) {
                    var11 = field_5330.field_2503 - field_5330.field_2505;
                }
                (
                    FontRenderer.method_893 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: {
                            method_883: () => { method_884: () => unknown };
                            method_885: () => unknown;
                            method_886: (arg0: number) => unknown;
                            method_887: (
                                arg0: number,
                                arg1: number
                            ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                            method_888: (arg0: number) => { left: number; top: number };
                        },
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_893
                )(
                    (field_5330 as typeof field_5330 & { field_2482: string }).field_2482,
                    field_5330.field_2502 + field_5330.field_2498,
                    field_5330.field_2505 - var11,
                    (
                        field_5330 as typeof field_5330 & {
                            field_2478: {
                                method_883: () => { method_884: () => unknown };
                                method_885: () => unknown;
                                method_886: (arg0: number) => unknown;
                                method_887: (
                                    arg0: number,
                                    arg1: number
                                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                                method_888: (arg0: number) => { left: number; top: number };
                            };
                        }
                    ).field_2478,
                    0,
                    TextAlignment.field_920,
                    ((field_5330.field_2466 as HitmarkType).getRGB() << 8) | field_5330.alpha
                );
            }
        }
    }
};

// 858 obf: bootstrap.blw.g
const method_4220 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_1878().method_1831()) {
        return true;
    }
    const var2 = arg0.method_1878().method_1830();
    if (!var2[0]) {
        return true;
    }
    if (!method_4216(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { getFirst: () => unknown }[])[var3].getFirst();
        const var5 = (var4 as { method_33: () => HeadbarType }).method_33();
        let var6 = -1;
        let var7 = -1;
        const selector = arg0.isPlayerGroupMember();
        if (selector === PlayerGroupMembershipStatus.YES) {
            var6 = var5.getPlayerGroupMemberEmptyGraphicID();
            var7 = var5.getPlayerGroupMemberFullGraphicID();
        } else if (selector === PlayerGroupMembershipStatus.TEAM) {
            var6 = var5.getPlayerGroupTeamMemberEmptyGraphicID();
            var7 = var5.getPlayerGroupTeamMemberFullGraphicID();
        } else if (selector === PlayerGroupMembershipStatus.NO) {
            var6 = var5.getEmptyGraphicID();
            var7 = var5.getFullGraphicID();
        }
        let var8: {
            // 858 obf: bootstrap._kfu
            incRefCount: () => void;

            // 858 obf: bootstrap._eig
            getHeight: () => number;

            // 858 obf: bootstrap._eie
            getWidth: () => number;

            // 858 obf: bootstrap._kfv
            decRefCount: () => void;
        } | null = null;
        let var9: {
            // 858 obf: bootstrap._kfu
            incRefCount: () => void;

            // 858 obf: bootstrap._eig
            getHeight: () => number;

            // 858 obf: bootstrap._eie
            getWidth: () => number;

            // 858 obf: bootstrap._kfv
            decRefCount: () => void;
        } | null = null;
        if (var6 !== -1) {
            var8 = (
                var5 as {
                    getSprite: (
                        arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 858 obf: bootstrap._kfu
                        incRefCount: () => void;

                        // 858 obf: bootstrap._eig
                        getHeight: () => number;

                        // 858 obf: bootstrap._eie
                        getWidth: () => number;

                        // 858 obf: bootstrap._kfv
                        decRefCount: () => void;
                    } | null;
                }
            ).getSprite(field_5323, var6);
            if (var8 !== null && var8 !== undefined) {
                var8.incRefCount();
            }
        }
        if (var7 !== -1) {
            var9 = (
                var5 as {
                    getSprite: (
                        arg0: {
                            // 858 obf: bootstrap._mhf
                            field_930: {
                                method_880: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10: boolean
                                ) => void;
                                method_882: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number,
                                    arg3: number,
                                    arg4: number,
                                    arg5: number,
                                    arg6: number,
                                    arg7: number,
                                    arg8: number,
                                    arg9:
                                        | {
                                              incRefCount: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              decRefCount: () => void;
                                          }
                                        | {
                                              incRefCount: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              decRefCount: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 858 obf: bootstrap._kfu
                        incRefCount: () => void;

                        // 858 obf: bootstrap._eig
                        getHeight: () => number;

                        // 858 obf: bootstrap._eie
                        getWidth: () => number;

                        // 858 obf: bootstrap._kfv
                        decRefCount: () => void;
                    } | null;
                }
            ).getSprite(field_5323, var7);
            if (var9 !== null && var9 !== undefined) {
                var9.incRefCount();
            }
        }
        if (var8 === null || var9 === null) {
            continue;
        }
        let var10 = 255;
        let var11 = 0xffffffff;
        const var12 = arg1 - (var4 as { method_1815: () => number }).method_1815();

        const var13 = (var9.getWidth() * (var4 as { method_1817: () => number }).method_1817()) / 255;
        if ((var4 as { getStickTime$0: () => number }).getStickTime$0() > var12) {
            const var14 = var5.getStepSize() === 0 ? 0 : Math.floor(var12 / var5.getStepSize()) * var5.getStepSize();
            const var15 = (var9.getWidth() * (var4 as { method_1816: () => number }).method_1816()) / 255;
            var1 = var15 + ((var13 - var15) * var14) / (var4 as { getStickTime$0: () => number }).getStickTime$0();
        } else {
            var1 = var13;
            const var16 = (var4 as { getStickTime$0: () => number }).getStickTime$0() + var5.getStickTime$1() - var12;
            if (var5.getFadeOut() >= 0) {
                var10 = (var16 * 256) / (var5.getStickTime$1() - var5.getFadeOut());
                if (var10 > 255) {
                    var10 = 255;
                }
                if (var10 < 0) {
                    var10 = 0;
                }
                var11 = var10 + 0xffffff00;
            }
        }
        if ((var4 as { method_1817: () => number }).method_1817() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var17 = var8.getHeight();
        const var18 = field_5325.x - var8.getWidth() / 2;
        field_5325.y -= var17;
        field_5323.field_930.method_882(
            var18,
            field_5325.y,
            var18 + var8.getWidth(),
            field_5325.y + var8.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var8,
            false
        );
        var8.decRefCount();
        field_5323.field_930.method_882(var18, field_5325.y, var18 + var1, field_5325.y + var9.getHeight(), var11, 0, 0, 1, 1, var9, false);
        var9.decRefCount();
        field_5325.y -= HeadbarConstants.field_2225;
    }
    return true;
};

// 858 obf: bootstrap.blw.s
const method_4221 = (
    arg0: {
        method_1880: () => {
            method_909: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_883: () => unknown }, arg4: number) => void;
        };
        getPosition: (arg0: Float32Array) => void;
        getOverlayHeight: () => number;
        getWorld: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_4216(arg0)) {
        return false;
    }
    const var1 = arg0.method_1880();
    if (field_5331 !== undefined) {
        field_5325.y -= field_5331 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = HardCodedSprites.field_1435.field_1438.groupId;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_5320.field_1582.method_904(var2);
    if (var3 === null) {
        return true;
    }
    field_5333.x = field_5325.x;
    field_5333.y = field_5325.y + 4;
    field_5333.width =
        (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_896)(
            var1.method_909(),
            var3,
            null
        ) / 2;
    (field_5333.rect as { method_1605: (arg0: { getMaxPoint: () => unknown[] }) => unknown; getMaxPoint: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_5333.x - field_5333.width,
            field_5333.y -
                (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }).method_890()
        ],
        maxPoint: [
            field_5333.x + field_5333.width,
            field_5333.y +
                (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_884: () => number }).method_884()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_5332.length; var5++) {
            if (field_5333.rect.method_1605(field_5332[var5])) {
                field_5333.y =
                    field_5332[var5].getMaxPoint()[1] +
                    (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }).method_890() +
                    2;
                (field_5333.rect as
                    { method_1605: (arg0: { getMaxPoint: () => unknown[] }) => unknown; getMaxPoint: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_5333.x - field_5333.width,
                        field_5333.y -
                            (
                                var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }
                            ).method_890()
                    ],
                    maxPoint: [
                        field_5333.x + field_5333.width,
                        field_5333.y +
                            (
                                var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_884: () => number }
                            ).method_884()
                    ]
                });
                if (field_5333.y > field_5328.y + field_5328.h) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_5332[field_5332.length] = field_5333.rect;
    var1.mainDraw(
        field_5333.x,
        field_5333.y -
            (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }).method_890(),
        field_5333.width,
        var3,
        arg1
    );
    return true;
};

// 858 obf: bootstrap.blw.G
method_4212 = (arg0) => {
    field_5324 = false;
    if (!method_4216(arg0)) {
        return;
    }
    const var1 = arg0.method_2754();
    if (var1 === undefined || !var1.method_2747()) {
        return;
    }
    arg0.method_1900(field_5329);
    const var2 = field_5329.pack();
    if (field_5334[var2] === undefined) {
        field_5334[var2] = 1;
    } else {
        field_5334[var2]++;
    }
    const var3 =
        1 +
        field_5325.x +
        var1.field_2282 * Math.floor((field_5334[var2] - 1) / 4) +
        (var1.field_2283 * Math.floor((field_5334[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_5325.y + var1.field_2282 * ((field_5334[var2] - 1) % 4) + (var1.field_2283 * Math.floor((field_5334[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_5337[field_5336++] as
        | {
              field_2464: number;
              icon: {
                  getPosition: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_2282: number;
                  method_2748: () => { method_409: () => { method_321: unknown; method_315: unknown } } | { method_394: () => unknown };
              };
              isHidden: unknown;
          }
        | {
              icon: {
                  method_2747: () => unknown;
                  field_2282: number;
                  field_2283: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_2749: () => unknown;
                  getPosition: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_2748: () => { method_409: () => unknown } | { method_394: () => unknown };
              };
              field_2464: number;
              isHidden: unknown;
          }) = {
        icon: var1,
        field_2464: var2,
        isHidden: arg0.method_1886()
    };
    if (var1.method_2749()) {
        field_5320.miniMenu.method_2664(arg0);
    }
};

// 858 obf: bootstrap.blw.k
method_4213 = (): void => {
    for (let var1 = 0; var1 < field_5336; var1++) {
        const var2 = field_5337[var1].field_2464;
        const var3 = field_5337[var1].icon;
        if (field_5334[var2] === undefined || field_5334[var2] <= 1) {
            continue;
        }
        if (!field_5337[var1].isHidden) {
            field_5323.field_930.method_979(
                (var3.getPosition() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.getPosition() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_2282 + 2,
                var3.field_2282 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_2748() as ({ method_409: () => { method_321: unknown; method_315: unknown } } | { method_394: () => unknown }) & {
                method_409: () => SpriteAtlasManager;
            }
        ).method_409();
        const var5 = (var4 as { method_321: (arg0: unknown) => unknown }).method_321(
            (
                var3.method_2748() as (
                    { method_409: () => { method_321: unknown; method_315: unknown } } | { method_394: () => unknown }
                ) & { method_394: () => unknown }
            ).method_394()
        );
        field_5323.field_930.method_880(
            (var3.getPosition() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.getPosition() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_2282,
            var3.field_2282,
            0xffffffff,
            (var5 as { field_314: unknown }).field_314,
            (var5 as { field_315: unknown }).field_315,
            (var5 as { field_316: unknown }).field_316,
            (var5 as { field_317: unknown }).field_317,
            (var4 as { method_315: () => unknown }).method_315(),
            false
        );
    }
};
