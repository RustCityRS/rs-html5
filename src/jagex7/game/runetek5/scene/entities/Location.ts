import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';

import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../../math/primitives/AABB';
import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { AnimatedModel } from '../../animation/AnimatedModel';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildSingleLocationMain } from '../../assetbuilder/jobs/buildsinglelocation/BuildSingleLocationMain';
import { SoundShape } from '../../audio/SoundShape';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
import { AnimationDetailOption } from '../../clientoptions/options/AnimationDetailOption';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { LocShape } from '../../config/loctype/LocShape';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// Candidate method: _ih = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.cy.e
const field_6196 = {};
// 831 obf: bootstrap.cy.d
const field_6197 = 0;
// 831 obf: bootstrap.cy.b
const field_6198 = 1;
// 831 obf: bootstrap.cy.g
const field_6199 = 2;
// 831 obf: bootstrap.cy.c
const field_6200 = CoordFine();
// 831 obf: bootstrap.cy
export class Location {
    // 831 obf: bootstrap.cy._bak
    field_2378: number;
    // 831 obf: bootstrap.cy._fts
    field_3540: {
        method_3099: () => unknown;
        method_3100: () => unknown;
        method_2472: () => unknown;
        method_2470: (arg0: number) => number;
        method_2471: (arg0: number) => number;
        method_3101: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
        method_3102: (arg0: number, arg1: boolean) => unknown;
    } | null;
    // 831 obf: bootstrap.cy._dwg
    field_2934:
        | {
              method_2639: () => unknown;
              getName: () => unknown;
              method_1096: () => number;
              field_3541: unknown;
              getOffset: () => number[];
              method_2477: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_2612: () => unknown;
              method_3103: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_3084: () => number;
              method_3104: (
                  arg0: {
                      method_3099: () => unknown;
                      method_3100: () => unknown;
                      method_2472: () => unknown;
                      method_2470: (arg0: number) => number;
                      method_2471: (arg0: number) => number;
                      method_3101: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_3102: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_3105: (
                  arg0: {
                      method_3099: () => unknown;
                      method_3100: () => unknown;
                      method_2472: () => unknown;
                      method_2470: (arg0: number) => number;
                      method_2471: (arg0: number) => number;
                      method_3101: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_3102: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              field_3542: unknown;
              method_2484: (arg0: number) => unknown;
              method_2472: () => unknown;
              method_3106: () => unknown;
              method_3102: (arg0: number, arg1: boolean) => unknown;
              method_3107: (arg0: number) => number;
              method_2470: (arg0: number) => unknown;
              method_2471: (arg0: number) => unknown;
              method_3108: () => number;
              method_3109: () => number;
              method_2652: () => number;
              method_2650: () => number;
              method_2651: () => number;
              method_3110: () => unknown;
              method_3111: () => unknown;
              method_3112: () => unknown;
              method_3113: () => unknown;
              method_3114: () => number[];
              method_3115: () => number;
              method_3116: () => unknown;
              method_3117: () => unknown;
              method_3118: () => unknown;
              method_3119: () => unknown;
              method_3120: () => number;
              method_3121: () => number;
          }
        | null
        | undefined;
    // 831 obf: bootstrap.cy._dwl
    field_3543: boolean;
    // 831 obf: bootstrap.cy._fve
    field_2160: unknown;
    // 831 obf: bootstrap.cy._dwi
    field_2381: number;
    // 831 obf: bootstrap.cy._dwj
    angle: number;
    // 831 obf: bootstrap.cy._fvg
    field_3544: boolean;
    // 831 obf: bootstrap.cy._fvy
    field_3545!: boolean;
    // 831 obf: bootstrap.cy._ftt
    field_2383: unknown;
    // 831 obf: bootstrap.cy._dwe
    field_3465: CoordGrid;
    // 831 obf: bootstrap.cy._fvk
    field_3467: number;
    // 831 obf: bootstrap.cy._fvi
    field_3466: number;
    // 831 obf: bootstrap.cy._ftu
    centreHeight: number;
    // 831 obf: bootstrap.cy._ftw
    field_3546: number;
    // 831 obf: bootstrap.cy._fty
    field_3547: boolean;
    // 831 obf: bootstrap.cy._dwo
    hidden: boolean;
    // 831 obf: bootstrap.cy._dwq
    field_3548: boolean;
    // 831 obf: bootstrap.cy._ftz
    field_3549: number | undefined;
    // 831 obf: bootstrap.cy._fua
    field_3550: undefined;
    // 831 obf: bootstrap.cy._fuc
    field_3551: number;
    // 831 obf: bootstrap.cy._fue
    field_3552: unknown;
    // 831 obf: bootstrap.cy._bro
    field_1433: Float32Array;
    // 831 obf: bootstrap.cy._cal
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 831 obf: bootstrap.cy._fug
    field_2276: Float32Array | undefined;
    // 831 obf: bootstrap.cy._fui
    field_2277: Float32Array | undefined;
    // 831 obf: bootstrap.cy._cam
    field_3057: number;
    // 831 obf: bootstrap.cy._brp
    field_1353: Float32Array | undefined;
    // 831 obf: bootstrap.cy._of
    sourceModel: unknown;
    // 831 obf: bootstrap.cy._oe
    renderModel: ModelRT7 | null | undefined;
    // 831 obf: bootstrap.cy._fuk
    field_3553: BuildSingleLocationMain | undefined;
    // 831 obf: bootstrap.cy._fvv
    field_3554: { renderModel: { method_418: () => void; method_417: () => void }; sourceModel: unknown } | undefined;
    // 831 obf: bootstrap.cy._fum
    field_3555: boolean;
    // 831 obf: bootstrap.cy._fun
    field_2292: boolean;
    // 831 obf: bootstrap.cy._fup
    field_3556: number;
    // 831 obf: bootstrap.cy._fuq
    field_2285: AnimatedModel | undefined;
    // 831 obf: bootstrap.cy._fus
    field_1354: unknown;
    // 831 obf: bootstrap.cy._fuu
    animationSeq: unknown;
    // 831 obf: bootstrap.cy._fuw
    field_3557: number;
    // 831 obf: bootstrap.cy._fux
    lightSources: PointLightList | undefined;
    // 831 obf: bootstrap.cy._fuz
    field_3558: boolean;
    // 831 obf: bootstrap.cy._fvb
    field_3559: number;
    // 831 obf: bootstrap.cy._fwa
    field_3560: number | undefined;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.cy.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean,
        arg9: number,
        arg10: number,
        arg11: number,
        arg12: number,
        arg13?: unknown,
        arg14?: unknown,
        arg15?: number,
        arg16?: boolean,
        arg17?: ModelRT7 | null | undefined,
        arg18?: unknown,
        arg19?: unknown
    ) {
        this.field_2378 = -1;
        this.field_3540 = null;
        this.field_2934 = null;

        this.field_2383 = undefined;

        this.centreHeight = -1;
        this.field_3546 = -1;
        this.field_3547 = false;
        this.hidden = false;
        this.field_3548 = false;
        this.field_3549 = undefined;
        this.field_3550 = undefined;
        this.field_3551 = -1;
        this.field_3552 = undefined;
        this.field_1433 = mat3_.create();
        this.patchData = undefined;
        this.field_2276 = undefined;
        this.field_2277 = undefined;
        this.field_3057 = 0;
        this.field_1353 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_3553 = undefined;

        this.field_3555 = false;
        this.field_2292 = false;
        this.field_3556 = -1;
        this.field_2285 = undefined;
        this.field_1354 = undefined;
        this.animationSeq = undefined;
        this.field_3557 = 0;
        this.lightSources = undefined;
        this.field_3558 = false;
        this.field_3559 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2080, arg3);
            this.field_2378 = this.field_3551 = arg4;
            this.field_3543 = arg8;
            this.field_2160 = arg13;
            this.field_2381 = arg5;
            this.angle = arg6;
            this.field_3544 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_3465 = new CoordGrid(arg3, arg9, arg10);
            this.field_3466 = arg11;
            this.field_3467 = arg12;
            if (arg15 !== undefined) {
                this.field_3546 = arg15;
            }
            if (arg5 === LocShape.field_2397 && arg16 !== undefined) {
                this.field_3547 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_446();
            this.renderModel!.method_417();
            if (this.field_2934 !== null && (this.field_2934 as { method_2639: () => unknown }).method_2639() !== null) {
                this.method_1649(AABB((this.field_2934 as { method_2639: () => Float32Array<ArrayBufferLike> }).method_2639()));
            } else {
                this.method_1649(AABB(this.renderModel!.method_1024() as Float32Array<ArrayBufferLike>));
            }
            this.field_3057 = Date.now();
            this.field_1353[3] = -1;
            this.field_3549 = field_6197;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2080, arg3);
            this.field_2378 = this.field_3551 = arg4;
            this.field_3543 = arg8;
            this.field_2160 = arg13;
            this.field_2381 = arg5;
            this.angle = arg6;
            this.field_3544 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_3465 = new CoordGrid(arg3, arg9, arg10);
            this.field_3466 = arg11;
            this.field_3467 = arg12;
            if (arg18 !== undefined) {
                this.field_3552 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_2383 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_3546 = arg15;
            }
            if (arg5 === LocShape.field_2397 && arg16 !== undefined) {
                this.field_3547 = arg16;
            }
            this.field_3549 = field_6198;
        } else {
            throw new Error('187 ');
        }
    }

    // 831 obf: bootstrap.cy._bgb
    getID(): number {
        return this.field_2378;
    }

    // 831 obf: bootstrap.cy._dws
    method_3086(): unknown {
        return this.field_2934;
    }

    // 831 obf: bootstrap.cy._dwt
    method_2873(): unknown {
        return this.field_3540;
    }

    // 831 obf: bootstrap.cy._fvm
    method_1946(): number {
        return this.angle;
    }

    // 831 obf: bootstrap.cy.getName
    getName(): unknown {
        return this.field_2934!.getName();
    }

    // 831 obf: bootstrap.cy._fvn
    method_1947(): number {
        return this.field_2381;
    }

    // 831 obf: bootstrap.cy._dwv
    method_3087(): CoordGrid {
        return this.field_3465;
    }

    // 831 obf: bootstrap.cy._dxc
    method_3088(): boolean {
        return true;
    }

    // 831 obf: bootstrap.cy._cak
    method_2252(): boolean {
        return this.hidden;
    }

    // 831 obf: bootstrap.cy._dxd
    method_3089(): boolean {
        return this.field_3548;
    }

    // 831 obf: bootstrap.cy._fvo
    method_3090(arg0: number): void {
        this.field_3556 = arg0;
    }

    // 831 obf: bootstrap.cy._fvp
    method_3091(): number {
        return this.field_3556;
    }

    // 831 obf: bootstrap.cy._fvr
    method_3092(): boolean {
        if (this.renderModel === null || this.field_3552 !== undefined) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.cy.hide
    hide(): void {
        this.hidden = true;
        if (this.field_3560 !== field_6197) {
            this.method_3098(field_6199);
        }
    }

    // 831 obf: bootstrap.cy._dwx
    method_3093(): void {
        this.hidden = false;
        if (this.field_3560 !== field_6197) {
            this.method_3098(field_6198);
        }
    }

    // 831 obf: bootstrap.cy._dwz
    method_3094(): void {
        this.field_3548 = true;
        if (this.field_3560 !== field_6197) {
            this.method_3098(field_6199);
        }
    }

    // 831 obf: bootstrap.cy._dxa
    method_3095(): void {
        this.field_3548 = false;
        if (this.field_3560 !== field_6197) {
            this.method_3098(field_6198);
        }
    }

    // 831 obf: bootstrap.cy._fvt
    method_3096(): void {
        this.field_3553 = undefined;
        this.field_3554!.renderModel.method_418();
        this.field_3554 = undefined;
    }

    // 831 obf: bootstrap.cy._fvw
    method_1529(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_3557 = arg1;
        this.method_1648(1);
    }

    // 831 obf: bootstrap.cy._fvx
    method_3097(): boolean {
        if (this.field_2934!.method_1096() !== -1 && (!this.field_2934!.field_3541 || (this.world as ({ method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean }; method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2743: () => { field_1878: { getValue: () => number } } }).method_2743().field_1878.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_1027() !== undefined) {
            return true;
        }
        if (this.field_2285 !== undefined && this.field_2285.method_1209()) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.cy._ih
    method_1507(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1507(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3540 === null) {
            this.field_3540 = arg2.method_1483(Js5ConfigGroup_.field_1272.field_1267, this.field_2378) as {
                method_3099: () => unknown;
                method_3100: () => unknown;
                method_2472: () => unknown;
                method_2470: (arg0: number) => number;
                method_2471: (arg0: number) => number;
                method_3101: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
                method_3102: (arg0: number, arg1: boolean) => unknown;
            } | null;
            if (this.field_3540 === null) {
                return;
            }
            if (this.field_3540.method_3099()) {
                this.field_2934 = this.field_3540.method_3100() as typeof this.field_2934;
                if (this.field_2934 === null) {
                    this.field_3540 = null;
                    return;
                }
            } else {
                (this.field_2934 as
                    | typeof this.field_2934
                    | {
                          method_3099: () => unknown;
                          method_3100: () => unknown;
                          method_2472: () => unknown;
                          method_2470: (arg0: number) => number;
                          method_2471: (arg0: number) => number;
                          method_3101: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                          method_3102: (arg0: number, arg1: boolean) => unknown;
                      }) = this.field_3540;
            }
            if (this.field_3540.method_2472() || this.field_3540.method_3099()) {
                this.method_1652(new Capsule({ empty: true }));
            }
            if (!this.field_3540.method_2472()) {
                this.method_1650(true);
            }
        }
        if (this.field_2934 === undefined) {
            this.method_1644(this.method_1645());
            return;
        }
        const var1 = this.field_3465.x * MapConstants.field_912;
        const var2 = this.field_3465.field_1989 * MapConstants.field_912;
        const var3 = this.field_3540.method_2470(this.angle) * MapConstants.field_912;
        const var4 = this.field_3540.method_2471(this.angle) * MapConstants.field_912;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_3540.method_3101(
                this.field_3540,
                (this.method_1641() as { method_1681: () => unknown }).method_1681(),
                this.method_1665(var1, var2),
                this.field_3465.x,
                this.field_3465.field_1989,
                this.angle,
                !this.field_3543
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1290();
                const var6 = this.field_2934!.getOffset();
                (
                    LocShape.method_1958 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_6196
                    ) => ReturnType<typeof LocShape.method_1958>) &
                        typeof LocShape.method_1958
                )(this.field_2381, this.angle, this.field_3546, this.field_3547, field_6196);
                const var7 =
                    this.field_3466 * MapConstants.field_912 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_6196 as typeof field_6196 & { field_2386: number }).field_2386;
                const var8 =
                    this.field_3467 * MapConstants.field_912 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_6196 as typeof field_6196 & { field_2387: number }).field_2387;
                (var5 as { method_1892: (arg0: unknown) => void }).method_1892(
                    (field_6196 as typeof field_6196 & { field_2385: unknown }).field_2385
                );
                (var5 as { method_1890: (arg0: number, arg1: number, arg2: number) => void }).method_1890(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_2160 === undefined) {
            this.field_2160 = this.field_2934!.method_2477(
                (this.method_1641() as { method_1679: () => unknown }).method_1679(),
                this.method_1637(),
                this.field_3465.x,
                this.field_3465.field_1989,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1641();
            field_6200.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_6200.field_1920[0] = var10;
            field_6200.field_1920[1] = this.centreHeight;
            field_6200.field_1920[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_931);
            const var13 = (this.method_1641() as { method_1828: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1828(
                field_6200,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_3555) {
            if (this.field_2934!.method_2612() !== null) {
                if (this.field_3553 === undefined) {
                    this.field_3554 = (
                        this.field_2934!.method_3103 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_418: () => void; method_417: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_1958, this.field_2381, this.angle, this.field_3544, this.field_2383, true) as
                        { renderModel: { method_418: () => void; method_417: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_3554 === null) {
                        return;
                    }
                    if (this.field_3554 !== undefined) {
                        this.field_3554.renderModel.method_417();
                        this.sourceModel = this.field_3554.sourceModel;
                        const var14 = this.field_2934!.method_3084();
                        if (var14 === HillChange.field_881 || var14 === HillChange.field_882 || var14 === HillChange.field_883) {
                            this.field_3545 = this.field_2934!.method_3104(
                                this.field_3540,
                                this.centreHeight,
                                (this.method_1641() as { method_1681: () => unknown }).method_1681(),
                                this.method_1665(var1, var2),
                                this.field_3465.x,
                                this.field_3465.field_1989,
                                this.angle,
                                !this.field_3543
                            );
                        } else {
                            this.field_3545 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_3545 === false && var14 !== HillChange.field_880) {
                            var15 = this.field_2934!.method_3105(
                                this.field_3540,
                                (this.method_1641() as { method_1681: () => unknown }).method_1681(),
                                this.method_1665(var1, var2),
                                this.field_3465.x,
                                this.field_3465.field_1989,
                                this.angle,
                                !this.field_3543
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_3553 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: { method_418: () => void; method_417: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_1958,
                            this.field_2934,
                            this.field_3540,
                            this.field_3554.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1968(this.field_3553)) {
                            this.method_3096();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_3553 !== undefined) {
                    const var16 = this.field_3553.method_1202();
                    if (!(var16 as { field_2441: unknown }).field_2441) {
                        return;
                    } else if (!(var16 as { field_2445: unknown }).field_2445) {
                        this.method_3096();
                        return;
                    }

                    const var17 = this.field_3553.method_1995();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_2276 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_3555 && this.renderModel !== null) {
                        this.method_420();
                    }
                    this.field_3555 = false;
                    this.renderModel = new (
                        ModelRT7 as (new (
                            arg0_2: undefined,
                            arg1: undefined,
                            arg2: typeof arg0,
                            arg3: undefined,
                            arg4: undefined,
                            arg5: undefined,
                            arg6: unknown
                        ) => ModelRT7) &
                            typeof ModelRT7
                    )(undefined, undefined, arg0, undefined, undefined, undefined, (var17 as { renderModel: unknown }).renderModel);
                    this.renderModel.method_417();
                    this.renderModel.method_446();
                    if (this.field_2934!.method_2639() !== null) {
                        this.method_1649(AABB(this.field_2934!.method_2639() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1649(AABB(this.renderModel.method_1024() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_3096();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1290() as { method_1824: () => unknown }).method_1824()) {
                this.patchData = (
                    this.method_645() as {
                        method_3122: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_3122((this.method_1290() as { method_1678: () => unknown }).method_1678());
            }
            if (this.method_3097()) {
                if (this.field_2285 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_2934!.method_3103 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_675, this.field_2381, this.angle, this.field_3544, this.field_2383, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_2285 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_954,
                            this.method_1482,
                            this,
                            this.field_2934!.field_3542 as boolean | undefined
                        );
                        if (!this.field_2934!.field_3541 || (this.world as ({ method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean }; method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2743: () => { field_1878: { getValue: () => number } } }).method_2743().field_1878.getValue() === AnimationDetailOption.HIGH) {
                            this.field_2285.method_1530(this.field_2934!.method_1096());
                        }
                    }
                }
                if (this.field_2285 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_2285.method_1529 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_2285.method_1529)(
                            this.animationSeq,
                            this.field_3557
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_2285.method_1507 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_2285.method_1507
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_2285.method_1522() && !this.field_2285.method_1518();
                }
            } else {
                this.field_2285 = undefined;
            }
        }
        if (this.field_3552 !== undefined) {
            (this.method_645() as { method_1954: (arg0: {} | null, arg1: Location) => void }).method_1954(this.field_3552, this);
            this.field_3552 = undefined;
        }
        if (this.hidden === true || this.method_3098(this.field_3549)) {
            this.field_3560 = this.field_3549;
            this.field_3549 = field_6197;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1644(this.method_1645());
        }
    }

    // 831 obf: bootstrap.cy._je
    method_420(): void {
        this.method_3098(field_6199);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_418();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_2285 !== undefined) {
            this.field_2285.method_420();
            this.field_2285 = undefined;
        }
        this.field_1354 = undefined;
        this.method_1674();
    }

    // 831 obf: bootstrap.cy._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_645);
        const var3 = var1!.method_144(EffectId.field_643);
        if (this.field_3558) {
            (var3 as { method_505: (arg0: PointLightList | undefined) => void }).method_505(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_600(EffectId.field_652);
            const var4 = var1!.method_144(EffectId.field_652);
            (var4 as { method_482: (arg0: unknown) => void }).method_482(this.patchData.waterColour);
            var4.method_483(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_2934!.method_2484(this.field_2381);
        arg0.setDrawGathering(RenderPassType.field_644, var5);
        arg0.setDrawGathering(RenderPassType.field_656, var5);
        const var6 = (this.method_1641() as { method_2835: () => number }).method_2835();
        const var7 = (!this.field_2934!.method_2472() && this.method_1637() >= var6) || this.method_1637() > var6;
        (
            this.renderModel!.method_569 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2: typeof arg1,
                arg3_2: unknown,
                arg4_2: Float32Array<ArrayBufferLike>,
                arg5: unknown,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: Float32Array<ArrayBufferLike> | undefined,
                arg9: boolean
            ) => void) &
                typeof ModelRT7.prototype.method_569
        )(arg0, arg3, arg1, this.field_2277 ?? arg2, this.field_1433, this.field_1354, false, arg4, this.field_1353, var7);
        if (this.patchData !== undefined) {
            var1!.method_601(EffectId.field_652);
        }
        if (this.field_2285 !== undefined && !var2 && !var1!.method_356(EffectId.field_644) && (arg4 === undefined || arg4 === AlphaMode.field_1161)) {
            (this.field_2285.method_1540 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2285.method_1540)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_656);
        arg0.decreaseDrawCount(RenderPassType.field_644);
        if (this.field_3558) {
            var3.method_506();
        }
    }

    // 831 obf: bootstrap.cy._cap
    method_2590(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_3543 || this.hidden) {
            return;
        }
        if (this.field_2934 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_2934 === null) {
            return;
        }
        if (this.field_2934.method_3106()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_844 as ((
                arg0_2: number,
                arg1: typeof arg0,
                arg2: unknown,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: unknown,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined,
                arg8: boolean
            ) => boolean | undefined) &
                typeof this.renderModel.method_844
        )(0, arg0, this.field_2277 ?? arg1, this.field_1433, this.field_1354, var2, arg3, undefined, var3);
    }

    // 831 obf: bootstrap.cy._iv
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_645);
        const var3 = var1!.method_144(EffectId.field_643);
        if (this.field_3558) {
            (var3 as { method_505: (arg0: PointLightList | undefined) => void }).method_505(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_600(EffectId.field_652);
            const var4 = var1!.method_144(EffectId.field_652);
            (var4 as { method_482: (arg0: unknown) => void }).method_482(this.patchData.waterColour);
            var4.method_483(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1641() as { method_2835: () => number }).method_2835();
        const var6 = (!this.field_2934!.method_2472() && this.method_1637() >= var5) || this.method_1637() > var5;
        (
            this.renderModel!.method_844 as ((
                arg0_2: typeof arg2,
                arg1: typeof arg0,
                arg2_2: unknown,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: unknown,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: Float32Array<ArrayBufferLike> | undefined,
                arg8: boolean
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_844
        )(arg2, arg0, this.field_2277 ?? arg1, this.field_1433, this.field_1354, false, arg3, this.field_1353, var6);
        if (this.patchData !== undefined) {
            var1!.method_601(EffectId.field_652);
        }
        if (this.field_2285 !== undefined && !var2 && !var1!.method_356(EffectId.field_644) && (arg3 === undefined || arg3 === AlphaMode.field_1161)) {
            this.field_2285.method_1541(arg0);
        }
        if (this.field_3558) {
            var3.method_506();
        }
    }

    // 831 obf: bootstrap.cy._fwb
    method_2874(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_2276 !== undefined) {
            if (this.field_2277 === undefined) {
                this.field_2277 = mat4.create();
            }
            mat4.method_185(arg1, this.field_2276, this.field_2277);
        } else {
            this.field_2277 = undefined;
        }
        const var1 = this.field_2277 ?? arg1;
        mat4.method_370(var1, this.field_1433);
        if (this.field_2285 !== undefined) {
            this.field_1354 = this.field_2285.method_1536(arg4, 0);
        } else {
            this.field_1354 = undefined;
        }
    }

    // 831 obf: bootstrap.cy._ja
    method_1369(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1369(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1658(arg0)) {
            if (this.field_3540 === null || this.hidden) {
                this.method_1660(false);
                return;
            }
            const var1 = this.field_3540.method_3100();
            if (this.field_3540.method_3099()) {
                if (var1 === undefined) {
                    this.method_420();
                    this.field_2934 = var1;
                    this.field_3551 = -1;
                } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_2612: () => unknown }).method_2612() !== null) || this.field_3551 !== (var1 as typeof var1 & { method_658: () => number }).method_658())) {
                    this.field_3555 = true;
                    this.field_2934 = var1 as typeof this.field_2934;
                    this.field_3551 = (var1 as typeof var1 & { method_658: () => number }).method_658();
                    this.method_1648(1);
                }
            }
            if (this.field_2934 === null || this.field_2934 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1660(false);
                return;
            }
            if (this.field_2285 === undefined && this.renderModel.method_1034() === 0) {
                this.method_1660(false);
                return;
            }
            if (this.field_2934.method_3106()) {
                this.method_1660(false);
                return;
            }
            if (this.field_2276 !== undefined) {
                if (this.field_2277 === undefined) {
                    this.field_2277 = mat4.create();
                }
                mat4.method_185(arg1, this.field_2276, this.field_2277);
            } else {
                this.field_2277 = undefined;
            }
            const var2 = this.field_2277 ?? arg1;
            mat4.method_370(var2, this.field_1433);
            if (this.field_2285 !== undefined) {
                this.field_1354 = this.field_2285.method_1536(arg4, 0);
                this.field_2285.method_1539(var2);
            } else {
                this.field_1354 = undefined;
            }
            const var3 = this.method_1651();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_2472: () => unknown }).method_2472()) {
                const var4 = (this.method_1641() as { method_1820: () => unknown }).method_1820();
                const var5 = (
                    this.method_1290() as {
                        method_1821: () => {
                            method_1006: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1821()
                    .method_1006(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1654 as ((arg0: typeof var5) => void) & typeof this.method_1654)(var5);
                if (var5) {
                    (this.method_1641() as { method_1822: (arg0: Location) => void }).method_1822(this);
                }
            }
            if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
                this.field_1353[3] = (Date.now() - this.field_3057) / 1e3 - 1;
                if (this.field_1353[3] >= 0) {
                    this.field_1353 = undefined;
                }
            }
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        if (ReflectionManager.method_914()) {
            if (this.field_3543 || this.field_2381 === LocShape.field_2410) {
                this.method_1662(false);
                return;
            }
            if (!this.field_2292) {
                this.field_2292 = (this.method_1641() as { method_1872: (arg0: Location) => boolean }).method_1872(this);
            }
            if (!this.method_1663()) {
                this.method_1662(false);
                return;
            }
        }
        const var6 = EffectManager.method_758();
        const var7 = var6!.method_356(EffectId.field_645);
        if (var7) {
            if (!this.field_2934!.method_2484(this.field_2381)) {
                this.method_1662(false);
                return;
            }
            const var8 = var6!.method_144(EffectId.field_645);
            if (var8.method_534() < var8.field_1112) {
                this.method_1662(false);
                return;
            }
        }
        const var9 = var6!.method_356(EffectId.field_644);
        if (var9) {
            if (!this.field_2934!.method_2484(this.field_2381)) {
                this.method_1662(false);
                return;
            }
        }
        const var10 = var6!.method_356(EffectId.field_656);
        if (var10) {
            if (!this.field_2934!.method_2484(this.field_2381)) {
                this.method_1662(false);
                return;
            }
        }
        const var11 = var6!.method_144(EffectId.field_643);
        this.field_3558 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_3558) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_1367: (arg0: unknown, arg1: boolean) => void }).method_1367(arg4, false);
            }
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.cy._dxe
    method_3098(arg0: number | undefined): boolean {
        if (arg0 === field_6197) {
            return true;
        }
        if (this.field_2934 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_2934!.method_3102(this.field_2381, this.field_3543) || !this.field_3540!.method_3102(this.field_2381, this.field_3543)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_6198) {
            var1 = (
                this.method_1641() as {
                    method_1681: () => {
                        method_2830:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1681().method_2830;
        } else if (arg0 === field_6199) {
            var1 = (
                this.method_1641() as {
                    method_1681: () => {
                        method_2831:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1681().method_2831;
        }

        const var2 = this.field_2934!.method_3107(this.field_2381);
        var1!(
            this.method_1665(),
            this.field_3465.x,
            this.field_3465.field_1989,
            this.field_2934!.method_2470(this.angle),
            this.field_2934!.method_2471(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_1024() as { method_990: () => number[] }).method_990()[1]
                : var2
        );
        return true;
    }

    // 831 obf: bootstrap.cy._jc
    method_1657(): void | undefined {
        if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
            this.method_1656(DrawableSortFlags.field_1834);
            return;
        }
        let var1 = 0;
        if (this.field_2285 !== undefined) {
            if (this.field_2285.method_651()) {
                this.method_1656(DrawableSortFlags.field_1834);
                return;
            }
            if (this.field_2285.method_1524() !== null) {
                var1 |= DrawableSortFlags.field_1833;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_1039()) {
                var1 |= DrawableSortFlags.field_1833;
            }
            if (this.renderModel.method_1040()) {
                var1 |= DrawableSortFlags.field_1831;
            }
        }
        if (var1 !== 0) {
            this.method_1656(var1);
        }
    }

    // 831 obf: bootstrap.cy._jm
    method_1673(): undefined;
    method_1673(this: Location): undefined {
        let var1:
            | {
                  // 831 obf: bootstrap._qgw
                  method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 831 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_3559;
        this.method_1675();
        if (this.field_2934 === null || this.field_2934 === undefined) {
            return;
        }
        const var2 = this.field_2934.method_3108();
        const var3 = this.field_2934.method_3109();
        if (var2 >= 0 && !this.method_1676(var2)) {
            (var1 as
                | {
                      // 831 obf: bootstrap._qgw
                      method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 831 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1210: () => number }
                | undefined) = (
                SoundSystem.method_1478 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1759: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1210: () => number } | undefined) &
                    typeof SoundSystem.method_1478
            )(
                SoundType.field_1694,
                var2,
                -1,
                this.field_2934.method_2652(),
                SubBussType.field_1918,
                this,
                var3,
                {
                    field_1759: 0,
                    maxDistance: this.field_2934.method_2650() + this.field_2934.method_2651()
                },
                this.getWorldPosition(),
                this.method_1637()
            );
            if (var1 !== undefined) {
                var1.method_1233(
                    this.field_2934.method_3110(),
                    this.field_2934.method_3111(),
                    this.field_2934.method_3112(),
                    this.field_2934.method_3113()
                );
                var1.start();
                this.method_1677(var1, var2);
            }
        }
        const var4 = this.field_2934.method_3114();
        if (this.field_3559 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1676(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_2934.method_3115();
                if (var7 >= 0) {
                    (var1 as
                        | {
                              // 831 obf: bootstrap._qgw
                              method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                              // 831 obf: bootstrap.start
                              start: () => void;
                          }
                        | { method_1210: () => number }
                        | undefined) = (
                        SoundSystem.method_1478 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1759: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1210: () => number } | undefined) &
                            typeof SoundSystem.method_1478
                    )(
                        SoundType.field_1695,
                        var7,
                        0,
                        this.field_2934.method_2652(),
                        SubBussType.field_1917,
                        this,
                        var8,
                        {
                            field_1759: 0,
                            maxDistance: this.field_2934.method_2650() + this.field_2934.method_2651()
                        },
                        this.getWorldPosition(),
                        this.method_1637()
                    );
                    if (var1 !== undefined) {
                        var1.method_1233(
                            this.field_2934.method_3116(),
                            this.field_2934.method_3117(),
                            this.field_2934.method_3118(),
                            this.field_2934.method_3119()
                        );
                        var1.start();
                        this.method_1677(var1, var7);
                        const var9 = this.field_2934.method_3120();
                        const var10 = this.field_2934.method_3121();
                        this.field_3559 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.cy._is
    method_1482(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined;
    method_1482(
        this: Location,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined {
        if (this.field_2934 === null || this.field_2934 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1478 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1759: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1210: () => number } | undefined) &
                typeof SoundSystem.method_1478
        )(
            SoundType.field_1697,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1914,
            this,
            SoundShape.field_1851,
            {
                field_1759: 0,
                maxDistance: arg4
            },
            (this.method_1290() as { method_1678: () => number[] }).method_1678(),
            this.method_1637(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1677 as ((arg0: unknown) => void) & typeof this.method_1677)(var1);
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
