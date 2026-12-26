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
import { class_97 } from '../../../unidentified/class_97';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fwv = getOverlayHeight
// Candidate method: _oiy = getHeadIcons
// Candidate method: _ojc = setHeadIcons

// 855 obf: bootstrap.blk.a
const field_6138 = false;
// 855 obf: bootstrap.blk.b
const field_6139 = 8;
// 855 obf: bootstrap.blk.c
const field_6140 = new Int32Array(MoveSpeed.field_2500);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1293'
    | 'method_3009'
    | 'method_3011'
    | 'method_1845'
    | 'method_2847'
    | 'method_2478'
    | 'method_2844'
    | 'method_2480'
    | 'method_1736'
    | 'method_2986'
    | 'method_1846'
    | 'method_3007'
> = PathingEntity;
// 855 obf: bootstrap.blk
export class NPCEntity extends NPCEntityBase {
    // 855 obf: bootstrap.blk._ohm
    field_3513: number;
    // 855 obf: bootstrap.blk._ohn
    field_3514: number;
    // 855 obf: bootstrap.blk._ohp
    field_3515: {
        method_3383: () => number;
        method_3392: () => unknown;
        method_3393: () => unknown;
        method_3385: () => unknown;
        method_3386: () => unknown;
        method_3387: () => unknown;
    } | null;
    // 855 obf: bootstrap.blk._ian
    field_3289:
        | {
              headicon_id: unknown;
              headicon_subid: unknown;
              method_1385: () => number;
              method_3383: () => number;
              method_1845: () => number;
              method_1872: () => Float32Array;
              method_3381: () => number;
              method_1318: () => number;
              method_3384: () => number;
              getName: () => unknown;
              method_1344: () => number;
              method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2844: (arg0: unknown, arg1: null | undefined) => unknown;
              method_2480: (arg0: null | undefined) => unknown;
              method_3382: () => number;
              method_1878: () => unknown;
              method_3186: () => { length: number };
              method_1967: () => unknown;
              method_1968: () => unknown;
              method_3185: () => { length: number };
          }
        | null
        | undefined;
    // 855 obf: bootstrap.blk._ohr
    field_3516: number;
    // 855 obf: bootstrap.blk._oht
    field_3517: number[];
    // 855 obf: bootstrap.blk._ohu
    field_3518: unknown[];
    // 855 obf: bootstrap.blk._ohv
    field_3485: number;
    // 855 obf: bootstrap.blk._ohw
    field_3519:
        | {
              getSpriteId: () => unknown;
              method_155: () => unknown;
              method_3396: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              method_3397: (arg0: number[], arg1: number[]) => void;
              method_3398: (
                  arg0: {
                      headicon_id: unknown;
                      headicon_subid: unknown;
                      method_1385: () => number;
                      method_3383: () => number;
                      method_1845: () => number;
                      method_1872: () => Float32Array;
                      method_3381: () => number;
                      method_1318: () => number;
                      method_3384: () => number;
                      getName: () => unknown;
                      method_1344: () => number;
                      method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                      method_2844: (arg0: unknown, arg1: null | undefined) => unknown;
                      method_2480: (arg0: null | undefined) => unknown;
                      method_3382: () => number;
                      method_1878: () => unknown;
                      method_3186: () => { length: unknown };
                      method_1967: () => unknown;
                      method_1968: () => unknown;
                      method_3185: () => { length: unknown };
                  } | null
              ) => void;
          }
        | undefined;
    // 855 obf: bootstrap.blk._ohx
    field_3520: (null | undefined)[] | undefined;
    // 855 obf: bootstrap.blk._ojj
    field_3521!: EntityIcon;
    // 855 obf: bootstrap.blk._ohy
    field_3522: unknown;
    // 855 obf: bootstrap.blk._ohz
    field_3523: { method_91: () => void } | null;
    // 855 obf: bootstrap.blk._oib
    field_3524: unknown;
    // 855 obf: bootstrap.blk._oid
    field_3525: { method_91: () => void } | null;
    // 855 obf: bootstrap.blk._oie
    field_3526: unknown;
    // 855 obf: bootstrap.blk._oig
    field_3527: null | undefined;

    // 855 obf: bootstrap.blk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._ftj
        field_127: number;
        // 855 mapped synthetic member
        node: GraphNode;
        // 855 mapped synthetic member
        parent: unknown;
        // 855 obf: bootstrap._ckf
        world: unknown;
        // 855 mapped synthetic member
        level: number;
        // 855 obf: bootstrap._hn
        field_3189: unknown;
        // 855 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_127 = EntityType.field_1109;
        super(arg0);
        this.field_3513 = -1;
        this.field_3514 = -1;
        this.field_3515 = null;
        this.field_3289 = null;
        this.field_3516 = 0;
        this.field_3517 = new Array<number>(NPCConstants.field_3483);
        this.field_3518 = new Array<unknown>(NPCConstants.field_3483);
        this.field_3485 = 0;
        this.field_3519 = undefined;
        this.field_3520 = undefined;
        this.field_3521;
        this.field_3522 = null;
        this.field_3523 = null;
        this.field_3524 = null;
        this.field_3525 = null;
        this.field_3526 = undefined;
        this.field_3527 = undefined;
    }

    // 855 obf: bootstrap.blk._oii
    method_3261(): number {
        return this.field_3513;
    }

    // 855 obf: bootstrap.blk._oik
    method_3399(): unknown {
        return this.field_3515;
    }

    // 855 obf: bootstrap.blk._oil
    method_1346(): unknown {
        return this.field_3289;
    }

    // 855 obf: bootstrap.blk._hkc
    method_1293(): number {
        return this.method_1153() + 1;
    }

    // 855 obf: bootstrap.blk._oim
    method_3400(arg0: number, arg1: number, arg2: number): void {
        this.field_3517[arg0] = arg1;
        this.field_3518[arg0] = arg2;
    }

    // 855 obf: bootstrap.blk._oio
    method_3401(arg0: number): number {
        return this.field_3517[arg0];
    }

    // 855 obf: bootstrap.blk._oiq
    method_3402(arg0: number): unknown {
        return this.field_3518[arg0];
    }

    // 855 obf: bootstrap.blk._ois
    method_1344(): number {
        return this.field_3485;
    }

    // 855 obf: bootstrap.blk._oiu
    method_2920(): unknown {
        return VarDomainType.field_1109;
    }

    // 855 obf: bootstrap.blk._oiv
    method_3403(): unknown {
        return this.field_3519;
    }

    // 855 obf: bootstrap.blk._oiw
    method_3404(arg0: unknown): void {
        this.field_3519 = arg0 as
            | {
                  getSpriteId: () => unknown;
                  method_155: () => unknown;
                  method_3396: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  method_3397: (arg0: number[], arg1: number[]) => void;
                  method_3398: (
                      arg0: {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_1385: () => number;
                          method_3383: () => number;
                          method_1845: () => number;
                          method_1872: () => Float32Array;
                          method_3381: () => number;
                          method_1318: () => number;
                          method_3384: () => number;
                          getName: () => unknown;
                          method_1344: () => number;
                          method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2844: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_2480: (arg0: null | undefined) => unknown;
                          method_3382: () => number;
                          method_1878: () => unknown;
                          method_3186: () => { length: unknown };
                          method_1967: () => unknown;
                          method_1968: () => unknown;
                          method_3185: () => { length: unknown };
                      } | null
                  ) => void;
              }
            | undefined;
        if (this.field_3520 === undefined) {
            this.field_3520 = new Array<null | undefined>(field_6139);
        }
    }

    // 855 obf: bootstrap.blk._oiy
    method_3009(): (null | undefined)[] | null | undefined {
        if (this.field_3520 !== undefined) {
            const var1 = this.field_3519 !== undefined ? this.field_3519.getSpriteId() : this.field_3289!.headicon_id;
            const var2 = this.field_3519 !== undefined ? this.field_3519.method_155() : this.field_3289!.headicon_subid;
            if (var1 !== undefined && var2 !== undefined) {
                for (let var3 = 0; var3 < (var1 as typeof var1 & { length: number }).length; var3++) {
                    if ((var1 as typeof var1 & number[])[var3] < 0 || (var2 as typeof var2 & number[])[var3] < 0) {
                        this.field_3520[var3] = undefined;
                        continue;
                    }
                    let var4: unknown[] | undefined = undefined;
                    var4 = HardCodedSprites.method_1126((var1! as typeof var1 & number[])[var3], true)!;
                    if (var4 === null) {
                        this.field_3520[var3] = null;
                    } else if (var4 === undefined) {
                        this.field_3520[var3] = undefined;
                    } else {
                        this.field_3520[var3] = var4[(var2 as typeof var2 & number[])[var3]] as null | undefined;
                    }
                }
                return this.field_3520;
            }
        }
        return null;
    }

    // 855 obf: bootstrap.blk._oiz
    method_3405(arg0: number, arg1: number, arg2: number): void {
        if (this.field_3519 === undefined) {
            if (this.field_3289 !== null && this.field_3289 !== undefined) {
                this.method_3404(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_3289: this.field_3289
                    })
                );
            } else {
                this.method_3404(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3505: true }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({ field_3505: true })
                );
            }
        }
        this.field_3519!.method_3396(arg0, arg1, arg2);
    }

    // 855 obf: bootstrap.blk._ojc
    method_3079(arg0: number[], arg1: number[]): undefined {
        if (this.field_3519 === undefined) {
            if (this.field_3289 !== null && this.field_3289 !== undefined) {
                this.method_3404(
                    (NPCHeadIconCustomisation as ((arg0: unknown) => NPCHeadIconCustomisation) & typeof NPCHeadIconCustomisation)({
                        field_3289: this.field_3289
                    })
                );
            } else {
                this.method_3404(
                    (
                        NPCHeadIconCustomisation as ((arg0: { field_3503: number[]; field_3504: number[] }) => NPCHeadIconCustomisation) &
                            typeof NPCHeadIconCustomisation
                    )({
                        field_3503: arg0,
                        field_3504: arg1
                    })
                );
                return;
            }
        }
        this.field_3519!.method_3397(arg0, arg1);
    }

    // 855 obf: bootstrap.blk._ojh
    method_3406(): EntityIcon | undefined {
        if (this.field_3521 !== undefined) {
            return this.field_3521;
        }
        if (this.field_3289 === undefined || this.field_3289 === null) {
            return undefined;
        }
        let var1 = this.field_3289;
        if (this.field_3289.method_1385() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_3383: () => number;
                      method_3392: () => unknown;
                      method_3393: () => unknown;
                      method_3385: () => unknown;
                      method_3386: () => unknown;
                      method_3387: () => unknown;
                  }
                | null) = this.field_3515;
        }
        if (var1.method_1385() === -1) {
            return undefined;
        }
        this.field_3521 = new EntityIcon({
            graphic: var1.method_1385(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_3521;
    }

    // 855 obf: bootstrap.blk._ojk
    method_3407(arg0: number): void {
        this.field_3516 = arg0;
    }

    // 855 obf: bootstrap.blk._ojm
    method_1351(): number {
        return this.field_3516;
    }

    // 855 obf: bootstrap.blk._ojo
    method_3011(): number {
        if (this.field_3282 !== -1) {
            return this.field_3282;
        }
        let var1 = -1;
        if (this.field_3289 !== undefined) {
            var1 = this.field_3289!.method_3383();
        }
        if (var1 === -1 && this.field_3515 !== null) {
            var1 = this.field_3515.method_3383();
        }
        return var1;
    }

    // 855 obf: bootstrap.blk._fwv
    method_1845(): number {
        let var1 = -1;
        if (this.field_3289 !== null && this.field_3289 !== undefined) {
            var1 = this.field_3289.method_1845();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_3036();
        }
    }

    // 855 obf: bootstrap.blk._ojp
    method_3408(arg0: unknown): void {
        this.field_3526 = arg0;
    }

    // 855 obf: bootstrap.blk._ojq
    method_3409(): unknown {
        return this.field_3526;
    }

    // 855 obf: bootstrap.blk._ojs
    method_3410(arg0: unknown): void {
        this.field_3527 = arg0 as null | undefined;
    }

    // 855 obf: bootstrap.blk._oju
    method_3411(): null | undefined {
        return this.field_3527;
    }

    // 855 obf: bootstrap.blk._ojw
    method_3412(
        arg0?: {
            // 855 obf: bootstrap._kfo
            method_90: () => void;

            // 855 obf: bootstrap._fve
            method_976: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_90();
            let var1: AABB | Float32Array = this.field_3289!.method_1872();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1822(var1);
            } else {
                var1 = arg0.method_976();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_3289 !== undefined) {
                        const var2 = this.field_3289!.method_3381();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1822(var1);
                }
            }
        }
        if (this.field_3523 !== null && this.field_3523 !== undefined) {
            this.field_3523.method_91();
        }
        (this.field_3523 as
            | { method_91: () => void }
            | {
                  // 855 obf: bootstrap._kfo
                  method_90: () => void;

                  // 855 obf: bootstrap._fve
                  method_976: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 855 obf: bootstrap.blk._ojx
    method_3413(
        arg0?: {
            // 855 obf: bootstrap._kfo
            method_90: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_90();
        }
        if (this.field_3525 !== null && this.field_3525 !== undefined) {
            this.field_3525.method_91();
        }
        (this.field_3525 as
            | { method_91: () => void }
            | {
                  // 855 obf: bootstrap._kfo
                  method_90: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 855 obf: bootstrap.blk._mee
    method_1764(): void {
        this.method_3015();
        this.field_3522 = null;
        this.method_3412(null);
        this.field_3524 = null;
        this.method_3413(null);
    }

    // 855 obf: bootstrap.blk._ojz
    method_3414(arg0: number): void {
        if (this.field_3513 !== arg0 && (this.field_3189 as typeof this.field_3189 & { field_1582: { isOpen: () => unknown } }).field_1582.isOpen() && (this.field_3189 as typeof this.field_3189 & { field_1582: { method_1383: (arg0: number) => unknown } }).field_1582.method_1383(this.method_1153())) {
            (this.field_3189 as typeof this.field_3189 & { field_1582: { method_1371: () => void } }).field_1582.method_1371();
        }
        if (this.field_3513 !== arg0) {
            this.field_3289 = this.field_3515 = null;
        }
        this.field_3513 = arg0;
        const var1 = (this.method_1318() * MapConstants.field_1418) / 2;
        const var2 = (this.method_1318() * MapConstants.field_1418) / 2;
        this.method_1822(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_1431, var2])));
        this.method_1764();
        this.field_3519 = undefined;
        this.field_3520 = undefined;
    }

    // 855 obf: bootstrap.blk._okb
    method_3415(): void {
        let var1 = this.field_3289!.method_3383();
        if (var1 === -1 && this.field_3515 !== null) {
            var1 = this.field_3515.method_3383();
        }
        this.method_3010(var1);
        this.method_3021(this.field_3289!.method_1318());
        this.method_2949(this.field_3289!.method_3384() * SequenceConstants.field_1864);
        this.method_2987(this.field_3289!.getName());
        this.field_3485 = this.field_3289!.method_1344();
        if (this.field_3519 !== undefined) {
            (this.field_3519.method_3398 as ((arg0: unknown) => void) & typeof this.field_3519.method_3398)(this.field_3289);
        } else if (this.field_3289!.headicon_id !== undefined) {
            this.field_3520 = new Array<null | undefined>(field_6139);
        } else {
            this.field_3520 = undefined;
        }

        let var2: AABB | Float32Array = this.field_3289!.method_1872();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1822(var2);
        } else {
            const var3 = this.field_3289!.method_3381();
            if (var3 > 0) {
                (this.method_976() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 855 obf: bootstrap.blk._okd
    method_3416(): undefined {
        if (this.field_3515 === null && this.field_3513 !== -1) {
            this.field_3515 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_339.field_330, this.field_3513) as {
                method_3383: () => number;
                method_3392: () => unknown;
                method_3393: () => unknown;
                method_3385: () => unknown;
                method_3386: () => unknown;
                method_3387: () => unknown;
            } | null;
            if (this.field_3515 === null) {
                return;
            }
            if (this.field_3515.method_3392()) {
                this.field_3289 = this.field_3515.method_3393() as {
                    headicon_id: unknown;
                    headicon_subid: unknown;
                    method_1385: () => number;
                    method_3383: () => number;
                    method_1845: () => number;
                    method_1872: () => Float32Array;
                    method_3381: () => number;
                    method_1318: () => number;
                    method_3384: () => number;
                    getName: () => unknown;
                    method_1344: () => number;
                    method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2844: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_2480: (arg0: null | undefined) => unknown;
                    method_3382: () => number;
                    method_1878: () => unknown;
                    method_3186: () => { length: number };
                    method_1967: () => unknown;
                    method_1968: () => unknown;
                    method_3185: () => { length: number };
                } | null;
                if (this.field_3289 === undefined) {
                    return;
                }
                if (this.field_3289 === null) {
                    this.field_3515 = null;
                    return;
                }
            } else {
                (this.field_3289 as
                    | typeof this.field_3289
                    | {
                          method_3383: () => number;
                          method_3392: () => unknown;
                          method_3393: () => unknown;
                          method_3385: () => unknown;
                          method_3386: () => unknown;
                          method_3387: () => unknown;
                      }) = this.field_3515;
            }
            this.method_3415();
        }
    }

    // 855 obf: bootstrap.blk._oke
    method_2847(): { method_91: () => void } | null | undefined {
        if (this.field_3523 !== null) {
            return this.field_3523;
        }
        this.method_3416();
        if (this.field_3289 === null) {
            return null;
        }
        if (this.field_3289 === undefined) {
            return undefined;
        }
        this.method_3412(
            (
                this.field_3289.method_2847 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 855 obf: bootstrap._kfo
                          method_90: () => void;

                          // 855 obf: bootstrap._fve
                          method_976: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_3289.method_2847
            )(this.field_3189.field_129, this.field_3189.field_2016, this.method_3417(), this.field_3526)
        );
        return this.field_3523;
    }

    // 855 obf: bootstrap.blk._kjm
    method_2478(): unknown {
        if (this.field_3522 !== null) {
            return this.field_3522;
        }
        this.method_3416();
        if (this.field_3289 === null) {
            return null;
        }
        if (this.field_3289 === undefined) {
            return undefined;
        }
        this.field_3522 = (
            this.field_3289.method_2478 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_3289.method_2478
        )(this.field_3189.field_129, this.field_3189.field_2016, this.method_3417(), this.field_3526);
        return this.field_3522;
    }

    // 855 obf: bootstrap.blk._okg
    method_3417(): number {
        return AssetPriority.field_2000;
        const var1 = this.method_3003().method_2939();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_2933() > this.field_3189.field_1322.method_2287()) {
                return AssetPriority.field_2000;
            }
        }
        return AssetPriority.field_2009;
    }

    // 855 obf: bootstrap.blk._oki
    method_2844(): { method_91: () => void } | null | undefined {
        if (this.field_3525 !== null) {
            return this.field_3525;
        }
        this.method_3416();
        if (this.field_3289 === null) {
            return null;
        }
        if (this.field_3289 === undefined) {
            return undefined;
        }
        this.method_3413(
            this.field_3289.method_2844(this.field_3189.field_129, this.field_3527) as
                | {
                      // 855 obf: bootstrap._kfo
                      method_90: () => void;
                  }
                | null
                | undefined
        );
        return this.field_3525;
    }

    // 855 obf: bootstrap.blk._kjp
    method_2480(): unknown {
        if (this.field_3524 !== null) {
            return this.field_3524;
        }
        this.method_3416();
        if (this.field_3289 === null) {
            return null;
        }
        if (this.field_3289 === undefined) {
            return undefined;
        }
        this.field_3524 = this.field_3289.method_2480(this.field_3527);
        return this.field_3524;
    }

    // 855 obf: bootstrap.blk._okj
    method_3077(arg0: string, arg1: number, arg2: number): void {
        this.method_3006(
            new EntityChatLine({
                text: arg0,
                field_3195: arg1,
                field_3196: arg2,
                field_3197:
                    Date.now() +
                    1e3 *
                        (
                            this.field_3189.field_1322.getGraphicsDefaults() as { method_3046: () => unknown } & {
                                method_3418: () => number;
                            }
                        ).method_3418(),
                field_3189: this.field_3189
            })
        );
    }

    // 855 obf: bootstrap.blk._ja
    method_1736(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1736(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1831(arg0)) {
            if (this.field_3515 === null) {
                this.method_1833(false);
                return;
            }
            const var1 = this.field_3515.method_3393();
            if (var1 === undefined) {
                this.method_93();
                this.field_3289 = var1;
                this.field_3514 = -1;
            } else if (var1 !== null && (this.method_2847() === null || this.field_3514 !== (var1 as typeof var1 & { method_358: () => number }).method_358())) {
                if (this.field_3515.method_3392()) {
                    this.method_93();
                }
                this.field_3289 = var1 as
                    | {
                          headicon_id: unknown;
                          headicon_subid: unknown;
                          method_1385: () => number;
                          method_3383: () => number;
                          method_1845: () => number;
                          method_1872: () => Float32Array;
                          method_3381: () => number;
                          method_1318: () => number;
                          method_3384: () => number;
                          getName: () => unknown;
                          method_1344: () => number;
                          method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2844: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_2480: (arg0: null | undefined) => unknown;
                          method_3382: () => number;
                          method_1878: () => unknown;
                          method_3186: () => { length: number };
                          method_1967: () => unknown;
                          method_1968: () => unknown;
                          method_3185: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_3514 = (var1 as typeof var1 & { method_358: () => number }).method_358();
                this.method_3415();
            }

            if (this.field_3289 === null || this.field_3289 === undefined) {
                this.method_1833(false);
                return;
            }
            if (this.field_3265[3] > 0) {
                if (this.field_3289.method_3382() > 0) {
                    this.method_2995(this.field_3289.method_3382());
                } else {
                    this.field_3265[3] = 0;
                }
            }
            this.method_3020(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_753();
            const var3 = var2!.method_379(EffectId.field_742);
            if (var3 && !this.field_3289.method_1878()) {
                this.method_1835(false);
                return;
            }
            if (!this.method_1832()) {
                return;
            }
        } else if (!this.method_1832()) {
            return;
        }

        this.method_3020(null, arg1, arg2, arg3, arg4);
        if (!this.method_1834()) {
            return;
        }
        if (ReflectionManager.method_910()) {
            if (!this.field_2136) {
                this.field_2136 = (this.method_1814() as { method_1907: (arg0: NPCEntity) => boolean }).method_1907(this);
            }
            if (!this.method_1836()) {
                this.method_1835(false);
                return;
            }
        }
    }

    // 855 obf: bootstrap.blk._okk
    method_3081(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3229) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3237) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_3245) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 855 obf: bootstrap.blk._okl
    method_2986(
        arg0: Packet,
        arg1?: {
            // 855 obf: bootstrap._okm
            field_3506: number;
            // 855 obf: bootstrap._hx
            field_1958: AnimationDependencies;
            // 855 obf: bootstrap._okn
            field_3507: Packet;
            // 855 obf: bootstrap._okp
            field_3508: string;
            // 855 obf: bootstrap._okr
            field_3509: Packet;
            // 855 obf: bootstrap._okt
            field_3510: Packet;
            // 855 obf: bootstrap._oku
            field_3511: number;
            // 855 obf: bootstrap._okv
            field_3512: Packet;
        }
    ): unknown;
    method_2986(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 855 obf: bootstrap._okm
            field_3506: number;
            // 855 obf: bootstrap._hx
            field_1958: AnimationDependencies;
            // 855 obf: bootstrap._okn
            field_3507: Packet;
            // 855 obf: bootstrap._okp
            field_3508: string;
            // 855 obf: bootstrap._okr
            field_3509: Packet;
            // 855 obf: bootstrap._okt
            field_3510: Packet;
            // 855 obf: bootstrap._oku
            field_3511: number;
            // 855 obf: bootstrap._okv
            field_3512: Packet;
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
                      // 855 obf: bootstrap._okm
                      field_3506: number;
                      // 855 obf: bootstrap._hx
                      field_1958: AnimationDependencies;
                      // 855 obf: bootstrap._okn
                      field_3507: Packet;
                      // 855 obf: bootstrap._okp
                      field_3508: string;
                      // 855 obf: bootstrap._okr
                      field_3509: Packet;
                      // 855 obf: bootstrap._okt
                      field_3510: Packet;
                      // 855 obf: bootstrap._oku
                      field_3511: number;
                      // 855 obf: bootstrap._okv
                      field_3512: Packet;
                  }
                | undefined;
            arg1!.field_3506 = this.method_3081(arg0);
            arg1!.field_1958 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3506;
        let var9 = true;
        const var10 = arg1!.field_1958;
        if ((var8 & UpdateMask.field_3243) !== 0) {
            let var11: boolean = true;

            if (arg1!.field_3507 === undefined) {
                var1 = arg0.method_667();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3507;
            }
            const var12: Record<string, unknown> = {};
            const var13: {
                // 855 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_664;
            const var14 = var3.g1.call(var3);
            for (let var15 = 0; var15 < var14; var15++) {
                const var4: {
                    // 855 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_679())!;
                var5 = var3.method_142.call(var3);
                const var16: {
                    // 855 obf: bootstrap._jcd
                    method_2774: () => { field_2169: unknown };
                } = (
                    this.field_3189.field_1634 as { method_1317: (arg0: number, arg1: number) => unknown } & {
                        method_1999: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 855 obf: bootstrap._jcd
                            method_2774: () => { field_2169: unknown };
                        };
                    }
                ).method_1999(VarDomainType.field_1109, var5);
                if (var16 === null) {
                    if (arg1!.field_3507 === undefined) {
                        arg1!.field_3507 = Packet(var1);
                        var3.setPos(var2 as number);
                        var13.call(var3, arg1!.field_3507.getData(), 0, var1);
                    }
                    arg1!.field_3507.setPos(0);
                    var11 = false;
                    var9 = false;
                    break;
                }
                if (var16 === undefined || var16.method_2774().field_2169 !== var4) {
                    throw new Error('1447 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var12[var5] = var6;
            }
            if (var11) {
                const var17 = this.method_2991() as {
                    // 855 obf: bootstrap.clear
                    clear: () => void;

                    // 855 obf: bootstrap._mpz
                    method_2919: (arg0: number, arg1: undefined) => void;
                };
                var17.clear();
                for (var5 in var12) {
                    (
                        var17.method_2919 as ((arg0: string, arg1: undefined) => void) & typeof var17.method_2919 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var17.method_2919)
                    )(var5, var12[var5]);
                }
                var8 ^= UpdateMask.field_3243;
            }
        }
        if ((var8 & UpdateMask.field_3239) !== 0) {
            if (arg1!.field_3508 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.method_661();
            } else {
                var7 = arg1!.field_3508;
            }
            if (this.field_3289 === null || this.method_2847() === null) {
                if (arg1!.field_3508 === undefined) {
                    arg1!.field_3508 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_2987(this.field_3289!.getName());
                } else {
                    this.method_2987(var7);
                }
                var8 ^= UpdateMask.field_3239;
            }
        }
        if ((var8 & UpdateMask.field_3226) !== 0) {
            const var18 = arg0.method_679();
            for (let var19 = 0; var19 < var18; var19++) {
                let var20: number = -1;
                let var21 = -1;
                let var22 = -1;
                let var23 = arg0.method_652();
                if (var23 == 32767) {
                    var23 = arg0.method_652();
                    var21 = arg0.method_652();
                    var20 = arg0.method_652();
                    var22 = arg0.method_652();
                } else if (var23 != 32766) {
                    var21 = arg0.method_652();
                } else {
                    var23 = -1;
                    var21 = arg0.g1();
                }

                const var24 = arg0.method_652();
                this.method_3003().method_2943(var23, var21, var20, var22, this.field_3189.field_1322.method_2287(), var24);
            }
            const var25 = arg0.method_679();
            for (let var26 = 0; var26 < var25; var26++) {
                const var27 = arg0.method_652();
                const var28 = arg0.method_652();
                if (var28 != 32767) {
                    const var29 = arg0.method_652();
                    const var30 = arg0.g1();
                    const var31 = var28 > 0 ? arg0.g1() : var30;
                    this.method_3003().method_2948({
                        id: var27,
                        field_1663: var29 + this.field_3189.field_1322.method_2287(),
                        field_3167: var30,
                        field_3168: var31,
                        duration: var28
                    });
                } else {
                    this.method_3003().method_2947(var27);
                }
            }
            var8 ^= UpdateMask.field_3226;
        }
        if ((var8 & UpdateMask.field_3225) !== 0) {
            const var32 = arg0.method_661();
            this.method_3077(var32, 0, 0);
            var8 ^= UpdateMask.field_3225;
        }
        if ((var8 & UpdateMask.field_3234) !== 0) {
            this.method_3002(
                arg0.method_145(),
                arg0.method_680(),
                arg0.method_682(),
                arg0.method_680(),
                arg0.method_142(),
                arg0.method_687(),
                AngleConversion.method_311(arg0.method_687())
            );
            var8 ^= UpdateMask.field_3234;
        }
        if ((var8 & UpdateMask.field_3241) !== 0) {
            const var33 = arg0.g1();
            const var34 = new Array<number>(field_6139);
            const var35 = new Array<number>(field_6139);
            for (let var36 = 0; var36 < field_6139; var36++) {
                if ((var33 & (1 << var36)) !== 0) {
                    var34[var36] = arg0.gSmart2or4null();
                    var35[var36] = arg0.method_655();
                } else {
                    var34[var36] = -1;
                    var35[var36] = -1;
                }
            }
            this.method_3079(var34, var35);
        }
        if ((var8 & UpdateMask.field_3224) !== 0) {
            const var37 = arg0.method_687();
            if (var37 === 65535) {
                this.method_2951(undefined);
            } else if (var37 < 32768) {
                this.method_2952(var37);
            } else {
                this.method_2951(var37 - 32768);
            }

            var8 ^= UpdateMask.field_3224;
        }
        if ((var8 & UpdateMask.field_3228) !== 0) {
            let var38 = arg0.method_686();
            if (var38 === 65535) {
                var38 = -1;
            }
            const var39 = arg0.g4s();
            let var40 = var39 >> 16;
            var40 <<= MapConstants.field_1419;
            const var41 = var39 & 65535;
            const var42 = arg0.method_679();
            const var43 = ((var42 & 7) * Math.PI) / 4;
            let var44 = (var42 >> 3) & 15;
            if (var44 === 15) {
                var44 = -1;
            }
            const var45 = ((var42 >> 7) & 1) === 1;
            (
                this.field_3189 as typeof this.field_3189 & {
                    field_2490: {
                        method_3085: (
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
            ).field_2490.method_3085(var38, var40, var41, var43, var44, var45, this, 0, var10);
            var8 ^= UpdateMask.field_3228;
        }
        if ((var8 & UpdateMask.field_3251) !== 0) {
            this.method_2997(arg0.method_677() === 1);
            var8 ^= UpdateMask.field_3251;
        }
        if ((var8 & UpdateMask.field_3236) !== 0) {
            arg0.method_678();
            arg0.method_686();
            arg0.method_688();
            arg0.method_142();
            var8 ^= UpdateMask.field_3236;
        }
        if ((var8 & UpdateMask.field_3242) !== 0) {
            let var46: boolean = true;

            if (arg1!.field_3509 === undefined) {
                var1 = arg0.method_667();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3509;
            }
            const var47: Record<string, unknown> = {};
            const var48: {
                // 855 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_664;
            const var49 = var3.g1.call(var3);
            for (let var50 = 0; var50 < var49; var50++) {
                const var4: {
                    // 855 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_678())!;
                var5 = var3.method_142.call(var3);
                const var51: {
                    // 855 obf: bootstrap._jcd
                    method_2774: () => { field_2169: unknown };
                } = (
                    this.field_3189.field_1634 as { method_1317: (arg0: number, arg1: number) => unknown } & {
                        method_1999: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 855 obf: bootstrap._jcd
                            method_2774: () => { field_2169: unknown };
                        };
                    }
                ).method_1999(VarDomainType.field_1109, var5);
                if (var51 === null) {
                    if (arg1!.field_3509 === undefined) {
                        arg1!.field_3509 = Packet(var1);
                        var3.setPos(var2 as number);
                        var48.call(var3, arg1!.field_3509.getData(), 0, var1);
                    }
                    arg1!.field_3509.setPos(0);
                    var46 = false;
                    var9 = false;
                    break;
                }
                if (var51 === undefined || var51.method_2774().field_2169 !== var4) {
                    throw new Error('1448 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var47[var5] = var6;
            }
            if (var46) {
                const var52 = this.method_2991() as {
                    // 855 obf: bootstrap.clear
                    clear: () => void;

                    // 855 obf: bootstrap._mpz
                    method_2919: (arg0: number, arg1: undefined) => void;
                };
                for (var5 in var47) {
                    (
                        var52.method_2919 as ((arg0: string, arg1: undefined) => void) & typeof var52.method_2919 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var52.method_2919)
                    )(var5, var47[var5]);
                }
                var8 ^= UpdateMask.field_3242;
            }
        }
        if ((var8 & UpdateMask.field_3238) !== 0) {
            if (arg1!.field_3510 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3510;
            }
            var2 = var3.getPos();
            const var53 = var3.method_679();
            if ((var53 & 1) === 1) {
                this.method_3410(null);
                var8 ^= UpdateMask.field_3238;
            } else {
                var1 = var3.method_667();
                if (this.field_3289 === null) {
                    if (arg1!.field_3510 === undefined) {
                        arg1!.field_3510 = Packet(var1 + 3);
                        const var54: {
                            // 855 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_664;
                        var3.setPos(var2);
                        var54.call(var3, arg1!.field_3510.getData(), 0, var1 + 3);
                    }
                    arg1!.field_3510.setPos(0);
                    var9 = false;
                } else {
                    let var55: number[] | undefined = undefined;
                    if ((var53 & 2) === 2) {
                        const var56 = this.field_3289!.method_3186().length;
                        var55 = new Array<number>(var56);
                        for (let var57 = 0; var57 < var56; var57++) {
                            var55[var57] = var3.gSmart2or4null();
                        }
                    }
                    let var58: unknown[] | undefined = undefined;
                    if ((var53 & 4) === 4) {
                        let var59 = 0;
                        const var60 = this.field_3289!.method_1967() as {
                            // 855 obf: bootstrap.length
                            length: number;
                        };
                        if (var60 != null) {
                            var59 = var60.length;
                        }
                        var58 = new Array<unknown>(var59);
                        for (let var61 = 0; var61 < var59; var61++) {
                            var58[var61] = var3.method_688();
                        }
                    }
                    let var62: unknown[] | undefined = undefined;
                    if ((var53 & 8) === 8) {
                        let var63 = 0;
                        const var64 = this.field_3289!.method_1968() as {
                            // 855 obf: bootstrap.length
                            length: number;
                        };
                        if (var64 != null) {
                            var63 = var64.length;
                        }
                        var62 = new Array<unknown>(var63);
                        for (let var65 = 0; var65 < var63; var65++) {
                            var62[var65] = var3.method_688();
                        }
                    }
                    const var66 = class_97.method_3188();
                    this.method_3410(
                        (
                            class_97 as ((arg0: {
                                field_1615: number;
                                field_3353: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_1245: () => unknown;
                                method_3189: (arg0: unknown) => void;
                                method_1874: () => undefined;
                                method_3190: () => undefined;
                                method_3191: () => undefined;
                                method_3192: () => undefined;
                                method_1967: () => undefined;
                                method_1968: () => undefined;
                            }) &
                                typeof class_97
                        )({
                            field_1615: var66,
                            field_3353: var55,
                            recol_d: var58,
                            retextureTo: var62
                        })
                    );
                    var8 ^= UpdateMask.field_3238;
                    this.method_1764();
                }
            }
        }
        if ((var8 & UpdateMask.field_3249) !== 0) {
            let var67 = arg0.method_687();
            if (var67 === 65535) {
                var67 = -1;
            }
            const var68 = arg0.g4s();
            let var69 = var68 >> 16;
            var69 <<= MapConstants.field_1419;
            const var70 = var68 & 65535;
            const var71 = arg0.g1();
            const var72 = ((var71 & 7) * Math.PI) / 4;
            let var73 = (var71 >> 3) & 15;
            if (var73 === 15) {
                var73 = -1;
            }
            const var74 = ((var71 >> 7) & 1) === 1;
            (
                this.field_3189 as typeof this.field_3189 & {
                    field_2490: {
                        method_3085: (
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
            ).field_2490.method_3085(var67, var69, var70, var72, var73, var74, this, 4, var10);
            var8 ^= UpdateMask.field_3249;
        }
        if ((var8 & UpdateMask.field_3223) !== 0) {
            for (let var75 = 0; var75 < MoveSpeed.field_2500; var75++) {
                field_6140[var75] = arg0.gSmart2or4null();
            }
            const var76 = arg0.method_677();
            (this.method_3038 as ((arg0: typeof field_6140, arg1: typeof var76, arg2: typeof var10) => void) & typeof this.method_3038)(
                field_6140,
                var76,
                var10
            );
            var8 ^= UpdateMask.field_3223;
        }
        if ((var8 & UpdateMask.field_3244) !== 0) {
            const var77 = arg0.method_632()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var78 = 0; var78 < var77; var78++) {
                const var79 = arg0.method_677();
                const var80 = arg0.g4s();
                const var81 = arg0.method_696();
                this.method_3400(var79, var80, var81);
            }
            var8 ^= UpdateMask.field_3244;
        }
        if ((var8 & UpdateMask.field_3222) !== 0) {
            const var82 = arg0.method_688();
            const var83 = arg0.method_686();
            this.method_2953((var82 - 1) >> 1, (var83 - 1) >> 1);
            var8 ^= UpdateMask.field_3222;
        }
        if ((var8 & UpdateMask.field_3250) !== 0) {
            this.method_3407(arg0.method_679());
            var8 ^= UpdateMask.field_3250;
        }
        if ((var8 & UpdateMask.field_3240) !== 0) {
            let var84: number;
            if (arg1!.field_3511 === undefined) {
                var84 = arg0.method_688();
            } else {
                var84 = arg1!.field_3511;
            }
            if (var84 === 65535) {
                if (this.field_3289 === null) {
                    if (arg1!.field_3511 === undefined) {
                        arg1!.field_3511 = var84;
                    }
                    var9 = false;
                } else {
                    this.field_3485 = this.field_3289!.method_1344();
                    var8 ^= UpdateMask.field_3240;
                }
            } else {
                this.field_3485 = var84;
                var8 ^= UpdateMask.field_3240;
            }
        }
        if ((var8 & UpdateMask.field_3235) !== 0) {
            if (arg1!.field_3512 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3512;
            }
            var2 = var3.getPos();
            const var85 = var3.g1();
            if ((var85 & 1) === 1) {
                this.method_3408(undefined);
                var8 ^= UpdateMask.field_3235;
            } else {
                var1 = var3.method_667();
                if (this.field_3289 === null) {
                    if (arg1!.field_3512 === undefined) {
                        arg1!.field_3512 = Packet(var1 + 3);
                        const var86: {
                            // 855 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_664;
                        var3.setPos(var2);
                        var86.call(var3, arg1!.field_3512.getData(), 0, var1 + 3);
                    }
                    arg1!.field_3512.setPos(0);
                    var9 = false;
                } else {
                    let var87: number[] | undefined = undefined;
                    let var88: unknown[] | undefined = undefined;
                    let var89: unknown[][] | undefined = undefined;
                    let var90: number[][] | undefined = undefined;
                    if ((var85 & 2) === 2) {
                        const var91 = this.field_3289!.method_3185().length;
                        var87 = new Array<number>(var91);
                        if ((var85 & 16) === 16) {
                            var88 = new Array<unknown>(var91);
                            var89 = new Array<unknown[]>(var91);
                            var90 = new Array<number[]>(var91);
                        }
                        for (let var92 = 0; var92 < var91; var92++) {
                            var87[var92] = var3.gSmart2or4null();
                            if ((var85 & 16) === 16 && var87[var92] !== -1) {
                                var88![var92] = var3.method_144();
                                if (var89![var92] === undefined) {
                                    var89![var92] = new Array<unknown>(3);
                                }
                                for (let var93 = 0; var93 < 3; var93++) {
                                    var89![var92][var93] = var3.method_647();
                                }
                                if (var90![var92] === undefined) {
                                    var90![var92] = new Array<number>(3);
                                }
                                for (let var94 = 0; var94 < 3; var94++) {
                                    var90![var92][var94] = var3.method_691();
                                    if (var94 === 1) {
                                        var90![var92][var94] = -var90![var92][var94];
                                    }
                                }
                            }
                        }
                    }
                    let var95: unknown[] | undefined = undefined;
                    if ((var85 & 4) === 4) {
                        let var96 = 0;
                        const var97 = this.field_3289!.method_1967() as {
                            // 855 obf: bootstrap.length
                            length: number;
                        };
                        if (var97 !== null) {
                            var96 = var97.length;
                        }
                        var95 = new Array<unknown>(var96);
                        for (let var98 = 0; var98 < var96; var98++) {
                            var95[var98] = var3.method_142();
                        }
                    }
                    let var99: unknown[] | undefined = undefined;
                    if ((var85 & 8) === 8) {
                        let var100 = 0;
                        const var101 = this.field_3289!.method_1968() as {
                            // 855 obf: bootstrap.length
                            length: number;
                        };
                        if (var101 !== null) {
                            var100 = var101.length;
                        }
                        var99 = new Array<unknown>(var100);
                        for (let var102 = 0; var102 < var100; var102++) {
                            var99[var102] = var3.method_142();
                        }
                    }
                    const var103 = class_97.method_3187();
                    this.method_3408(
                        (
                            class_97 as ((arg0: {
                                field_1615: number;
                                field_3353: number[] | undefined;
                                field_3354: unknown[] | undefined;
                                field_3355: unknown[][] | undefined;
                                field_3356: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_1245: () => unknown;
                                method_3189: (arg0: unknown) => void;
                                method_1874: () => undefined;
                                method_3190: () => undefined;
                                method_3191: () => undefined;
                                method_3192: () => undefined;
                                method_1967: () => undefined;
                                method_1968: () => undefined;
                            }) &
                                typeof class_97
                        )({
                            field_1615: var103,
                            field_3353: var87,
                            field_3354: var88,
                            field_3355: var89,
                            field_3356: var90,
                            recol_d: var95,
                            retextureTo: var99
                        })
                    );
                    var8 ^= UpdateMask.field_3235;
                    this.method_1764();
                }
            }
        }
        if ((var8 & UpdateMask.field_3230) !== 0) {
            arg0.method_677();
            arg0.method_677();
            arg0.method_142();
            var8 ^= UpdateMask.field_3230;
        }
        if ((var8 & UpdateMask.field_3232) !== 0) {
            let var104 = arg0.method_686();
            if (var104 === 65535) {
                var104 = -1;
            }
            const var105 = arg0.g4s();
            let var106 = var105 >> 16;
            var106 <<= MapConstants.field_1419;
            const var107 = var105 & 65535;
            const var108 = arg0.g1();
            const var109 = ((var108 & 7) * Math.PI) / 4;
            let var110 = (var108 >> 3) & 15;
            if (var110 === 15) {
                var110 = -1;
            }
            const var111 = ((var108 >> 7) & 1) === 1;
            (
                this.field_3189 as typeof this.field_3189 & {
                    field_2490: {
                        method_3085: (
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
            ).field_2490.method_3085(var104, var106, var107, var109, var110, var111, this, 1, var10);
            var8 ^= UpdateMask.field_3232;
        }
        if ((var8 & UpdateMask.field_3233) !== 0) {
            const var112 = arg0.method_142();
            if (var112 === 65535) {
                this.method_3010(-1);
            } else {
                this.method_3010(var112);
            }
            var8 ^= UpdateMask.field_3233;
        }
        if ((var8 & UpdateMask.field_3247) !== 0) {
            let var113 = arg0.method_688();
            if (var113 === 65535) {
                var113 = -1;
            }
            const var114 = arg0.method_708();
            let var115 = var114 >> 16;
            var115 <<= MapConstants.field_1419;
            const var116 = var114 & 65535;
            const var117 = arg0.g1();
            const var118 = ((var117 & 7) * Math.PI) / 4;
            let var119 = (var117 >> 3) & 15;
            if (var119 === 15) {
                var119 = -1;
            }
            const var120 = ((var117 >> 7) & 1) === 1;
            (
                this.field_3189 as typeof this.field_3189 & {
                    field_2490: {
                        method_3085: (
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
            ).field_2490.method_3085(var113, var115, var116, var118, var119, var120, this, 2, var10);
            var8 ^= UpdateMask.field_3247;
        }
        if ((var8 & UpdateMask.field_3246) !== 0) {
            const var121 = arg0.method_682();
            const var122 = arg0.method_680();
            const var123 = arg0.method_682();
            const var124 = arg0.method_679();
            const var125 = arg0.method_687();
            const var126 = arg0.method_686();
            var8 ^= UpdateMask.field_3246;
        }
        if ((var8 & UpdateMask.field_3248) !== 0) {
            let var127 = arg0.method_686();
            if (var127 === 65535) {
                var127 = -1;
            }
            const var128 = arg0.method_708();
            let var129 = var128 >> 16;
            var129 <<= MapConstants.field_1419;
            const var130 = var128 & 65535;
            const var131 = arg0.method_678();
            const var132 = ((var131 & 7) * Math.PI) / 4;
            let var133 = (var131 >> 3) & 15;
            if (var133 === 15) {
                var133 = -1;
            }
            const var134 = ((var131 >> 7) & 1) === 1;
            (
                this.field_3189 as typeof this.field_3189 & {
                    field_2490: {
                        method_3085: (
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
            ).field_2490.method_3085(var127, var129, var130, var132, var133, var134, this, 3, var10);
            var8 ^= UpdateMask.field_3248;
        }
        if ((var8 & UpdateMask.field_3227) !== 0) {
            this.method_3414(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_3227;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3506 = var8;
            return arg1;
        }
    }

    // 855 obf: bootstrap.blk._okx
    method_1700(): boolean {
        if (this.field_3515 !== null && this.field_3515.method_3392() === true) {
            const var1 = (this.field_3515.method_3393 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_3515.method_3393)(
                (this.field_3189 as typeof this.field_3189 & { gameState: unknown }).gameState,
                (this.field_3189 as typeof this.field_3189 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.blk._jl
    method_1846(): void;
    method_1846(this: NPCEntity): void {
        let var1 = this.field_3515;
        if (var1 !== null && var1.method_3392() === true) {
            var1 = (var1.method_3393 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_3393)(
                (this.field_3189 as typeof this.field_3189 & { gameState: unknown }).gameState,
                (this.field_3189 as typeof this.field_3189 & { gameState: unknown }).gameState
            ) as {
                method_3383: () => number;
                method_3392: () => unknown;
                method_3393: () => unknown;
                method_3385: () => unknown;
                method_3386: () => unknown;
                method_3387: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_352.field_330, this.method_3011());
            if (var2 !== null) {
                const var3 = this.method_3004().method_1760();
                if (var3 !== null) {
                    const var4 = var3.method_1706();
                    let var5 = (var1 as typeof var1 & { method_3390: () => number }).method_3390();
                    if (var4 === -1 || var3.method_1709()) {
                        var5 = (var1 as typeof var1 & { method_3388: () => number }).method_3388();
                    } else if (var4 === (var2 as typeof var2 & { method_2971: () => unknown }).method_2971() || var4 === (var2 as typeof var2 & { method_2972: () => unknown }).method_2972() || var4 === (var2 as typeof var2 & { method_2973: () => unknown }).method_2973() || var4 === (var2 as typeof var2 & { method_2974: () => unknown }).method_2974()) {
                        var5 = (var1 as typeof var1 & { method_3391: () => number }).method_3391();
                    } else if (var4 === (var2 as typeof var2 & { method_2975: () => unknown }).method_2975() || var4 === (var2 as typeof var2 & { method_2976: () => unknown }).method_2976() || var4 === (var2 as typeof var2 & { method_2977: () => unknown }).method_2977() || var4 === (var2 as typeof var2 & { method_2978: () => unknown }).method_2978()) {
                        var5 = (var1 as typeof var1 & { method_3389: () => number }).method_3389();
                    }

                    if (this.field_2097 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1684 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1941: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1471: () => number } | undefined) &
                                typeof SoundSystem.method_1684
                        )(
                            SoundType.field_1676,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_1883: () => number }).method_1883(),
                            SubBussType.field_1715,
                            this,
                            SoundShape.field_1696,
                            {
                                field_1941: (var1 as typeof var1 & { method_1885: () => number }).method_1885(),
                                maxDistance: (var1 as typeof var1 & { method_1884: () => number }).method_1884()
                            },
                            (this.method_1336() as { method_1335: () => number[] }).method_1335(),
                            this.method_1151()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1850 as ((arg0: unknown) => void) & typeof this.method_1850)(var6);
                        }
                    }
                }
            }
        }
        this.method_1848();
    }

    // 855 obf: bootstrap.blk._oky
    method_3007(): number;
    method_3007(this: NPCEntity): number {
        if (this.field_3515 === null || this.field_3289 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_2492: number }).field_2492;
        }
        const var1 = this.field_3189.method_1149();
        let var2 = 0;
        if ((this.field_3189 as typeof this.field_3189 & { field_2488: { method_3419: (arg0: NPCEntity) => unknown } }).field_2488.method_3419(this)) {
            var2 += 2048;
        }
        if (!this.method_3008()) {
            var2++;
        }
        if (this.method_3003().method_2942()) {
            var2 += 2;
        }
        if (this.method_1318() < 5) {
            var2 += (5 - this.method_1318()) << 2;
        }
        const var3 = (this.field_3189.field_2774 as { method_2397: (arg0: unknown) => void } & { method_2402: () => number }).method_2402();
        if (var3 === DrawOrder.field_2471) {
            if (this.field_3515.method_3385()) {
                var2 += 64;
            } else {
                var2 += 128;
            }
        } else if (var3 === DrawOrder.field_2472) {
            if (this.field_3515.method_3385()) {
                var2 += 32;
            } else {
                var2 += 64;
            }
        }

        if (this.field_3515.method_3386()) {
            var2 += 1024;
        } else if (!this.field_3515.method_3387()) {
            var2 += 256;
        }

        if (var1 !== undefined && (var1 as typeof var1 & { method_3088: () => number }).method_3088() === this.method_1293()) {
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
