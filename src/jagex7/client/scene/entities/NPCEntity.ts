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
import { class_36 } from '../../../unidentified/class_36';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fwt = getOverlayHeight
// Candidate method: _oia = getHeadIcons
// Candidate method: _oid = setHeadIcons

// 854 obf: bootstrap.beh.a
const field_6612 = false;
// 854 obf: bootstrap.beh.d
const field_6613 = 8;
// 854 obf: bootstrap.beh.b
const field_6614 = new Int32Array(MoveSpeed.field_2207);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_2624'
    | 'method_2116'
    | 'method_3835'
    | 'method_1482'
    | 'method_2064'
    | 'method_2063'
    | 'method_2066'
    | 'method_2065'
    | 'method_1467'
    | 'method_3817'
    | 'method_1483'
    | 'method_3833'
> = PathingEntity;
// 854 obf: bootstrap.beh
export class NPCEntity extends NPCEntityBase {
    // 854 obf: bootstrap.beh._ogt
    field_4038: number;
    // 854 obf: bootstrap.beh._ogu
    field_4039: number;
    // 854 obf: bootstrap.beh._ogv
    field_4040: {
        method_2042: () => number;
        method_2058: () => unknown;
        method_2060: () => unknown;
        method_2045: () => unknown;
        method_2046: () => unknown;
        method_2047: () => unknown;
    } | null;
    // 854 obf: bootstrap.beh._ial
    field_2009:
        | {
              headicon_id: unknown;
              headicon_subid: unknown;
              method_2032: () => number;
              method_2042: () => number;
              method_1482: () => number;
              method_1678: () => Float32Array;
              method_2040: () => number;
              method_2043: () => number;
              method_2044: () => number;
              getName: () => unknown;
              method_2030: () => number;
              method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2066: (arg0: unknown, arg1: null | undefined) => unknown;
              method_2065: (arg0: null | undefined) => unknown;
              method_2041: () => number;
              method_1684: () => unknown;
              method_2010: () => { length: number };
              method_2008: () => unknown;
              method_2009: () => unknown;
              method_2035: () => { length: number };
          }
        | null
        | undefined;
    // 854 obf: bootstrap.beh._ogx
    field_4041: number;
    // 854 obf: bootstrap.beh._ogy
    field_4042: number[];
    // 854 obf: bootstrap.beh._oha
    field_4043: unknown[];
    // 854 obf: bootstrap.beh._ohc
    field_2210: number;
    // 854 obf: bootstrap.beh._ohd
    field_4044:
        | {
              getSpriteId: () => unknown;
              method_403: () => unknown;
              method_2232: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_3814: (arg0: number[], arg1: number[]) => void;
              method_3815: (
                  arg0: {
                      headicon_id: unknown;
                      headicon_subid: unknown;
                      method_2032: () => number;
                      method_2042: () => number;
                      method_1482: () => number;
                      method_1678: () => Float32Array;
                      method_2040: () => number;
                      method_2043: () => number;
                      method_2044: () => number;
                      getName: () => unknown;
                      method_2030: () => number;
                      method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_2066: (arg0: unknown, arg1: null | undefined) => unknown;
                      method_2065: (arg0: null | undefined) => unknown;
                      method_2041: () => number;
                      method_1684: () => unknown;
                      method_2010: () => { length: unknown };
                      method_2008: () => unknown;
                      method_2009: () => unknown;
                      method_2035: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 854 obf: bootstrap.beh._ohe
    field_4045: (null | undefined)[] | undefined;
    // 854 obf: bootstrap.beh._oik
    field_4046!: EntityIcon;
    // 854 obf: bootstrap.beh._ohf
    field_4047: unknown;
    // 854 obf: bootstrap.beh._ohg
    field_4048: { method_128: () => void } | null;
    // 854 obf: bootstrap.beh._ohh
    field_4049: unknown;
    // 854 obf: bootstrap.beh._ohj
    field_4050: { method_128: () => void } | null;
    // 854 obf: bootstrap.beh._ohl
    field_4051: unknown;
    // 854 obf: bootstrap.beh._ohn
    field_4052: null | undefined;

    // 854 obf: bootstrap.beh.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._ftn
        field_435: number;
        // 854 mapped synthetic member
        node: GraphNode;
        // 854 mapped synthetic member
        parent: unknown;
        // 854 obf: bootstrap._cku
        world: unknown;
        // 854 mapped synthetic member
        level: number;
        // 854 obf: bootstrap._hq
        field_2833: unknown;
        // 854 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_435 = EntityType.field_1042;
        super(arg0);
        this.field_4038 = -1;
        this.field_4039 = -1;
        this.field_4040 = null;
        this.field_2009 = null;
        this.field_4041 = 0;
        this.field_4042 = new Array<number>(NPCConstants.field_3943);
        this.field_4043 = new Array<unknown>(NPCConstants.field_3943);
        this.field_2210 = 0;
        this.field_4044 = undefined;
        this.field_4045 = undefined;
        this.field_4046;
        this.field_4047 = null;
        this.field_4048 = null;
        this.field_4049 = null;
        this.field_4050 = null;
        this.field_4051 = undefined;
        this.field_4052 = undefined;
    }

    // 854 obf: bootstrap.beh._oho
    method_3525(): number {
        return this.field_4038;
    }

    // 854 obf: bootstrap.beh._ohp
    method_3871(): unknown {
        return this.field_4040;
    }

    // 854 obf: bootstrap.beh._ohq
    method_2114(): unknown {
        return this.field_2009;
    }

    // 854 obf: bootstrap.beh._hjo
    method_2624(): number {
        return this.method_2312() + 1;
    }

    // 854 obf: bootstrap.beh._ohs
    method_3872(arg0: number, arg1: number, arg2: number): void {
        this.field_4042[arg0] = arg1;
        this.field_4043[arg0] = arg2;
    }

    // 854 obf: bootstrap.beh._oht
    method_3671(arg0: number): number {
        return this.field_4042[arg0];
    }

    // 854 obf: bootstrap.beh._ohu
    method_3672(arg0: number): unknown {
        return this.field_4043[arg0];
    }

    // 854 obf: bootstrap.beh._ohv
    method_2030(): number {
        return this.field_2210;
    }

    // 854 obf: bootstrap.beh._ohw
    method_3320(): unknown {
        return VarDomainType.field_1042;
    }

    // 854 obf: bootstrap.beh._ohx
    method_3873(): unknown {
        return this.field_4044;
    }

    // 854 obf: bootstrap.beh._ohy
    method_3874(arg0: unknown): void {
        this.field_4044 = arg0 as
            | {
                  getSpriteId: () => unknown;
                  method_403: () => unknown;
                  method_2232: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_3814: (arg0: number[], arg1: number[]) => void;
                  method_3815: (
                      arg0: {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2032: () => number;
                          method_2042: () => number;
                          method_1482: () => number;
                          method_1678: () => Float32Array;
                          method_2040: () => number;
                          method_2043: () => number;
                          method_2044: () => number;
                          getName: () => unknown;
                          method_2030: () => number;
                          method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2066: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_2065: (arg0: null | undefined) => unknown;
                          method_2041: () => number;
                          method_1684: () => unknown;
                          method_2010: () => { length: unknown };
                          method_2008: () => unknown;
                          method_2009: () => unknown;
                          method_2035: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_4045 === undefined) {
            this.field_4045 = new Array<null | undefined>(field_6613);
        }
    }

    // 854 obf: bootstrap.beh._oia
    method_2116(): (null | undefined)[] | null | undefined {
        if (this.field_4045 !== undefined) {
            const var1 = this.field_4044 !== undefined ? this.field_4044.getSpriteId() : this.field_2009!.headicon_id;
            const var2 = this.field_4044 !== undefined ? this.field_4044.method_403() : this.field_2009!.headicon_subid;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_4045[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.method_2106((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_4045[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_4045[var3] = undefined;
                    } else {
                        this.field_4045[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_4045;
            }
        }
        return null;
    }

    // 854 obf: bootstrap.beh._oib
    method_3795(arg0: number, arg1: number, arg2: number): void {
        if (this.field_4044 === undefined) {
            if (this.field_2009 !== null && this.field_2009 !== undefined) {
                this.method_3874(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_2009: this.field_2009
                    })
                );
            } else {
                this.method_3874(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3945: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_3945: true })
                );
            }
        }
        this.field_4044!.method_2232(arg0, arg1, arg2);
    }

    // 854 obf: bootstrap.beh._oid
    method_3875(arg0: number[], arg1: number[]): undefined {
        if (this.field_4044 === undefined) {
            if (this.field_2009 !== null && this.field_2009 !== undefined) {
                this.method_3874(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_2009: this.field_2009
                    })
                );
            } else {
                this.method_3874(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3944: number[]; field_3056: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_3944: arg0,
                        field_3056: arg1
                    })
                );
                return;
            }
        }
        this.field_4044!.method_3814(arg0, arg1);
    }

    // 854 obf: bootstrap.beh._oii
    method_2111(): EntityIcon | undefined {
        if (this.field_4046 !== undefined) {
            return this.field_4046;
        }
        if (this.field_2009 === undefined || this.field_2009 === null) {
            return undefined;
        }
        let var1 = this.field_2009;
        if (this.field_2009.method_2032() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_2042: () => number;
                      method_2058: () => unknown;
                      method_2060: () => unknown;
                      method_2045: () => unknown;
                      method_2046: () => unknown;
                      method_2047: () => unknown;
                  }
                | null) = this.field_4040;
        }
        if (var1.method_2032() === -1) {
            return undefined;
        }
        this.field_4046 = new EntityIcon({
            graphic: var1.method_2032(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_4046;
    }

    // 854 obf: bootstrap.beh._oil
    method_3876(arg0: number): void {
        this.field_4041 = arg0;
    }

    // 854 obf: bootstrap.beh._oim
    method_3877(): number {
        return this.field_4041;
    }

    // 854 obf: bootstrap.beh._oin
    method_3835(): number {
        if (this.field_4024 !== -1) {
            return this.field_4024;
        }
        let var1 = -1;
        if (this.field_2009 !== undefined) {
            var1 = this.field_2009!.method_2042();
        }
        if (var1 === -1 && this.field_4040 !== null) {
            var1 = this.field_4040.method_2042();
        }
        return var1;
    }

    // 854 obf: bootstrap.beh._fwt
    method_1482(): number {
        let var1 = -1;
        if (this.field_2009 !== null && this.field_2009 !== undefined) {
            var1 = this.field_2009.method_1482();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_3860();
        }
    }

    // 854 obf: bootstrap.beh._oio
    method_3878(arg0: unknown): void {
        this.field_4051 = arg0;
    }

    // 854 obf: bootstrap.beh._oiq
    method_3879(): unknown {
        return this.field_4051;
    }

    // 854 obf: bootstrap.beh._oir
    method_3880(arg0: unknown): void {
        this.field_4052 = arg0 as null | undefined;
    }

    // 854 obf: bootstrap.beh._oit
    method_3881(): null | undefined {
        return this.field_4052;
    }

    // 854 obf: bootstrap.beh._oiv
    method_3882(
        arg0?: {
            // 854 obf: bootstrap._kfe
            method_129: () => void;

            // 854 obf: bootstrap._fvc
            method_89: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_129();
            let var1: AABB | Float32Array = this.field_2009!.method_1678();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1458(var1);
            } else {
                var1 = arg0.method_89();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_2009 !== undefined) {
                        const var2 = this.field_2009!.method_2040();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1458(var1);
                }
            }
        }
        if (this.field_4048 !== null && this.field_4048 !== undefined) {
            this.field_4048.method_128();
        }
        (this.field_4048 as
            | { method_128: () => void }
            | {
                  // 854 obf: bootstrap._kfe
                  method_129: () => void;

                  // 854 obf: bootstrap._fvc
                  method_89: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 854 obf: bootstrap.beh._oiw
    method_3883(
        arg0?: {
            // 854 obf: bootstrap._kfe
            method_129: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_129();
        }
        if (this.field_4050 !== null && this.field_4050 !== undefined) {
            this.field_4050.method_128();
        }
        (this.field_4050 as
            | { method_128: () => void }
            | {
                  // 854 obf: bootstrap._kfe
                  method_129: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 854 obf: bootstrap.beh._meb
    method_1652(): void {
        this.method_3839();
        this.field_4047 = null;
        this.method_3882(null);
        this.field_4049 = null;
        this.method_3883(null);
    }

    // 854 obf: bootstrap.beh._oiy
    method_3884(arg0: number): void {
        if (this.field_4038 !== arg0 && (this.field_2833 as typeof this.field_2833 & { field_2344: { isOpen: () => unknown } }).field_2344.isOpen() && (this.field_2833 as typeof this.field_2833 & { field_2344: { method_3889: (arg0: number) => unknown } }).field_2344.method_3889(this.method_2312())) {
            (this.field_2833 as typeof this.field_2833 & { field_2344: { method_3652: () => void } }).field_2344.method_3652();
        }
        if (this.field_4038 !== arg0) {
            this.field_2009 = this.field_4040 = null;
        }
        this.field_4038 = arg0;
        const var1 = (this.method_2043() * MapConstants.field_982) / 2;
        const var2 = (this.method_2043() * MapConstants.field_982) / 2;
        this.method_1458(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_995, var2])));
        this.method_1652();
        this.field_4044 = undefined;
        this.field_4045 = undefined;
    }

    // 854 obf: bootstrap.beh._oiz
    method_3885(): void {
        let var1 = this.field_2009!.method_2042();
        if (var1 === -1 && this.field_4040 !== null) {
            var1 = this.field_4040.method_2042();
        }
        this.method_3834(var1);
        this.method_3845(this.field_2009!.method_2043());
        this.method_3797(this.field_2009!.method_2044() * SequenceConstants.field_1641);
        this.method_2789(this.field_2009!.getName());
        this.field_2210 = this.field_2009!.method_2030();
        if (this.field_4044 !== undefined) {
            (this.field_4044.method_3815 as ((arg0: unknown) => void) & typeof this.field_4044.method_3815)(this.field_2009);
        } else if (this.field_2009!.headicon_id !== undefined) {
            this.field_4045 = new Array<null | undefined>(field_6613);
        } else {
            this.field_4045 = undefined;
        }

        let var2: AABB | Float32Array = this.field_2009!.method_1678();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1458(var2);
        } else {
            const var3 = this.field_2009!.method_2040();
            if (var3 > 0) {
                (this.method_89() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 854 obf: bootstrap.beh._oja
    method_3886(): undefined {
        if (this.field_4040 === null && this.field_4038 !== -1) {
            this.field_4040 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_596.field_587, this.field_4038) as {
                method_2042: () => number;
                method_2058: () => unknown;
                method_2060: () => unknown;
                method_2045: () => unknown;
                method_2046: () => unknown;
                method_2047: () => unknown;
            } | null;
            if (this.field_4040 === null) {
                return;
            }
            if (this.field_4040.method_2058()) {
                this.field_2009 = this.field_4040.method_2060() as {
                    headicon_id: unknown;
                    headicon_subid: unknown;
                    method_2032: () => number;
                    method_2042: () => number;
                    method_1482: () => number;
                    method_1678: () => Float32Array;
                    method_2040: () => number;
                    method_2043: () => number;
                    method_2044: () => number;
                    getName: () => unknown;
                    method_2030: () => number;
                    method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2066: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_2065: (arg0: null | undefined) => unknown;
                    method_2041: () => number;
                    method_1684: () => unknown;
                    method_2010: () => { length: number };
                    method_2008: () => unknown;
                    method_2009: () => unknown;
                    method_2035: () => { length: number };
                } | null;
                if (this.field_2009 === undefined) {
                    return;
                }
                if (this.field_2009 === null) {
                    this.field_4040 = null;
                    return;
                }
            } else {
                (this.field_2009 as
                    | typeof this.field_2009
                    | {
                          method_2042: () => number;
                          method_2058: () => unknown;
                          method_2060: () => unknown;
                          method_2045: () => unknown;
                          method_2046: () => unknown;
                          method_2047: () => unknown;
                      }) = this.field_4040;
            }
            this.method_3885();
        }
    }

    // 854 obf: bootstrap.beh._ojb
    method_2064(): { method_128: () => void } | null | undefined {
        if (this.field_4048 !== null) {
            return this.field_4048;
        }
        this.method_3886();
        if (this.field_2009 === null) {
            return null;
        }
        if (this.field_2009 === undefined) {
            return undefined;
        }
        this.method_3882(
            (
                this.field_2009.method_2064 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 854 obf: bootstrap._kfe
                          method_129: () => void;

                          // 854 obf: bootstrap._fvc
                          method_89: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_2009.method_2064
            )(this.field_2833.field_261, this.field_2833.field_1679, this.method_3887(), this.field_4051)
        );
        return this.field_4048;
    }

    // 854 obf: bootstrap.beh._kis
    method_2063(): unknown {
        if (this.field_4047 !== null) {
            return this.field_4047;
        }
        this.method_3886();
        if (this.field_2009 === null) {
            return null;
        }
        if (this.field_2009 === undefined) {
            return undefined;
        }
        this.field_4047 = (
            this.field_2009.method_2063 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_2009.method_2063
        )(this.field_2833.field_261, this.field_2833.field_1679, this.method_3887(), this.field_4051);
        return this.field_4047;
    }

    // 854 obf: bootstrap.beh._ojd
    method_3887(): number {
        return AssetPriority.field_1483;
        const var1 = this.method_2117().method_2122();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_1990() > this.field_2833.field_2329.method_2107()) {
                return AssetPriority.field_1483;
            }
        }
        return AssetPriority.field_1492;
    }

    // 854 obf: bootstrap.beh._ojf
    method_2066(): { method_128: () => void } | null | undefined {
        if (this.field_4050 !== null) {
            return this.field_4050;
        }
        this.method_3886();
        if (this.field_2009 === null) {
            return null;
        }
        if (this.field_2009 === undefined) {
            return undefined;
        }
        this.method_3883(
            this.field_2009.method_2066(this.field_2833.field_261, this.field_4052) as
                | {
                      // 854 obf: bootstrap._kfe
                      method_129: () => void;
                  }
                | null
                | undefined
        );
        return this.field_4050;
    }

    // 854 obf: bootstrap.beh._kiw
    method_2065(): unknown {
        if (this.field_4049 !== null) {
            return this.field_4049;
        }
        this.method_3886();
        if (this.field_2009 === null) {
            return null;
        }
        if (this.field_2009 === undefined) {
            return undefined;
        }
        this.field_4049 = this.field_2009.method_2065(this.field_4052);
        return this.field_4049;
    }

    // 854 obf: bootstrap.beh._ojg
    method_2332(arg0: string, arg1: number, arg2: number): void {
        this.method_3832(
            new EntityChatLine({
                text: arg0,
                field_3139: arg1,
                field_3932: arg2,
                field_3933:
                    Date.now() +
                    1e3 *
                        (
                            this.field_2833.field_2329.getGraphicsDefaults() as { method_2356: () => unknown } & {
                                method_2943: () => number;
                            }
                        ).method_2943(),
                field_2833: this.field_2833
            })
        );
    }

    // 854 obf: bootstrap.beh._jh
    method_1467(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1467(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1468(arg0)) {
            if (this.field_4040 === null) {
                this.method_1470(false);
                return;
            }
            const var1 = this.field_4040.method_2060();
            if (var1 === undefined) {
                this.method_302();
                this.field_2009 = var1;
                this.field_4039 = -1;
            } else if (var1 !== null && (this.method_2064() === null || this.field_4039 !== (var1 as typeof var1 & { method_798: () => number }).method_798())) {
                if (this.field_4040.method_2058()) {
                    this.method_302();
                }
                this.field_2009 = var1 as
                    | {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2032: () => number;
                          method_2042: () => number;
                          method_1482: () => number;
                          method_1678: () => Float32Array;
                          method_2040: () => number;
                          method_2043: () => number;
                          method_2044: () => number;
                          getName: () => unknown;
                          method_2030: () => number;
                          method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2066: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_2065: (arg0: null | undefined) => unknown;
                          method_2041: () => number;
                          method_1684: () => unknown;
                          method_2010: () => { length: number };
                          method_2008: () => unknown;
                          method_2009: () => unknown;
                          method_2035: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_4039 = (var1 as typeof var1 & { method_798: () => number }).method_798();
                this.method_3885();
            }

            if (this.field_2009 === null || this.field_2009 === undefined) {
                this.method_1470(false);
                return;
            }
            if (this.field_4009[3] > 0) {
                if (this.field_2009.method_2041() > 0) {
                    this.method_3824(this.field_2009.method_2041());
                } else {
                    this.field_4009[3] = 0;
                }
            }
            this.method_3844(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_703();
            const var3 = var2!.method_126(EffectId.field_87);
            if (var3 && !this.field_2009.method_1684()) {
                this.method_1472(false);
                return;
            }
            if (!this.method_1469()) {
                return;
            }
        } else if (!this.method_1469()) {
            return;
        }

        this.method_3844(null, arg1, arg2, arg3, arg4);
        if (!this.method_1471()) {
            return;
        }
        if (ReflectionManager.method_344()) {
            if (!this.field_1715) {
                this.field_1715 = (this.method_1450() as { method_1712: (arg0: NPCEntity) => boolean }).method_1712(this);
            }
            if (!this.method_1473()) {
                this.method_1472(false);
                return;
            }
        }
    }

    // 854 obf: bootstrap.beh._ojh
    method_3888(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3978) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3986) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_3994) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 854 obf: bootstrap.beh._ojj
    method_3817(
        arg0: Packet,
        arg1?: {
            // 854 obf: bootstrap._ojk
            field_4031: number;
            // 854 obf: bootstrap._ie
            field_1663: AnimationDependencies;
            // 854 obf: bootstrap._ojm
            field_4032: string;
            // 854 obf: bootstrap._ojn
            field_4033: Packet;
            // 854 obf: bootstrap._ojo
            field_4034: Packet;
            // 854 obf: bootstrap._ojp
            field_4035: Packet;
            // 854 obf: bootstrap._ojq
            field_4036: Packet;
            // 854 obf: bootstrap._ojs
            field_4037: number;
        }
    ): unknown;
    method_3817(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 854 obf: bootstrap._ojk
            field_4031: number;
            // 854 obf: bootstrap._ie
            field_1663: AnimationDependencies;
            // 854 obf: bootstrap._ojm
            field_4032: string;
            // 854 obf: bootstrap._ojn
            field_4033: Packet;
            // 854 obf: bootstrap._ojo
            field_4034: Packet;
            // 854 obf: bootstrap._ojp
            field_4035: Packet;
            // 854 obf: bootstrap._ojq
            field_4036: Packet;
            // 854 obf: bootstrap._ojs
            field_4037: number;
        }
    ): unknown {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        let var7: string;

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 854 obf: bootstrap._ojk
                      field_4031: number;
                      // 854 obf: bootstrap._ie
                      field_1663: AnimationDependencies;
                      // 854 obf: bootstrap._ojm
                      field_4032: string;
                      // 854 obf: bootstrap._ojn
                      field_4033: Packet;
                      // 854 obf: bootstrap._ojo
                      field_4034: Packet;
                      // 854 obf: bootstrap._ojp
                      field_4035: Packet;
                      // 854 obf: bootstrap._ojq
                      field_4036: Packet;
                      // 854 obf: bootstrap._ojs
                      field_4037: number;
                  }
                | undefined;
            arg1!.field_4031 = this.method_3888(arg0);
            arg1!.field_1663 = new AnimationDependencies();
        }
        let var8 = arg1!.field_4031;
        let var9 = true;
        const var10 = arg1!.field_1663;
        if ((var8 & UpdateMask.field_3998) !== 0) {
            let var11 = arg0.method_201();
            if (var11 === 65535) {
                var11 = -1;
            }
            const var12 = arg0.method_220();
            let var13 = var12 >> 16;
            var13 <<= MapConstants.field_983;
            const var14 = var12 & 65535;
            const var15 = arg0.method_190();
            const var16 = ((var15 & 7) * Math.PI) / 4;
            let var17 = (var15 >> 3) & 15;
            if (var17 === 15) {
                var17 = -1;
            }
            const var18 = ((var15 >> 7) & 1) === 1;
            (
                this.field_2833 as typeof this.field_2833 & {
                    field_2826: {
                        method_3890: (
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
            ).field_2826.method_3890(var11, var13, var14, var16, var17, var18, this, 4, var10);
            var8 ^= UpdateMask.field_3998;
        }
        if ((var8 & UpdateMask.field_3985) !== 0) {
            arg0.method_191();
            arg0.method_112();
            arg0.method_200();
            arg0.method_199();
            var8 ^= UpdateMask.field_3985;
        }
        if ((var8 & UpdateMask.field_3971) !== 0) {
            const var19 = arg0.method_199();
            const var20 = arg0.method_201();
            this.method_3801((var19 - 1) >> 1, (var20 - 1) >> 1);
            var8 ^= UpdateMask.field_3971;
        }
        if ((var8 & UpdateMask.field_3993) !== 0) {
            const var21 = arg0.method_146()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.method_190();
                const var24 = arg0.g4s();
                const var25 = arg0.method_208();
                this.method_3872(var23, var24, var25);
            }
            var8 ^= UpdateMask.field_3993;
        }
        if ((var8 & UpdateMask.field_4000) !== 0) {
            this.method_3825(arg0.method_191() === 1);
            var8 ^= UpdateMask.field_4000;
        }
        if ((var8 & UpdateMask.field_3988) !== 0) {
            if (arg1!.field_4032 === undefined) {
                var1 = arg0.getPos();
                var7 = arg0.method_111();
            } else {
                var7 = arg1!.field_4032;
            }
            if (this.field_2009 === null || this.method_2064() === null) {
                if (arg1!.field_4032 === undefined) {
                    arg1!.field_4032 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_2789(this.field_2009!.getName());
                } else {
                    this.method_2789(var7);
                }
                var8 ^= UpdateMask.field_3988;
            }
        }
        if ((var8 & UpdateMask.field_3995) !== 0) {
            const var26 = arg0.method_195();
            const var27 = arg0.method_194();
            const var28 = arg0.method_113();
            const var29 = arg0.method_192();
            const var30 = arg0.method_201();
            const var31 = arg0.method_199();
            var8 ^= UpdateMask.field_3995;
        }
        if ((var8 & UpdateMask.field_3975) !== 0) {
            const var32 = arg0.method_191();
            for (let var33 = 0; var33 < var32; var33++) {
                let var34: number = -1;
                let var35 = -1;
                let var36 = -1;
                let var37 = arg0.method_167();
                if (var37 == 32767) {
                    var37 = arg0.method_167();
                    var35 = arg0.method_167();
                    var34 = arg0.method_167();
                    var36 = arg0.method_167();
                } else if (var37 != 32766) {
                    var35 = arg0.method_167();
                } else {
                    var37 = -1;
                    var35 = arg0.method_192();
                }

                const var38 = arg0.method_167();
                this.method_2117().method_3808(var37, var35, var34, var36, this.field_2833.field_2329.method_2107(), var38);
            }
            const var39 = arg0.g1();
            for (let var40 = 0; var40 < var39; var40++) {
                const var41 = arg0.method_167();
                const var42 = arg0.method_167();
                if (var42 != 32767) {
                    const var43 = arg0.method_167();
                    const var44 = arg0.method_192();
                    const var45 = var42 > 0 ? arg0.g1() : var44;
                    this.method_2117().method_3812({
                        id: var41,
                        field_1129: var43 + this.field_2833.field_2329.method_2107(),
                        field_3934: var44,
                        field_3935: var45,
                        duration: var42
                    });
                } else {
                    this.method_2117().method_3811(var41);
                }
            }
            var8 ^= UpdateMask.field_3975;
        }
        if ((var8 & UpdateMask.field_3974) !== 0) {
            const var46 = arg0.method_111();
            this.method_2332(var46, 0, 0);
            var8 ^= UpdateMask.field_3974;
        }
        if ((var8 & UpdateMask.field_3977) !== 0) {
            let var47 = arg0.method_112();
            if (var47 === 65535) {
                var47 = -1;
            }
            const var48 = arg0.method_221();
            let var49 = var48 >> 16;
            var49 <<= MapConstants.field_983;
            const var50 = var48 & 65535;
            const var51 = arg0.g1();
            const var52 = ((var51 & 7) * Math.PI) / 4;
            let var53 = (var51 >> 3) & 15;
            if (var53 === 15) {
                var53 = -1;
            }
            const var54 = ((var51 >> 7) & 1) === 1;
            (
                this.field_2833 as typeof this.field_2833 & {
                    field_2826: {
                        method_3890: (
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
            ).field_2826.method_3890(var47, var49, var50, var52, var53, var54, this, 0, var10);
            var8 ^= UpdateMask.field_3977;
        }
        if ((var8 & UpdateMask.field_3992) !== 0) {
            let var55: boolean = true;

            if (arg1!.field_4033 === undefined) {
                var2 = arg0.method_180();
                var1 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4033;
            }
            const var56: Record<string, unknown> = {};
            const var57: {
                // 854 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_177;
            const var58 = var3.g1.call(var3);
            for (let var59 = 0; var59 < var58; var59++) {
                const var4: {
                    // 854 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_192())!;
                var5 = var3.method_112.call(var3);
                const var60: {
                    // 854 obf: bootstrap._jcd
                    method_2967: () => { field_1921: unknown };
                } = (
                    this.field_2833.field_1662 as { method_1522: (arg0: number, arg1: number) => unknown } & {
                        method_2061: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 854 obf: bootstrap._jcd
                            method_2967: () => { field_1921: unknown };
                        };
                    }
                ).method_2061(VarDomainType.field_1042, var5);
                if (var60 === null) {
                    if (arg1!.field_4033 === undefined) {
                        arg1!.field_4033 = Packet(var2);
                        var3.setPos(var1 as number);
                        var57.call(var3, arg1!.field_4033.getData(), 0, var2);
                    }
                    arg1!.field_4033.setPos(0);
                    var55 = false;
                    var9 = false;
                    break;
                }
                if (var60 === undefined || var60.method_2967().field_1921 !== var4) {
                    throw new Error('1656 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var56[var5] = var6;
            }
            if (var55) {
                const var61 = this.method_3714() as {
                    // 854 obf: bootstrap.clear
                    clear: () => void;

                    // 854 obf: bootstrap._mpo
                    method_2795: (arg0: number, arg1: undefined) => void;
                };
                var61.clear();
                for (var5 in var56) {
                    (
                        var61.method_2795 as ((arg0: string, arg1: undefined) => void) & typeof var61.method_2795 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var61.method_2795)
                    )(var5, var56[var5]);
                }
                var8 ^= UpdateMask.field_3992;
            }
        }
        if ((var8 & UpdateMask.field_3979) !== 0) {
            arg0.method_191();
            arg0.method_190();
            arg0.method_112();
            var8 ^= UpdateMask.field_3979;
        }
        if ((var8 & UpdateMask.field_3991) !== 0) {
            let var62: boolean = true;

            if (arg1!.field_4034 === undefined) {
                var2 = arg0.method_180();
                var1 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4034;
            }
            const var63: Record<string, unknown> = {};
            const var64: {
                // 854 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_177;
            const var65 = var3.g1.call(var3);
            for (let var66 = 0; var66 < var65; var66++) {
                const var4: {
                    // 854 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_190())!;
                var5 = var3.method_112.call(var3);
                const var67: {
                    // 854 obf: bootstrap._jcd
                    method_2967: () => { field_1921: unknown };
                } = (
                    this.field_2833.field_1662 as { method_1522: (arg0: number, arg1: number) => unknown } & {
                        method_2061: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 854 obf: bootstrap._jcd
                            method_2967: () => { field_1921: unknown };
                        };
                    }
                ).method_2061(VarDomainType.field_1042, var5);
                if (var67 === null) {
                    if (arg1!.field_4034 === undefined) {
                        arg1!.field_4034 = Packet(var2);
                        var3.setPos(var1 as number);
                        var64.call(var3, arg1!.field_4034.getData(), 0, var2);
                    }
                    arg1!.field_4034.setPos(0);
                    var62 = false;
                    var9 = false;
                    break;
                }
                if (var67 === undefined || var67.method_2967().field_1921 !== var4) {
                    throw new Error('1657 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var63[var5] = var6;
            }
            if (var62) {
                const var68 = this.method_3714() as {
                    // 854 obf: bootstrap.clear
                    clear: () => void;

                    // 854 obf: bootstrap._mpo
                    method_2795: (arg0: number, arg1: undefined) => void;
                };
                for (var5 in var63) {
                    (
                        var68.method_2795 as ((arg0: string, arg1: undefined) => void) & typeof var68.method_2795 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var68.method_2795)
                    )(var5, var63[var5]);
                }
                var8 ^= UpdateMask.field_3991;
            }
        }
        if ((var8 & UpdateMask.field_3983) !== 0) {
            this.method_3830(
                arg0.method_193(),
                arg0.method_113(),
                arg0.method_194(),
                arg0.method_113(),
                arg0.method_200(),
                arg0.method_200(),
                AngleConversion.method_1848(arg0.method_200())
            );
            var8 ^= UpdateMask.field_3983;
        }
        if ((var8 & UpdateMask.field_3999) !== 0) {
            this.method_3876(arg0.method_192());
            var8 ^= UpdateMask.field_3999;
        }
        if ((var8 & UpdateMask.field_3973) !== 0) {
            const var69 = arg0.method_200();
            if (var69 === 65535) {
                this.method_3799(undefined);
            } else if (var69 < 32768) {
                this.method_3800(var69);
            } else {
                this.method_3799(var69 - 32768);
            }

            var8 ^= UpdateMask.field_3973;
        }
        if ((var8 & UpdateMask.field_3972) !== 0) {
            for (let var70 = 0; var70 < MoveSpeed.field_2207; var70++) {
                field_6614[var70] = arg0.gSmart2or4null();
            }
            const var71 = arg0.method_191();
            (this.method_3862 as ((arg0: typeof field_6614, arg1: typeof var71, arg2: typeof var10) => void) & typeof this.method_3862)(
                field_6614,
                var71,
                var10
            );
            var8 ^= UpdateMask.field_3972;
        }
        if ((var8 & UpdateMask.field_3990) !== 0) {
            const var72 = arg0.method_191();
            const var73 = new Array<number>(field_6613);
            const var74 = new Array<number>(field_6613);
            for (let var75 = 0; var75 < field_6613; var75++) {
                if ((var72 & (1 << var75)) !== 0) {
                    var73[var75] = arg0.gSmart2or4null();
                    var74[var75] = arg0.method_169();
                } else {
                    var73[var75] = -1;
                    var74[var75] = -1;
                }
            }
            this.method_3875(var73, var74);
        }
        if ((var8 & UpdateMask.field_3984) !== 0) {
            if (arg1!.field_4035 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4035;
            }
            var1 = var3.getPos();
            const var76 = var3.method_192();
            if ((var76 & 1) === 1) {
                this.method_3878(undefined);
                var8 ^= UpdateMask.field_3984;
            } else {
                var2 = var3.method_180();
                if (this.field_2009 === null) {
                    if (arg1!.field_4035 === undefined) {
                        arg1!.field_4035 = Packet(var2 + 3);
                        const var77: {
                            // 854 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_177;
                        var3.setPos(var1);
                        var77.call(var3, arg1!.field_4035.getData(), 0, var2 + 3);
                    }
                    arg1!.field_4035.setPos(0);
                    var9 = false;
                } else {
                    let var78: number[] | undefined = undefined;
                    let var79: unknown[] | undefined = undefined;
                    let var80: unknown[][] | undefined = undefined;
                    let var81: number[][] | undefined = undefined;
                    if ((var76 & 2) === 2) {
                        const var82 = this.field_2009!.method_2010().length;
                        var78 = new Array<number>(var82);
                        if ((var76 & 16) === 16) {
                            var79 = new Array<unknown>(var82);
                            var80 = new Array<unknown[]>(var82);
                            var81 = new Array<number[]>(var82);
                        }
                        for (let var83 = 0; var83 < var82; var83++) {
                            var78[var83] = var3.gSmart2or4null();
                            if ((var76 & 16) === 16 && var78[var83] !== -1) {
                                var79![var83] = var3.method_20();
                                if (var80![var83] === undefined) {
                                    var80![var83] = new Array<unknown>(3);
                                }
                                for (let var84 = 0; var84 < 3; var84++) {
                                    var80![var83][var84] = var3.method_163();
                                }
                                if (var81![var83] === undefined) {
                                    var81![var83] = new Array<number>(3);
                                }
                                for (let var85 = 0; var85 < 3; var85++) {
                                    var81![var83][var85] = var3.method_204();
                                    if (var85 === 1) {
                                        var81![var83][var85] = -var81![var83][var85];
                                    }
                                }
                            }
                        }
                    }
                    let var86: unknown[] | undefined = undefined;
                    if ((var76 & 4) === 4) {
                        let var87 = 0;
                        const var88 = this.field_2009!.method_2008() as {
                            // 854 obf: bootstrap.length
                            length: number;
                        };
                        if (var88 !== null) {
                            var87 = var88.length;
                        }
                        var86 = new Array<unknown>(var87);
                        for (let var89 = 0; var89 < var87; var89++) {
                            var86[var89] = var3.method_112();
                        }
                    }
                    let var90: unknown[] | undefined = undefined;
                    if ((var76 & 8) === 8) {
                        let var91 = 0;
                        const var92 = this.field_2009!.method_2009() as {
                            // 854 obf: bootstrap.length
                            length: number;
                        };
                        if (var92 !== null) {
                            var91 = var92.length;
                        }
                        var90 = new Array<unknown>(var91);
                        for (let var93 = 0; var93 < var91; var93++) {
                            var90[var93] = var3.method_199();
                        }
                    }
                    const var94 = class_36.method_3075();
                    this.method_3878(
                        (
                            class_36 as ((arg0: {
                                field_1729: number;
                                field_3470: number[] | undefined;
                                field_3471: unknown[] | undefined;
                                field_3472: unknown[][] | undefined;
                                field_3473: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2016: () => unknown;
                                method_3077: (arg0: unknown) => void;
                                method_1680: () => undefined;
                                method_2005: () => undefined;
                                method_2006: () => undefined;
                                method_2007: () => undefined;
                                method_2008: () => undefined;
                                method_2009: () => undefined;
                            }) &
                                typeof class_36
                        )({
                            field_1729: var94,
                            field_3470: var78,
                            field_3471: var79,
                            field_3472: var80,
                            field_3473: var81,
                            recol_d: var86,
                            retextureTo: var90
                        })
                    );
                    var8 ^= UpdateMask.field_3984;
                    this.method_1652();
                }
            }
        }
        if ((var8 & UpdateMask.field_3987) !== 0) {
            if (arg1!.field_4036 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4036;
            }
            var1 = var3.getPos();
            const var95 = var3.method_190();
            if ((var95 & 1) === 1) {
                this.method_3880(null);
                var8 ^= UpdateMask.field_3987;
            } else {
                var2 = var3.method_180();
                if (this.field_2009 === null) {
                    if (arg1!.field_4036 === undefined) {
                        arg1!.field_4036 = Packet(var2 + 3);
                        const var96: {
                            // 854 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_177;
                        var3.setPos(var1);
                        var96.call(var3, arg1!.field_4036.getData(), 0, var2 + 3);
                    }
                    arg1!.field_4036.setPos(0);
                    var9 = false;
                } else {
                    let var97: number[] | undefined = undefined;
                    if ((var95 & 2) === 2) {
                        const var98 = this.field_2009!.method_2035().length;
                        var97 = new Array<number>(var98);
                        for (let var99 = 0; var99 < var98; var99++) {
                            var97[var99] = var3.gSmart2or4null();
                        }
                    }
                    let var100: unknown[] | undefined = undefined;
                    if ((var95 & 4) === 4) {
                        let var101 = 0;
                        const var102 = this.field_2009!.method_2008() as {
                            // 854 obf: bootstrap.length
                            length: number;
                        };
                        if (var102 != null) {
                            var101 = var102.length;
                        }
                        var100 = new Array<unknown>(var101);
                        for (let var103 = 0; var103 < var101; var103++) {
                            var100[var103] = var3.method_199();
                        }
                    }
                    let var104: unknown[] | undefined = undefined;
                    if ((var95 & 8) === 8) {
                        let var105 = 0;
                        const var106 = this.field_2009!.method_2009() as {
                            // 854 obf: bootstrap.length
                            length: number;
                        };
                        if (var106 != null) {
                            var105 = var106.length;
                        }
                        var104 = new Array<unknown>(var105);
                        for (let var107 = 0; var107 < var105; var107++) {
                            var104[var107] = var3.method_200();
                        }
                    }
                    const var108 = class_36.method_3076();
                    this.method_3880(
                        (
                            class_36 as ((arg0: {
                                field_1729: number;
                                field_3470: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2016: () => unknown;
                                method_3077: (arg0: unknown) => void;
                                method_1680: () => undefined;
                                method_2005: () => undefined;
                                method_2006: () => undefined;
                                method_2007: () => undefined;
                                method_2008: () => undefined;
                                method_2009: () => undefined;
                            }) &
                                typeof class_36
                        )({
                            field_1729: var108,
                            field_3470: var97,
                            recol_d: var100,
                            retextureTo: var104
                        })
                    );
                    var8 ^= UpdateMask.field_3987;
                    this.method_1652();
                }
            }
        }
        if ((var8 & UpdateMask.field_3989) !== 0) {
            let var109: number;
            if (arg1!.field_4037 === undefined) {
                var109 = arg0.method_112();
            } else {
                var109 = arg1!.field_4037;
            }
            if (var109 === 65535) {
                if (this.field_2009 === null) {
                    if (arg1!.field_4037 === undefined) {
                        arg1!.field_4037 = var109;
                    }
                    var9 = false;
                } else {
                    this.field_2210 = this.field_2009!.method_2030();
                    var8 ^= UpdateMask.field_3989;
                }
            } else {
                this.field_2210 = var109;
                var8 ^= UpdateMask.field_3989;
            }
        }
        if ((var8 & UpdateMask.field_3976) !== 0) {
            this.method_3884(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_3976;
        }
        if ((var8 & UpdateMask.field_3982) !== 0) {
            const var110 = arg0.method_200();
            if (var110 === 65535) {
                this.method_3834(-1);
            } else {
                this.method_3834(var110);
            }
            var8 ^= UpdateMask.field_3982;
        }
        if ((var8 & UpdateMask.field_3996) !== 0) {
            let var111 = arg0.method_200();
            if (var111 === 65535) {
                var111 = -1;
            }
            const var112 = arg0.method_222();
            let var113 = var112 >> 16;
            var113 <<= MapConstants.field_983;
            const var114 = var112 & 65535;
            const var115 = arg0.g1();
            const var116 = ((var115 & 7) * Math.PI) / 4;
            let var117 = (var115 >> 3) & 15;
            if (var117 === 15) {
                var117 = -1;
            }
            const var118 = ((var115 >> 7) & 1) === 1;
            (
                this.field_2833 as typeof this.field_2833 & {
                    field_2826: {
                        method_3890: (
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
            ).field_2826.method_3890(var111, var113, var114, var116, var117, var118, this, 2, var10);
            var8 ^= UpdateMask.field_3996;
        }
        if ((var8 & UpdateMask.field_3997) !== 0) {
            let var119 = arg0.method_201();
            if (var119 === 65535) {
                var119 = -1;
            }
            const var120 = arg0.method_221();
            let var121 = var120 >> 16;
            var121 <<= MapConstants.field_983;
            const var122 = var120 & 65535;
            const var123 = arg0.g1();
            const var124 = ((var123 & 7) * Math.PI) / 4;
            let var125 = (var123 >> 3) & 15;
            if (var125 === 15) {
                var125 = -1;
            }
            const var126 = ((var123 >> 7) & 1) === 1;
            (
                this.field_2833 as typeof this.field_2833 & {
                    field_2826: {
                        method_3890: (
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
            ).field_2826.method_3890(var119, var121, var122, var124, var125, var126, this, 3, var10);
            var8 ^= UpdateMask.field_3997;
        }
        if ((var8 & UpdateMask.field_3981) !== 0) {
            let var127 = arg0.method_112();
            if (var127 === 65535) {
                var127 = -1;
            }
            const var128 = arg0.method_220();
            let var129 = var128 >> 16;
            var129 <<= MapConstants.field_983;
            const var130 = var128 & 65535;
            const var131 = arg0.g1();
            const var132 = ((var131 & 7) * Math.PI) / 4;
            let var133 = (var131 >> 3) & 15;
            if (var133 === 15) {
                var133 = -1;
            }
            const var134 = ((var131 >> 7) & 1) === 1;
            (
                this.field_2833 as typeof this.field_2833 & {
                    field_2826: {
                        method_3890: (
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
            ).field_2826.method_3890(var127, var129, var130, var132, var133, var134, this, 1, var10);
            var8 ^= UpdateMask.field_3981;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_4031 = var8;
            return arg1;
        }
    }

    // 854 obf: bootstrap.beh._ojt
    method_1604(): boolean {
        if (this.field_4040 !== null && this.field_4040.method_2058() === true) {
            const var1 = (this.field_4040.method_2060 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_4040.method_2060)(
                (this.field_2833 as typeof this.field_2833 & { gameState: unknown }).gameState,
                (this.field_2833 as typeof this.field_2833 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.beh._jr
    method_1483(): void;
    method_1483(this: NPCEntity): void {
        let var1 = this.field_4040;
        if (var1 !== null && var1.method_2058() === true) {
            var1 = (var1.method_2060 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_2060)(
                (this.field_2833 as typeof this.field_2833 & { gameState: unknown }).gameState,
                (this.field_2833 as typeof this.field_2833 & { gameState: unknown }).gameState
            ) as {
                method_2042: () => number;
                method_2058: () => unknown;
                method_2060: () => unknown;
                method_2045: () => unknown;
                method_2046: () => unknown;
                method_2047: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_609.field_587, this.method_3835());
            if (var2 !== null) {
                const var3 = this.method_3831().method_1648();
                if (var3 !== null) {
                    const var4 = var3.method_1610();
                    let var5 = (var1 as typeof var1 & { method_2052: () => number }).method_2052();
                    if (var4 === -1 || var3.method_1613()) {
                        var5 = (var1 as typeof var1 & { method_2050: () => number }).method_2050();
                    } else if (var4 === (var2 as typeof var2 & { method_2249: () => unknown }).method_2249() || var4 === (var2 as typeof var2 & { method_2250: () => unknown }).method_2250() || var4 === (var2 as typeof var2 & { method_2251: () => unknown }).method_2251() || var4 === (var2 as typeof var2 & { method_2252: () => unknown }).method_2252()) {
                        var5 = (var1 as typeof var1 & { method_2053: () => number }).method_2053();
                    } else if (var4 === (var2 as typeof var2 & { method_2255: () => unknown }).method_2255() || var4 === (var2 as typeof var2 & { method_2256: () => unknown }).method_2256() || var4 === (var2 as typeof var2 & { method_2257: () => unknown }).method_2257() || var4 === (var2 as typeof var2 & { method_2258: () => unknown }).method_2258()) {
                        var5 = (var1 as typeof var1 & { method_2051: () => number }).method_2051();
                    }

                    if (this.field_1503 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1438 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1377: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1025: () => number } | undefined) &
                                typeof SoundSystem.method_1438
                        )(
                            SoundType.field_1450,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_1689: () => number }).method_1689(),
                            SubBussType.field_1137,
                            this,
                            SoundShape.field_1440,
                            {
                                field_1377: (var1 as typeof var1 & { method_1691: () => number }).method_1691(),
                                maxDistance: (var1 as typeof var1 & { method_1690: () => number }).method_1690()
                            },
                            (this.method_1079() as { method_1488: () => number[] }).method_1488(),
                            this.method_1446()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1487 as ((arg0: unknown) => void) & typeof this.method_1487)(var6);
                        }
                    }
                }
            }
        }
        this.method_1485();
    }

    // 854 obf: bootstrap.beh._ojv
    method_3833(): number;
    method_3833(this: NPCEntity): number {
        if (this.field_4040 === null || this.field_2009 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_3696: number }).field_3696;
        }
        const var1 = this.field_2833.method_2311();
        let var2 = 0;
        if ((this.field_2833 as typeof this.field_2833 & { field_3215: { method_2322: (arg0: NPCEntity) => unknown } }).field_3215.method_2322(this)) {
            var2 += 2048;
        }
        if (!this.method_2113()) {
            var2++;
        }
        if (this.method_2117().method_2137()) {
            var2 += 2;
        }
        if (this.method_2043() < 5) {
            var2 += (5 - this.method_2043()) << 2;
        }
        const var3 = (this.field_2833.field_2582 as { method_2378: (arg0: unknown) => void } & { method_3428: () => number }).method_3428();
        if (var3 === DrawOrder.field_3680) {
            if (this.field_4040.method_2045()) {
                var2 += 64;
            } else {
                var2 += 128;
            }
        } else if (var3 === DrawOrder.field_3681) {
            if (this.field_4040.method_2045()) {
                var2 += 32;
            } else {
                var2 += 64;
            }
        }

        if (this.field_4040.method_2046()) {
            var2 += 1024;
        } else if (!this.field_4040.method_2047()) {
            var2 += 256;
        }

        if (var1 !== undefined && (var1 as typeof var1 & { method_2753: () => number }).method_2753() === this.method_2624()) {
            var2 += 2047;
        }
        return var2 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
