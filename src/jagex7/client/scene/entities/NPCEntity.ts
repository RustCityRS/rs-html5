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
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';
import { class_8 } from '../../../unidentified/class_8';
import { class_81 } from '../../../unidentified/class_81';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fzj = getOverlayHeight
// Candidate method: _oiq = getHeadIcons
// Candidate method: _oiv = setHeadIcons

// 831 obf: bootstrap.nu.a
const field_7137 = false;
// 831 obf: bootstrap.nu.b
const field_7138 = 8;
// 831 obf: bootstrap.nu.c
const field_7139 = new Int32Array(MoveSpeed.field_103);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1735'
    | 'method_1769'
    | 'method_1771'
    | 'method_1672'
    | 'method_1736'
    | 'method_1586'
    | 'method_1737'
    | 'method_1588'
    | 'method_1369'
    | 'method_1740'
    | 'method_1673'
    | 'method_1766'
> = PathingEntity;
// 831 obf: bootstrap.nu
export class NPCEntity extends NPCEntityBase {
    // 831 obf: bootstrap.nu._ohf
    field_4330: number;
    // 831 obf: bootstrap.nu._ohg
    field_4331: number;
    // 831 obf: bootstrap.nu._ohh
    field_4332: {
        method_2641: () => number;
        method_2656: () => unknown;
        method_2658: () => unknown;
        method_2643: () => unknown;
        method_2644: () => unknown;
        method_2645: () => unknown;
    } | null;
    // 831 obf: bootstrap.nu._ich
    field_2293:
        | {
              headicon_id: unknown;
              headicon_subid: unknown;
              method_2630: () => number;
              method_2641: () => number;
              method_1672: () => number;
              method_2639: () => Float32Array;
              method_2638: () => number;
              method_1750: () => number;
              method_2642: () => number;
              getName: () => unknown;
              method_2628: () => number;
              method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1737: (arg0: unknown, arg1: null | undefined) => unknown;
              method_1588: (arg0: null | undefined) => unknown;
              method_2640: () => number;
              method_2484: () => unknown;
              method_2616: () => { length: number };
              method_339: () => unknown;
              method_340: () => unknown;
              method_2633: () => { length: number };
          }
        | null
        | undefined;
    // 831 obf: bootstrap.nu._ohj
    field_4333: number;
    // 831 obf: bootstrap.nu._ohl
    field_4334: number[];
    // 831 obf: bootstrap.nu._ohm
    field_4335: number[];
    // 831 obf: bootstrap.nu._oho
    field_3075: number;
    // 831 obf: bootstrap.nu._ohq
    field_4336:
        | {
              getSpriteId: () => unknown;
              method_669: () => unknown;
              method_3562: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_3563: (arg0: number[], arg1: number[]) => void;
              method_3564: (
                  arg0: {
                      headicon_id: unknown;
                      headicon_subid: unknown;
                      method_2630: () => number;
                      method_2641: () => number;
                      method_1672: () => number;
                      method_2639: () => Float32Array;
                      method_2638: () => number;
                      method_1750: () => number;
                      method_2642: () => number;
                      getName: () => unknown;
                      method_2628: () => number;
                      method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1737: (arg0: unknown, arg1: null | undefined) => unknown;
                      method_1588: (arg0: null | undefined) => unknown;
                      method_2640: () => number;
                      method_2484: () => unknown;
                      method_2616: () => { length: unknown };
                      method_339: () => unknown;
                      method_340: () => unknown;
                      method_2633: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 831 obf: bootstrap.nu._ohs
    field_4337: (null | undefined)[] | undefined;
    // 831 obf: bootstrap.nu._ojb
    field_4338!: EntityIcon;
    // 831 obf: bootstrap.nu._ohu
    field_4339: unknown;
    // 831 obf: bootstrap.nu._ohw
    field_4340: { method_418: () => void } | null;
    // 831 obf: bootstrap.nu._ohx
    field_4341: unknown;
    // 831 obf: bootstrap.nu._ohy
    field_4342: { method_418: () => void } | null;
    // 831 obf: bootstrap.nu._oia
    field_4343: unknown;
    // 831 obf: bootstrap.nu._oib
    field_4344: null | undefined;

    // 831 obf: bootstrap.nu.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._fwc
        field_1020: number;
        // 831 mapped synthetic member
        node: GraphNode;
        // 831 mapped synthetic member
        parent: unknown;
        // 831 obf: bootstrap._cut
        world: unknown;
        // 831 mapped synthetic member
        level: number;
        // 831 obf: bootstrap._hn
        field_2118: unknown;
        // 831 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_1020 = EntityType.field_292;
        super(arg0);
        this.field_4330 = -1;
        this.field_4331 = -1;
        this.field_4332 = null;
        this.field_2293 = null;
        this.field_4333 = 0;
        this.field_4334 = new Array<number>(NPCConstants.field_4314);
        this.field_4335 = new Array<number>(NPCConstants.field_4314);
        this.field_3075 = 0;
        this.field_4336 = undefined;
        this.field_4337 = undefined;
        this.field_4338;
        this.field_4339 = null;
        this.field_4340 = null;
        this.field_4341 = null;
        this.field_4342 = null;
        this.field_4343 = undefined;
        this.field_4344 = undefined;
    }

    // 831 obf: bootstrap.nu._oic
    method_3643(): number {
        return this.field_4330;
    }

    // 831 obf: bootstrap.nu._oid
    method_4004(): unknown {
        return this.field_4332;
    }

    // 831 obf: bootstrap.nu._oie
    method_3257(): unknown {
        return this.field_2293;
    }

    // 831 obf: bootstrap.nu._hlm
    method_1735(): number {
        return this.method_1734() + 1;
    }

    // 831 obf: bootstrap.nu._oif
    method_4005(arg0: number, arg1: number, arg2: number): void {
        this.field_4334[arg0] = arg1;
        this.field_4335[arg0] = arg2;
    }

    // 831 obf: bootstrap.nu._oig
    method_3649(arg0: number): number {
        return this.field_4334[arg0];
    }

    // 831 obf: bootstrap.nu._oii
    method_3650(arg0: number): number {
        return this.field_4335[arg0];
    }

    // 831 obf: bootstrap.nu._oik
    method_2628(): number {
        return this.field_3075;
    }

    // 831 obf: bootstrap.nu._oil
    method_1621(): unknown {
        return VarDomainType.field_292;
    }

    // 831 obf: bootstrap.nu._oin
    method_4006(): unknown {
        return this.field_4336;
    }

    // 831 obf: bootstrap.nu._oio
    method_4007(arg0: unknown): void {
        this.field_4336 = arg0 as
            | {
                  getSpriteId: () => unknown;
                  method_669: () => unknown;
                  method_3562: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_3563: (arg0: number[], arg1: number[]) => void;
                  method_3564: (
                      arg0: {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2630: () => number;
                          method_2641: () => number;
                          method_1672: () => number;
                          method_2639: () => Float32Array;
                          method_2638: () => number;
                          method_1750: () => number;
                          method_2642: () => number;
                          getName: () => unknown;
                          method_2628: () => number;
                          method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1737: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1588: (arg0: null | undefined) => unknown;
                          method_2640: () => number;
                          method_2484: () => unknown;
                          method_2616: () => { length: unknown };
                          method_339: () => unknown;
                          method_340: () => unknown;
                          method_2633: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_4337 === undefined) {
            this.field_4337 = new Array<null | undefined>(field_7138);
        }
    }

    // 831 obf: bootstrap.nu._oiq
    method_1769(): (null | undefined)[] | null | undefined {
        if (this.field_4337 !== undefined) {
            const var1 = this.field_4336 !== undefined ? this.field_4336.getSpriteId() : this.field_2293!.headicon_id;
            const var2 = this.field_4336 !== undefined ? this.field_4336.method_669() : this.field_2293!.headicon_subid;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_4337[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.method_1701((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_4337[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_4337[var3] = undefined;
                    } else {
                        this.field_4337[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_4337;
            }
        }
        return null;
    }

    // 831 obf: bootstrap.nu._oir
    method_3887(arg0: number, arg1: number, arg2: number): void {
        if (this.field_4336 === undefined) {
            if (this.field_2293 !== null && this.field_2293 !== undefined) {
                this.method_4007(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_2293: this.field_2293
                    })
                );
            } else {
                this.method_4007(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3896: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_3896: true })
                );
            }
        }
        this.field_4336!.method_3562(arg0, arg1, arg2);
    }

    // 831 obf: bootstrap.nu._oiv
    method_1862(arg0: number[], arg1: number[]): undefined {
        if (this.field_4336 === undefined) {
            if (this.field_2293 !== null && this.field_2293 !== undefined) {
                this.method_4007(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_2293: this.field_2293
                    })
                );
            } else {
                this.method_4007(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3895: number[]; field_2833: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_3895: arg0,
                        field_2833: arg1
                    })
                );
                return;
            }
        }
        this.field_4336!.method_3563(arg0, arg1);
    }

    // 831 obf: bootstrap.nu._oiz
    method_3977(): EntityIcon | undefined {
        if (this.field_4338 !== undefined) {
            return this.field_4338;
        }
        if (this.field_2293 === undefined || this.field_2293 === null) {
            return undefined;
        }
        let var1 = this.field_2293;
        if (this.field_2293.method_2630() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_2641: () => number;
                      method_2656: () => unknown;
                      method_2658: () => unknown;
                      method_2643: () => unknown;
                      method_2644: () => unknown;
                      method_2645: () => unknown;
                  }
                | null) = this.field_4332;
        }
        if (var1.method_2630() === -1) {
            return undefined;
        }
        this.field_4338 = new EntityIcon({
            graphic: var1.method_2630(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_4338;
    }

    // 831 obf: bootstrap.nu._ojd
    method_4008(arg0: number): void {
        this.field_4333 = arg0;
    }

    // 831 obf: bootstrap.nu._ojf
    method_3740(): number {
        return this.field_4333;
    }

    // 831 obf: bootstrap.nu._ojg
    method_1771(): number {
        if (this.field_2283 !== -1) {
            return this.field_2283;
        }
        let var1 = -1;
        if (this.field_2293 !== undefined) {
            var1 = this.field_2293!.method_2641();
        }
        if (var1 === -1 && this.field_4332 !== null) {
            var1 = this.field_4332.method_2641();
        }
        return var1;
    }

    // 831 obf: bootstrap.nu._fzj
    method_1672(): number {
        let var1 = -1;
        if (this.field_2293 !== null && this.field_2293 !== undefined) {
            var1 = this.field_2293.method_1672();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_1797();
        }
    }

    // 831 obf: bootstrap.nu._ojh
    method_4009(arg0: unknown): void {
        this.field_4343 = arg0;
    }

    // 831 obf: bootstrap.nu._ojj
    method_4010(): unknown {
        return this.field_4343;
    }

    // 831 obf: bootstrap.nu._ojl
    method_4011(arg0: unknown): void {
        this.field_4344 = arg0 as null | undefined;
    }

    // 831 obf: bootstrap.nu._ojm
    method_4012(): null | undefined {
        return this.field_4344;
    }

    // 831 obf: bootstrap.nu._ojn
    method_4013(
        arg0?: {
            // 831 obf: bootstrap._khq
            method_417: () => void;

            // 831 obf: bootstrap._fxu
            method_1024: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_417();
            let var1: AABB | Float32Array = this.field_2293!.method_2639();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1649(var1);
            } else {
                var1 = arg0.method_1024();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_2293 !== undefined) {
                        const var2 = this.field_2293!.method_2638();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1649(var1);
                }
            }
        }
        if (this.field_4340 !== null && this.field_4340 !== undefined) {
            this.field_4340.method_418();
        }
        (this.field_4340 as
            | { method_418: () => void }
            | {
                  // 831 obf: bootstrap._khq
                  method_417: () => void;

                  // 831 obf: bootstrap._fxu
                  method_1024: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 831 obf: bootstrap.nu._ojo
    method_4014(
        arg0?: {
            // 831 obf: bootstrap._khq
            method_417: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_417();
        }
        if (this.field_4342 !== null && this.field_4342 !== undefined) {
            this.field_4342.method_418();
        }
        (this.field_4342 as
            | { method_418: () => void }
            | {
                  // 831 obf: bootstrap._khq
                  method_417: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 831 obf: bootstrap.nu._mfk
    method_1531(): void {
        this.method_1775();
        this.field_4339 = null;
        this.method_4013(null);
        this.field_4341 = null;
        this.method_4014(null);
    }

    // 831 obf: bootstrap.nu._ojp
    method_4015(arg0: number): void {
        if (this.field_4330 !== arg0 && (this.field_2118 as typeof this.field_2118 & { field_3685: { isOpen: () => unknown } }).field_3685.isOpen() && (this.field_2118 as typeof this.field_2118 & { field_3685: { method_3761: (arg0: number) => unknown } }).field_3685.method_3761(this.method_1734())) {
            (this.field_2118 as typeof this.field_2118 & { field_3685: { method_3753: () => void } }).field_3685.method_3753();
        }
        if (this.field_4330 !== arg0) {
            this.field_2293 = this.field_4332 = null;
        }
        this.field_4330 = arg0;
        const var1 = (this.method_1750() * MapConstants.field_912) / 2;
        const var2 = (this.method_1750() * MapConstants.field_912) / 2;
        this.method_1649(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_925, var2])));
        this.method_1531();
        this.field_4336 = undefined;
        this.field_4337 = undefined;
    }

    // 831 obf: bootstrap.nu._ojr
    method_4016(): void {
        let var1 = this.field_2293!.method_2641();
        if (var1 === -1 && this.field_4332 !== null) {
            var1 = this.field_4332.method_2641();
        }
        this.method_1770(var1);
        this.method_1781(this.field_2293!.method_1750());
        this.method_1691(this.field_2293!.method_2642() * SequenceConstants.field_1944);
        this.method_1741(this.field_2293!.getName());
        this.field_3075 = this.field_2293!.method_2628();
        if (this.field_4336 !== undefined) {
            (this.field_4336.method_3564 as ((arg0: unknown) => void) & typeof this.field_4336.method_3564)(this.field_2293);
        } else if (this.field_2293!.headicon_id !== undefined) {
            this.field_4337 = new Array<null | undefined>(field_7138);
        } else {
            this.field_4337 = undefined;
        }

        let var2: AABB | Float32Array = this.field_2293!.method_2639();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1649(var2);
        } else {
            const var3 = this.field_2293!.method_2638();
            if (var3 > 0) {
                (this.method_1024() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 831 obf: bootstrap.nu._ojs
    method_4017(): undefined {
        if (this.field_4332 === null && this.field_4330 !== -1) {
            this.field_4332 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1276.field_1267, this.field_4330) as {
                method_2641: () => number;
                method_2656: () => unknown;
                method_2658: () => unknown;
                method_2643: () => unknown;
                method_2644: () => unknown;
                method_2645: () => unknown;
            } | null;
            if (this.field_4332 === null) {
                return;
            }
            if (this.field_4332.method_2656()) {
                this.field_2293 = this.field_4332.method_2658() as {
                    headicon_id: unknown;
                    headicon_subid: unknown;
                    method_2630: () => number;
                    method_2641: () => number;
                    method_1672: () => number;
                    method_2639: () => Float32Array;
                    method_2638: () => number;
                    method_1750: () => number;
                    method_2642: () => number;
                    getName: () => unknown;
                    method_2628: () => number;
                    method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1737: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_1588: (arg0: null | undefined) => unknown;
                    method_2640: () => number;
                    method_2484: () => unknown;
                    method_2616: () => { length: number };
                    method_339: () => unknown;
                    method_340: () => unknown;
                    method_2633: () => { length: number };
                } | null;
                if (this.field_2293 === undefined) {
                    return;
                }
                if (this.field_2293 === null) {
                    this.field_4332 = null;
                    return;
                }
            } else {
                (this.field_2293 as
                    | typeof this.field_2293
                    | {
                          method_2641: () => number;
                          method_2656: () => unknown;
                          method_2658: () => unknown;
                          method_2643: () => unknown;
                          method_2644: () => unknown;
                          method_2645: () => unknown;
                      }) = this.field_4332;
            }
            this.method_4016();
        }
    }

    // 831 obf: bootstrap.nu._ojt
    method_1736(): { method_418: () => void } | null | undefined {
        if (this.field_4340 !== null) {
            return this.field_4340;
        }
        this.method_4017();
        if (this.field_2293 === null) {
            return null;
        }
        if (this.field_2293 === undefined) {
            return undefined;
        }
        this.method_4013(
            (
                this.field_2293.method_1736 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 831 obf: bootstrap._khq
                          method_417: () => void;

                          // 831 obf: bootstrap._fxu
                          method_1024: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_2293.method_1736
            )(this.field_2118.field_936, this.field_2118.field_1973, this.method_4018(), this.field_4343)
        );
        return this.field_4340;
    }

    // 831 obf: bootstrap.nu._klj
    method_1586(): unknown {
        if (this.field_4339 !== null) {
            return this.field_4339;
        }
        this.method_4017();
        if (this.field_2293 === null) {
            return null;
        }
        if (this.field_2293 === undefined) {
            return undefined;
        }
        this.field_4339 = (
            this.field_2293.method_1586 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_2293.method_1586
        )(this.field_2118.field_936, this.field_2118.field_1973, this.method_4018(), this.field_4343);
        return this.field_4339;
    }

    // 831 obf: bootstrap.nu._ojv
    method_4018(): number {
        return AssetPriority.field_1957;
        const var1 = this.method_1760().method_1610();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_1598() > this.field_2118.field_2119.method_1607()) {
                return AssetPriority.field_1957;
            }
        }
        return AssetPriority.field_1966;
    }

    // 831 obf: bootstrap.nu._ojx
    method_1737(): { method_418: () => void } | null | undefined {
        if (this.field_4342 !== null) {
            return this.field_4342;
        }
        this.method_4017();
        if (this.field_2293 === null) {
            return null;
        }
        if (this.field_2293 === undefined) {
            return undefined;
        }
        this.method_4014(
            this.field_2293.method_1737(this.field_2118.field_936, this.field_4344) as
                | {
                      // 831 obf: bootstrap._khq
                      method_417: () => void;
                  }
                | null
                | undefined
        );
        return this.field_4342;
    }

    // 831 obf: bootstrap.nu._kln
    method_1588(): unknown {
        if (this.field_4341 !== null) {
            return this.field_4341;
        }
        this.method_4017();
        if (this.field_2293 === null) {
            return null;
        }
        if (this.field_2293 === undefined) {
            return undefined;
        }
        this.field_4341 = this.field_2293.method_1588(this.field_4344);
        return this.field_4341;
    }

    // 831 obf: bootstrap.nu._ojy
    method_1860(arg0: string, arg1: number, arg2: number): void {
        this.method_1763(
            new EntityChatLine({
                text: arg0,
                field_2115: arg1,
                field_2116: arg2,
                field_2117:
                    Date.now() +
                    1e3 *
                        (
                            this.field_2118.field_2119.getGraphicsDefaults() as { method_1809: () => unknown } & {
                                method_3856: () => number;
                            }
                        ).method_3856(),
                field_2118: this.field_2118
            })
        );
    }

    // 831 obf: bootstrap.nu._ja
    method_1369(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1369(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1658(arg0)) {
            if (this.field_4332 === null) {
                this.method_1660(false);
                return;
            }
            const var1 = this.field_4332.method_2658();
            if (var1 === undefined) {
                this.method_420();
                this.field_2293 = var1;
                this.field_4331 = -1;
            } else if (var1 !== null && (this.method_1736() === null || this.field_4331 !== (var1 as typeof var1 & { method_658: () => number }).method_658())) {
                if (this.field_4332.method_2656()) {
                    this.method_420();
                }
                this.field_2293 = var1 as
                    | {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2630: () => number;
                          method_2641: () => number;
                          method_1672: () => number;
                          method_2639: () => Float32Array;
                          method_2638: () => number;
                          method_1750: () => number;
                          method_2642: () => number;
                          getName: () => unknown;
                          method_2628: () => number;
                          method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1737: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1588: (arg0: null | undefined) => unknown;
                          method_2640: () => number;
                          method_2484: () => unknown;
                          method_2616: () => { length: number };
                          method_339: () => unknown;
                          method_340: () => unknown;
                          method_2633: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_4331 = (var1 as typeof var1 & { method_658: () => number }).method_658();
                this.method_4016();
            }

            if (this.field_2293 === null || this.field_2293 === undefined) {
                this.method_1660(false);
                return;
            }
            if (this.field_2265[3] > 0) {
                if (this.field_2293.method_2640() > 0) {
                    this.method_1752(this.field_2293.method_2640());
                } else {
                    this.field_2265[3] = 0;
                }
            }
            this.method_1780(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_758();
            const var3 = var2!.method_356(EffectId.field_645);
            if (var3 && !this.field_2293.method_2484()) {
                this.method_1662(false);
                return;
            }
            if (!this.method_1659()) {
                return;
            }
        } else if (!this.method_1659()) {
            return;
        }

        this.method_1780(null, arg1, arg2, arg3, arg4);
        if (!this.method_1661()) {
            return;
        }
        if (ReflectionManager.method_914()) {
            if (!this.field_2292) {
                this.field_2292 = (this.method_1641() as { method_1872: (arg0: NPCEntity) => boolean }).method_1872(this);
            }
            if (!this.method_1663()) {
                this.method_1662(false);
                return;
            }
        }
    }

    // 831 obf: bootstrap.nu._oka
    method_1865(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_2228) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_2236) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_2244) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 831 obf: bootstrap.nu._okc
    method_1740(
        arg0: Packet,
        arg1?: {
            // 831 obf: bootstrap._oke
            field_4323: number;
            // 831 obf: bootstrap._hz
            field_1947: AnimationDependencies;
            // 831 obf: bootstrap._okg
            field_4324: number;
            // 831 obf: bootstrap._okh
            field_4325: Packet;
            // 831 obf: bootstrap._okj
            field_4326: Packet;
            // 831 obf: bootstrap._okk
            field_4327: Packet;
            // 831 obf: bootstrap._okl
            field_4328: string;
            // 831 obf: bootstrap._okm
            field_4329: Packet;
        }
    ): unknown;
    method_1740(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 831 obf: bootstrap._oke
            field_4323: number;
            // 831 obf: bootstrap._hz
            field_1947: AnimationDependencies;
            // 831 obf: bootstrap._okg
            field_4324: number;
            // 831 obf: bootstrap._okh
            field_4325: Packet;
            // 831 obf: bootstrap._okj
            field_4326: Packet;
            // 831 obf: bootstrap._okk
            field_4327: Packet;
            // 831 obf: bootstrap._okl
            field_4328: string;
            // 831 obf: bootstrap._okm
            field_4329: Packet;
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
                      // 831 obf: bootstrap._oke
                      field_4323: number;
                      // 831 obf: bootstrap._hz
                      field_1947: AnimationDependencies;
                      // 831 obf: bootstrap._okg
                      field_4324: number;
                      // 831 obf: bootstrap._okh
                      field_4325: Packet;
                      // 831 obf: bootstrap._okj
                      field_4326: Packet;
                      // 831 obf: bootstrap._okk
                      field_4327: Packet;
                      // 831 obf: bootstrap._okl
                      field_4328: string;
                      // 831 obf: bootstrap._okm
                      field_4329: Packet;
                  }
                | undefined;
            arg1!.field_4323 = this.method_1865(arg0);
            arg1!.field_1947 = new AnimationDependencies();
        }
        let var8 = arg1!.field_4323;
        let var9 = true;
        const var10 = arg1!.field_1947;
        if ((var8 & UpdateMask.field_2245) !== 0) {
            const var11 = arg0.method_260();
            const var12 = arg0.method_262();
            const var13 = arg0.method_261();
            const var14 = arg0.g1();
            const var15 = arg0.method_268();
            const var16 = arg0.method_226();
            var8 ^= UpdateMask.field_2245;
        }
        if ((var8 & UpdateMask.field_2231) !== 0) {
            let var17 = arg0.method_267();
            if (var17 === 65535) {
                var17 = -1;
            }
            const var18 = arg0.method_287();
            let var19 = var18 >> 16;
            var19 <<= MapConstants.field_913;
            const var20 = var18 & 65535;
            const var21 = arg0.g1();
            const var22 = ((var21 & 7) * Math.PI) / 4;
            let var23 = (var21 >> 3) & 15;
            if (var23 === 15) {
                var23 = -1;
            }
            const var24 = ((var21 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var17, var19, var20, var22, var23, var24, this, 1, var10);
            var8 ^= UpdateMask.field_2231;
        }
        if ((var8 & UpdateMask.field_2222) !== 0) {
            for (let var25 = 0; var25 < MoveSpeed.field_103; var25++) {
                field_7139[var25] = arg0.gSmart2or4null();
            }
            const var26 = arg0.method_259();
            (this.method_1799 as ((arg0: typeof field_7139, arg1: typeof var26, arg2: typeof var10) => void) & typeof this.method_1799)(
                field_7139,
                var26,
                var10
            );
            var8 ^= UpdateMask.field_2222;
        }
        if ((var8 & UpdateMask.field_2249) !== 0) {
            this.method_4008(arg0.method_258());
            var8 ^= UpdateMask.field_2249;
        }
        if ((var8 & UpdateMask.field_2233) !== 0) {
            this.method_1759(
                arg0.method_261(),
                arg0.method_261(),
                arg0.method_225(),
                arg0.method_225(),
                arg0.method_266(),
                arg0.method_268(),
                AngleConversion.method_1630(arg0.method_266())
            );
            var8 ^= UpdateMask.field_2233;
        }
        if ((var8 & UpdateMask.field_2246) !== 0) {
            let var27 = arg0.method_226();
            if (var27 === 65535) {
                var27 = -1;
            }
            const var28 = arg0.method_289();
            let var29 = var28 >> 16;
            var29 <<= MapConstants.field_913;
            const var30 = var28 & 65535;
            const var31 = arg0.method_258();
            const var32 = ((var31 & 7) * Math.PI) / 4;
            let var33 = (var31 >> 3) & 15;
            if (var33 === 15) {
                var33 = -1;
            }
            const var34 = ((var31 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var27, var29, var30, var32, var33, var34, this, 2, var10);
            var8 ^= UpdateMask.field_2246;
        }
        if ((var8 & UpdateMask.field_2239) !== 0) {
            let var35: number;
            if (arg1!.field_4324 === undefined) {
                var35 = arg0.method_267();
            } else {
                var35 = arg1!.field_4324;
            }
            if (var35 === 65535) {
                if (this.field_2293 === null) {
                    if (arg1!.field_4324 === undefined) {
                        arg1!.field_4324 = var35;
                    }
                    var9 = false;
                } else {
                    this.field_3075 = this.field_2293!.method_2628();
                    var8 ^= UpdateMask.field_2239;
                }
            } else {
                this.field_3075 = var35;
                var8 ^= UpdateMask.field_2239;
            }
        }
        if ((var8 & UpdateMask.field_2224) !== 0) {
            const var36 = arg0.method_241();
            this.method_1860(var36, 0, 0);
            var8 ^= UpdateMask.field_2224;
        }
        if ((var8 & UpdateMask.field_2221) !== 0) {
            const var37 = arg0.method_267();
            const var38 = arg0.method_268();
            this.method_1695((var37 - 1) >> 1, (var38 - 1) >> 1);
            var8 ^= UpdateMask.field_2221;
        }
        if ((var8 & UpdateMask.field_2248) !== 0) {
            let var39 = arg0.method_267();
            if (var39 === 65535) {
                var39 = -1;
            }
            const var40 = arg0.method_288();
            let var41 = var40 >> 16;
            var41 <<= MapConstants.field_913;
            const var42 = var40 & 65535;
            const var43 = arg0.method_259();
            const var44 = ((var43 & 7) * Math.PI) / 4;
            let var45 = (var43 >> 3) & 15;
            if (var45 === 15) {
                var45 = -1;
            }
            const var46 = ((var43 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var39, var41, var42, var44, var45, var46, this, 4, var10);
            var8 ^= UpdateMask.field_2248;
        }
        if ((var8 & UpdateMask.field_2225) !== 0) {
            const var47 = arg0.method_258();
            for (let var48 = 0; var48 < var47; var48++) {
                let var49: number = -1;
                let var50 = -1;
                let var51 = -1;
                let var52 = arg0.method_232();
                if (var52 == 32767) {
                    var52 = arg0.method_232();
                    var50 = arg0.method_232();
                    var49 = arg0.method_232();
                    var51 = arg0.method_232();
                } else if (var52 != 32766) {
                    var50 = arg0.method_232();
                } else {
                    var52 = -1;
                    var50 = arg0.method_257();
                }

                const var53 = arg0.method_232();
                this.method_1760().method_1614(var52, var50, var49, var51, this.field_2118.field_2119.method_1607(), var53);
            }
            const var54 = arg0.method_258();
            for (let var55 = 0; var55 < var54; var55++) {
                const var56 = arg0.method_232();
                const var57 = arg0.method_232();
                if (var57 != 32767) {
                    const var58 = arg0.method_232();
                    const var59 = arg0.method_257();
                    const var60 = var57 > 0 ? arg0.method_257() : var59;
                    this.method_1760().method_1619({
                        id: var56,
                        field_1748: var58 + this.field_2118.field_2119.method_1607(),
                        field_2145: var59,
                        field_2146: var60,
                        duration: var57
                    });
                } else {
                    this.method_1760().method_1618(var56);
                }
            }
            var8 ^= UpdateMask.field_2225;
        }
        if ((var8 & UpdateMask.field_2235) !== 0) {
            arg0.method_257();
            arg0.method_268();
            arg0.method_266();
            arg0.method_267();
            var8 ^= UpdateMask.field_2235;
        }
        if ((var8 & UpdateMask.field_2226) !== 0) {
            this.method_4015(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_2226;
        }
        if ((var8 & UpdateMask.field_2242) !== 0) {
            let var61: boolean = true;

            if (arg1!.field_4325 === undefined) {
                var1 = arg0.method_247();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4325;
            }
            const var62: Record<string, unknown> = {};
            const var63: {
                // 831 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_244;
            const var64 = var3.g1.call(var3);
            for (let var65 = 0; var65 < var64; var65++) {
                const var4: {
                    // 831 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_257())!;
                var5 = var3.method_226.call(var3);
                const var66: {
                    // 831 obf: bootstrap._jeh
                    method_1851: () => { field_1998: unknown };
                } = (
                    this.field_2118.field_1946 as { method_1483: (arg0: number, arg1: number) => unknown } & {
                        method_1875: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 831 obf: bootstrap._jeh
                            method_1851: () => { field_1998: unknown };
                        };
                    }
                ).method_1875(VarDomainType.field_292, var5);
                if (var66 === null) {
                    if (arg1!.field_4325 === undefined) {
                        arg1!.field_4325 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var63.call(var3, arg1!.field_4325.getData(), 0, var1);
                    }
                    arg1!.field_4325.setPos(0);
                    var61 = false;
                    var9 = false;
                    break;
                }
                if (var66 === undefined || var66.method_1851().field_1998 !== var4) {
                    throw new Error('651 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var62[var5] = var6;
            }
            if (var61) {
                const var67 = this.method_1747() as {
                    // 831 obf: bootstrap.clear
                    clear: () => void;

                    // 831 obf: bootstrap._mrm
                    method_1597: (arg0: number, arg1: undefined) => void;
                };
                var67.clear();
                for (var5 in var62) {
                    (
                        var67.method_1597 as ((arg0: string, arg1: undefined) => void) & typeof var67.method_1597 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var67.method_1597)
                    )(var5, var62[var5]);
                }
                var8 ^= UpdateMask.field_2242;
            }
        }
        if ((var8 & UpdateMask.field_2229) !== 0) {
            arg0.method_258();
            arg0.method_257();
            arg0.method_266();
            var8 ^= UpdateMask.field_2229;
        }
        if ((var8 & UpdateMask.field_2234) !== 0) {
            if (arg1!.field_4326 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4326;
            }
            var2 = var3.getPos();
            const var68 = var3.method_257();
            if ((var68 & 1) === 1) {
                this.method_4009(undefined);
                var8 ^= UpdateMask.field_2234;
            } else {
                var1 = var3.method_247();
                if (this.field_2293 === null) {
                    if (arg1!.field_4326 === undefined) {
                        arg1!.field_4326 = new Packet(var1 + 3);
                        const var69: {
                            // 831 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_244;
                        var3.setPos(var2);
                        var69.call(var3, arg1!.field_4326.getData(), 0, var1 + 3);
                    }
                    arg1!.field_4326.setPos(0);
                    var9 = false;
                } else {
                    let var70: number[] | undefined = undefined;
                    let var71: unknown[] | undefined = undefined;
                    let var72: unknown[][] | undefined = undefined;
                    let var73: number[][] | undefined = undefined;
                    if ((var68 & 2) === 2) {
                        const var74 = this.field_2293!.method_2616().length;
                        var70 = new Array<number>(var74);
                        if ((var68 & 16) === 16) {
                            var71 = new Array<unknown>(var74);
                            var72 = new Array<unknown[]>(var74);
                            var73 = new Array<number[]>(var74);
                        }
                        for (let var75 = 0; var75 < var74; var75++) {
                            var70[var75] = var3.gSmart2or4null();
                            if ((var68 & 16) === 16 && var70[var75] !== -1) {
                                var71![var75] = var3.method_182();
                                if (var72![var75] === undefined) {
                                    var72![var75] = new Array<unknown>(3);
                                }
                                for (let var76 = 0; var76 < 3; var76++) {
                                    var72![var75][var76] = var3.method_271();
                                }
                                if (var73![var75] === undefined) {
                                    var73![var75] = new Array<number>(3);
                                }
                                for (let var77 = 0; var77 < 3; var77++) {
                                    var73![var75][var77] = var3.method_227();
                                    if (var77 === 1) {
                                        var73![var75][var77] = -var73![var75][var77];
                                    }
                                }
                            }
                        }
                    }
                    let var78: unknown[] | undefined = undefined;
                    if ((var68 & 4) === 4) {
                        let var79 = 0;
                        const var80 = this.field_2293!.method_339() as {
                            // 831 obf: bootstrap.length
                            length: number;
                        };
                        if (var80 !== null) {
                            var79 = var80.length;
                        }
                        var78 = new Array<unknown>(var79);
                        for (let var81 = 0; var81 < var79; var81++) {
                            var78[var81] = var3.method_267();
                        }
                    }
                    let var82: unknown[] | undefined = undefined;
                    if ((var68 & 8) === 8) {
                        let var83 = 0;
                        const var84 = this.field_2293!.method_340() as {
                            // 831 obf: bootstrap.length
                            length: number;
                        };
                        if (var84 !== null) {
                            var83 = var84.length;
                        }
                        var82 = new Array<unknown>(var83);
                        for (let var85 = 0; var85 < var83; var85++) {
                            var82[var85] = var3.method_226();
                        }
                    }
                    const var86 = class_81.method_3590();
                    this.method_4009(
                        (
                            class_81 as ((arg0: {
                                field_2107: number;
                                field_4039: number[] | undefined;
                                field_4040: unknown[] | undefined;
                                field_4041: unknown[][] | undefined;
                                field_4042: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2233: () => unknown;
                                method_3592: (arg0: unknown) => void;
                                method_2612: () => undefined;
                                method_2613: () => undefined;
                                method_2614: () => undefined;
                                method_2615: () => undefined;
                                method_339: () => undefined;
                                method_340: () => undefined;
                            }) &
                                typeof class_81
                        )({
                            field_2107: var86,
                            field_4039: var70,
                            field_4040: var71,
                            field_4041: var72,
                            field_4042: var73,
                            recol_d: var78,
                            retextureTo: var82
                        })
                    );
                    var8 ^= UpdateMask.field_2234;
                    this.method_1531();
                }
            }
        }
        if ((var8 & UpdateMask.field_2241) !== 0) {
            let var87: boolean = true;

            if (arg1!.field_4327 === undefined) {
                var1 = arg0.method_247();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4327;
            }
            const var88: Record<string, unknown> = {};
            const var89: {
                // 831 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_244;
            const var90 = var3.g1.call(var3);
            for (let var91 = 0; var91 < var90; var91++) {
                const var4: {
                    // 831 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.g1())!;
                var5 = var3.method_226.call(var3);
                const var92: {
                    // 831 obf: bootstrap._jeh
                    method_1851: () => { field_1998: unknown };
                } = (
                    this.field_2118.field_1946 as { method_1483: (arg0: number, arg1: number) => unknown } & {
                        method_1875: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 831 obf: bootstrap._jeh
                            method_1851: () => { field_1998: unknown };
                        };
                    }
                ).method_1875(VarDomainType.field_292, var5);
                if (var92 === null) {
                    if (arg1!.field_4327 === undefined) {
                        arg1!.field_4327 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var89.call(var3, arg1!.field_4327.getData(), 0, var1);
                    }
                    arg1!.field_4327.setPos(0);
                    var87 = false;
                    var9 = false;
                    break;
                }
                if (var92 === undefined || var92.method_1851().field_1998 !== var4) {
                    throw new Error('652 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var88[var5] = var6;
            }
            if (var87) {
                const var93 = this.method_1747() as {
                    // 831 obf: bootstrap.clear
                    clear: () => void;

                    // 831 obf: bootstrap._mrm
                    method_1597: (arg0: number, arg1: undefined) => void;
                };
                for (var5 in var88) {
                    (
                        var93.method_1597 as ((arg0: string, arg1: undefined) => void) & typeof var93.method_1597 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var93.method_1597)
                    )(var5, var88[var5]);
                }
                var8 ^= UpdateMask.field_2241;
            }
        }
        if ((var8 & UpdateMask.field_2238) !== 0) {
            if (arg1!.field_4328 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.method_241();
            } else {
                var7 = arg1!.field_4328;
            }
            if (this.field_2293 === null || this.method_1736() === null) {
                if (arg1!.field_4328 === undefined) {
                    arg1!.field_4328 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_1741(this.field_2293!.getName());
                } else {
                    this.method_1741(var7);
                }
                var8 ^= UpdateMask.field_2238;
            }
        }
        if ((var8 & UpdateMask.field_2243) !== 0) {
            const var94 = arg0.method_207()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var95 = 0; var95 < var94; var95++) {
                const var96 = arg0.g1();
                const var97 = arg0.g4s();
                const var98 = arg0.g3();
                this.method_4005(var96, var97, var98);
            }
            var8 ^= UpdateMask.field_2243;
        }
        if ((var8 & UpdateMask.field_2227) !== 0) {
            let var99 = arg0.method_226();
            if (var99 === 65535) {
                var99 = -1;
            }
            const var100 = arg0.method_288();
            let var101 = var100 >> 16;
            var101 <<= MapConstants.field_913;
            const var102 = var100 & 65535;
            const var103 = arg0.method_259();
            const var104 = ((var103 & 7) * Math.PI) / 4;
            let var105 = (var103 >> 3) & 15;
            if (var105 === 15) {
                var105 = -1;
            }
            const var106 = ((var103 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var99, var101, var102, var104, var105, var106, this, 0, var10);
            var8 ^= UpdateMask.field_2227;
        }
        if ((var8 & UpdateMask.field_2240) !== 0) {
            const var107 = arg0.method_257();
            const var108 = new Array<number>(field_7138);
            const var109 = new Array<number>(field_7138);
            for (let var110 = 0; var110 < field_7138; var110++) {
                if ((var107 & (1 << var110)) !== 0) {
                    var108[var110] = arg0.gSmart2or4null();
                    var109[var110] = arg0.method_235();
                } else {
                    var108[var110] = -1;
                    var109[var110] = -1;
                }
            }
            this.method_1862(var108, var109);
        }
        if ((var8 & UpdateMask.field_2237) !== 0) {
            if (arg1!.field_4329 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4329;
            }
            var2 = var3.getPos();
            const var111 = var3.method_257();
            if ((var111 & 1) === 1) {
                this.method_4011(null);
                var8 ^= UpdateMask.field_2237;
            } else {
                var1 = var3.method_247();
                if (this.field_2293 === null) {
                    if (arg1!.field_4329 === undefined) {
                        arg1!.field_4329 = new Packet(var1 + 3);
                        const var112: {
                            // 831 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_244;
                        var3.setPos(var2);
                        var112.call(var3, arg1!.field_4329.getData(), 0, var1 + 3);
                    }
                    arg1!.field_4329.setPos(0);
                    var9 = false;
                } else {
                    let var113: number[] | undefined = undefined;
                    if ((var111 & 2) === 2) {
                        const var114 = this.field_2293!.method_2633().length;
                        var113 = new Array<number>(var114);
                        for (let var115 = 0; var115 < var114; var115++) {
                            var113[var115] = var3.gSmart2or4null();
                        }
                    }
                    let var116: unknown[] | undefined = undefined;
                    if ((var111 & 4) === 4) {
                        let var117 = 0;
                        const var118 = this.field_2293!.method_339() as {
                            // 831 obf: bootstrap.length
                            length: number;
                        };
                        if (var118 != null) {
                            var117 = var118.length;
                        }
                        var116 = new Array<unknown>(var117);
                        for (let var119 = 0; var119 < var117; var119++) {
                            var116[var119] = var3.method_268();
                        }
                    }
                    let var120: unknown[] | undefined = undefined;
                    if ((var111 & 8) === 8) {
                        let var121 = 0;
                        const var122 = this.field_2293!.method_340() as {
                            // 831 obf: bootstrap.length
                            length: number;
                        };
                        if (var122 != null) {
                            var121 = var122.length;
                        }
                        var120 = new Array<unknown>(var121);
                        for (let var123 = 0; var123 < var121; var123++) {
                            var120[var123] = var3.method_226();
                        }
                    }
                    const var124 = class_81.method_3591();
                    this.method_4011(
                        (
                            class_81 as ((arg0: {
                                field_2107: number;
                                field_4039: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2233: () => unknown;
                                method_3592: (arg0: unknown) => void;
                                method_2612: () => undefined;
                                method_2613: () => undefined;
                                method_2614: () => undefined;
                                method_2615: () => undefined;
                                method_339: () => undefined;
                                method_340: () => undefined;
                            }) &
                                typeof class_81
                        )({
                            field_2107: var124,
                            field_4039: var113,
                            recol_d: var116,
                            retextureTo: var120
                        })
                    );
                    var8 ^= UpdateMask.field_2237;
                    this.method_1531();
                }
            }
        }
        if ((var8 & UpdateMask.field_2232) !== 0) {
            const var125 = arg0.method_226();
            if (var125 === 65535) {
                this.method_1770(-1);
            } else {
                this.method_1770(var125);
            }
            var8 ^= UpdateMask.field_2232;
        }
        if ((var8 & UpdateMask.field_2247) !== 0) {
            let var126 = arg0.method_266();
            if (var126 === 65535) {
                var126 = -1;
            }
            const var127 = arg0.method_287();
            let var128 = var127 >> 16;
            var128 <<= MapConstants.field_913;
            const var129 = var127 & 65535;
            const var130 = arg0.method_258();
            const var131 = ((var130 & 7) * Math.PI) / 4;
            let var132 = (var130 >> 3) & 15;
            if (var132 === 15) {
                var132 = -1;
            }
            const var133 = ((var130 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var126, var128, var129, var131, var132, var133, this, 3, var10);
            var8 ^= UpdateMask.field_2247;
        }
        if ((var8 & UpdateMask.field_2223) !== 0) {
            const var134 = arg0.method_226();
            if (var134 === 65535) {
                this.method_1693(undefined);
            } else if (var134 < 32768) {
                this.method_1694(var134);
            } else {
                this.method_1693(var134 - 32768);
            }

            var8 ^= UpdateMask.field_2223;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_4323 = var8;
            return arg1;
        }
    }

    // 831 obf: bootstrap.nu._oko
    method_1495(): boolean {
        if (this.field_4332 !== null && this.field_4332.method_2656() === true) {
            const var1 = (this.field_4332.method_2658 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_4332.method_2658)(
                (this.field_2118 as typeof this.field_2118 & { gameState: unknown }).gameState,
                (this.field_2118 as typeof this.field_2118 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.nu._jm
    method_1673(): void;
    method_1673(this: NPCEntity): void {
        let var1 = this.field_4332;
        if (var1 !== null && var1.method_2656() === true) {
            var1 = (var1.method_2658 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_2658)(
                (this.field_2118 as typeof this.field_2118 & { gameState: unknown }).gameState,
                (this.field_2118 as typeof this.field_2118 & { gameState: unknown }).gameState
            ) as {
                method_2641: () => number;
                method_2656: () => unknown;
                method_2658: () => unknown;
                method_2643: () => unknown;
                method_2644: () => unknown;
                method_2645: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1289.field_1267, this.method_1771());
            if (var2 !== null) {
                const var3 = this.method_1761().method_1527();
                if (var3 !== null) {
                    const var4 = var3.method_1501();
                    let var5 = (var1 as typeof var1 & { method_2648: () => number }).method_2648();
                    if (var4 === -1 || var3.method_1504()) {
                        var5 = (var1 as typeof var1 & { method_2646: () => number }).method_2646();
                    } else if (var4 === (var2 as typeof var2 & { method_1719: () => unknown }).method_1719() || var4 === (var2 as typeof var2 & { method_1720: () => unknown }).method_1720() || var4 === (var2 as typeof var2 & { method_1721: () => unknown }).method_1721() || var4 === (var2 as typeof var2 & { method_1722: () => unknown }).method_1722()) {
                        var5 = (var1 as typeof var1 & { method_2649: () => number }).method_2649();
                    } else if (var4 === (var2 as typeof var2 & { method_1723: () => unknown }).method_1723() || var4 === (var2 as typeof var2 & { method_1724: () => unknown }).method_1724() || var4 === (var2 as typeof var2 & { method_1725: () => unknown }).method_1725() || var4 === (var2 as typeof var2 & { method_1726: () => unknown }).method_1726()) {
                        var5 = (var1 as typeof var1 & { method_2647: () => number }).method_2647();
                    }

                    if (this.field_2156 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1478 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1759: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1210: () => number } | undefined) &
                                typeof SoundSystem.method_1478
                        )(
                            SoundType.field_1693,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_2652: () => number }).method_2652(),
                            SubBussType.field_1913,
                            this,
                            SoundShape.field_1851,
                            {
                                field_1759: (var1 as typeof var1 & { method_2651: () => number }).method_2651(),
                                maxDistance: (var1 as typeof var1 & { method_2650: () => number }).method_2650()
                            },
                            (this.method_1290() as { method_1678: () => number[] }).method_1678(),
                            this.method_1637()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1677 as ((arg0: unknown) => void) & typeof this.method_1677)(var6);
                        }
                    }
                }
            }
        }
        this.method_1675();
    }

    // 831 obf: bootstrap.nu._okq
    method_1766(): number;
    method_1766(this: NPCEntity): number {
        if (this.field_4332 === null || this.field_2293 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_2253: number }).field_2253;
        }
        let var1 = 0;
        if ((this.field_2118 as typeof this.field_2118 & { field_3534: { method_3580: (arg0: NPCEntity) => unknown } }).field_3534.method_3580(this)) {
            var1 += 2048;
        }
        if (!this.method_1767()) {
            var1++;
        }
        if (this.method_1760().method_1613()) {
            var1 += 2;
        }
        var1 += (5 - this.method_1750()) << 2;
        const var2 = (this.field_2118.field_2255 as { method_1813: (arg0: unknown) => void } & { method_1878: () => number }).method_1878();
        if (var2 === class_8.field_2251) {
            if (this.field_4332.method_2643()) {
                var1 += 64;
            } else {
                var1 += 128;
            }
        } else if (var2 === class_8.field_2252) {
            if (this.field_4332.method_2643()) {
                var1 += 32;
            } else {
                var1 += 64;
            }
        }

        if (this.field_4332.method_2644()) {
            var1 += 1024;
        } else if (!this.field_4332.method_2645()) {
            var1 += 256;
        }

        return var1 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
