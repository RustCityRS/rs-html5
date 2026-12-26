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
import { class_129 } from '../../../unidentified/class_129';
import { class_25 } from '../../../unidentified/class_25';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fyl = getOverlayHeight
// Candidate method: _ocy = getHeadIcons
// Candidate method: _odc = setHeadIcons

// 822 obf: bootstrap.dq.a
const field_6315 = false;
// 822 obf: bootstrap.dq.d
const field_6316 = 8;
// 822 obf: bootstrap.dq.b
const field_6317 = new Int32Array(MoveSpeed.field_1649);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1738'
    | 'method_1768'
    | 'method_1770'
    | 'method_1665'
    | 'method_1579'
    | 'method_1111'
    | 'method_1580'
    | 'method_1113'
    | 'method_1178'
    | 'method_1739'
    | 'method_1666'
    | 'method_1765'
> = PathingEntity;
// 822 obf: bootstrap.dq
export class NPCEntity extends NPCEntityBase {
    // 822 obf: bootstrap.dq._obn
    field_3545: number;
    // 822 obf: bootstrap.dq._obp
    field_3546: number;
    // 822 obf: bootstrap.dq._obr
    field_3547: {
        method_2435: () => number;
        method_2448: () => unknown;
        method_2450: () => unknown;
        method_2437: () => unknown;
        method_2438: () => unknown;
        method_2439: () => unknown;
    } | null;
    // 822 obf: bootstrap.dq._hwv
    field_1691:
        | {
              headicon_id: unknown;
              headicon_subid: unknown;
              method_2427: () => number;
              method_2435: () => number;
              method_1665: () => number;
              method_2008: () => Float32Array;
              method_2433: () => number;
              method_1749: () => number;
              method_2436: () => number;
              getName: () => unknown;
              method_2425: () => number;
              method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1580: (arg0: unknown, arg1: null | undefined) => unknown;
              method_1113: (arg0: null | undefined) => unknown;
              method_2434: () => number;
              method_2014: () => unknown;
              method_2408: () => { length: number };
              method_1833: () => unknown;
              method_1109: () => unknown;
              method_2428: () => { length: number };
          }
        | null
        | undefined;
    // 822 obf: bootstrap.dq._obs
    field_3548: number[];
    // 822 obf: bootstrap.dq._obt
    field_3549: unknown[];
    // 822 obf: bootstrap.dq._obu
    field_2933: number;
    // 822 obf: bootstrap.dq._obw
    field_3550:
        | {
              getSpriteId: () => unknown;
              method_146: () => unknown;
              method_3093: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_3458: (arg0: number[], arg1: number[]) => void;
              method_3459: (
                  arg0: {
                      headicon_id: unknown;
                      headicon_subid: unknown;
                      method_2427: () => number;
                      method_2435: () => number;
                      method_1665: () => number;
                      method_2008: () => Float32Array;
                      method_2433: () => number;
                      method_1749: () => number;
                      method_2436: () => number;
                      getName: () => unknown;
                      method_2425: () => number;
                      method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_1580: (arg0: unknown, arg1: null | undefined) => unknown;
                      method_1113: (arg0: null | undefined) => unknown;
                      method_2434: () => number;
                      method_2014: () => unknown;
                      method_2408: () => { length: unknown };
                      method_1833: () => unknown;
                      method_1109: () => unknown;
                      method_2428: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 822 obf: bootstrap.dq._oby
    field_3551: (null | undefined)[] | undefined;
    // 822 obf: bootstrap.dq._odh
    field_3552!: EntityIcon;
    // 822 obf: bootstrap.dq._obz
    field_3553: unknown;
    // 822 obf: bootstrap.dq._oca
    field_3554: { method_156: () => void } | null;
    // 822 obf: bootstrap.dq._ocb
    field_3555: unknown;
    // 822 obf: bootstrap.dq._ocd
    field_3556: { method_156: () => void } | null;
    // 822 obf: bootstrap.dq._ocf
    field_3557: unknown;
    // 822 obf: bootstrap.dq._ocg
    field_3558: null | undefined;

    // 822 obf: bootstrap.dq.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._fvf
        field_234: number;
        // 822 mapped synthetic member
        node: GraphNode;
        // 822 mapped synthetic member
        parent: unknown;
        // 822 obf: bootstrap._cue
        world: unknown;
        // 822 mapped synthetic member
        level: number;
        // 822 obf: bootstrap._hn
        field_1611: unknown;
        // 822 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_234 = EntityType.field_1540;
        super(arg0);
        this.field_3545 = -1;
        this.field_3546 = -1;
        this.field_3547 = null;
        this.field_1691 = null;
        this.field_3548 = new Array<number>(NPCConstants.field_3537);
        this.field_3549 = new Array<unknown>(NPCConstants.field_3537);
        this.field_2933 = 0;
        this.field_3550 = undefined;
        this.field_3551 = undefined;
        this.field_3552;
        this.field_3553 = null;
        this.field_3554 = null;
        this.field_3555 = null;
        this.field_3556 = null;
        this.field_3557 = undefined;
        this.field_3558 = undefined;
    }

    // 822 obf: bootstrap.dq._oci
    method_3091(): number {
        return this.field_3545;
    }

    // 822 obf: bootstrap.dq._ocj
    method_3460(): unknown {
        return this.field_3547;
    }

    // 822 obf: bootstrap.dq._ocl
    method_2978(): unknown {
        return this.field_1691;
    }

    // 822 obf: bootstrap.dq._hjj
    method_1738(): number {
        return this.method_1737() + 1;
    }

    // 822 obf: bootstrap.dq._ocn
    method_3461(arg0: number, arg1: number, arg2: number): void {
        this.field_3548[arg0] = arg1;
        this.field_3549[arg0] = arg2;
    }

    // 822 obf: bootstrap.dq._ocp
    method_3462(arg0: number): number {
        return this.field_3548[arg0];
    }

    // 822 obf: bootstrap.dq._ocr
    method_3463(arg0: number): unknown {
        return this.field_3549[arg0];
    }

    // 822 obf: bootstrap.dq._oct
    method_2425(): number {
        return this.field_2933;
    }

    // 822 obf: bootstrap.dq._ocu
    method_1705(): unknown {
        return VarDomainType.field_1540;
    }

    // 822 obf: bootstrap.dq._ocw
    method_3464(): unknown {
        return this.field_3550;
    }

    // 822 obf: bootstrap.dq._ocx
    method_3465(arg0: unknown): void {
        this.field_3550 = arg0 as
            | {
                  getSpriteId: () => unknown;
                  method_146: () => unknown;
                  method_3093: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_3458: (arg0: number[], arg1: number[]) => void;
                  method_3459: (
                      arg0: {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2427: () => number;
                          method_2435: () => number;
                          method_1665: () => number;
                          method_2008: () => Float32Array;
                          method_2433: () => number;
                          method_1749: () => number;
                          method_2436: () => number;
                          getName: () => unknown;
                          method_2425: () => number;
                          method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1580: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1113: (arg0: null | undefined) => unknown;
                          method_2434: () => number;
                          method_2014: () => unknown;
                          method_2408: () => { length: unknown };
                          method_1833: () => unknown;
                          method_1109: () => unknown;
                          method_2428: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_3551 === undefined) {
            this.field_3551 = new Array<null | undefined>(field_6316);
        }
    }

    // 822 obf: bootstrap.dq._ocy
    method_1768(): (null | undefined)[] | null | undefined {
        if (this.field_3551 !== undefined) {
            const var1 = this.field_3550 !== undefined ? this.field_3550.getSpriteId() : this.field_1691!.headicon_id;
            const var2 = this.field_3550 !== undefined ? this.field_3550.method_146() : this.field_1691!.headicon_subid;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_3551[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.method_1835((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_3551[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_3551[var3] = undefined;
                    } else {
                        this.field_3551[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_3551;
            }
        }
        return null;
    }

    // 822 obf: bootstrap.dq._ocz
    method_3302(arg0: number, arg1: number, arg2: number): void {
        if (this.field_3550 === undefined) {
            if (this.field_1691 !== null && this.field_1691 !== undefined) {
                this.method_3465(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1691: this.field_1691
                    })
                );
            } else {
                this.method_3465(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3531: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_3531: true })
                );
            }
        }
        this.field_3550!.method_3093(arg0, arg1, arg2);
    }

    // 822 obf: bootstrap.dq._odc
    method_1847(arg0: number[], arg1: number[]): undefined {
        if (this.field_3550 === undefined) {
            if (this.field_1691 !== null && this.field_1691 !== undefined) {
                this.method_3465(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_1691: this.field_1691
                    })
                );
            } else {
                this.method_3465(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3529: number[]; field_3530: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_3529: arg0,
                        field_3530: arg1
                    })
                );
                return;
            }
        }
        this.field_3550!.method_3458(arg0, arg1);
    }

    // 822 obf: bootstrap.dq._odf
    method_3466(): EntityIcon | undefined {
        if (this.field_3552 !== undefined) {
            return this.field_3552;
        }
        if (this.field_1691 === undefined || this.field_1691 === null) {
            return undefined;
        }
        let var1 = this.field_1691;
        if (this.field_1691.method_2427() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_2435: () => number;
                      method_2448: () => unknown;
                      method_2450: () => unknown;
                      method_2437: () => unknown;
                      method_2438: () => unknown;
                      method_2439: () => unknown;
                  }
                | null) = this.field_3547;
        }
        if (var1.method_2427() === -1) {
            return undefined;
        }
        this.field_3552 = new EntityIcon({
            graphic: var1.method_2427(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_3552;
    }

    // 822 obf: bootstrap.dq._odi
    method_1770(): number {
        if (this.field_1681 !== -1) {
            return this.field_1681;
        }
        let var1 = -1;
        if (this.field_1691 !== undefined) {
            var1 = this.field_1691!.method_2435();
        }
        if (var1 === -1 && this.field_3547 !== null) {
            var1 = this.field_3547.method_2435();
        }
        return var1;
    }

    // 822 obf: bootstrap.dq._fyl
    method_1665(): number {
        let var1 = -1;
        if (this.field_1691 !== null && this.field_1691 !== undefined) {
            var1 = this.field_1691.method_1665();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_1796();
        }
    }

    // 822 obf: bootstrap.dq._odk
    method_3467(arg0: unknown): void {
        this.field_3557 = arg0;
    }

    // 822 obf: bootstrap.dq._odm
    method_3468(): unknown {
        return this.field_3557;
    }

    // 822 obf: bootstrap.dq._odn
    method_3469(arg0: unknown): void {
        this.field_3558 = arg0 as null | undefined;
    }

    // 822 obf: bootstrap.dq._odo
    method_3470(): null | undefined {
        return this.field_3558;
    }

    // 822 obf: bootstrap.dq._odp
    method_3471(
        arg0?: {
            // 822 obf: bootstrap._kbw
            method_155: () => void;

            // 822 obf: bootstrap._fwx
            method_939: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_155();
            let var1: AABB | Float32Array = this.field_1691!.method_2008();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1642(var1);
            } else {
                var1 = arg0.method_939();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_1691 !== undefined) {
                        const var2 = this.field_1691!.method_2433();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1642(var1);
                }
            }
        }
        if (this.field_3554 !== null && this.field_3554 !== undefined) {
            this.field_3554.method_156();
        }
        (this.field_3554 as
            | { method_156: () => void }
            | {
                  // 822 obf: bootstrap._kbw
                  method_155: () => void;

                  // 822 obf: bootstrap._fwx
                  method_939: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 822 obf: bootstrap.dq._odq
    method_3472(
        arg0?: {
            // 822 obf: bootstrap._kbw
            method_155: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_155();
        }
        if (this.field_3556 !== null && this.field_3556 !== undefined) {
            this.field_3556.method_156();
        }
        (this.field_3556 as
            | { method_156: () => void }
            | {
                  // 822 obf: bootstrap._kbw
                  method_155: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 822 obf: bootstrap.dq._lyz
    method_1552(): void {
        this.method_1774();
        this.field_3553 = null;
        this.method_3471(null);
        this.field_3555 = null;
        this.method_3472(null);
    }

    // 822 obf: bootstrap.dq._odr
    method_3473(arg0: number): void {
        if (this.field_3545 !== arg0 && (this.field_1611 as typeof this.field_1611 & { field_3362: { isOpen: () => unknown } }).field_3362.isOpen() && (this.field_1611 as typeof this.field_1611 & { field_3362: { method_3477: (arg0: number) => unknown } }).field_3362.method_3477(this.method_1737())) {
            (this.field_1611 as typeof this.field_1611 & { field_3362: { method_3478: () => void } }).field_3362.method_3478();
        }
        if (this.field_3545 !== arg0) {
            this.field_1691 = this.field_3547 = null;
        }
        this.field_3545 = arg0;
        const var1 = (this.method_1749() * MapConstants.field_1133) / 2;
        const var2 = (this.method_1749() * MapConstants.field_1133) / 2;
        this.method_1642(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_1146, var2])));
        this.method_1552();
        this.field_3550 = undefined;
        this.field_3551 = undefined;
    }

    // 822 obf: bootstrap.dq._ods
    method_3474(): void {
        let var1 = this.field_1691!.method_2435();
        if (var1 === -1 && this.field_3547 !== null) {
            var1 = this.field_3547.method_2435();
        }
        this.method_1769(var1);
        this.method_1780(this.field_1691!.method_1749());
        this.method_1609(this.field_1691!.method_2436() * SequenceConstants.field_1486);
        this.method_1740(this.field_1691!.getName());
        this.field_2933 = this.field_1691!.method_2425();
        if (this.field_3550 !== undefined) {
            (this.field_3550.method_3459 as ((arg0: unknown) => void) & typeof this.field_3550.method_3459)(this.field_1691);
        } else if (this.field_1691!.headicon_id !== undefined) {
            this.field_3551 = new Array<null | undefined>(field_6316);
        } else {
            this.field_3551 = undefined;
        }

        let var2: AABB | Float32Array = this.field_1691!.method_2008();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1642(var2);
        } else {
            const var3 = this.field_1691!.method_2433();
            if (var3 > 0) {
                (this.method_939() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 822 obf: bootstrap.dq._odt
    method_3475(): undefined {
        if (this.field_3547 === null && this.field_3545 !== -1) {
            this.field_3547 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_623.field_614, this.field_3545) as {
                method_2435: () => number;
                method_2448: () => unknown;
                method_2450: () => unknown;
                method_2437: () => unknown;
                method_2438: () => unknown;
                method_2439: () => unknown;
            } | null;
            if (this.field_3547 === null) {
                return;
            }
            if (this.field_3547.method_2448()) {
                this.field_1691 = this.field_3547.method_2450() as {
                    headicon_id: unknown;
                    headicon_subid: unknown;
                    method_2427: () => number;
                    method_2435: () => number;
                    method_1665: () => number;
                    method_2008: () => Float32Array;
                    method_2433: () => number;
                    method_1749: () => number;
                    method_2436: () => number;
                    getName: () => unknown;
                    method_2425: () => number;
                    method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1580: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_1113: (arg0: null | undefined) => unknown;
                    method_2434: () => number;
                    method_2014: () => unknown;
                    method_2408: () => { length: number };
                    method_1833: () => unknown;
                    method_1109: () => unknown;
                    method_2428: () => { length: number };
                } | null;
                if (this.field_1691 === undefined) {
                    return;
                }
                if (this.field_1691 === null) {
                    this.field_3547 = null;
                    return;
                }
            } else {
                (this.field_1691 as
                    | typeof this.field_1691
                    | {
                          method_2435: () => number;
                          method_2448: () => unknown;
                          method_2450: () => unknown;
                          method_2437: () => unknown;
                          method_2438: () => unknown;
                          method_2439: () => unknown;
                      }) = this.field_3547;
            }
            this.method_3474();
        }
    }

    // 822 obf: bootstrap.dq._odu
    method_1579(): { method_156: () => void } | null | undefined {
        if (this.field_3554 !== null) {
            return this.field_3554;
        }
        this.method_3475();
        if (this.field_1691 === null) {
            return null;
        }
        if (this.field_1691 === undefined) {
            return undefined;
        }
        this.method_3471(
            (
                this.field_1691.method_1579 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 822 obf: bootstrap._kbw
                          method_155: () => void;

                          // 822 obf: bootstrap._fwx
                          method_939: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_1691.method_1579
            )(this.field_1611.field_236, this.field_1611.field_1503, this.method_3476(), this.field_3557)
        );
        return this.field_3554;
    }

    // 822 obf: bootstrap.dq._kfh
    method_1111(): unknown {
        if (this.field_3553 !== null) {
            return this.field_3553;
        }
        this.method_3475();
        if (this.field_1691 === null) {
            return null;
        }
        if (this.field_1691 === undefined) {
            return undefined;
        }
        this.field_3553 = (
            this.field_1691.method_1111 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_1691.method_1111
        )(this.field_1611.field_236, this.field_1611.field_1503, this.method_3476(), this.field_3557);
        return this.field_3553;
    }

    // 822 obf: bootstrap.dq._odw
    method_3476(): number {
        return AssetPriority.field_1185;
        const var1 = this.method_1759().method_1684();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_1676() > this.field_1611.field_1612.method_1681()) {
                return AssetPriority.field_1185;
            }
        }
        return AssetPriority.field_1194;
    }

    // 822 obf: bootstrap.dq._ody
    method_1580(): { method_156: () => void } | null | undefined {
        if (this.field_3556 !== null) {
            return this.field_3556;
        }
        this.method_3475();
        if (this.field_1691 === null) {
            return null;
        }
        if (this.field_1691 === undefined) {
            return undefined;
        }
        this.method_3472(
            this.field_1691.method_1580(this.field_1611.field_236, this.field_3558) as
                | {
                      // 822 obf: bootstrap._kbw
                      method_155: () => void;
                  }
                | null
                | undefined
        );
        return this.field_3556;
    }

    // 822 obf: bootstrap.dq._kfk
    method_1113(): unknown {
        if (this.field_3555 !== null) {
            return this.field_3555;
        }
        this.method_3475();
        if (this.field_1691 === null) {
            return null;
        }
        if (this.field_1691 === undefined) {
            return undefined;
        }
        this.field_3555 = this.field_1691.method_1113(this.field_3558);
        return this.field_3555;
    }

    // 822 obf: bootstrap.dq._odz
    method_1845(arg0: string, arg1: number, arg2: number): void {
        this.method_1762(
            new EntityChatLine({
                text: arg0,
                field_1608: arg1,
                field_1609: arg2,
                field_1610:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1611.field_1612.getGraphicsDefaults() as { method_1808: () => unknown } & {
                                method_2333: () => number;
                            }
                        ).method_2333(),
                field_1611: this.field_1611
            })
        );
    }

    // 822 obf: bootstrap.dq._jh
    method_1178(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1178(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1651(arg0)) {
            if (this.field_3547 === null) {
                this.method_1653(false);
                return;
            }
            const var1 = this.field_3547.method_2450();
            if (var1 === undefined) {
                this.method_150();
                this.field_1691 = var1;
                this.field_3546 = -1;
            } else if (var1 !== null && (this.method_1579() === null || this.field_3546 !== (var1 as typeof var1 & { method_681: () => number }).method_681())) {
                if (this.field_3547.method_2448()) {
                    this.method_150();
                }
                this.field_1691 = var1 as
                    | {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_2427: () => number;
                          method_2435: () => number;
                          method_1665: () => number;
                          method_2008: () => Float32Array;
                          method_2433: () => number;
                          method_1749: () => number;
                          method_2436: () => number;
                          getName: () => unknown;
                          method_2425: () => number;
                          method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1580: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1113: (arg0: null | undefined) => unknown;
                          method_2434: () => number;
                          method_2014: () => unknown;
                          method_2408: () => { length: number };
                          method_1833: () => unknown;
                          method_1109: () => unknown;
                          method_2428: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_3546 = (var1 as typeof var1 & { method_681: () => number }).method_681();
                this.method_3474();
            }

            if (this.field_1691 === null || this.field_1691 === undefined) {
                this.method_1653(false);
                return;
            }
            if (this.field_1663[3] > 0) {
                if (this.field_1691.method_2434() > 0) {
                    this.method_1751(this.field_1691.method_2434());
                } else {
                    this.field_1663[3] = 0;
                }
            }
            this.method_1779(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.getEffectState();
            const var3 = var2!.method_285(EffectId.field_384);
            if (var3 && !this.field_1691.method_2014()) {
                this.method_1655(false);
                return;
            }
            if (!this.method_1652()) {
                return;
            }
        } else if (!this.method_1652()) {
            return;
        }

        this.method_1779(null, arg1, arg2, arg3, arg4);
        if (!this.method_1654()) {
            return;
        }
        if (ReflectionManager.method_716()) {
            if (!this.field_1690) {
                this.field_1690 = (this.method_1634() as { method_1857: (arg0: NPCEntity) => boolean }).method_1857(this);
            }
            if (!this.method_1656()) {
                this.method_1655(false);
                return;
            }
        }
    }

    // 822 obf: bootstrap.dq._oeb
    method_1850(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_1725) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_1733) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_1741) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 822 obf: bootstrap.dq._oec
    method_1739(
        arg0: Packet,
        arg1?: {
            // 822 obf: bootstrap._oee
            field_3538: number;
            // 822 obf: bootstrap._hx
            field_1489: AnimationDependencies;
            // 822 obf: bootstrap._oeg
            field_3539: Packet;
            // 822 obf: bootstrap._oei
            field_3540: Packet;
            // 822 obf: bootstrap._oej
            field_3541: Packet;
            // 822 obf: bootstrap._oek
            field_3542: Packet;
            // 822 obf: bootstrap._oem
            field_3543: number;
            // 822 obf: bootstrap._oen
            field_3544: string;
        }
    ): unknown;
    method_1739(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 822 obf: bootstrap._oee
            field_3538: number;
            // 822 obf: bootstrap._hx
            field_1489: AnimationDependencies;
            // 822 obf: bootstrap._oeg
            field_3539: Packet;
            // 822 obf: bootstrap._oei
            field_3540: Packet;
            // 822 obf: bootstrap._oej
            field_3541: Packet;
            // 822 obf: bootstrap._oek
            field_3542: Packet;
            // 822 obf: bootstrap._oem
            field_3543: number;
            // 822 obf: bootstrap._oen
            field_3544: string;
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
                      // 822 obf: bootstrap._oee
                      field_3538: number;
                      // 822 obf: bootstrap._hx
                      field_1489: AnimationDependencies;
                      // 822 obf: bootstrap._oeg
                      field_3539: Packet;
                      // 822 obf: bootstrap._oei
                      field_3540: Packet;
                      // 822 obf: bootstrap._oej
                      field_3541: Packet;
                      // 822 obf: bootstrap._oek
                      field_3542: Packet;
                      // 822 obf: bootstrap._oem
                      field_3543: number;
                      // 822 obf: bootstrap._oen
                      field_3544: string;
                  }
                | undefined;
            arg1!.field_3538 = this.method_1850(arg0);
            arg1!.field_1489 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3538;
        let var9 = true;
        const var10 = arg1!.field_1489;
        if ((var8 & UpdateMask.field_1745) !== 0) {
            let var11 = arg0.method_116();
            if (var11 === 65535) {
                var11 = -1;
            }
            const var12 = arg0.method_888();
            let var13 = var12 >> 16;
            var13 <<= MapConstants.field_1134;
            const var14 = var12 & 65535;
            const var15 = arg0.method_856();
            const var16 = ((var15 & 7) * Math.PI) / 4;
            let var17 = (var15 >> 3) & 15;
            if (var17 === 15) {
                var17 = -1;
            }
            const var18 = ((var15 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var11, var13, var14, var16, var17, var18, this, 4, var10);
            var8 ^= UpdateMask.field_1745;
        }
        if ((var8 & UpdateMask.field_1732) !== 0) {
            arg0.method_856();
            arg0.method_866();
            arg0.method_116();
            arg0.method_866();
            var8 ^= UpdateMask.field_1732;
        }
        if ((var8 & UpdateMask.field_1738) !== 0) {
            let var19: boolean = true;

            if (arg1!.field_3539 === undefined) {
                var1 = arg0.method_846();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3539;
            }
            const var20: Record<string, unknown> = {};
            const var21: {
                // 822 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_584;
            const var22 = var3.g1.call(var3);
            for (let var23 = 0; var23 < var22; var23++) {
                const var4: {
                    // 822 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_858())!;
                var5 = var3.method_116.call(var3);
                const var24: {
                    // 822 obf: bootstrap._iyl
                    method_1836: () => { field_1528: unknown };
                } = (
                    this.field_1611.field_1488 as { method_1505: (arg0: number, arg1: number) => unknown } & {
                        method_1858: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 822 obf: bootstrap._iyl
                            method_1836: () => { field_1528: unknown };
                        };
                    }
                ).method_1858(VarDomainType.field_1540, var5);
                if (var24 === null) {
                    if (arg1!.field_3539 === undefined) {
                        arg1!.field_3539 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var21.call(var3, arg1!.field_3539.getData(), 0, var1);
                    }
                    arg1!.field_3539.setPos(0);
                    var19 = false;
                    var9 = false;
                    break;
                }
                if (var24 === undefined || var24.method_1836().field_1528 !== var4) {
                    throw new Error('1388 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var20[var5] = var6;
            }
            if (var19) {
                const var25 = this.method_1746() as {
                    // 822 obf: bootstrap._mlb
                    method_1701: (arg0: number, arg1: undefined) => void;

                    // 822 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var20) {
                    (
                        var25.method_1701 as ((arg0: string, arg1: undefined) => void) & typeof var25.method_1701 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var25.method_1701)
                    )(var5, var20[var5]);
                }
                var8 ^= UpdateMask.field_1738;
            }
        }
        if ((var8 & UpdateMask.field_1730) !== 0) {
            this.method_1758(
                arg0.method_861(),
                arg0.method_859(),
                arg0.method_861(),
                arg0.method_860(),
                arg0.method_865(),
                arg0.method_865(),
                AngleConversion.method_1603(arg0.method_865())
            );
            var8 ^= UpdateMask.field_1730;
        }
        if ((var8 & UpdateMask.field_1728) !== 0) {
            let var26 = arg0.method_866();
            if (var26 === 65535) {
                var26 = -1;
            }
            const var27 = arg0.method_887();
            let var28 = var27 >> 16;
            var28 <<= MapConstants.field_1134;
            const var29 = var27 & 65535;
            const var30 = arg0.g1();
            const var31 = ((var30 & 7) * Math.PI) / 4;
            let var32 = (var30 >> 3) & 15;
            if (var32 === 15) {
                var32 = -1;
            }
            const var33 = ((var30 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var26, var28, var29, var31, var32, var33, this, 1, var10);
            var8 ^= UpdateMask.field_1728;
        }
        if ((var8 & UpdateMask.field_1721) !== 0) {
            const var34 = arg0.method_841();
            this.method_1845(var34, 0, 0);
            var8 ^= UpdateMask.field_1721;
        }
        if ((var8 & UpdateMask.field_1724) !== 0) {
            let var35 = arg0.method_865();
            if (var35 === 65535) {
                var35 = -1;
            }
            const var36 = arg0.g4s();
            let var37 = var36 >> 16;
            var37 <<= MapConstants.field_1134;
            const var38 = var36 & 65535;
            const var39 = arg0.g1();
            const var40 = ((var39 & 7) * Math.PI) / 4;
            let var41 = (var39 >> 3) & 15;
            if (var41 === 15) {
                var41 = -1;
            }
            const var42 = ((var39 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var35, var37, var38, var40, var41, var42, this, 0, var10);
            var8 ^= UpdateMask.field_1724;
        }
        if ((var8 & UpdateMask.field_1720) !== 0) {
            const var43 = arg0.method_116();
            if (var43 === 65535) {
                this.method_1611(undefined);
            } else if (var43 < 32768) {
                this.method_1612(var43);
            } else {
                this.method_1611(var43 - 32768);
            }

            var8 ^= UpdateMask.field_1720;
        }
        if ((var8 & UpdateMask.field_1731) !== 0) {
            if (arg1!.field_3540 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3540;
            }
            var2 = var3.getPos();
            const var44 = var3.g1();
            if ((var44 & 1) === 1) {
                this.method_3467(undefined);
                var8 ^= UpdateMask.field_1731;
            } else {
                var1 = var3.method_846();
                if (this.field_1691 === null) {
                    if (arg1!.field_3540 === undefined) {
                        arg1!.field_3540 = new Packet(var1 + 3);
                        const var45: {
                            // 822 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_584;
                        var3.setPos(var2);
                        var45.call(var3, arg1!.field_3540.getData(), 0, var1 + 3);
                    }
                    arg1!.field_3540.setPos(0);
                    var9 = false;
                } else {
                    let var46: number[] | undefined = undefined;
                    let var47: unknown[] | undefined = undefined;
                    let var48: unknown[][] | undefined = undefined;
                    let var49: number[][] | undefined = undefined;
                    if ((var44 & 2) === 2) {
                        const var50 = this.field_1691!.method_2408().length;
                        var46 = new Array<number>(var50);
                        if ((var44 & 16) === 16) {
                            var47 = new Array<unknown>(var50);
                            var48 = new Array<unknown[]>(var50);
                            var49 = new Array<number[]>(var50);
                        }
                        for (let var51 = 0; var51 < var50; var51++) {
                            var46[var51] = var3.gSmart2or4null();
                            if ((var44 & 16) === 16 && var46[var51] !== -1) {
                                var47![var51] = var3.method_130();
                                if (var48![var51] === undefined) {
                                    var48![var51] = new Array<unknown>(3);
                                }
                                for (let var52 = 0; var52 < 3; var52++) {
                                    var48![var51][var52] = var3.method_868();
                                }
                                if (var49![var51] === undefined) {
                                    var49![var51] = new Array<number>(3);
                                }
                                for (let var53 = 0; var53 < 3; var53++) {
                                    var49![var51][var53] = var3.method_869();
                                    if (var53 === 1) {
                                        var49![var51][var53] = -var49![var51][var53];
                                    }
                                }
                            }
                        }
                    }
                    let var54: unknown[] | undefined = undefined;
                    if ((var44 & 4) === 4) {
                        let var55 = 0;
                        const var56 = this.field_1691!.method_1833() as {
                            // 822 obf: bootstrap.length
                            length: number;
                        };
                        if (var56 !== null) {
                            var55 = var56.length;
                        }
                        var54 = new Array<unknown>(var55);
                        for (let var57 = 0; var57 < var55; var57++) {
                            var54[var57] = var3.method_116();
                        }
                    }
                    let var58: unknown[] | undefined = undefined;
                    if ((var44 & 8) === 8) {
                        let var59 = 0;
                        const var60 = this.field_1691!.method_1109() as {
                            // 822 obf: bootstrap.length
                            length: number;
                        };
                        if (var60 !== null) {
                            var59 = var60.length;
                        }
                        var58 = new Array<unknown>(var59);
                        for (let var61 = 0; var61 < var59; var61++) {
                            var58[var61] = var3.method_867();
                        }
                    }
                    const var62 = class_25.method_3451();
                    this.method_3467(
                        (
                            class_25 as ((arg0: {
                                field_1080: number;
                                field_3521: number[] | undefined;
                                field_3522: unknown[] | undefined;
                                field_3523: unknown[][] | undefined;
                                field_3524: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2412: () => unknown;
                                method_3453: (arg0: unknown) => void;
                                method_2010: () => undefined;
                                method_2405: () => undefined;
                                method_2406: () => undefined;
                                method_2407: () => undefined;
                                method_1833: () => undefined;
                                method_1109: () => undefined;
                            }) &
                                typeof class_25
                        )({
                            field_1080: var62,
                            field_3521: var46,
                            field_3522: var47,
                            field_3523: var48,
                            field_3524: var49,
                            recol_d: var54,
                            retextureTo: var58
                        })
                    );
                    var8 ^= UpdateMask.field_1731;
                    this.method_1552();
                }
            }
        }
        if ((var8 & UpdateMask.field_1743) !== 0) {
            let var63 = arg0.method_866();
            if (var63 === 65535) {
                var63 = -1;
            }
            const var64 = arg0.method_888();
            let var65 = var64 >> 16;
            var65 <<= MapConstants.field_1134;
            const var66 = var64 & 65535;
            const var67 = arg0.method_858();
            const var68 = ((var67 & 7) * Math.PI) / 4;
            let var69 = (var67 >> 3) & 15;
            if (var69 === 15) {
                var69 = -1;
            }
            const var70 = ((var67 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var63, var65, var66, var68, var69, var70, this, 2, var10);
            var8 ^= UpdateMask.field_1743;
        }
        if ((var8 & UpdateMask.field_1726) !== 0) {
            arg0.g1();
            arg0.method_858();
            arg0.method_116();
            var8 ^= UpdateMask.field_1726;
        }
        if ((var8 & UpdateMask.field_1739) !== 0) {
            let var71: boolean = true;

            if (arg1!.field_3541 === undefined) {
                var1 = arg0.method_846();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3541;
            }
            const var72: Record<string, unknown> = {};
            const var73: {
                // 822 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_584;
            const var74 = var3.g1.call(var3);
            for (let var75 = 0; var75 < var74; var75++) {
                const var4: {
                    // 822 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_856())!;
                var5 = var3.method_116.call(var3);
                const var76: {
                    // 822 obf: bootstrap._iyl
                    method_1836: () => { field_1528: unknown };
                } = (
                    this.field_1611.field_1488 as { method_1505: (arg0: number, arg1: number) => unknown } & {
                        method_1858: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 822 obf: bootstrap._iyl
                            method_1836: () => { field_1528: unknown };
                        };
                    }
                ).method_1858(VarDomainType.field_1540, var5);
                if (var76 === null) {
                    if (arg1!.field_3541 === undefined) {
                        arg1!.field_3541 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var73.call(var3, arg1!.field_3541.getData(), 0, var1);
                    }
                    arg1!.field_3541.setPos(0);
                    var71 = false;
                    var9 = false;
                    break;
                }
                if (var76 === undefined || var76.method_1836().field_1528 !== var4) {
                    throw new Error('1389 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var72[var5] = var6;
            }
            if (var71) {
                const var77 = this.method_1746() as {
                    // 822 obf: bootstrap._mlb
                    method_1701: (arg0: number, arg1: undefined) => void;

                    // 822 obf: bootstrap.clear
                    clear: () => void;
                };
                var77.clear();
                for (var5 in var72) {
                    (
                        var77.method_1701 as ((arg0: string, arg1: undefined) => void) & typeof var77.method_1701 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var77.method_1701)
                    )(var5, var72[var5]);
                }
                var8 ^= UpdateMask.field_1739;
            }
        }
        if ((var8 & UpdateMask.field_1744) !== 0) {
            let var78 = arg0.method_116();
            if (var78 === 65535) {
                var78 = -1;
            }
            const var79 = arg0.g4s();
            let var80 = var79 >> 16;
            var80 <<= MapConstants.field_1134;
            const var81 = var79 & 65535;
            const var82 = arg0.method_857();
            const var83 = ((var82 & 7) * Math.PI) / 4;
            let var84 = (var82 >> 3) & 15;
            if (var84 === 15) {
                var84 = -1;
            }
            const var85 = ((var82 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var78, var80, var81, var83, var84, var85, this, 3, var10);
            var8 ^= UpdateMask.field_1744;
        }
        if ((var8 & UpdateMask.field_1734) !== 0) {
            if (arg1!.field_3542 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3542;
            }
            var2 = var3.getPos();
            const var86 = var3.method_856();
            if ((var86 & 1) === 1) {
                this.method_3469(null);
                var8 ^= UpdateMask.field_1734;
            } else {
                var1 = var3.method_846();
                if (this.field_1691 === null) {
                    if (arg1!.field_3542 === undefined) {
                        arg1!.field_3542 = new Packet(var1 + 3);
                        const var87: {
                            // 822 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_584;
                        var3.setPos(var2);
                        var87.call(var3, arg1!.field_3542.getData(), 0, var1 + 3);
                    }
                    arg1!.field_3542.setPos(0);
                    var9 = false;
                } else {
                    let var88: number[] | undefined = undefined;
                    if ((var86 & 2) === 2) {
                        const var89 = this.field_1691!.method_2428().length;
                        var88 = new Array<number>(var89);
                        for (let var90 = 0; var90 < var89; var90++) {
                            var88[var90] = var3.gSmart2or4null();
                        }
                    }
                    let var91: unknown[] | undefined = undefined;
                    if ((var86 & 4) === 4) {
                        let var92 = 0;
                        const var93 = this.field_1691!.method_1833() as {
                            // 822 obf: bootstrap.length
                            length: number;
                        };
                        if (var93 != null) {
                            var92 = var93.length;
                        }
                        var91 = new Array<unknown>(var92);
                        for (let var94 = 0; var94 < var92; var94++) {
                            var91[var94] = var3.method_866();
                        }
                    }
                    let var95: unknown[] | undefined = undefined;
                    if ((var86 & 8) === 8) {
                        let var96 = 0;
                        const var97 = this.field_1691!.method_1109() as {
                            // 822 obf: bootstrap.length
                            length: number;
                        };
                        if (var97 != null) {
                            var96 = var97.length;
                        }
                        var95 = new Array<unknown>(var96);
                        for (let var98 = 0; var98 < var96; var98++) {
                            var95[var98] = var3.method_116();
                        }
                    }
                    const var99 = class_25.method_3452();
                    this.method_3469(
                        (
                            class_25 as ((arg0: {
                                field_1080: number;
                                field_3521: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_2412: () => unknown;
                                method_3453: (arg0: unknown) => void;
                                method_2010: () => undefined;
                                method_2405: () => undefined;
                                method_2406: () => undefined;
                                method_2407: () => undefined;
                                method_1833: () => undefined;
                                method_1109: () => undefined;
                            }) &
                                typeof class_25
                        )({
                            field_1080: var99,
                            field_3521: var88,
                            recol_d: var91,
                            retextureTo: var95
                        })
                    );
                    var8 ^= UpdateMask.field_1734;
                    this.method_1552();
                }
            }
        }
        if ((var8 & UpdateMask.field_1736) !== 0) {
            let var100: number;
            if (arg1!.field_3543 === undefined) {
                var100 = arg0.method_865();
            } else {
                var100 = arg1!.field_3543;
            }
            if (var100 === 65535) {
                if (this.field_1691 === null) {
                    if (arg1!.field_3543 === undefined) {
                        arg1!.field_3543 = var100;
                    }
                    var9 = false;
                } else {
                    this.field_2933 = this.field_1691!.method_2425();
                    var8 ^= UpdateMask.field_1736;
                }
            } else {
                this.field_2933 = var100;
                var8 ^= UpdateMask.field_1736;
            }
        }
        if ((var8 & UpdateMask.field_1742) !== 0) {
            const var101 = arg0.method_859();
            const var102 = arg0.method_860();
            const var103 = arg0.method_131();
            const var104 = arg0.g1();
            const var105 = arg0.method_866();
            const var106 = arg0.method_865();
            var8 ^= UpdateMask.field_1742;
        }
        if ((var8 & UpdateMask.field_1729) !== 0) {
            const var107 = arg0.method_116();
            if (var107 === 65535) {
                this.method_1769(-1);
            } else {
                this.method_1769(var107);
            }
            var8 ^= UpdateMask.field_1729;
        }
        if ((var8 & UpdateMask.field_1723) !== 0) {
            this.method_3473(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_1723;
        }
        if ((var8 & UpdateMask.field_1719) !== 0) {
            for (let var108 = 0; var108 < MoveSpeed.field_1649; var108++) {
                field_6317[var108] = arg0.gSmart2or4null();
            }
            const var109 = arg0.method_856();
            (this.method_1798 as ((arg0: typeof field_6317, arg1: typeof var109, arg2: typeof var10) => void) & typeof this.method_1798)(
                field_6317,
                var109,
                var10
            );
            var8 ^= UpdateMask.field_1719;
        }
        if ((var8 & UpdateMask.field_1740) !== 0) {
            const var110 = arg0.method_815()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var111 = 0; var111 < var110; var111++) {
                const var112 = arg0.method_857();
                const var113 = arg0.g4s();
                const var114 = arg0.method_876();
                this.method_3461(var112, var113, var114);
            }
            var8 ^= UpdateMask.field_1740;
        }
        if ((var8 & UpdateMask.field_1737) !== 0) {
            const var115 = arg0.method_856();
            const var116 = new Array<number>(field_6316);
            const var117 = new Array<number>(field_6316);
            for (let var118 = 0; var118 < field_6316; var118++) {
                if ((var115 & (1 << var118)) !== 0) {
                    var116[var118] = arg0.gSmart2or4null();
                    var117[var118] = arg0.method_835();
                } else {
                    var116[var118] = -1;
                    var117[var118] = -1;
                }
            }
            this.method_1847(var116, var117);
        }
        if ((var8 & UpdateMask.field_1718) !== 0) {
            const var119 = arg0.method_116();
            const var120 = arg0.method_866();
            this.method_1613((var119 - 1) >> 1, (var120 - 1) >> 1);
            var8 ^= UpdateMask.field_1718;
        }
        if ((var8 & UpdateMask.field_1722) !== 0) {
            const var121 = arg0.g1();
            for (let var122 = 0; var122 < var121; var122++) {
                let var123: number = -1;
                let var124 = -1;
                let var125 = -1;
                let var126 = arg0.method_833();
                if (var126 == 32767) {
                    var126 = arg0.method_833();
                    var124 = arg0.method_833();
                    var123 = arg0.method_833();
                    var125 = arg0.method_833();
                } else if (var126 != 32766) {
                    var124 = arg0.method_833();
                } else {
                    var126 = -1;
                    var124 = arg0.method_856();
                }

                const var127 = arg0.method_833();
                this.method_1759().method_1688(var126, var124, var123, var125, this.field_1611.field_1612.method_1681(), var127);
            }
            const var128 = arg0.method_856();
            for (let var129 = 0; var129 < var128; var129++) {
                const var130 = arg0.method_833();
                const var131 = arg0.method_833();
                if (var131 != 32767) {
                    const var132 = arg0.method_833();
                    const var133 = arg0.method_856();
                    const var134 = var131 > 0 ? arg0.method_858() : var133;
                    this.method_1759().method_1693({
                        id: var130,
                        field_1345: var132 + this.field_1611.field_1612.method_1681(),
                        field_1593: var133,
                        field_1594: var134,
                        duration: var131
                    });
                } else {
                    this.method_1759().method_1692(var130);
                }
            }
            var8 ^= UpdateMask.field_1722;
        }
        if ((var8 & UpdateMask.field_1735) !== 0) {
            if (arg1!.field_3544 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.method_841();
            } else {
                var7 = arg1!.field_3544;
            }
            if (this.field_1691 === null || this.method_1579() === null) {
                if (arg1!.field_3544 === undefined) {
                    arg1!.field_3544 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_1740(this.field_1691!.getName());
                } else {
                    this.method_1740(var7);
                }
                var8 ^= UpdateMask.field_1735;
            }
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3538 = var8;
            return arg1;
        }
    }

    // 822 obf: bootstrap.dq._oep
    method_1517(): boolean {
        if (this.field_3547 !== null && this.field_3547.method_2448() === true) {
            const var1 = (this.field_3547.method_2450 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_3547.method_2450)(
                (this.field_1611 as typeof this.field_1611 & { gameState: unknown }).gameState,
                (this.field_1611 as typeof this.field_1611 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.dq._jr
    method_1666(): void;
    method_1666(this: NPCEntity): void {
        let var1 = this.field_3547;
        if (var1 !== null && var1.method_2448() === true) {
            var1 = (var1.method_2450 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_2450)(
                (this.field_1611 as typeof this.field_1611 & { gameState: unknown }).gameState,
                (this.field_1611 as typeof this.field_1611 & { gameState: unknown }).gameState
            ) as {
                method_2435: () => number;
                method_2448: () => unknown;
                method_2450: () => unknown;
                method_2437: () => unknown;
                method_2438: () => unknown;
                method_2439: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_636.field_614, this.method_1770());
            if (var2 !== null) {
                const var3 = this.method_1760().method_1548();
                if (var3 !== null) {
                    const var4 = var3.method_1523();
                    let var5 = (var1 as typeof var1 & { method_2442: () => number }).method_2442();
                    if (var4 === -1 || var3.method_1526()) {
                        var5 = (var1 as typeof var1 & { method_2440: () => number }).method_2440();
                    } else if (var4 === (var2 as typeof var2 & { method_1722: () => unknown }).method_1722() || var4 === (var2 as typeof var2 & { method_1723: () => unknown }).method_1723() || var4 === (var2 as typeof var2 & { method_1724: () => unknown }).method_1724() || var4 === (var2 as typeof var2 & { method_1725: () => unknown }).method_1725()) {
                        var5 = (var1 as typeof var1 & { method_2443: () => number }).method_2443();
                    } else if (var4 === (var2 as typeof var2 & { method_1726: () => unknown }).method_1726() || var4 === (var2 as typeof var2 & { method_1727: () => unknown }).method_1727() || var4 === (var2 as typeof var2 & { method_1728: () => unknown }).method_1728() || var4 === (var2 as typeof var2 & { method_1729: () => unknown }).method_1729()) {
                        var5 = (var1 as typeof var1 & { method_2441: () => number }).method_2441();
                    }

                    if (this.field_1613 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1498 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1413: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1294: () => number } | undefined) &
                                typeof SoundSystem.method_1498
                        )(
                            SoundType.field_1448,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_2019: () => number }).method_2019(),
                            SubBussType.field_1442,
                            this,
                            SoundShape.field_1427,
                            {
                                field_1413: (var1 as typeof var1 & { method_2021: () => number }).method_2021(),
                                maxDistance: (var1 as typeof var1 & { method_2020: () => number }).method_2020()
                            },
                            (this.method_1355() as { method_1671: () => number[] }).method_1671(),
                            this.method_1630()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1670 as ((arg0: unknown) => void) & typeof this.method_1670)(var6);
                        }
                    }
                }
            }
        }
        this.method_1668();
    }

    // 822 obf: bootstrap.dq._oeq
    method_1765(): number;
    method_1765(this: NPCEntity): number {
        if (this.field_3547 === null || this.field_1691 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_1651: number }).field_1651;
        }
        let var1 = 0;
        if ((this.field_1611 as typeof this.field_1611 & { field_3259: { method_3479: (arg0: NPCEntity) => unknown } }).field_3259.method_3479(this)) {
            var1 += 2048;
        }
        if (!this.method_1766()) {
            var1++;
        }
        if (this.method_1759().method_1687()) {
            var1 += 2;
        }
        var1 += (5 - this.method_1749()) << 2;
        const var2 = (this.field_1611.field_1653 as { method_1812: (arg0: unknown) => void } & { method_1863: () => number }).method_1863();
        if (var2 === class_129.field_42) {
            if (this.field_3547.method_2437()) {
                var1 += 64;
            } else {
                var1 += 128;
            }
        } else if (var2 === class_129.field_43) {
            if (this.field_3547.method_2437()) {
                var1 += 32;
            } else {
                var1 += 64;
            }
        }

        if (this.field_3547.method_2438()) {
            var1 += 1024;
        } else if (!this.field_3547.method_2439()) {
            var1 += 256;
        }

        return var1 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
