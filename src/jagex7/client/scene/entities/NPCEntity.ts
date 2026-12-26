import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import type { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SequenceConstants } from '../../../game/runetek5/animation/SequenceConstants';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { NPCHeadIconCustomisation } from '../../../game/runetek5/config/npctype/NPCHeadIconCustomisation';
import { NPCTypeCustomisation } from '../../../game/runetek5/config/npctype/NPCTypeCustomisation';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { EntityIcon } from '../../../game/runetek5/scene/entities/EntityIcon';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// 858 obf: bootstrap.bon.a
const field_4949 = false;
// 858 obf: bootstrap.bon.d
const field_4950 = 8;
// 858 obf: bootstrap.bon.b
const field_4951 = new Int32Array(MoveSpeed.COUNT);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'getParentLayer$0'
    | 'getHeadIcons'
    | 'method_1889'
    | 'getOverlayHeight'
    | 'method_1710'
    | 'getBodyModel'
    | 'method_1707'
    | 'getHeadModel'
    | 'method_806'
    | 'method_1859'
    | 'method_1122'
    | 'method_1885'
> = PathingEntity;
// 858 obf: bootstrap.bon
export class NPCEntity extends NPCEntityBase {
    // 858 obf: bootstrap.bon._ogq
    field_2291: number;
    // 858 obf: bootstrap.bon._ogr
    field_2292: number;
    // 858 obf: bootstrap.bon._ogs
    field_2293: {
        getBAS: () => number;
        isMultiNPC: () => unknown;
        getMultiNPC: () => unknown;
        getFollower: () => unknown;
        getDrawAbove: () => unknown;
        getDrawBelow: () => unknown;
    } | null;
    // 858 obf: bootstrap.bon._ial
    field_1664:
        | {
              headicon_id: unknown;
              headicon_subid: unknown;
              getIcon: () => number;
              getBAS: () => number;
              getOverlayHeight: () => number;
              getClickbox: () => Float32Array;
              getPickSizeShift: () => number;
              method_1868: () => number;
              getTurnSpeed: () => number;
              getName: () => unknown;
              getVisLevel: () => number;
              method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1707: (arg0: unknown, arg1: null | undefined) => unknown;
              getHeadModel: (arg0: null | undefined) => unknown;
              method_2148: () => number;
              isShadowed: () => unknown;
              getHeadModels: () => { length: number };
              getRecolD: () => unknown;
              getRetexD: () => unknown;
              getModels$1: () => { length: number };
          }
        | null
        | undefined;
    // 858 obf: bootstrap.bon._ogt
    field_2294: number;
    // 858 obf: bootstrap.bon._ogu
    field_2295: number[];
    // 858 obf: bootstrap.bon._ogv
    field_2296: number[];
    // 858 obf: bootstrap.bon._ogw
    vislevel: number;
    // 858 obf: bootstrap.bon._ogx
    field_2297:
        | {
              getSpriteId: () => unknown;
              getIndex: () => unknown;
              method_2110: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_2135: (arg0: number[], arg1: number[]) => void;
              method_2136: (
                  arg0: {
                      headicon_id: unknown;
                      headicon_subid: unknown;
                      getIcon: () => number;
                      getBAS: () => number;
                      getOverlayHeight: () => number;
                      getClickbox: () => Float32Array;
                      getPickSizeShift: () => number;
                      method_1868: () => number;
                      getTurnSpeed: () => number;
                      getName: () => unknown;
                      getVisLevel: () => number;
                      method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1707: (arg0: unknown, arg1: null | undefined) => unknown;
                      getHeadModel: (arg0: null | undefined) => unknown;
                      method_2148: () => number;
                      isShadowed: () => unknown;
                      getHeadModels: () => { length: unknown };
                      getRecolD: () => unknown;
                      getRetexD: () => unknown;
                      getModels$1: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 858 obf: bootstrap.bon._ogz
    field_2298: (null | undefined)[] | undefined;
    // 858 obf: bootstrap.bon._oii
    field_2299!: EntityIcon;
    // 858 obf: bootstrap.bon._ohb
    field_2300: unknown;
    // 858 obf: bootstrap.bon._ohc
    field_2301: { decRefCount: () => void } | null;
    // 858 obf: bootstrap.bon._ohe
    field_2302: unknown;
    // 858 obf: bootstrap.bon._ohf
    field_2303: { decRefCount: () => void } | null;
    // 858 obf: bootstrap.bon._ohg
    field_2304: unknown;
    // 858 obf: bootstrap.bon._ohi
    field_2305: null | undefined;

    // 858 obf: bootstrap.bon.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._fta
        entityType: number;
        // 858 mapped synthetic member
        node: GraphNode;
        // 858 mapped synthetic member
        parent: unknown;
        // 858 obf: bootstrap._clq
        world: unknown;
        // 858 mapped synthetic member
        level: number;
        // 858 obf: bootstrap._hf
        field_1686: unknown;
        // 858 mapped synthetic member
        slotID: number;
    }) {
        arg0.entityType = EntityType.NPC;
        super(arg0);
        this.field_2291 = -1;
        this.field_2292 = -1;
        this.field_2293 = null;
        this.field_1664 = null;
        this.field_2294 = 0;
        this.field_2295 = new Array<number>(NPCConstants.field_2281);
        this.field_2296 = new Array<number>(NPCConstants.field_2281);
        this.vislevel = 0;
        this.field_2297 = undefined;
        this.field_2298 = undefined;
        this.field_2299;
        this.field_2300 = null;
        this.field_2301 = null;
        this.field_2302 = null;
        this.field_2303 = null;
        this.field_2304 = undefined;
        this.field_2305 = undefined;
    }

    // 858 obf: bootstrap.bon._ohk
    method_2436(): number {
        return this.field_2291;
    }

    // 858 obf: bootstrap.bon._ohm
    method_2750(): unknown {
        return this.field_2293;
    }

    // 858 obf: bootstrap.bon._ohn
    method_2581(): unknown {
        return this.field_1664;
    }

    // 858 obf: bootstrap.bon._hjd
    getParentLayer$0(): number {
        return this.getSlotID() + 1;
    }

    // 858 obf: bootstrap.bon._oho
    method_2751(arg0: number, arg1: number, arg2: number): void {
        this.field_2295[arg0] = arg1;
        this.field_2296[arg0] = arg2;
    }

    // 858 obf: bootstrap.bon._ohp
    method_2579(arg0: number): number {
        return this.field_2295[arg0];
    }

    // 858 obf: bootstrap.bon._ohr
    method_2580(arg0: number): number {
        return this.field_2296[arg0];
    }

    // 858 obf: bootstrap.bon._oht
    getVisLevel(): number {
        return this.vislevel;
    }

    // 858 obf: bootstrap.bon._ohv
    method_1845(): unknown {
        return VarDomainType.NPC;
    }

    // 858 obf: bootstrap.bon._ohw
    method_2752(): unknown {
        return this.field_2297;
    }

    // 858 obf: bootstrap.bon._ohx
    method_2753(arg0: unknown): void {
        this.field_2297 = arg0 as
            | {
                  getSpriteId: () => unknown;
                  getIndex: () => unknown;
                  method_2110: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_2135: (arg0: number[], arg1: number[]) => void;
                  method_2136: (
                      arg0: {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          getIcon: () => number;
                          getBAS: () => number;
                          getOverlayHeight: () => number;
                          getClickbox: () => Float32Array;
                          getPickSizeShift: () => number;
                          method_1868: () => number;
                          getTurnSpeed: () => number;
                          getName: () => unknown;
                          getVisLevel: () => number;
                          method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1707: (arg0: unknown, arg1: null | undefined) => unknown;
                          getHeadModel: (arg0: null | undefined) => unknown;
                          method_2148: () => number;
                          isShadowed: () => unknown;
                          getHeadModels: () => { length: unknown };
                          getRecolD: () => unknown;
                          getRetexD: () => unknown;
                          getModels$1: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_2298 === undefined) {
            this.field_2298 = new Array<null | undefined>(field_4950);
        }
    }

    // 858 obf: bootstrap.bon._ohy
    getHeadIcons(): (null | undefined)[] | null | undefined {
        if (this.field_2298 !== undefined) {
            const var1 = this.field_2297 !== undefined ? this.field_2297.getSpriteId() : this.field_1664!.headicon_id;
            const var2 = this.field_2297 !== undefined ? this.field_2297.getIndex() : this.field_1664!.headicon_subid;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_2298[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.getSpriteFromGroupID((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_2298[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_2298[var3] = undefined;
                    } else {
                        this.field_2298[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_2298;
            }
        }
        return null;
    }

    // 858 obf: bootstrap.bon._oia
    method_2707(arg0: number, arg1: number, arg2: number): void {
        if (this.field_2297 === undefined) {
            if (this.field_1664 !== null && this.field_1664 !== undefined) {
                this.method_2753(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1664: this.field_1664
                    })
                );
            } else {
                this.method_2753(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_1838: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_1838: true })
                );
            }
        }
        this.field_2297!.method_2110(arg0, arg1, arg2);
    }

    // 858 obf: bootstrap.bon._oic
    setHeadIcons(arg0: number[], arg1: number[]): undefined {
        if (this.field_2297 === undefined) {
            if (this.field_1664 !== null && this.field_1664 !== undefined) {
                this.method_2753(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1664: this.field_1664
                    })
                );
            } else {
                this.method_2753(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_1836: number[]; field_1837: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_1836: arg0,
                        field_1837: arg1
                    })
                );
                return;
            }
        }
        this.field_2297!.method_2135(arg0, arg1);
    }

    // 858 obf: bootstrap.bon._oih
    method_2754(): EntityIcon | undefined {
        if (this.field_2299 !== undefined) {
            return this.field_2299;
        }
        if (this.field_1664 === undefined || this.field_1664 === null) {
            return undefined;
        }
        let var1 = this.field_1664;
        if (this.field_1664.getIcon() === -1) {
            (var1 as
                | typeof var1
                | {
                      getBAS: () => number;
                      isMultiNPC: () => unknown;
                      getMultiNPC: () => unknown;
                      getFollower: () => unknown;
                      getDrawAbove: () => unknown;
                      getDrawBelow: () => unknown;
                  }
                | null) = this.field_2293;
        }
        if (var1.getIcon() === -1) {
            return undefined;
        }
        this.field_2299 = new EntityIcon({
            graphic: var1.getIcon(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_2299;
    }

    // 858 obf: bootstrap.bon._oij
    method_2755(arg0: number): void {
        this.field_2294 = arg0;
    }

    // 858 obf: bootstrap.bon._oik
    method_2658(): number {
        return this.field_2294;
    }

    // 858 obf: bootstrap.bon._oil
    method_1889(): number {
        if (this.getSharedVertex4 !== -1) {
            return this.getSharedVertex4;
        }
        let var1 = -1;
        if (this.field_1664 !== undefined) {
            var1 = this.field_1664!.getBAS();
        }
        if (var1 === -1 && this.field_2293 !== null) {
            var1 = this.field_2293.getBAS();
        }
        return var1;
    }

    // 858 obf: bootstrap.bon._fwc
    getOverlayHeight(): number {
        let var1 = -1;
        if (this.field_1664 !== null && this.field_1664 !== undefined) {
            var1 = this.field_1664.getOverlayHeight();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_1916();
        }
    }

    // 858 obf: bootstrap.bon._oin
    method_2756(arg0: unknown): void {
        this.field_2304 = arg0;
    }

    // 858 obf: bootstrap.bon._oip
    method_2757(): unknown {
        return this.field_2304;
    }

    // 858 obf: bootstrap.bon._oiq
    method_2758(arg0: unknown): void {
        this.field_2305 = arg0 as null | undefined;
    }

    // 858 obf: bootstrap.bon._ois
    method_2759(): null | undefined {
        return this.field_2305;
    }

    // 858 obf: bootstrap.bon._oit
    method_2760(
        arg0?: {
            // 858 obf: bootstrap._kfu
            incRefCount: () => void;

            // 858 obf: bootstrap._fup
            getAABB: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.incRefCount();
            let var1: AABB | Float32Array = this.field_1664!.getClickbox();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.setAABB(var1);
            } else {
                var1 = arg0.getAABB();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_1664 !== undefined) {
                        const var2 = this.field_1664!.getPickSizeShift();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.setAABB(var1);
                }
            }
        }
        if (this.field_2301 !== null && this.field_2301 !== undefined) {
            this.field_2301.decRefCount();
        }
        (this.field_2301 as
            | { decRefCount: () => void }
            | {
                  // 858 obf: bootstrap._kfu
                  incRefCount: () => void;

                  // 858 obf: bootstrap._fup
                  getAABB: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 858 obf: bootstrap.bon._oiu
    method_2761(
        arg0?: {
            // 858 obf: bootstrap._kfu
            incRefCount: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.incRefCount();
        }
        if (this.field_2303 !== null && this.field_2303 !== undefined) {
            this.field_2303.decRefCount();
        }
        (this.field_2303 as
            | { decRefCount: () => void }
            | {
                  // 858 obf: bootstrap._kfu
                  incRefCount: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 858 obf: bootstrap.bon._mdy
    method_1244(): void {
        this.method_1893();
        this.field_2300 = null;
        this.method_2760(null);
        this.field_2302 = null;
        this.method_2761(null);
    }

    // 858 obf: bootstrap.bon._oiw
    method_2762(arg0: number): void {
        if (this.field_2291 !== arg0 && (this.field_1686 as typeof this.field_1686 & { miniMenu: { isOpen: () => unknown } }).miniMenu.isOpen() && (this.field_1686 as typeof this.field_1686 & { miniMenu: { method_2666: (arg0: number) => unknown } }).miniMenu.method_2666(this.getSlotID())) {
            (this.field_1686 as typeof this.field_1686 & { miniMenu: { method_2548: () => void } }).miniMenu.method_2548();
        }
        if (this.field_2291 !== arg0) {
            this.field_1664 = this.field_2293 = null;
        }
        this.field_2291 = arg0;
        const var1 = (this.method_1868() * MapConstants.FINE_PER_TILE) / 2;
        const var2 = (this.method_1868() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.FINE_PER_ZONE, var2])));
        this.method_1244();
        this.field_2297 = undefined;
        this.field_2298 = undefined;
    }

    // 858 obf: bootstrap.bon._oix
    method_2763(): void {
        let var1 = this.field_1664!.getBAS();
        if (var1 === -1 && this.field_2293 !== null) {
            var1 = this.field_2293.getBAS();
        }
        this.method_1888(var1);
        this.method_1899(this.field_1664!.method_1868());
        this.method_1837(this.field_1664!.getTurnSpeed() * SequenceConstants.field_369);
        this.method_649(this.field_1664!.getName());
        this.vislevel = this.field_1664!.getVisLevel();
        if (this.field_2297 !== undefined) {
            (this.field_2297.method_2136 as ((arg0: unknown) => void) & typeof this.field_2297.method_2136)(this.field_1664);
        } else if (this.field_1664!.headicon_id !== undefined) {
            this.field_2298 = new Array<null | undefined>(field_4950);
        } else {
            this.field_2298 = undefined;
        }

        let var2: AABB | Float32Array = this.field_1664!.getClickbox();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.setAABB(var2);
        } else {
            const var3 = this.field_1664!.getPickSizeShift();
            if (var3 > 0) {
                (this.getAABB() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 858 obf: bootstrap.bon._oiy
    method_2764(): undefined {
        if (this.field_2293 === null && this.field_2291 !== -1) {
            this.field_2293 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, this.field_2291) as {
                getBAS: () => number;
                isMultiNPC: () => unknown;
                getMultiNPC: () => unknown;
                getFollower: () => unknown;
                getDrawAbove: () => unknown;
                getDrawBelow: () => unknown;
            } | null;
            if (this.field_2293 === null) {
                return;
            }
            if (this.field_2293.isMultiNPC()) {
                this.field_1664 = this.field_2293.getMultiNPC() as {
                    headicon_id: unknown;
                    headicon_subid: unknown;
                    getIcon: () => number;
                    getBAS: () => number;
                    getOverlayHeight: () => number;
                    getClickbox: () => Float32Array;
                    getPickSizeShift: () => number;
                    method_1868: () => number;
                    getTurnSpeed: () => number;
                    getName: () => unknown;
                    getVisLevel: () => number;
                    method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1707: (arg0: unknown, arg1: null | undefined) => unknown;
                    getHeadModel: (arg0: null | undefined) => unknown;
                    method_2148: () => number;
                    isShadowed: () => unknown;
                    getHeadModels: () => { length: number };
                    getRecolD: () => unknown;
                    getRetexD: () => unknown;
                    getModels$1: () => { length: number };
                } | null;
                if (this.field_1664 === undefined) {
                    return;
                }
                if (this.field_1664 === null) {
                    this.field_2293 = null;
                    return;
                }
            } else {
                (this.field_1664 as
                    | typeof this.field_1664
                    | {
                          getBAS: () => number;
                          isMultiNPC: () => unknown;
                          getMultiNPC: () => unknown;
                          getFollower: () => unknown;
                          getDrawAbove: () => unknown;
                          getDrawBelow: () => unknown;
                      }) = this.field_2293;
            }
            this.method_2763();
        }
    }

    // 858 obf: bootstrap.bon._oiz
    method_1710(): { decRefCount: () => void } | null | undefined {
        if (this.field_2301 !== null) {
            return this.field_2301;
        }
        this.method_2764();
        if (this.field_1664 === null) {
            return null;
        }
        if (this.field_1664 === undefined) {
            return undefined;
        }
        this.method_2760(
            (
                this.field_1664.method_1710 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 858 obf: bootstrap._kfu
                          incRefCount: () => void;

                          // 858 obf: bootstrap._fup
                          getAABB: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_1664.method_1710
            )(this.field_1686.field_33, this.field_1686.field_1194, this.method_2765(), this.field_2304)
        );
        return this.field_2301;
    }

    // 858 obf: bootstrap.bon._kji
    getBodyModel(): unknown {
        if (this.field_2300 !== null) {
            return this.field_2300;
        }
        this.method_2764();
        if (this.field_1664 === null) {
            return null;
        }
        if (this.field_1664 === undefined) {
            return undefined;
        }
        this.field_2300 = (
            this.field_1664.getBodyModel as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_1664.getBodyModel
        )(this.field_1686.field_33, this.field_1686.field_1194, this.method_2765(), this.field_2304);
        return this.field_2300;
    }

    // 858 obf: bootstrap.bon._oja
    method_2765(): number {
        return AssetPriority.field_1182;
        const var1 = this.method_1878().method_1829();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_1818() > this.field_1686.field_1434.method_1634()) {
                return AssetPriority.field_1182;
            }
        }
        return AssetPriority.field_1187;
    }

    // 858 obf: bootstrap.bon._ojb
    method_1707(): { decRefCount: () => void } | null | undefined {
        if (this.field_2303 !== null) {
            return this.field_2303;
        }
        this.method_2764();
        if (this.field_1664 === null) {
            return null;
        }
        if (this.field_1664 === undefined) {
            return undefined;
        }
        this.method_2761(
            this.field_1664.method_1707(this.field_1686.field_33, this.field_2305) as
                | {
                      // 858 obf: bootstrap._kfu
                      incRefCount: () => void;
                  }
                | null
                | undefined
        );
        return this.field_2303;
    }

    // 858 obf: bootstrap.bon._kjl
    getHeadModel(): unknown {
        if (this.field_2302 !== null) {
            return this.field_2302;
        }
        this.method_2764();
        if (this.field_1664 === null) {
            return null;
        }
        if (this.field_1664 === undefined) {
            return undefined;
        }
        this.field_2302 = this.field_1664.getHeadModel(this.field_2305);
        return this.field_2302;
    }

    // 858 obf: bootstrap.bon._ojc
    method_1963(arg0: string, arg1: number, arg2: number): void {
        this.method_1881(
            new EntityChatLine({
                text: arg0,
                field_1717: arg1,
                field_1718: arg2,
                field_1719:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1686.field_1434.getGraphicsDefaults() as { method_1926: () => unknown } & {
                                method_2183: () => number;
                            }
                        ).method_2183(),
                field_1686: this.field_1686
            })
        );
    }

    // 858 obf: bootstrap.bon._ir
    method_806(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_806(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1108(arg0)) {
            if (this.field_2293 === null) {
                this.method_1110(false);
                return;
            }
            const var1 = this.field_2293.getMultiNPC();
            if (var1 === undefined) {
                this.destroy();
                this.field_1664 = var1;
                this.field_2292 = -1;
            } else if (var1 !== null && (this.method_1710() === null || this.field_2292 !== (var1 as typeof var1 & { method_87: () => number }).method_87())) {
                if (this.field_2293.isMultiNPC()) {
                    this.destroy();
                }
                this.field_1664 = var1 as
                    | {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          getIcon: () => number;
                          getBAS: () => number;
                          getOverlayHeight: () => number;
                          getClickbox: () => Float32Array;
                          getPickSizeShift: () => number;
                          method_1868: () => number;
                          getTurnSpeed: () => number;
                          getName: () => unknown;
                          getVisLevel: () => number;
                          method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1707: (arg0: unknown, arg1: null | undefined) => unknown;
                          getHeadModel: (arg0: null | undefined) => unknown;
                          method_2148: () => number;
                          isShadowed: () => unknown;
                          getHeadModels: () => { length: number };
                          getRecolD: () => unknown;
                          getRetexD: () => unknown;
                          getModels$1: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_2292 = (var1 as typeof var1 & { method_87: () => number }).method_87();
                this.method_2763();
            }

            if (this.field_1664 === null || this.field_1664 === undefined) {
                this.method_1110(false);
                return;
            }
            if (this.field_1697[3] > 0) {
                if (this.field_1664.method_2148() > 0) {
                    this.method_1870(this.field_1664.method_2148());
                } else {
                    this.field_1697[3] = 0;
                }
            }
            this.method_1898(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.getEffectState();
            const var3 = var2!.method_185(EffectId.SUNLIGHT_SHADOWS);
            if (var3 && !this.field_1664.isShadowed()) {
                this.method_1112(false);
                return;
            }
            if (!this.method_1109()) {
                return;
            }
        } else if (!this.method_1109()) {
            return;
        }

        this.method_1898(null, arg1, arg2, arg3, arg4);
        if (!this.method_1111()) {
            return;
        }
        if (ReflectionManager.method_276()) {
            if (!this.field_1131) {
                this.field_1131 = (this.getWorld() as { method_1151: (arg0: NPCEntity) => boolean }).method_1151(this);
            }
            if (!this.method_1113()) {
                this.method_1112(false);
                return;
            }
        }
    }

    // 858 obf: bootstrap.bon._oje
    method_1967(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.NPC_EXTENDED) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.NPC_EXTENDED_2) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.NPC_EXTENDED_3) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 858 obf: bootstrap.bon._ojg
    method_1859(
        arg0: Packet,
        arg1?: {
            // 858 obf: bootstrap._oji
            field_2284: number;
            // 858 obf: bootstrap._hq
            field_1172: AnimationDependencies;
            // 858 obf: bootstrap._ojk
            field_2285: Packet;
            // 858 obf: bootstrap._ojl
            field_2286: Packet;
            // 858 obf: bootstrap._ojm
            field_2287: string;
            // 858 obf: bootstrap._ojo
            field_2288: Packet;
            // 858 obf: bootstrap._ojp
            field_2289: number;
            // 858 obf: bootstrap._ojq
            field_2290: Packet;
        }
    ): unknown;
    method_1859(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 858 obf: bootstrap._oji
            field_2284: number;
            // 858 obf: bootstrap._hq
            field_1172: AnimationDependencies;
            // 858 obf: bootstrap._ojk
            field_2285: Packet;
            // 858 obf: bootstrap._ojl
            field_2286: Packet;
            // 858 obf: bootstrap._ojm
            field_2287: string;
            // 858 obf: bootstrap._ojo
            field_2288: Packet;
            // 858 obf: bootstrap._ojp
            field_2289: number;
            // 858 obf: bootstrap._ojq
            field_2290: Packet;
        }
    ): unknown {
        let var1: typeof arg0 | Packet;
        let var2: number | undefined = undefined;

        let var3: number | undefined = undefined;

        let var5: number | string;

        let var6 = undefined;

        let var7: string;

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 858 obf: bootstrap._oji
                      field_2284: number;
                      // 858 obf: bootstrap._hq
                      field_1172: AnimationDependencies;
                      // 858 obf: bootstrap._ojk
                      field_2285: Packet;
                      // 858 obf: bootstrap._ojl
                      field_2286: Packet;
                      // 858 obf: bootstrap._ojm
                      field_2287: string;
                      // 858 obf: bootstrap._ojo
                      field_2288: Packet;
                      // 858 obf: bootstrap._ojp
                      field_2289: number;
                      // 858 obf: bootstrap._ojq
                      field_2290: Packet;
                  }
                | undefined;
            arg1!.field_2284 = this.method_1967(arg0);
            arg1!.field_1172 = new AnimationDependencies();
        }
        let var8 = arg1!.field_2284;
        let var9 = true;
        const var10 = arg1!.field_1172;
        if ((var8 & UpdateMask.NPC_ANIMATION) !== 0) {
            for (let var11 = 0; var11 < MoveSpeed.COUNT; var11++) {
                field_4951[var11] = arg0.gSmart2or4null();
            }
            const var12 = arg0.g1_alt2();
            (this.method_1462 as ((arg0: typeof field_4951, arg1: number, arg2: typeof var10) => void) & typeof this.method_1462)(
                field_4951,
                var12,
                var10
            );
            var8 ^= UpdateMask.NPC_ANIMATION;
        }
        if ((var8 & UpdateMask.NPC_HEAD_ICONS) !== 0) {
            const var13 = arg0.g1_alt3();
            const var14 = new Array<number>(field_4950);
            const var15 = new Array<number>(field_4950);
            for (let var16 = 0; var16 < field_4950; var16++) {
                if ((var13 & (1 << var16)) !== 0) {
                    var14[var16] = arg0.gSmart2or4null();
                    var15[var16] = arg0.gSmart1or2null();
                } else {
                    var14[var16] = -1;
                    var15[var16] = -1;
                }
            }
            this.setHeadIcons(var14, var15);
        }
        if ((var8 & UpdateMask.NPC_HEAD_CUSTOMISATION) !== 0) {
            if (arg1!.field_2285 === undefined) {
                var1 = arg0;
            } else {
                var1 = arg1!.field_2285;
            }
            var2 = var1.getPos();
            const var17 = var1.g1_alt2();
            if ((var17 & 1) === 1) {
                this.method_2758(null);
                var8 ^= UpdateMask.NPC_HEAD_CUSTOMISATION;
            } else {
                var3 = var1.gsize2();
                if (this.field_1664 === null) {
                    if (arg1!.field_2285 === undefined) {
                        arg1!.field_2285 = new Packet(var3 + 3);
                        const var18: {
                            // 858 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var1.gArrayBuffer;
                        var1.setPos(var2);
                        var18.call(var1, arg1!.field_2285.getData(), 0, var3 + 3);
                    }
                    arg1!.field_2285.setPos(0);
                    var9 = false;
                } else {
                    let var19: number[] | undefined = undefined;
                    if ((var17 & 2) === 2) {
                        const var20 = this.field_1664!.getHeadModels().length;
                        var19 = new Array<number>(var20);
                        for (let var21 = 0; var21 < var20; var21++) {
                            var19[var21] = var1.gSmart2or4null();
                        }
                    }
                    let var22: number[] | undefined = undefined;
                    if ((var17 & 4) === 4) {
                        let var23 = 0;
                        const var24 = this.field_1664!.getRecolD() as {
                            // 858 obf: bootstrap.length
                            length: number;
                        };
                        if (var24 != null) {
                            var23 = var24.length;
                        }
                        var22 = new Array<number>(var23);
                        for (let var25 = 0; var25 < var23; var25++) {
                            var22[var25] = var1.g2_alt3();
                        }
                    }
                    let var26: number[] | undefined = undefined;
                    if ((var17 & 8) === 8) {
                        let var27 = 0;
                        const var28 = this.field_1664!.getRetexD() as {
                            // 858 obf: bootstrap.length
                            length: number;
                        };
                        if (var28 != null) {
                            var27 = var28.length;
                        }
                        var26 = new Array<number>(var27);
                        for (let var29 = 0; var29 < var27; var29++) {
                            var26[var29] = var1.g2_alt2();
                        }
                    }
                    const var30 = NPCTypeCustomisation.method_1783();
                    this.method_2758(
                        (
                            NPCTypeCustomisation as ((arg0: {
                                field_1149: number;
                                field_1660: number[] | undefined;
                                recol_d: number[] | undefined;
                                retextureTo: number[] | undefined;
                            }) => {
                                method_1499: () => unknown;
                                method_1784: (arg0: unknown) => void;
                                getModels$0: () => undefined;
                                method_1785: () => undefined;
                                method_1786: () => undefined;
                                method_1787: () => undefined;
                                getRecolD: () => undefined;
                                getRetexD: () => undefined;
                            }) &
                                typeof NPCTypeCustomisation
                        )({
                            field_1149: var30,
                            field_1660: var19,
                            recol_d: var22,
                            retextureTo: var26
                        })
                    );
                    var8 ^= UpdateMask.NPC_HEAD_CUSTOMISATION;
                    this.method_1244();
                }
            }
        }
        if ((var8 & UpdateMask.NPC_ANIMATION_BATCH) !== 0) {
            arg0.g1();
            arg0.g1();
            arg0.g2_alt2();
            var8 ^= UpdateMask.NPC_ANIMATION_BATCH;
        }
        if ((var8 & UpdateMask.field_1738) !== 0) {
            const var31 = arg0.getArray()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var32 = 0; var32 < var31; var32++) {
                const var33 = arg0.g1();
                const var34 = arg0.g4s_alt2();
                const var35 = arg0.g3_alt1();
                this.method_2751(var33, var34, var35);
            }
            var8 ^= UpdateMask.field_1738;
        }
        if ((var8 & UpdateMask.field_1739) !== 0) {
            this.method_2755(arg0.g1_alt1());
            var8 ^= UpdateMask.field_1739;
        }
        if ((var8 & UpdateMask.NPC_HITMARKS) !== 0) {
            const var36 = arg0.g1_alt3();
            for (let var37 = 0; var37 < var36; var37++) {
                let var38: number = -1;
                let var39 = -1;
                let var40 = -1;
                let var41 = arg0.gSmart1or2();
                if (var41 == 32767) {
                    var41 = arg0.gSmart1or2();
                    var39 = arg0.gSmart1or2();
                    var38 = arg0.gSmart1or2();
                    var40 = arg0.gSmart1or2();
                } else if (var41 != 32766) {
                    var39 = arg0.gSmart1or2();
                } else {
                    var41 = -1;
                    var39 = arg0.g1_alt1();
                }

                const var42 = arg0.gSmart1or2();
                this.method_1878().method_1832(var41, var39, var38, var40, this.field_1686.field_1434.method_1634(), var42);
            }
            const var43 = arg0.g1_alt2();
            for (let var44 = 0; var44 < var43; var44++) {
                const var45 = arg0.gSmart1or2();
                const var46 = arg0.gSmart1or2();
                if (var46 != 32767) {
                    const var47 = arg0.gSmart1or2();
                    const var48 = arg0.g1_alt3();
                    const var49 = var46 > 0 ? arg0.g1_alt3() : var48;
                    this.method_1878().method_1836({
                        id: var45,
                        field_811: var47 + this.field_1686.field_1434.method_1634(),
                        field_1674: var48,
                        field_1675: var49,
                        duration: var46
                    });
                } else {
                    this.method_1878().clearHeadbar(var45);
                }
            }
            var8 ^= UpdateMask.NPC_HITMARKS;
        }
        if ((var8 & UpdateMask.NPC_SKIP_PRIORITY_CHECK) !== 0) {
            this.method_1871(arg0.g1_alt1() === 1);
            var8 ^= UpdateMask.NPC_SKIP_PRIORITY_CHECK;
        }
        if ((var8 & UpdateMask.NPC_SPOTANIM_4) !== 0) {
            let var50 = arg0.g2_alt2();
            if (var50 === 65535) {
                var50 = -1;
            }
            const var51 = arg0.g4s_alt1();
            let var52 = var51 >> 16;
            var52 <<= MapConstants.TILE_BITS_SCALE;
            const var53 = var51 & 65535;
            const var54 = arg0.g1_alt2();
            const var55 = ((var54 & 7) * Math.PI) / 4;
            let var56 = (var54 >> 3) & 15;
            if (var56 === 15) {
                var56 = -1;
            }
            const var57 = ((var54 >> 7) & 1) === 1;
            (
                this.field_1686 as typeof this.field_1686 & {
                    spotAnimationList: {
                        method_1971: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: NPCEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var50, var52, var53, var55, var56, var57, this, 4, var10);
            var8 ^= UpdateMask.NPC_SPOTANIM_4;
        }
        if ((var8 & UpdateMask.NPC_CHAT) !== 0) {
            const var58 = arg0.gjstr();
            this.method_1963(var58, 0, 0);
            var8 ^= UpdateMask.NPC_CHAT;
        }
        if ((var8 & UpdateMask.field_1737) !== 0) {
            arg0.g1_alt1();
            arg0.g2_alt3();
            arg0.g2_alt1();
            arg0.g2_alt3();
            var8 ^= UpdateMask.field_1737;
        }
        if ((var8 & UpdateMask.NPC_FACE_COORD) !== 0) {
            const var59 = arg0.g2();
            const var60 = arg0.g2();
            this.method_1841((var59 - 1) >> 1, (var60 - 1) >> 1);
            var8 ^= UpdateMask.NPC_FACE_COORD;
        }
        if ((var8 & UpdateMask.NPC_VAR_UPDATE) !== 0) {
            let var61: boolean = true;

            if (arg1!.field_2286 === undefined) {
                var3 = arg0.gsize2();
                var2 = arg0.getPos();
                var1 = arg0;
            } else {
                var1 = arg1!.field_2286;
            }
            const var62: Record<number, unknown> = {};
            const var63: {
                // 858 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var1.gArrayBuffer;
            const var64 = var1.g1.call(var1);
            for (let var65 = 0; var65 < var64; var65++) {
                const var4:
                    | {
                          // 858 obf: bootstrap.decode
                          decode: (arg0: Packet) => unknown;
                      }
                    | ReturnType<typeof BaseVarType.getByID> = BaseVarType.getByID(var1.g1_alt2());
                var5 = var1.g2.call(var1);
                const var66: {
                    // 858 obf: bootstrap._jbz
                    getScriptVarType: () => { baseVarType: unknown };
                } = (
                    this.field_1686.configProvider as { getConfigType: (arg0: number, arg1: number) => unknown } & {
                        getVarType: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 858 obf: bootstrap._jbz
                            getScriptVarType: () => { baseVarType: unknown };
                        };
                    }
                ).getVarType(VarDomainType.NPC, var5);
                if (var66 === null) {
                    if (arg1!.field_2286 === undefined) {
                        arg1!.field_2286 = new Packet(var3);
                        var1.setPos(var2!);
                        var63.call(var1, arg1!.field_2286.getData(), 0, var3);
                    }
                    arg1!.field_2286.setPos(0);
                    var61 = false;
                    var9 = false;
                    break;
                }
                if (var66 === undefined || var66.getScriptVarType().baseVarType !== var4) {
                    throw new Error('1520 ');
                } else {
                    var6 = var4!.decode(var1);
                }
                var62[var5] = var6;
            }
            if (var61) {
                const var67 = this.method_1865() as {
                    // 858 obf: bootstrap._mpt
                    method_641: (arg0: number, arg1: undefined) => void;

                    // 858 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var62) {
                    (
                        var67.method_641 as ((arg0: string, arg1: undefined) => void) & typeof var67.method_641 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var67.method_641)
                    )(var5, var62[var5]);
                }
                var8 ^= UpdateMask.NPC_VAR_UPDATE;
            }
        }
        if ((var8 & UpdateMask.NPC_FACE_ENTITY) !== 0) {
            const var68 = arg0.g2_alt3();
            if (var68 === 65535) {
                this.method_1839(undefined);
            } else if (var68 < 32768) {
                this.method_1840(var68);
            } else {
                this.method_1839(var68 - 32768);
            }

            var8 ^= UpdateMask.NPC_FACE_ENTITY;
        }
        if ((var8 & UpdateMask.NPC_NAME) !== 0) {
            if (arg1!.field_2287 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.gjstr();
            } else {
                var7 = arg1!.field_2287;
            }
            if (this.field_1664 === null || this.method_1710() === null) {
                if (arg1!.field_2287 === undefined) {
                    arg1!.field_2287 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_649(this.field_1664!.getName());
                } else {
                    this.method_649(var7);
                }
                var8 ^= UpdateMask.NPC_NAME;
            }
        }
        if ((var8 & UpdateMask.NPC_FORCE_MOVEMENT) !== 0) {
            const var69 = arg0.g1s_alt3();
            const var70 = arg0.g1s();
            const var71 = arg0.g1s_alt1();
            const var72 = arg0.g1s_alt2();
            const var73 = arg0.g1s_alt1();
            const var74 = arg0.g1s();
            const var75 = arg0.g2_alt3();
            const var76 = arg0.g2_alt3();
            const var77 = AngleConversion.method_1384(arg0.g2_alt3());
            this.method_1877(var69, var70, var71, var72, var75, var76, var77);
            var8 ^= UpdateMask.NPC_FORCE_MOVEMENT;
        }
        if ((var8 & UpdateMask.NPC_TINT) !== 0) {
            const var78 = arg0.g1s_alt1();
            const var79 = arg0.g1s_alt2();
            const var80 = arg0.g1s_alt2();
            const var81 = arg0.g1_alt2();
            const var82 = arg0.g2_alt3();
            const var83 = arg0.g2();
            var8 ^= UpdateMask.NPC_TINT;
        }
        if ((var8 & UpdateMask.NPC_SPOTANIM_2) !== 0) {
            let var84 = arg0.g2_alt2();
            if (var84 === 65535) {
                var84 = -1;
            }
            const var85 = arg0.g4s();
            let var86 = var85 >> 16;
            var86 <<= MapConstants.TILE_BITS_SCALE;
            const var87 = var85 & 65535;
            const var88 = arg0.g1_alt3();
            const var89 = ((var88 & 7) * Math.PI) / 4;
            let var90 = (var88 >> 3) & 15;
            if (var90 === 15) {
                var90 = -1;
            }
            const var91 = ((var88 >> 7) & 1) === 1;
            (
                this.field_1686 as typeof this.field_1686 & {
                    spotAnimationList: {
                        method_1971: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: NPCEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var84, var86, var87, var89, var90, var91, this, 2, var10);
            var8 ^= UpdateMask.NPC_SPOTANIM_2;
        }
        if ((var8 & UpdateMask.NPC_BODY_CUSTOMISATION) !== 0) {
            if (arg1!.field_2288 === undefined) {
                var1 = arg0;
            } else {
                var1 = arg1!.field_2288;
            }
            var2 = var1.getPos();
            const var92 = var1.g1_alt3();
            if ((var92 & 1) === 1) {
                this.method_2756(undefined);
                var8 ^= UpdateMask.NPC_BODY_CUSTOMISATION;
            } else {
                var3 = var1.gsize2();
                if (this.field_1664 === null) {
                    if (arg1!.field_2288 === undefined) {
                        arg1!.field_2288 = new Packet(var3 + 3);
                        const var93: {
                            // 858 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var1.gArrayBuffer;
                        var1.setPos(var2);
                        var93.call(var1, arg1!.field_2288.getData(), 0, var3 + 3);
                    }
                    arg1!.field_2288.setPos(0);
                    var9 = false;
                } else {
                    let var94: number[] | undefined = undefined;
                    let var95: number[] | undefined = undefined;
                    let var96: number[][] | undefined = undefined;
                    let var97: number[][] | undefined = undefined;
                    if ((var92 & 2) === 2) {
                        const var98 = this.field_1664!.getModels$1().length;
                        var94 = new Array<number>(var98);
                        if ((var92 & 16) === 16) {
                            var95 = new Array<number>(var98);
                            var96 = new Array<number[]>(var98);
                            var97 = new Array<number[]>(var98);
                        }
                        for (let var99 = 0; var99 < var98; var99++) {
                            var94[var99] = var1.gSmart2or4null();
                            if ((var92 & 16) === 16 && var94[var99] !== -1) {
                                var95![var99] = var1.gFloat();
                                if (var96![var99] === undefined) {
                                    var96![var99] = new Array<number>(3);
                                }
                                for (let var100 = 0; var100 < 3; var100++) {
                                    var96![var99][var100] = var1.g2s_alt1();
                                }
                                if (var97![var99] === undefined) {
                                    var97![var99] = new Array<number>(3);
                                }
                                for (let var101 = 0; var101 < 3; var101++) {
                                    var97![var99][var101] = var1.g2s_alt3();
                                    if (var101 === 1) {
                                        var97![var99][var101] = -var97![var99][var101];
                                    }
                                }
                            }
                        }
                    }
                    let var102: number[] | undefined = undefined;
                    if ((var92 & 4) === 4) {
                        let var103 = 0;
                        const var104 = this.field_1664!.getRecolD() as {
                            // 858 obf: bootstrap.length
                            length: number;
                        };
                        if (var104 !== null) {
                            var103 = var104.length;
                        }
                        var102 = new Array<number>(var103);
                        for (let var105 = 0; var105 < var103; var105++) {
                            var102[var105] = var1.g2_alt2();
                        }
                    }
                    let var106: number[] | undefined = undefined;
                    if ((var92 & 8) === 8) {
                        let var107 = 0;
                        const var108 = this.field_1664!.getRetexD() as {
                            // 858 obf: bootstrap.length
                            length: number;
                        };
                        if (var108 !== null) {
                            var107 = var108.length;
                        }
                        var106 = new Array<number>(var107);
                        for (let var109 = 0; var109 < var107; var109++) {
                            var106[var109] = var1.g2_alt3();
                        }
                    }
                    const var110 = NPCTypeCustomisation.method_1782();
                    this.method_2756(
                        (
                            NPCTypeCustomisation as ((arg0: {
                                field_1149: number;
                                field_1660: number[] | undefined;
                                field_1661: number[] | undefined;
                                field_1662: number[][] | undefined;
                                field_1663: number[][] | undefined;
                                recol_d: number[] | undefined;
                                retextureTo: number[] | undefined;
                            }) => {
                                method_1499: () => unknown;
                                method_1784: (arg0: unknown) => void;
                                getModels$0: () => undefined;
                                method_1785: () => undefined;
                                method_1786: () => undefined;
                                method_1787: () => undefined;
                                getRecolD: () => undefined;
                                getRetexD: () => undefined;
                            }) &
                                typeof NPCTypeCustomisation
                        )({
                            field_1149: var110,
                            field_1660: var94,
                            field_1661: var95,
                            field_1662: var96,
                            field_1663: var97,
                            recol_d: var102,
                            retextureTo: var106
                        })
                    );
                    var8 ^= UpdateMask.NPC_BODY_CUSTOMISATION;
                    this.method_1244();
                }
            }
        }
        if ((var8 & UpdateMask.NPC_BASE_ANIMATION_SET) !== 0) {
            const var111 = arg0.g2_alt2();
            if (var111 === 65535) {
                this.method_1888(-1);
            } else {
                this.method_1888(var111);
            }
            var8 ^= UpdateMask.NPC_BASE_ANIMATION_SET;
        }
        if ((var8 & UpdateMask.NPC_SPOTANIM_1) !== 0) {
            let var112 = arg0.g2_alt3();
            if (var112 === 65535) {
                var112 = -1;
            }
            const var113 = arg0.g4s_alt3();
            let var114 = var113 >> 16;
            var114 <<= MapConstants.TILE_BITS_SCALE;
            const var115 = var113 & 65535;
            const var116 = arg0.g1();
            const var117 = ((var116 & 7) * Math.PI) / 4;
            let var118 = (var116 >> 3) & 15;
            if (var118 === 15) {
                var118 = -1;
            }
            const var119 = ((var116 >> 7) & 1) === 1;
            (
                this.field_1686 as typeof this.field_1686 & {
                    spotAnimationList: {
                        method_1971: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: NPCEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var112, var114, var115, var117, var118, var119, this, 1, var10);
            var8 ^= UpdateMask.NPC_SPOTANIM_1;
        }
        if ((var8 & UpdateMask.NPC_COMBAT_LEVEL) !== 0) {
            let var120: number;
            if (arg1!.field_2289 === undefined) {
                var120 = arg0.g2_alt3();
            } else {
                var120 = arg1!.field_2289;
            }
            if (var120 === 65535) {
                if (this.field_1664 === null) {
                    if (arg1!.field_2289 === undefined) {
                        arg1!.field_2289 = var120;
                    }
                    var9 = false;
                } else {
                    this.vislevel = this.field_1664!.getVisLevel();
                    var8 ^= UpdateMask.NPC_COMBAT_LEVEL;
                }
            } else {
                this.vislevel = var120;
                var8 ^= UpdateMask.NPC_COMBAT_LEVEL;
            }
        }
        if ((var8 & UpdateMask.NPC_TYPE) !== 0) {
            this.method_2762(arg0.gSmart2or4null());
            var8 ^= UpdateMask.NPC_TYPE;
        }
        if ((var8 & UpdateMask.NPC_SPOTANIM_0) !== 0) {
            let var121 = arg0.g2_alt3();
            if (var121 === 65535) {
                var121 = -1;
            }
            const var122 = arg0.g4s_alt2();
            let var123 = var122 >> 16;
            var123 <<= MapConstants.TILE_BITS_SCALE;
            const var124 = var122 & 65535;
            const var125 = arg0.g1_alt3();
            const var126 = ((var125 & 7) * Math.PI) / 4;
            let var127 = (var125 >> 3) & 15;
            if (var127 === 15) {
                var127 = -1;
            }
            const var128 = ((var125 >> 7) & 1) === 1;
            (
                this.field_1686 as typeof this.field_1686 & {
                    spotAnimationList: {
                        method_1971: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: NPCEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var121, var123, var124, var126, var127, var128, this, 0, var10);
            var8 ^= UpdateMask.NPC_SPOTANIM_0;
        }
        if ((var8 & UpdateMask.NPC_VAR_RESET) !== 0) {
            let var129: boolean = true;

            if (arg1!.field_2290 === undefined) {
                var3 = arg0.gsize2();
                var2 = arg0.getPos();
                var1 = arg0;
            } else {
                var1 = arg1!.field_2290;
            }
            const var130: Record<number, unknown> = {};
            const var131: {
                // 858 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var1.gArrayBuffer;
            const var132 = var1.g1.call(var1);
            for (let var133 = 0; var133 < var132; var133++) {
                const var4:
                    | {
                          // 858 obf: bootstrap.decode
                          decode: (arg0: Packet) => unknown;
                      }
                    | ReturnType<typeof BaseVarType.getByID> = BaseVarType.getByID(var1.g1_alt3());
                var5 = var1.g2.call(var1);
                const var134: {
                    // 858 obf: bootstrap._jbz
                    getScriptVarType: () => { baseVarType: unknown };
                } = (
                    this.field_1686.configProvider as { getConfigType: (arg0: number, arg1: number) => unknown } & {
                        getVarType: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 858 obf: bootstrap._jbz
                            getScriptVarType: () => { baseVarType: unknown };
                        };
                    }
                ).getVarType(VarDomainType.NPC, var5);
                if (var134 === null) {
                    if (arg1!.field_2290 === undefined) {
                        arg1!.field_2290 = new Packet(var3);
                        var1.setPos(var2!);
                        var131.call(var1, arg1!.field_2290.getData(), 0, var3);
                    }
                    arg1!.field_2290.setPos(0);
                    var129 = false;
                    var9 = false;
                    break;
                }
                if (var134 === undefined || var134.getScriptVarType().baseVarType !== var4) {
                    throw new Error('1521 ');
                } else {
                    var6 = var4!.decode(var1);
                }
                var130[var5] = var6;
            }
            if (var129) {
                const var135 = this.method_1865() as {
                    // 858 obf: bootstrap._mpt
                    method_641: (arg0: number, arg1: undefined) => void;

                    // 858 obf: bootstrap.clear
                    clear: () => void;
                };
                var135.clear();
                for (var5 in var130) {
                    (
                        var135.method_641 as ((arg0: string, arg1: undefined) => void) & typeof var135.method_641 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var135.method_641)
                    )(var5, var130[var5]);
                }
                var8 ^= UpdateMask.NPC_VAR_RESET;
            }
        }
        if ((var8 & UpdateMask.NPC_SPOTANIM_3) !== 0) {
            let var136 = arg0.g2();
            if (var136 === 65535) {
                var136 = -1;
            }
            const var137 = arg0.g4s_alt1();
            let var138 = var137 >> 16;
            var138 <<= MapConstants.TILE_BITS_SCALE;
            const var139 = var137 & 65535;
            const var140 = arg0.g1_alt2();
            const var141 = ((var140 & 7) * Math.PI) / 4;
            let var142 = (var140 >> 3) & 15;
            if (var142 === 15) {
                var142 = -1;
            }
            const var143 = ((var140 >> 7) & 1) === 1;
            (
                this.field_1686 as typeof this.field_1686 & {
                    spotAnimationList: {
                        method_1971: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: NPCEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var136, var138, var139, var141, var142, var143, this, 3, var10);
            var8 ^= UpdateMask.NPC_SPOTANIM_3;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_2284 = var8;
            return arg1;
        }
    }

    // 858 obf: bootstrap.bon._ojr
    method_1211(): boolean {
        if (this.field_2293 !== null && this.field_2293.isMultiNPC() === true) {
            const var1 = (this.field_2293.getMultiNPC as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_2293.getMultiNPC)(
                (this.field_1686 as typeof this.field_1686 & { gameState: unknown }).gameState,
                (this.field_1686 as typeof this.field_1686 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.bon._jf
    method_1122(): void;
    method_1122(this: NPCEntity): void {
        let var1 = this.field_2293;
        if (var1 !== null && var1.isMultiNPC() === true) {
            var1 = (var1.getMultiNPC as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.getMultiNPC)(
                (this.field_1686 as typeof this.field_1686 & { gameState: unknown }).gameState,
                (this.field_1686 as typeof this.field_1686 & { gameState: unknown }).gameState
            ) as {
                getBAS: () => number;
                isMultiNPC: () => unknown;
                getMultiNPC: () => unknown;
                getFollower: () => unknown;
                getDrawAbove: () => unknown;
                getDrawBelow: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.BASTYPE.groupId, this.method_1889());
            if (var2 !== null) {
                const var3 = this.method_1879().method_1241();
                if (var3 !== null) {
                    const var4 = var3.method_1217();
                    let var5 = (var1 as typeof var1 & { getBackgroundSoundWalk: () => number }).getBackgroundSoundWalk();
                    if (var4 === -1 || var3.method_1220()) {
                        var5 = (var1 as typeof var1 & { getBackgroundSoundReady: () => number }).getBackgroundSoundReady();
                    } else if (var4 === (var2 as typeof var2 & { getRunAnim: () => unknown }).getRunAnim() || var4 === (var2 as typeof var2 & { getRunAnimB: () => unknown }).getRunAnimB() || var4 === (var2 as typeof var2 & { getRunAnimL: () => unknown }).getRunAnimL() || var4 === (var2 as typeof var2 & { getRunAnimR: () => unknown }).getRunAnimR()) {
                        var5 = (var1 as typeof var1 & { getBackgroundSoundRun: () => number }).getBackgroundSoundRun();
                    } else if (var4 === (var2 as typeof var2 & { getCrawlAnim: () => unknown }).getCrawlAnim() || var4 === (var2 as typeof var2 & { getCrawlAnimB: () => unknown }).getCrawlAnimB() || var4 === (var2 as typeof var2 & { getCrawlAnimL: () => unknown }).getCrawlAnimL() || var4 === (var2 as typeof var2 & { getCrawlAnimR: () => unknown }).getCrawlAnimR()) {
                        var5 = (var1 as typeof var1 & { getBackgroundSoundCrawl: () => number }).getBackgroundSoundCrawl();
                    }

                    if (this.field_1099 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.createSound as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1088: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_921: () => number } | undefined) &
                                typeof SoundSystem.createSound
                        )(
                            SoundType.field_961,
                            var5,
                            1,
                            (var1 as typeof var1 & { getBackgroundSoundVolume: () => number }).getBackgroundSoundVolume(),
                            SubBussType.NPC_ANIMATION_SUB,
                            this,
                            SoundShape.field_1036,
                            {
                                field_1088: (var1 as typeof var1 & { getBackgroundSoundSize: () => number }).getBackgroundSoundSize(),
                                maxDistance: (var1 as typeof var1 & { getBackgroundSoundRange: () => number }).getBackgroundSoundRange()
                            },
                            (this.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation(),
                            this.getLevel()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1092 as ((arg0: unknown) => void) & typeof this.method_1092)(var6);
                        }
                    }
                }
            }
        }
        this.method_1124();
    }

    // 858 obf: bootstrap.bon._ojt
    method_1885(): number;
    method_1885(this: NPCEntity): number {
        if (this.field_2293 === null || this.field_1664 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_1688: number }).field_1688;
        }
        const var1 = this.field_1686.getUserDetails();
        let var2 = 0;
        if ((this.field_1686 as typeof this.field_1686 & { hintArrowList: { method_2766: (arg0: NPCEntity) => unknown } }).hintArrowList.method_2766(this)) {
            var2 += 2048;
        }
        if (!this.method_1886()) {
            var2++;
        }
        if (this.method_1878().method_1831()) {
            var2 += 2;
        }
        if (this.method_1868() < 5) {
            var2 += (5 - this.method_1868()) << 2;
        }
        const var3 = (
            this.field_1686.mainLogicManager as { method_1927: (arg0: unknown) => void } & { method_1974: () => number }
        ).method_1974();
        if (var3 === DrawOrder.field_1729) {
            if (this.field_2293.getFollower()) {
                var2 += 64;
            } else {
                var2 += 128;
            }
        } else if (var3 === DrawOrder.field_1730) {
            if (this.field_2293.getFollower()) {
                var2 += 32;
            } else {
                var2 += 64;
            }
        }

        if (this.field_2293.getDrawAbove()) {
            var2 += 1024;
        } else if (!this.field_2293.getDrawBelow()) {
            var2 += 256;
        }

        if (var1 !== undefined && (var1 as typeof var1 & { method_1975: () => number }).method_1975() === this.getParentLayer$0()) {
            var2 += 2047;
        }
        return var2 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
