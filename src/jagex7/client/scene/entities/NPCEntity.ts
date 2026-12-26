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
import { class_1 } from '../../../unidentified/class_1';
import { class_87 } from '../../../unidentified/class_87';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fvl = getOverlayHeight
// Candidate method: _nva = getHeadIcons
// Candidate method: _nvd = setHeadIcons

// 789 obf: bootstrap.bfb.a
const field_6758 = false;
// 789 obf: bootstrap.bfb.b
const field_6759 = 8;
// 789 obf: bootstrap.bfb.c
const field_6760 = new Int32Array(MoveSpeed.field_1427);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1713'
    | 'method_1743'
    | 'method_1745'
    | 'method_1429'
    | 'method_1559'
    | 'method_1558'
    | 'method_1561'
    | 'method_1560'
    | 'method_1414'
    | 'method_1714'
    | 'method_1430'
    | 'method_1740'
> = PathingEntity;
// 789 obf: bootstrap.bfb
export class NPCEntity extends NPCEntityBase {
    // 789 obf: bootstrap.bfb._ntp
    field_4199: number;
    // 789 obf: bootstrap.bfb._ntq
    field_4200: number;
    // 789 obf: bootstrap.bfb._nts
    field_4201: {
        method_3647: () => number;
        method_3656: () => unknown;
        method_3612: () => unknown;
        method_3649: () => unknown;
        method_3650: () => unknown;
        method_3651: () => unknown;
    } | null;
    // 789 obf: bootstrap.bfb._hsk
    field_1745:
        | {
              field_3887: unknown;
              field_3888: unknown;
              method_2427: () => number;
              method_3647: () => number;
              method_1429: () => number;
              method_2706: () => Float32Array;
              method_3645: () => number;
              method_1724: () => number;
              method_3648: () => number;
              getName: () => unknown;
              method_3611: () => number;
              method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1561: (arg0: unknown, arg1: null | undefined) => unknown;
              method_1560: (arg0: null | undefined) => unknown;
              method_3646: () => number;
              method_2705: () => unknown;
              method_3393: () => { length: number };
              method_1589: () => unknown;
              method_1590: () => unknown;
              method_3631: () => { length: number };
          }
        | null
        | undefined;
    // 789 obf: bootstrap.bfb._ntt
    field_4202: unknown[];
    // 789 obf: bootstrap.bfb._ntu
    field_4203: unknown[];
    // 789 obf: bootstrap.bfb._ntv
    field_3890: number;
    // 789 obf: bootstrap.bfb._ntw
    field_4204:
        | {
              method_3941: () => unknown;
              method_131: () => unknown;
              method_2840: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_3943: (arg0: number[], arg1: number[]) => void;
              method_3944: (
                  arg0: {
                      field_3887: unknown;
                      field_3888: unknown;
                      method_2427: () => number;
                      method_3647: () => number;
                      method_1429: () => number;
                      method_2706: () => Float32Array;
                      method_3645: () => number;
                      method_1724: () => number;
                      method_3648: () => number;
                      getName: () => unknown;
                      method_3611: () => number;
                      method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1561: (arg0: unknown, arg1: null | undefined) => unknown;
                      method_1560: (arg0: null | undefined) => unknown;
                      method_3646: () => number;
                      method_2705: () => unknown;
                      method_3393: () => { length: unknown };
                      method_1589: () => unknown;
                      method_1590: () => unknown;
                      method_3631: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 789 obf: bootstrap.bfb._nty
    field_4205: (null | undefined)[] | undefined;
    // 789 obf: bootstrap.bfb._nvi
    field_4206!: EntityIcon;
    // 789 obf: bootstrap.bfb._nua
    field_4207: unknown;
    // 789 obf: bootstrap.bfb._nuc
    field_4208: { method_167: () => void } | null;
    // 789 obf: bootstrap.bfb._nue
    field_4209: unknown;
    // 789 obf: bootstrap.bfb._nug
    field_4210: { method_167: () => void } | null;
    // 789 obf: bootstrap.bfb._nui
    field_4211: unknown;
    // 789 obf: bootstrap.bfb._nuj
    field_4212: null | undefined;

    // 789 obf: bootstrap.bfb.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._frx
        field_235: number;
        // 789 mapped synthetic member
        node: GraphNode;
        // 789 mapped synthetic member
        parent: unknown;
        // 789 obf: bootstrap._ctl
        world: unknown;
        // 789 mapped synthetic member
        level: number;
        // 789 obf: bootstrap._hk
        field_1481: unknown;
        // 789 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_235 = EntityType.field_1611;
        super(arg0);
        this.field_4199 = -1;
        this.field_4200 = -1;
        this.field_4201 = null;
        this.field_1745 = null;
        this.field_4202 = new Array<unknown>(NPCConstants.field_3489);
        this.field_4203 = new Array<unknown>(NPCConstants.field_3489);
        this.field_3890 = 0;
        this.field_4204 = undefined;
        this.field_4205 = undefined;
        this.field_4206;
        this.field_4207 = null;
        this.field_4208 = null;
        this.field_4209 = null;
        this.field_4210 = null;
        this.field_4211 = undefined;
        this.field_4212 = undefined;
    }

    // 789 obf: bootstrap.bfb._nul
    method_3412(): number {
        return this.field_4199;
    }

    // 789 obf: bootstrap.bfb._nun
    method_3945(): unknown {
        return this.field_4201;
    }

    // 789 obf: bootstrap.bfb._nuo
    method_3610(): unknown {
        return this.field_1745;
    }

    // 789 obf: bootstrap.bfb._hfk
    method_1713(): number {
        return this.method_1712() + 1;
    }

    // 789 obf: bootstrap.bfb._nup
    method_3946(arg0: number, arg1: number, arg2: number): void {
        this.field_4202[arg0] = arg1;
        this.field_4203[arg0] = arg2;
    }

    // 789 obf: bootstrap.bfb._nuq
    method_3608(arg0: number): unknown {
        return this.field_4202[arg0];
    }

    // 789 obf: bootstrap.bfb._nus
    method_3609(arg0: number): unknown {
        return this.field_4203[arg0];
    }

    // 789 obf: bootstrap.bfb._nut
    method_3611(): number {
        return this.field_3890;
    }

    // 789 obf: bootstrap.bfb._nuv
    method_1679(): unknown {
        return VarDomainType.field_1611;
    }

    // 789 obf: bootstrap.bfb._nuw
    method_3947(): unknown {
        return this.field_4204;
    }

    // 789 obf: bootstrap.bfb._nuy
    method_3948(arg0: unknown): void {
        this.field_4204 = arg0 as
            | {
                  method_3941: () => unknown;
                  method_131: () => unknown;
                  method_2840: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_3943: (arg0: number[], arg1: number[]) => void;
                  method_3944: (
                      arg0: {
                          field_3887: unknown;
                          field_3888: unknown;
                          method_2427: () => number;
                          method_3647: () => number;
                          method_1429: () => number;
                          method_2706: () => Float32Array;
                          method_3645: () => number;
                          method_1724: () => number;
                          method_3648: () => number;
                          getName: () => unknown;
                          method_3611: () => number;
                          method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1561: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1560: (arg0: null | undefined) => unknown;
                          method_3646: () => number;
                          method_2705: () => unknown;
                          method_3393: () => { length: unknown };
                          method_1589: () => unknown;
                          method_1590: () => unknown;
                          method_3631: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_4205 === undefined) {
            this.field_4205 = new Array<null | undefined>(field_6759);
        }
    }

    // 789 obf: bootstrap.bfb._nva
    method_1743(): (null | undefined)[] | null | undefined {
        if (this.field_4205 !== undefined) {
            const var1 = this.field_4204 !== undefined ? this.field_4204.method_3941() : this.field_1745!.field_3887;
            const var2 = this.field_4204 !== undefined ? this.field_4204.method_131() : this.field_1745!.field_3888;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_4205[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.method_1482((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_4205[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_4205[var3] = undefined;
                    } else {
                        this.field_4205[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_4205;
            }
        }
        return null;
    }

    // 789 obf: bootstrap.bfb._nvb
    method_3949(arg0: number, arg1: number, arg2: number): void {
        if (this.field_4204 === undefined) {
            if (this.field_1745 !== null && this.field_1745 !== undefined) {
                this.method_3948(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1745: this.field_1745
                    })
                );
            } else {
                this.method_3948(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_4184: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_4184: true })
                );
            }
        }
        this.field_4204!.method_2840(arg0, arg1, arg2);
    }

    // 789 obf: bootstrap.bfb._nvd
    method_1817(arg0: number[], arg1: number[]): undefined {
        if (this.field_4204 === undefined) {
            if (this.field_1745 !== null && this.field_1745 !== undefined) {
                this.method_3948(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1745: this.field_1745
                    })
                );
            } else {
                this.method_3948(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_4183: number[]; field_1899: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_4183: arg0,
                        field_1899: arg1
                    })
                );
                return;
            }
        }
        this.field_4204!.method_3943(arg0, arg1);
    }

    // 789 obf: bootstrap.bfb._nvg
    method_3804(): EntityIcon | undefined {
        if (this.field_4206 !== undefined) {
            return this.field_4206;
        }
        if (this.field_1745 === undefined || this.field_1745 === null) {
            return undefined;
        }
        let var1 = this.field_1745;
        if (this.field_1745.method_2427() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_3647: () => number;
                      method_3656: () => unknown;
                      method_3612: () => unknown;
                      method_3649: () => unknown;
                      method_3650: () => unknown;
                      method_3651: () => unknown;
                  }
                | null) = this.field_4201;
        }
        if (var1.method_2427() === -1) {
            return undefined;
        }
        this.field_4206 = new EntityIcon({
            graphic: var1.method_2427(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_4206;
    }

    // 789 obf: bootstrap.bfb._nvk
    method_1745(): number {
        if (this.field_1734 !== -1) {
            return this.field_1734;
        }
        let var1 = -1;
        if (this.field_1745 !== undefined) {
            var1 = this.field_1745!.method_3647();
        }
        if (var1 === -1 && this.field_4201 !== null) {
            var1 = this.field_4201.method_3647();
        }
        return var1;
    }

    // 789 obf: bootstrap.bfb._fvl
    method_1429(): number {
        let var1 = -1;
        if (this.field_1745 !== null && this.field_1745 !== undefined) {
            var1 = this.field_1745.method_1429();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_1771();
        }
    }

    // 789 obf: bootstrap.bfb._nvm
    method_3950(arg0: unknown): void {
        this.field_4211 = arg0;
    }

    // 789 obf: bootstrap.bfb._nvo
    method_3951(): unknown {
        return this.field_4211;
    }

    // 789 obf: bootstrap.bfb._nvp
    method_3952(arg0: unknown): void {
        this.field_4212 = arg0 as null | undefined;
    }

    // 789 obf: bootstrap.bfb._nvr
    method_3953(): null | undefined {
        return this.field_4212;
    }

    // 789 obf: bootstrap.bfb._nvs
    method_3954(
        arg0?: {
            // 789 obf: bootstrap._jxe
            method_166: () => void;

            // 789 obf: bootstrap._ftq
            method_1005: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_166();
            let var1: AABB | Float32Array = this.field_1745!.method_2706();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1405(var1);
            } else {
                var1 = arg0.method_1005();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_1745 !== undefined) {
                        const var2 = this.field_1745!.method_3645();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1405(var1);
                }
            }
        }
        if (this.field_4208 !== null && this.field_4208 !== undefined) {
            this.field_4208.method_167();
        }
        (this.field_4208 as
            | { method_167: () => void }
            | {
                  // 789 obf: bootstrap._jxe
                  method_166: () => void;

                  // 789 obf: bootstrap._ftq
                  method_1005: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 789 obf: bootstrap.bfb._nvu
    method_3955(
        arg0?: {
            // 789 obf: bootstrap._jxe
            method_166: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_166();
        }
        if (this.field_4210 !== null && this.field_4210 !== undefined) {
            this.field_4210.method_167();
        }
        (this.field_4210 as
            | { method_167: () => void }
            | {
                  // 789 obf: bootstrap._jxe
                  method_166: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 789 obf: bootstrap.bfb._ltu
    method_1665(): void {
        this.method_1749();
        this.field_4207 = null;
        this.method_3954(null);
        this.field_4209 = null;
        this.method_3955(null);
    }

    // 789 obf: bootstrap.bfb._nvw
    method_3956(arg0: number): void {
        if (this.field_4199 !== arg0 && (this.field_1481 as typeof this.field_1481 & { field_3076: { isOpen: () => unknown } }).field_3076.isOpen() && (this.field_1481 as typeof this.field_1481 & { field_3076: { method_3960: (arg0: number) => unknown } }).field_3076.method_3960(this.method_1712())) {
            (this.field_1481 as typeof this.field_1481 & { field_3076: { method_3548: () => void } }).field_3076.method_3548();
        }
        if (this.field_4199 !== arg0) {
            this.field_1745 = this.field_4201 = null;
        }
        this.field_4199 = arg0;
        const var1 = (this.method_1724() * MapConstants.field_101) / 2;
        const var2 = (this.method_1724() * MapConstants.field_101) / 2;
        this.method_1405(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_114, var2])));
        this.method_1665();
        this.field_4204 = undefined;
        this.field_4205 = undefined;
    }

    // 789 obf: bootstrap.bfb._nvx
    method_3957(): void {
        let var1 = this.field_1745!.method_3647();
        if (var1 === -1 && this.field_4201 !== null) {
            var1 = this.field_4201.method_3647();
        }
        this.method_1744(var1);
        this.method_1755(this.field_1745!.method_1724());
        this.method_1630(this.field_1745!.method_3648() * SequenceConstants.field_1543);
        this.method_1715(this.field_1745!.getName());
        this.field_3890 = this.field_1745!.method_3611();
        if (this.field_4204 !== undefined) {
            (this.field_4204.method_3944 as ((arg0: unknown) => void) & typeof this.field_4204.method_3944)(this.field_1745);
        } else if (this.field_1745!.field_3887 !== undefined) {
            this.field_4205 = new Array<null | undefined>(field_6759);
        } else {
            this.field_4205 = undefined;
        }

        let var2: AABB | Float32Array = this.field_1745!.method_2706();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1405(var2);
        } else {
            const var3 = this.field_1745!.method_3645();
            if (var3 > 0) {
                (this.method_1005() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 789 obf: bootstrap.bfb._nvz
    method_3958(): undefined {
        if (this.field_4201 === null && this.field_4199 !== -1) {
            this.field_4201 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_489.field_480, this.field_4199) as {
                method_3647: () => number;
                method_3656: () => unknown;
                method_3612: () => unknown;
                method_3649: () => unknown;
                method_3650: () => unknown;
                method_3651: () => unknown;
            } | null;
            if (this.field_4201 === null) {
                return;
            }
            if (this.field_4201.method_3656()) {
                this.field_1745 = this.field_4201.method_3612() as {
                    field_3887: unknown;
                    field_3888: unknown;
                    method_2427: () => number;
                    method_3647: () => number;
                    method_1429: () => number;
                    method_2706: () => Float32Array;
                    method_3645: () => number;
                    method_1724: () => number;
                    method_3648: () => number;
                    getName: () => unknown;
                    method_3611: () => number;
                    method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1561: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_1560: (arg0: null | undefined) => unknown;
                    method_3646: () => number;
                    method_2705: () => unknown;
                    method_3393: () => { length: number };
                    method_1589: () => unknown;
                    method_1590: () => unknown;
                    method_3631: () => { length: number };
                } | null;
                if (this.field_1745 === undefined) {
                    return;
                }
                if (this.field_1745 === null) {
                    this.field_4201 = null;
                    return;
                }
            } else {
                (this.field_1745 as
                    | typeof this.field_1745
                    | {
                          method_3647: () => number;
                          method_3656: () => unknown;
                          method_3612: () => unknown;
                          method_3649: () => unknown;
                          method_3650: () => unknown;
                          method_3651: () => unknown;
                      }) = this.field_4201;
            }
            this.method_3957();
        }
    }

    // 789 obf: bootstrap.bfb._nwa
    method_1559(): { method_167: () => void } | null | undefined {
        if (this.field_4208 !== null) {
            return this.field_4208;
        }
        this.method_3958();
        if (this.field_1745 === null) {
            return null;
        }
        if (this.field_1745 === undefined) {
            return undefined;
        }
        this.method_3954(
            (
                this.field_1745.method_1559 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 789 obf: bootstrap._jxe
                          method_166: () => void;

                          // 789 obf: bootstrap._ftq
                          method_1005: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_1745.method_1559
            )(this.field_1481.field_259, this.field_1481.field_1585, this.method_3959(), this.field_4211)
        );
        return this.field_4208;
    }

    // 789 obf: bootstrap.bfb._kas
    method_1558(): unknown {
        if (this.field_4207 !== null) {
            return this.field_4207;
        }
        this.method_3958();
        if (this.field_1745 === null) {
            return null;
        }
        if (this.field_1745 === undefined) {
            return undefined;
        }
        this.field_4207 = (
            this.field_1745.method_1558 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_1745.method_1558
        )(this.field_1481.field_259, this.field_1481.field_1585, this.method_3959(), this.field_4211);
        return this.field_4207;
    }

    // 789 obf: bootstrap.bfb._nwb
    method_3959(): number {
        return AssetPriority.field_1565;
        const var1 = this.method_1734().method_1496();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_1483() > this.field_1481.field_1482.method_1492()) {
                return AssetPriority.field_1565;
            }
        }
        return AssetPriority.field_1574;
    }

    // 789 obf: bootstrap.bfb._nwc
    method_1561(): { method_167: () => void } | null | undefined {
        if (this.field_4210 !== null) {
            return this.field_4210;
        }
        this.method_3958();
        if (this.field_1745 === null) {
            return null;
        }
        if (this.field_1745 === undefined) {
            return undefined;
        }
        this.method_3955(
            this.field_1745.method_1561(this.field_1481.field_259, this.field_4212) as
                | {
                      // 789 obf: bootstrap._jxe
                      method_166: () => void;
                  }
                | null
                | undefined
        );
        return this.field_4210;
    }

    // 789 obf: bootstrap.bfb._kaw
    method_1560(): unknown {
        if (this.field_4209 !== null) {
            return this.field_4209;
        }
        this.method_3958();
        if (this.field_1745 === null) {
            return null;
        }
        if (this.field_1745 === undefined) {
            return undefined;
        }
        this.field_4209 = this.field_1745.method_1560(this.field_4212);
        return this.field_4209;
    }

    // 789 obf: bootstrap.bfb._nwd
    method_1815(arg0: string, arg1: number, arg2: number): void {
        this.method_1737(
            new EntityChatLine({
                text: arg0,
                field_1478: arg1,
                field_1479: arg2,
                field_1480:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1481.field_1482.getGraphicsDefaults() as { method_1783: () => unknown } & {
                                method_2787: () => number;
                            }
                        ).method_2787(),
                field_1481: this.field_1481
            })
        );
    }

    // 789 obf: bootstrap.bfb._iv
    method_1414(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1414(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1415(arg0)) {
            if (this.field_4201 === null) {
                this.method_1417(false);
                return;
            }
            const var1 = this.field_4201.method_3612();
            if (var1 === undefined) {
                this.method_135();
                this.field_1745 = var1;
                this.field_4200 = -1;
            } else if (var1 !== null && (this.method_1559() === null || this.field_4200 !== (var1 as typeof var1 & { method_741: () => number }).method_741())) {
                if (this.field_4201.method_3656()) {
                    this.method_135();
                }
                this.field_1745 = var1 as
                    | {
                          field_3887: unknown;
                          field_3888: unknown;
                          method_2427: () => number;
                          method_3647: () => number;
                          method_1429: () => number;
                          method_2706: () => Float32Array;
                          method_3645: () => number;
                          method_1724: () => number;
                          method_3648: () => number;
                          getName: () => unknown;
                          method_3611: () => number;
                          method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1561: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1560: (arg0: null | undefined) => unknown;
                          method_3646: () => number;
                          method_2705: () => unknown;
                          method_3393: () => { length: number };
                          method_1589: () => unknown;
                          method_1590: () => unknown;
                          method_3631: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_4200 = (var1 as typeof var1 & { method_741: () => number }).method_741();
                this.method_3957();
            }

            if (this.field_1745 === null || this.field_1745 === undefined) {
                this.method_1417(false);
                return;
            }
            if (this.field_1716[3] > 0) {
                if (this.field_1745.method_3646() > 0) {
                    this.method_1726(this.field_1745.method_3646());
                } else {
                    this.field_1716[3] = 0;
                }
            }
            this.method_1754(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_715();
            const var3 = var2!.method_459(EffectId.field_542);
            if (var3 && !this.field_1745.method_2705()) {
                this.method_1419(false);
                return;
            }
            if (!this.method_1416()) {
                return;
            }
        } else if (!this.method_1416()) {
            return;
        }

        this.method_1754(null, arg1, arg2, arg3, arg4);
        if (!this.method_1418()) {
            return;
        }
        if (ReflectionManager.method_802()) {
            if (!this.field_1744) {
                this.field_1744 = (this.method_1397() as { method_1827: (arg0: NPCEntity) => boolean }).method_1827(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
    }

    // 789 obf: bootstrap.bfb._nwe
    method_1820(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_1458) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_1466) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_1474) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 789 obf: bootstrap.bfb._nwg
    method_1714(
        arg0: Packet,
        arg1?: {
            // 789 obf: bootstrap._nwi
            field_4192: number;
            // 789 obf: bootstrap._hw
            field_1545: AnimationDependencies;
            // 789 obf: bootstrap._nwj
            field_4193: number;
            // 789 obf: bootstrap._nwk
            field_4194: Packet;
            // 789 obf: bootstrap._nwm
            field_4195: Packet;
            // 789 obf: bootstrap._nwn
            field_4196: Packet;
            // 789 obf: bootstrap._nwp
            field_4197: Packet;
            // 789 obf: bootstrap._nwq
            field_4198: string;
        }
    ): unknown;
    method_1714(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 789 obf: bootstrap._nwi
            field_4192: number;
            // 789 obf: bootstrap._hw
            field_1545: AnimationDependencies;
            // 789 obf: bootstrap._nwj
            field_4193: number;
            // 789 obf: bootstrap._nwk
            field_4194: Packet;
            // 789 obf: bootstrap._nwm
            field_4195: Packet;
            // 789 obf: bootstrap._nwn
            field_4196: Packet;
            // 789 obf: bootstrap._nwp
            field_4197: Packet;
            // 789 obf: bootstrap._nwq
            field_4198: string;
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
                      // 789 obf: bootstrap._nwi
                      field_4192: number;
                      // 789 obf: bootstrap._hw
                      field_1545: AnimationDependencies;
                      // 789 obf: bootstrap._nwj
                      field_4193: number;
                      // 789 obf: bootstrap._nwk
                      field_4194: Packet;
                      // 789 obf: bootstrap._nwm
                      field_4195: Packet;
                      // 789 obf: bootstrap._nwn
                      field_4196: Packet;
                      // 789 obf: bootstrap._nwp
                      field_4197: Packet;
                      // 789 obf: bootstrap._nwq
                      field_4198: string;
                  }
                | undefined;
            arg1!.field_4192 = this.method_1820(arg0);
            arg1!.field_1545 = new AnimationDependencies();
        }
        let var8 = arg1!.field_4192;
        let var9 = true;
        const var10 = arg1!.field_1545;
        if ((var8 & UpdateMask.field_1462) !== 0) {
            const var11 = arg0.method_332();
            if (var11 === 65535) {
                this.method_1744(-1);
            } else {
                this.method_1744(var11);
            }
            var8 ^= UpdateMask.field_1462;
        }
        if ((var8 & UpdateMask.field_1453) !== 0) {
            const var12 = arg0.method_46();
            if (var12 === 65535) {
                this.method_1632(undefined);
            } else if (var12 < 32768) {
                this.method_1633(var12);
            } else {
                this.method_1632(var12 - 32768);
            }

            var8 ^= UpdateMask.field_1453;
        }
        if ((var8 & UpdateMask.field_1469) !== 0) {
            let var13: number;
            if (arg1!.field_4193 === undefined) {
                var13 = arg0.method_331();
            } else {
                var13 = arg1!.field_4193;
            }
            if (var13 === 65535) {
                if (this.field_1745 === null) {
                    if (arg1!.field_4193 === undefined) {
                        arg1!.field_4193 = var13;
                    }
                    var9 = false;
                } else {
                    this.field_3890 = this.field_1745!.method_3611();
                    var8 ^= UpdateMask.field_1469;
                }
            } else {
                this.field_3890 = var13;
                var8 ^= UpdateMask.field_1469;
            }
        }
        if ((var8 & UpdateMask.field_1463) !== 0) {
            this.method_1733(
                arg0.method_48(),
                arg0.method_324(),
                arg0.method_324(),
                arg0.method_326(),
                arg0.method_331(),
                arg0.method_46(),
                AngleConversion.method_1577(arg0.method_330())
            );
            var8 ^= UpdateMask.field_1463;
        }
        if ((var8 & UpdateMask.field_1455) !== 0) {
            const var14 = arg0.method_323();
            for (let var15 = 0; var15 < var14; var15++) {
                let var16: number = -1;
                let var17 = -1;
                let var18 = -1;
                let var19 = arg0.method_296();
                if (var19 == 32767) {
                    var19 = arg0.method_296();
                    var17 = arg0.method_296();
                    var16 = arg0.method_296();
                    var18 = arg0.method_296();
                } else if (var19 != 32766) {
                    var17 = arg0.method_296();
                } else {
                    var19 = -1;
                    var17 = arg0.method_322();
                }

                const var20 = arg0.method_296();
                this.method_1734().method_1500(var19, var17, var16, var18, this.field_1481.field_1482.method_1492(), var20);
            }
            const var21 = arg0.method_323();
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.method_296();
                const var24 = arg0.method_296();
                if (var24 != 32767) {
                    const var25 = arg0.method_296();
                    const var26 = arg0.method_322();
                    const var27 = var24 > 0 ? arg0.method_322() : var26;
                    this.method_1734().method_1505({
                        id: var23,
                        field_1318: var25 + this.field_1481.field_1482.method_1492(),
                        field_1521: var26,
                        field_1522: var27,
                        duration: var24
                    });
                } else {
                    this.method_1734().method_1504(var23);
                }
            }
            var8 ^= UpdateMask.field_1455;
        }
        if ((var8 & UpdateMask.field_1465) !== 0) {
            arg0.method_321();
            arg0.method_46();
            arg0.method_46();
            arg0.method_331();
            var8 ^= UpdateMask.field_1465;
        }
        if ((var8 & UpdateMask.field_1473) !== 0) {
            const var28 = arg0.method_276()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var29 = 0; var29 < var28; var29++) {
                const var30 = arg0.method_321();
                const var31 = arg0.method_351();
                const var32 = arg0.method_341();
                this.method_3946(var30, var31, var32);
            }
            var8 ^= UpdateMask.field_1473;
        }
        if ((var8 & UpdateMask.field_1459) !== 0) {
            arg0.method_321();
            arg0.method_321();
            arg0.method_46();
            var8 ^= UpdateMask.field_1459;
        }
        if ((var8 & UpdateMask.field_1477) !== 0) {
            let var33 = arg0.method_332();
            if (var33 === 65535) {
                var33 = -1;
            }
            const var34 = arg0.method_352();
            let var35 = var34 >> 16;
            var35 <<= MapConstants.field_102;
            const var36 = var34 & 65535;
            const var37 = arg0.method_321();
            const var38 = ((var37 & 7) * Math.PI) / 4;
            let var39 = (var37 >> 3) & 15;
            if (var39 === 15) {
                var39 = -1;
            }
            const var40 = ((var37 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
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
            ).field_1819.method_1828(var33, var35, var36, var38, var39, var40, this, 3, var10);
            var8 ^= UpdateMask.field_1477;
        }
        if ((var8 & UpdateMask.field_1456) !== 0) {
            this.method_3956(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_1456;
        }
        if ((var8 & UpdateMask.field_1464) !== 0) {
            if (arg1!.field_4194 === undefined) {
                var1 = arg0;
            } else {
                var1 = arg1!.field_4194;
            }
            var2 = var1.getPos();
            const var41 = var1.method_321();
            if ((var41 & 1) === 1) {
                this.method_3950(undefined);
                var8 ^= UpdateMask.field_1464;
            } else {
                var3 = var1.method_311();
                if (this.field_1745 === null) {
                    if (arg1!.field_4194 === undefined) {
                        arg1!.field_4194 = new Packet(var3 + 3);
                        const var42: {
                            // 789 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var1.method_308;
                        var1.setPos(var2);
                        var42.call(var1, arg1!.field_4194.getData(), 0, var3 + 3);
                    }
                    arg1!.field_4194.setPos(0);
                    var9 = false;
                } else {
                    let var43: number[] | undefined = undefined;
                    let var44: unknown[] | undefined = undefined;
                    let var45: unknown[][] | undefined = undefined;
                    let var46: number[][] | undefined = undefined;
                    if ((var41 & 2) === 2) {
                        const var47 = this.field_1745!.method_3393().length;
                        var43 = new Array<number>(var47);
                        if ((var41 & 16) === 16) {
                            var44 = new Array<unknown>(var47);
                            var45 = new Array<unknown[]>(var47);
                            var46 = new Array<number[]>(var47);
                        }
                        for (let var48 = 0; var48 < var47; var48++) {
                            var43[var48] = var1.gSmart2or4null();
                            if ((var41 & 16) === 16 && var43[var48] !== -1) {
                                var44![var48] = var1.method_47();
                                if (var45![var48] === undefined) {
                                    var45![var48] = new Array<unknown>(3);
                                }
                                for (let var49 = 0; var49 < 3; var49++) {
                                    var45![var48][var49] = var1.method_334();
                                }
                                if (var46![var48] === undefined) {
                                    var46![var48] = new Array<number>(3);
                                }
                                for (let var50 = 0; var50 < 3; var50++) {
                                    var46![var48][var50] = var1.method_335();
                                    if (var50 === 1) {
                                        var46![var48][var50] = -var46![var48][var50];
                                    }
                                }
                            }
                        }
                    }
                    let var51: unknown[] | undefined = undefined;
                    if ((var41 & 4) === 4) {
                        let var52 = 0;
                        const var53 = this.field_1745!.method_1589() as {
                            // 789 obf: bootstrap.length
                            length: number;
                        };
                        if (var53 !== null) {
                            var52 = var53.length;
                        }
                        var51 = new Array<unknown>(var52);
                        for (let var54 = 0; var54 < var52; var54++) {
                            var51[var54] = var1.method_330();
                        }
                    }
                    let var55: unknown[] | undefined = undefined;
                    if ((var41 & 8) === 8) {
                        let var56 = 0;
                        const var57 = this.field_1745!.method_1590() as {
                            // 789 obf: bootstrap.length
                            length: number;
                        };
                        if (var57 !== null) {
                            var56 = var57.length;
                        }
                        var55 = new Array<unknown>(var56);
                        for (let var58 = 0; var58 < var56; var58++) {
                            var55[var58] = var1.method_330();
                        }
                    }
                    const var59 = class_87.method_3632();
                    this.method_3950(
                        (
                            class_87 as ((arg0: {
                                field_1493: number;
                                field_3878: number[] | undefined;
                                field_3879: unknown[] | undefined;
                                field_3880: unknown[][] | undefined;
                                field_3881: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2285: () => unknown;
                                method_3634: (arg0: unknown) => void;
                                method_2286: () => undefined;
                                method_3390: () => undefined;
                                method_3391: () => undefined;
                                method_3392: () => undefined;
                                method_1589: () => undefined;
                                method_1590: () => undefined;
                            }) &
                                typeof class_87
                        )({
                            field_1493: var59,
                            field_3878: var43,
                            field_3879: var44,
                            field_3880: var45,
                            field_3881: var46,
                            recol_d: var51,
                            retextureTo: var55
                        })
                    );
                    var8 ^= UpdateMask.field_1464;
                    this.method_1665();
                }
            }
        }
        if ((var8 & UpdateMask.field_1454) !== 0) {
            const var60 = arg0.method_305();
            this.method_1815(var60, 0, 0);
            var8 ^= UpdateMask.field_1454;
        }
        if ((var8 & UpdateMask.field_1467) !== 0) {
            if (arg1!.field_4195 === undefined) {
                var1 = arg0;
            } else {
                var1 = arg1!.field_4195;
            }
            var2 = var1.getPos();
            const var61 = var1.method_323();
            if ((var61 & 1) === 1) {
                this.method_3952(null);
                var8 ^= UpdateMask.field_1467;
            } else {
                var3 = var1.method_311();
                if (this.field_1745 === null) {
                    if (arg1!.field_4195 === undefined) {
                        arg1!.field_4195 = new Packet(var3 + 3);
                        const var62: {
                            // 789 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var1.method_308;
                        var1.setPos(var2);
                        var62.call(var1, arg1!.field_4195.getData(), 0, var3 + 3);
                    }
                    arg1!.field_4195.setPos(0);
                    var9 = false;
                } else {
                    let var63: number[] | undefined = undefined;
                    if ((var61 & 2) === 2) {
                        const var64 = this.field_1745!.method_3631().length;
                        var63 = new Array<number>(var64);
                        for (let var65 = 0; var65 < var64; var65++) {
                            var63[var65] = var1.gSmart2or4null();
                        }
                    }
                    let var66: unknown[] | undefined = undefined;
                    if ((var61 & 4) === 4) {
                        let var67 = 0;
                        const var68 = this.field_1745!.method_1589() as {
                            // 789 obf: bootstrap.length
                            length: number;
                        };
                        if (var68 != null) {
                            var67 = var68.length;
                        }
                        var66 = new Array<unknown>(var67);
                        for (let var69 = 0; var69 < var67; var69++) {
                            var66[var69] = var1.method_332();
                        }
                    }
                    let var70: unknown[] | undefined = undefined;
                    if ((var61 & 8) === 8) {
                        let var71 = 0;
                        const var72 = this.field_1745!.method_1590() as {
                            // 789 obf: bootstrap.length
                            length: number;
                        };
                        if (var72 != null) {
                            var71 = var72.length;
                        }
                        var70 = new Array<unknown>(var71);
                        for (let var73 = 0; var73 < var71; var73++) {
                            var70[var73] = var1.method_46();
                        }
                    }
                    const var74 = class_87.method_3633();
                    this.method_3952(
                        (
                            class_87 as ((arg0: {
                                field_1493: number;
                                field_3878: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2285: () => unknown;
                                method_3634: (arg0: unknown) => void;
                                method_2286: () => undefined;
                                method_3390: () => undefined;
                                method_3391: () => undefined;
                                method_3392: () => undefined;
                                method_1589: () => undefined;
                                method_1590: () => undefined;
                            }) &
                                typeof class_87
                        )({
                            field_1493: var74,
                            field_3878: var63,
                            recol_d: var66,
                            retextureTo: var70
                        })
                    );
                    var8 ^= UpdateMask.field_1467;
                    this.method_1665();
                }
            }
        }
        if ((var8 & UpdateMask.field_1472) !== 0) {
            let var75: boolean = true;

            if (arg1!.field_4196 === undefined) {
                var3 = arg0.method_311();
                var2 = arg0.getPos();
                var1 = arg0;
            } else {
                var1 = arg1!.field_4196;
            }
            const var76: Record<string, unknown> = {};
            const var77: {
                // 789 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var1.method_308;
            const var78 = var1.g1.call(var1);
            for (let var79 = 0; var79 < var78; var79++) {
                const var4: {
                    // 789 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var1.method_322())!;
                var5 = var1.method_46.call(var1);
                const var80: {
                    // 789 obf: bootstrap._itg
                    method_1807: () => { field_1599: unknown };
                } = (
                    this.field_1481.field_1523 as { method_1493: (arg0: number, arg1: number) => unknown } & {
                        method_1829: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 789 obf: bootstrap._itg
                            method_1807: () => { field_1599: unknown };
                        };
                    }
                ).method_1829(VarDomainType.field_1611, var5);
                if (var80 === null) {
                    if (arg1!.field_4196 === undefined) {
                        arg1!.field_4196 = new Packet(var3);
                        var1.setPos(var2 as number);
                        var77.call(var1, arg1!.field_4196.getData(), 0, var3);
                    }
                    arg1!.field_4196.setPos(0);
                    var75 = false;
                    var9 = false;
                    break;
                }
                if (var80 === undefined || var80.method_1807().field_1599 !== var4) {
                    throw new Error('1078 ');
                } else {
                    var6 = var4.decode(var1);
                }
                var76[var5] = var6;
            }
            if (var75) {
                const var81 = this.method_1721() as {
                    // 789 obf: bootstrap.clear
                    clear: () => void;

                    // 789 obf: bootstrap._mfy
                    method_1646: (arg0: number, arg1: undefined) => void;
                };
                var81.clear();
                for (var5 in var76) {
                    (
                        var81.method_1646 as ((arg0: string, arg1: undefined) => void) & typeof var81.method_1646 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var81.method_1646)
                    )(var5, var76[var5]);
                }
                var8 ^= UpdateMask.field_1472;
            }
        }
        if ((var8 & UpdateMask.field_1461) !== 0) {
            let var82 = arg0.method_330();
            if (var82 === 65535) {
                var82 = -1;
            }
            const var83 = arg0.method_351();
            let var84 = var83 >> 16;
            var84 <<= MapConstants.field_102;
            const var85 = var83 & 65535;
            const var86 = arg0.method_322();
            const var87 = ((var86 & 7) * Math.PI) / 4;
            let var88 = (var86 >> 3) & 15;
            if (var88 === 15) {
                var88 = -1;
            }
            const var89 = ((var86 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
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
            ).field_1819.method_1828(var82, var84, var85, var87, var88, var89, this, 1, var10);
            var8 ^= UpdateMask.field_1461;
        }
        if ((var8 & UpdateMask.field_1457) !== 0) {
            let var90 = arg0.method_46();
            if (var90 === 65535) {
                var90 = -1;
            }
            const var91 = arg0.method_353();
            let var92 = var91 >> 16;
            var92 <<= MapConstants.field_102;
            const var93 = var91 & 65535;
            const var94 = arg0.method_322();
            const var95 = ((var94 & 7) * Math.PI) / 4;
            let var96 = (var94 >> 3) & 15;
            if (var96 === 15) {
                var96 = -1;
            }
            const var97 = ((var94 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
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
            ).field_1819.method_1828(var90, var92, var93, var95, var96, var97, this, 0, var10);
            var8 ^= UpdateMask.field_1457;
        }
        if ((var8 & UpdateMask.field_1475) !== 0) {
            const var98 = arg0.method_326();
            const var99 = arg0.method_324();
            const var100 = arg0.method_48();
            const var101 = arg0.method_322();
            const var102 = arg0.method_46();
            const var103 = arg0.method_46();
            var8 ^= UpdateMask.field_1475;
        }
        if ((var8 & UpdateMask.field_1471) !== 0) {
            let var104: boolean = true;

            if (arg1!.field_4197 === undefined) {
                var3 = arg0.method_311();
                var2 = arg0.getPos();
                var1 = arg0;
            } else {
                var1 = arg1!.field_4197;
            }
            const var105: Record<string, unknown> = {};
            const var106: {
                // 789 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var1.method_308;
            const var107 = var1.g1.call(var1);
            for (let var108 = 0; var108 < var107; var108++) {
                const var4: {
                    // 789 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var1.method_323())!;
                var5 = var1.method_46.call(var1);
                const var109: {
                    // 789 obf: bootstrap._itg
                    method_1807: () => { field_1599: unknown };
                } = (
                    this.field_1481.field_1523 as { method_1493: (arg0: number, arg1: number) => unknown } & {
                        method_1829: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 789 obf: bootstrap._itg
                            method_1807: () => { field_1599: unknown };
                        };
                    }
                ).method_1829(VarDomainType.field_1611, var5);
                if (var109 === null) {
                    if (arg1!.field_4197 === undefined) {
                        arg1!.field_4197 = new Packet(var3);
                        var1.setPos(var2 as number);
                        var106.call(var1, arg1!.field_4197.getData(), 0, var3);
                    }
                    arg1!.field_4197.setPos(0);
                    var104 = false;
                    var9 = false;
                    break;
                }
                if (var109 === undefined || var109.method_1807().field_1599 !== var4) {
                    throw new Error('1079 ');
                } else {
                    var6 = var4.decode(var1);
                }
                var105[var5] = var6;
            }
            if (var104) {
                const var110 = this.method_1721() as {
                    // 789 obf: bootstrap.clear
                    clear: () => void;

                    // 789 obf: bootstrap._mfy
                    method_1646: (arg0: number, arg1: undefined) => void;
                };
                for (var5 in var105) {
                    (
                        var110.method_1646 as ((arg0: string, arg1: undefined) => void) & typeof var110.method_1646 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var110.method_1646)
                    )(var5, var105[var5]);
                }
                var8 ^= UpdateMask.field_1471;
            }
        }
        if ((var8 & UpdateMask.field_1476) !== 0) {
            let var111 = arg0.method_330();
            if (var111 === 65535) {
                var111 = -1;
            }
            const var112 = arg0.method_353();
            let var113 = var112 >> 16;
            var113 <<= MapConstants.field_102;
            const var114 = var112 & 65535;
            const var115 = arg0.g1();
            const var116 = ((var115 & 7) * Math.PI) / 4;
            let var117 = (var115 >> 3) & 15;
            if (var117 === 15) {
                var117 = -1;
            }
            const var118 = ((var115 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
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
            ).field_1819.method_1828(var111, var113, var114, var116, var117, var118, this, 2, var10);
            var8 ^= UpdateMask.field_1476;
        }
        if ((var8 & UpdateMask.field_1451) !== 0) {
            const var119 = arg0.method_330();
            const var120 = arg0.method_46();
            this.method_1634((var119 - 1) >> 1, (var120 - 1) >> 1);
            var8 ^= UpdateMask.field_1451;
        }
        if ((var8 & UpdateMask.field_1452) !== 0) {
            for (let var121 = 0; var121 < MoveSpeed.field_1427; var121++) {
                field_6760[var121] = arg0.gSmart2or4null();
            }
            const var122 = arg0.method_323();
            (this.method_1773 as ((arg0: typeof field_6760, arg1: typeof var122, arg2: typeof var10) => void) & typeof this.method_1773)(
                field_6760,
                var122,
                var10
            );
            var8 ^= UpdateMask.field_1452;
        }
        if ((var8 & UpdateMask.field_1470) !== 0) {
            const var123 = arg0.method_321();
            const var124 = new Array<number>(field_6759);
            const var125 = new Array<number>(field_6759);
            for (let var126 = 0; var126 < field_6759; var126++) {
                if ((var123 & (1 << var126)) !== 0) {
                    var124[var126] = arg0.gSmart2or4null();
                    var125[var126] = arg0.method_299();
                } else {
                    var124[var126] = -1;
                    var125[var126] = -1;
                }
            }
            this.method_1817(var124, var125);
        }
        if ((var8 & UpdateMask.field_1468) !== 0) {
            if (arg1!.field_4198 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.method_305();
            } else {
                var7 = arg1!.field_4198;
            }
            if (this.field_1745 === null || this.method_1559() === null) {
                if (arg1!.field_4198 === undefined) {
                    arg1!.field_4198 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_1715(this.field_1745!.getName());
                } else {
                    this.method_1715(var7);
                }
                var8 ^= UpdateMask.field_1468;
            }
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_4192 = var8;
            return arg1;
        }
    }

    // 789 obf: bootstrap.bfb._nws
    method_1525(): boolean {
        if (this.field_4201 !== null && this.field_4201.method_3656() === true) {
            const var1 = (this.field_4201.method_3612 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_4201.method_3612)(
                (this.field_1481 as typeof this.field_1481 & { gameState: unknown }).gameState,
                (this.field_1481 as typeof this.field_1481 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bfb._jk
    method_1430(): void;
    method_1430(this: NPCEntity): void {
        let var1 = this.field_4201;
        if (var1 !== null && var1.method_3656() === true) {
            var1 = (var1.method_3612 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_3612)(
                (this.field_1481 as typeof this.field_1481 & { gameState: unknown }).gameState,
                (this.field_1481 as typeof this.field_1481 & { gameState: unknown }).gameState
            ) as {
                method_3647: () => number;
                method_3656: () => unknown;
                method_3612: () => unknown;
                method_3649: () => unknown;
                method_3650: () => unknown;
                method_3651: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_502.field_480, this.method_1745());
            if (var2 !== null) {
                const var3 = this.method_1735().method_1660();
                if (var3 !== null) {
                    const var4 = var3.method_1531();
                    let var5 = (var1 as typeof var1 & { method_3654: () => number }).method_3654();
                    if (var4 === -1 || var3.method_1534()) {
                        var5 = (var1 as typeof var1 & { method_3652: () => number }).method_3652();
                    } else if (var4 === (var2 as typeof var2 & { method_1697: () => unknown }).method_1697() || var4 === (var2 as typeof var2 & { method_1698: () => unknown }).method_1698() || var4 === (var2 as typeof var2 & { method_1699: () => unknown }).method_1699() || var4 === (var2 as typeof var2 & { method_1700: () => unknown }).method_1700()) {
                        var5 = (var1 as typeof var1 & { method_3655: () => number }).method_3655();
                    } else if (var4 === (var2 as typeof var2 & { method_1701: () => unknown }).method_1701() || var4 === (var2 as typeof var2 & { method_1702: () => unknown }).method_1702() || var4 === (var2 as typeof var2 & { method_1703: () => unknown }).method_1703() || var4 === (var2 as typeof var2 & { method_1704: () => unknown }).method_1704()) {
                        var5 = (var1 as typeof var1 & { method_3653: () => number }).method_3653();
                    }

                    if (this.field_1407 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1384 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1342: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1206: () => number } | undefined) &
                                typeof SoundSystem.method_1384
                        )(
                            SoundType.field_1363,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_2716: () => number }).method_2716(),
                            SubBussType.field_1333,
                            this,
                            SoundShape.field_1162,
                            {
                                field_1342: (var1 as typeof var1 & { method_2715: () => number }).method_2715(),
                                maxDistance: (var1 as typeof var1 & { method_2714: () => number }).method_2714()
                            },
                            (this.method_1266() as { method_1435: () => number[] }).method_1435(),
                            this.method_1393()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1434 as ((arg0: unknown) => void) & typeof this.method_1434)(var6);
                        }
                    }
                }
            }
        }
        this.method_1432();
    }

    // 789 obf: bootstrap.bfb._nwu
    method_1740(): number;
    method_1740(this: NPCEntity): number {
        if (this.field_4201 === null || this.field_1745 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_1704: number }).field_1704;
        }
        let var1 = 0;
        if ((this.field_1481 as typeof this.field_1481 & { field_3353: { method_3936: (arg0: NPCEntity) => unknown } }).field_3353.method_3936(this)) {
            var1 += 2048;
        }
        if (!this.method_1741()) {
            var1++;
        }
        if (this.method_1734().method_1499()) {
            var1 += 2;
        }
        var1 += (5 - this.method_1724()) << 2;
        const var2 = (this.field_1481.field_1706 as { method_1787: (arg0: unknown) => void } & { method_1833: () => number }).method_1833();
        if (var2 === class_1.field_1750) {
            if (this.field_4201.method_3649()) {
                var1 += 64;
            } else {
                var1 += 128;
            }
        } else if (var2 === class_1.field_1751) {
            if (this.field_4201.method_3649()) {
                var1 += 32;
            } else {
                var1 += 64;
            }
        }

        if (this.field_4201.method_3650()) {
            var1 += 1024;
        } else if (!this.field_4201.method_3651()) {
            var1 += 256;
        }

        return var1 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
