import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import type { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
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
import { class_116 } from '../../../unidentified/class_116';
import { class_136 } from '../../../unidentified/class_136';
import { class_23 } from '../../../unidentified/class_23';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fsx = getOverlayHeight

// 780 obf: bootstrap.bsn.a
const field_5815 = false;
// 780 obf: bootstrap.bsn.b
const field_5816 = new Int32Array(MoveSpeed.field_1507);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1687'
    | 'method_3012'
    | 'method_1429'
    | 'method_2064'
    | 'method_2038'
    | 'method_2065'
    | 'method_2040'
    | 'method_1348'
    | 'method_2990'
    | 'method_1430'
    | 'method_3010'
> = PathingEntity;
// 780 obf: bootstrap.bsn
export class NPCEntity extends NPCEntityBase {
    // 780 obf: bootstrap.bsn._nmr
    field_3410: number;
    // 780 obf: bootstrap.bsn._nmt
    field_3411: number;
    // 780 obf: bootstrap.bsn._nmu
    field_3412: {
        method_2178: () => number;
        method_2188: () => unknown;
        method_2189: () => unknown;
        method_2181: () => unknown;
        method_2182: () => unknown;
        method_2183: () => unknown;
    } | null;
    // 780 obf: bootstrap.bsn._hqn
    field_2333:
        | {
              method_2125: () => number;
              method_1429: () => number;
              method_1933: () => Float32Array;
              method_2177: () => number;
              method_2178: () => number;
              method_2179: () => number;
              method_2180: () => number;
              getName: () => unknown;
              method_2172: () => number;
              method_2174: () => number;
              method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2038: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_2065: (arg0: unknown, arg1: null | undefined) => unknown;
              method_2040: (arg0: null | undefined) => unknown;
              method_1932: () => unknown;
              method_2173: () => { length: number };
              method_1491: () => unknown;
              method_1492: () => unknown;
              method_1843: () => { length: number };
          }
        | null
        | undefined;
    // 780 obf: bootstrap.bsn._nmv
    field_3413: unknown[];
    // 780 obf: bootstrap.bsn._nmx
    field_3414: unknown[];
    // 780 obf: bootstrap.bsn._nmy
    field_2793: number;
    // 780 obf: bootstrap.bsn._nmz
    field_3415: number;
    // 780 obf: bootstrap.bsn._nna
    field_3416: (null | undefined)[];
    // 780 obf: bootstrap.bsn._nob
    field_3417!: EntityIcon;
    // 780 obf: bootstrap.bsn._nnc
    field_3418: unknown;
    // 780 obf: bootstrap.bsn._nnd
    field_3419: { method_582: () => void } | null;
    // 780 obf: bootstrap.bsn._nne
    field_3420: unknown;
    // 780 obf: bootstrap.bsn._nnf
    field_3421: { method_582: () => void } | null;
    // 780 obf: bootstrap.bsn._nnh
    field_3422: unknown;
    // 780 obf: bootstrap.bsn._nni
    field_3423: null | undefined;

    // 780 obf: bootstrap.bsn.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._fpm
        field_855: number;
        // 780 mapped synthetic member
        node: GraphNode;
        // 780 mapped synthetic member
        parent: unknown;
        // 780 obf: bootstrap._csx
        world: unknown;
        // 780 mapped synthetic member
        level: number;
        // 780 obf: bootstrap._hd
        field_1457: unknown;
        // 780 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_855 = EntityType.field_1439;
        super(arg0);
        this.field_3410 = -1;
        this.field_3411 = -1;
        this.field_3412 = null;
        this.field_2333 = null;
        this.field_3413 = new Array<unknown>(NPCConstants.field_3284);
        this.field_3414 = new Array<unknown>(NPCConstants.field_3284);
        this.field_2793 = 0;
        this.field_3415 = -1;
        this.field_3416 = [undefined];
        this.field_3417;
        this.field_3418 = null;
        this.field_3419 = null;
        this.field_3420 = null;
        this.field_3421 = null;
        this.field_3422 = undefined;
        this.field_3423 = undefined;
    }

    // 780 obf: bootstrap.bsn._nnj
    method_2685(): number {
        return this.field_3410;
    }

    // 780 obf: bootstrap.bsn._nnk
    method_3061(): unknown {
        return this.field_3412;
    }

    // 780 obf: bootstrap.bsn._nnl
    method_3062(): unknown {
        return this.field_2333;
    }

    // 780 obf: bootstrap.bsn._hdh
    method_1687(): number {
        return this.method_1524() + 1;
    }

    // 780 obf: bootstrap.bsn._nnm
    method_3063(arg0: number, arg1: number, arg2: number): void {
        this.field_3413[arg0] = arg1;
        this.field_3414[arg0] = arg2;
    }

    // 780 obf: bootstrap.bsn._nno
    method_3064(arg0: number): unknown {
        return this.field_3413[arg0];
    }

    // 780 obf: bootstrap.bsn._nnq
    method_3065(arg0: number): unknown {
        return this.field_3414[arg0];
    }

    // 780 obf: bootstrap.bsn._nnr
    method_2172(): number {
        return this.field_2793;
    }

    // 780 obf: bootstrap.bsn._nnt
    method_2985(): unknown {
        return VarDomainType.field_1439;
    }

    // 780 obf: bootstrap.bsn._nnv
    method_3012(): (null | undefined)[] {
        if (this.field_3415 !== -1) {
            const var1 = HardCodedSprites.method_2586(
                HardCodedSprites.field_3032.field_3041 as {
                    field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                    field_327: unknown;
                }
            );
            if (var1 === null) {
                this.field_3416[0] = null;
            } else {
                (this.field_3416[0] as { field_465: unknown; width: unknown; height: unknown } | null | undefined) = var1[this.field_3415];
            }
        }
        return this.field_3416;
    }

    // 780 obf: bootstrap.bsn._nnx
    method_3066(arg0: number): void {
        if (arg0 === -1) {
            this.field_3416[0] = undefined;
        }
        this.field_3415 = arg0;
    }

    // 780 obf: bootstrap.bsn._nnz
    method_3067(): EntityIcon | undefined {
        if (this.field_3417 !== undefined) {
            return this.field_3417;
        }
        if (this.field_2333 === undefined || this.field_2333 === null) {
            return undefined;
        }
        let var1 = this.field_2333;
        if (this.field_2333.method_2125() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_2178: () => number;
                      method_2188: () => unknown;
                      method_2189: () => unknown;
                      method_2181: () => unknown;
                      method_2182: () => unknown;
                      method_2183: () => unknown;
                  }
                | null) = this.field_3412;
        }
        if (var1.method_2125() === -1) {
            return undefined;
        }
        this.field_3417 = new EntityIcon({
            graphic: var1.method_2125(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_3417;
    }

    // 780 obf: bootstrap.bsn._fsx
    method_1429(): number {
        let var1 = -1;
        if (this.field_2333 !== null && this.field_2333 !== undefined) {
            var1 = this.field_2333.method_1429();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_3038();
        }
    }

    // 780 obf: bootstrap.bsn._nod
    method_3068(arg0: unknown): void {
        this.field_3422 = arg0;
    }

    // 780 obf: bootstrap.bsn._nof
    method_3069(): unknown {
        return this.field_3422;
    }

    // 780 obf: bootstrap.bsn._noh
    method_3070(arg0: unknown): void {
        this.field_3423 = arg0 as null | undefined;
    }

    // 780 obf: bootstrap.bsn._noi
    method_3071(): null | undefined {
        return this.field_3423;
    }

    // 780 obf: bootstrap.bsn._nok
    method_3072(
        arg0?: {
            // 780 obf: bootstrap._juh
            method_574: () => void;

            // 780 obf: bootstrap._frd
            method_1058: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_574();
            let var1: AABB | Float32Array = this.field_2333!.method_1933();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1406(var1);
            } else {
                var1 = arg0.method_1058();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_2333 !== undefined) {
                        const var2 = this.field_2333!.method_2177();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1406(var1);
                }
            }
        }
        if (this.field_3419 !== null && this.field_3419 !== undefined) {
            this.field_3419.method_582();
        }
        (this.field_3419 as
            | { method_582: () => void }
            | {
                  // 780 obf: bootstrap._juh
                  method_574: () => void;

                  // 780 obf: bootstrap._frd
                  method_1058: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 780 obf: bootstrap.bsn._nom
    method_3073(
        arg0?: {
            // 780 obf: bootstrap._juh
            method_574: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_574();
        }
        if (this.field_3421 !== null && this.field_3421 !== undefined) {
            this.field_3421.method_582();
        }
        (this.field_3421 as
            | { method_582: () => void }
            | {
                  // 780 obf: bootstrap._juh
                  method_574: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 780 obf: bootstrap.bsn._lpj
    method_2951(): void {
        this.method_3018();
        this.field_3418 = null;
        this.method_3072(null);
        this.field_3420 = null;
        this.method_3073(null);
        this.method_3066(-1);
    }

    // 780 obf: bootstrap.bsn._noo
    method_3074(arg0: number): void {
        if (this.field_3410 !== arg0 && (this.field_1457 as typeof this.field_1457 & { field_3047: { isOpen: () => unknown } }).field_3047.isOpen() && (this.field_1457 as typeof this.field_1457 & { field_3047: { method_3079: (arg0: number) => unknown } }).field_3047.method_3079(this.method_1524())) {
            (this.field_1457 as typeof this.field_1457 & { field_3047: { method_3080: () => void } }).field_3047.method_3080();
        }
        if (this.field_3410 !== arg0) {
            this.field_2333 = this.field_3412 = null;
        }
        this.field_3410 = arg0;
        const var1 = (this.method_2179() * MapConstants.field_937) / 2;
        const var2 = (this.method_2179() * MapConstants.field_937) / 2;
        this.method_1406(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_950, var2])));
        this.method_2951();
    }

    // 780 obf: bootstrap.bsn._noq
    method_3075(): void {
        let var1 = this.field_2333!.method_2178();
        if (var1 === -1 && this.field_3412 !== null) {
            var1 = this.field_3412.method_2178();
        }
        this.method_3013(var1);
        this.method_3024(this.field_2333!.method_2179());
        this.method_1832(this.field_2333!.method_2180() * class_116.field_1417);
        this.method_2991(this.field_2333!.getName());
        this.field_2793 = this.field_2333!.method_2172();
        this.method_3066(this.field_2333!.method_2174());
        let var2: AABB | Float32Array = this.field_2333!.method_1933();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1406(var2);
        } else {
            const var3 = this.field_2333!.method_2177();
            if (var3 > 0) {
                (this.method_1058() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 780 obf: bootstrap.bsn._nor
    method_3076(): undefined {
        if (this.field_3412 === null && this.field_3410 !== -1) {
            this.field_3412 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_336.field_327, this.field_3410) as {
                method_2178: () => number;
                method_2188: () => unknown;
                method_2189: () => unknown;
                method_2181: () => unknown;
                method_2182: () => unknown;
                method_2183: () => unknown;
            } | null;
            if (this.field_3412 === null) {
                return;
            }
            if (this.field_3412.method_2188()) {
                this.field_2333 = this.field_3412.method_2189() as {
                    method_2125: () => number;
                    method_1429: () => number;
                    method_1933: () => Float32Array;
                    method_2177: () => number;
                    method_2178: () => number;
                    method_2179: () => number;
                    method_2180: () => number;
                    getName: () => unknown;
                    method_2172: () => number;
                    method_2174: () => number;
                    method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2038: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_2065: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_2040: (arg0: null | undefined) => unknown;
                    method_1932: () => unknown;
                    method_2173: () => { length: number };
                    method_1491: () => unknown;
                    method_1492: () => unknown;
                    method_1843: () => { length: number };
                } | null;
                if (this.field_2333 === undefined) {
                    return;
                }
                if (this.field_2333 === null) {
                    this.field_3412 = null;
                    return;
                }
            } else {
                (this.field_2333 as
                    | typeof this.field_2333
                    | {
                          method_2178: () => number;
                          method_2188: () => unknown;
                          method_2189: () => unknown;
                          method_2181: () => unknown;
                          method_2182: () => unknown;
                          method_2183: () => unknown;
                      }) = this.field_3412;
            }
            this.method_3075();
        }
    }

    // 780 obf: bootstrap.bsn._nos
    method_2064(): { method_582: () => void } | null | undefined {
        if (this.field_3419 !== null) {
            return this.field_3419;
        }
        this.method_3076();
        if (this.field_2333 === null) {
            return null;
        }
        if (this.field_2333 === undefined) {
            return undefined;
        }
        this.method_3072(
            (
                this.field_2333.method_2064 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 780 obf: bootstrap._juh
                          method_574: () => void;

                          // 780 obf: bootstrap._frd
                          method_1058: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_2333.method_2064
            )(this.field_1457.field_266, this.field_1457.field_1458, this._not(), this.field_3422)
        );
        return this.field_3419;
    }

    // 780 obf: bootstrap.bsn._jxo
    method_2038(): unknown {
        if (this.field_3418 !== null) {
            return this.field_3418;
        }
        this.method_3076();
        if (this.field_2333 === null) {
            return null;
        }
        if (this.field_2333 === undefined) {
            return undefined;
        }
        this.field_3418 = (
            this.field_2333.method_2038 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_2333.method_2038
        )(this.field_1457.field_266, this.field_1457.field_1458, this._not(), this.field_3422);
        return this.field_3418;
    }

    // 780 obf: bootstrap.bsn._not
    _not(): number {
        return AssetPriority.field_513;
        const var1 = this.method_3006().method_2975();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_2964() > this.field_1457.field_1459.method_1480()) {
                return AssetPriority.field_513;
            }
        }
        return AssetPriority.field_523;
    }

    // 780 obf: bootstrap.bsn._nou
    method_2065(): { method_582: () => void } | null | undefined {
        if (this.field_3421 !== null) {
            return this.field_3421;
        }
        this.method_3076();
        if (this.field_2333 === null) {
            return null;
        }
        if (this.field_2333 === undefined) {
            return undefined;
        }
        this.method_3073(
            this.field_2333.method_2065(this.field_1457.field_266, this.field_3423) as
                | {
                      // 780 obf: bootstrap._juh
                      method_574: () => void;
                  }
                | null
                | undefined
        );
        return this.field_3421;
    }

    // 780 obf: bootstrap.bsn._jxr
    method_2040(): unknown {
        if (this.field_3420 !== null) {
            return this.field_3420;
        }
        this.method_3076();
        if (this.field_2333 === null) {
            return null;
        }
        if (this.field_2333 === undefined) {
            return undefined;
        }
        this.field_3420 = this.field_2333.method_2040(this.field_3423);
        return this.field_3420;
    }

    // 780 obf: bootstrap.bsn._nov
    method_3077(arg0: string, arg1: number, arg2: number): void {
        this.method_3009(
            new EntityChatLine({
                text: arg0,
                field_3223: arg1,
                field_3303: arg2,
                field_3304:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1457.field_1459.getGraphicsDefaults() as { method_3046: () => unknown } & {
                                method_3081: () => number;
                            }
                        ).method_3081(),
                field_1457: this.field_1457
            })
        );
    }

    // 780 obf: bootstrap.bsn._il
    method_1348(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1348(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1415(arg0)) {
            if (this.field_3412 === null) {
                this.method_1417(false);
                return;
            }
            const var1 = this.field_3412.method_2189();
            if (var1 === undefined) {
                this.method_607();
                this.field_2333 = var1;
                this.field_3411 = -1;
            } else if (var1 !== null && (this.method_2064() === null || this.field_3411 !== (var1 as typeof var1 & { method_181: () => number }).method_181())) {
                if (this.field_3412.method_2188()) {
                    this.method_607();
                }
                this.field_2333 = var1 as
                    | {
                          method_2125: () => number;
                          method_1429: () => number;
                          method_1933: () => Float32Array;
                          method_2177: () => number;
                          method_2178: () => number;
                          method_2179: () => number;
                          method_2180: () => number;
                          getName: () => unknown;
                          method_2172: () => number;
                          method_2174: () => number;
                          method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2038: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_2065: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_2040: (arg0: null | undefined) => unknown;
                          method_1932: () => unknown;
                          method_2173: () => { length: number };
                          method_1491: () => unknown;
                          method_1492: () => unknown;
                          method_1843: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_3411 = (var1 as typeof var1 & { method_181: () => number }).method_181();
                this.method_3075();
            }

            if (this.field_2333 === null || this.field_2333 === undefined) {
                this.method_1417(false);
                return;
            }
            this.method_3023(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_889();
            const var3 = var2!.method_178(EffectId.field_385);
            if (var3 && !this.field_2333.method_1932()) {
                this.method_1419(false);
                return;
            }
            if (!this.method_1416()) {
                return;
            }
        } else if (!this.method_1416()) {
            return;
        }

        this.method_3023(null, arg1, arg2, arg3, arg4);
        if (!this.method_1418()) {
            return;
        }
        if (ReflectionManager.method_949()) {
            if (!this.field_3347) {
                this.field_3347 = (this.method_1398() as { method_3082: (arg0: NPCEntity) => boolean }).method_3082(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
    }

    // 780 obf: bootstrap.bsn._noy
    method_3078(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3384) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3392) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_3400) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 780 obf: bootstrap.bsn._npa
    method_2990(
        arg0: Packet,
        arg1?: {
            // 780 obf: bootstrap._npb
            field_3403: number;
            // 780 obf: bootstrap._hq
            field_1428: AnimationDependencies;
            // 780 obf: bootstrap._npe
            field_3404: string;
            // 780 obf: bootstrap._npg
            field_3405: Packet;
            // 780 obf: bootstrap._nph
            field_3406: Packet;
            // 780 obf: bootstrap._npi
            field_3407: number;
            // 780 obf: bootstrap._npk
            field_3408: Packet;
            // 780 obf: bootstrap._npm
            field_3409: Packet;
        }
    ): unknown;
    method_2990(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 780 obf: bootstrap._npb
            field_3403: number;
            // 780 obf: bootstrap._hq
            field_1428: AnimationDependencies;
            // 780 obf: bootstrap._npe
            field_3404: string;
            // 780 obf: bootstrap._npg
            field_3405: Packet;
            // 780 obf: bootstrap._nph
            field_3406: Packet;
            // 780 obf: bootstrap._npi
            field_3407: number;
            // 780 obf: bootstrap._npk
            field_3408: Packet;
            // 780 obf: bootstrap._npm
            field_3409: Packet;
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
                      // 780 obf: bootstrap._npb
                      field_3403: number;
                      // 780 obf: bootstrap._hq
                      field_1428: AnimationDependencies;
                      // 780 obf: bootstrap._npe
                      field_3404: string;
                      // 780 obf: bootstrap._npg
                      field_3405: Packet;
                      // 780 obf: bootstrap._nph
                      field_3406: Packet;
                      // 780 obf: bootstrap._npi
                      field_3407: number;
                      // 780 obf: bootstrap._npk
                      field_3408: Packet;
                      // 780 obf: bootstrap._npm
                      field_3409: Packet;
                  }
                | undefined;
            arg1!.field_3403 = this.method_3078(arg0);
            arg1!.field_1428 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3403;
        let var9 = true;
        const var10 = arg1!.field_1428;
        if ((var8 & UpdateMask.field_3394) !== 0) {
            if (arg1!.field_3404 === undefined) {
                var1 = arg0.getPos();
                var7 = arg0.method_315();
            } else {
                var7 = arg1!.field_3404;
            }
            if (this.field_2333 === null || this.method_2064() === null) {
                if (arg1!.field_3404 === undefined) {
                    arg1!.field_3404 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_2991(this.field_2333!.getName());
                } else {
                    this.method_2991(var7);
                }
                var8 ^= UpdateMask.field_3394;
            }
        }
        if ((var8 & UpdateMask.field_3382) !== 0) {
            this.method_3074(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_3382;
        }
        if ((var8 & UpdateMask.field_3379) !== 0) {
            const var11 = arg0.method_340();
            if (var11 === 65535) {
                this.method_1834(undefined);
            } else if (var11 < 32768) {
                this.method_1835(var11);
            } else {
                this.method_1834(var11 - 32768);
            }

            var8 ^= UpdateMask.field_3379;
        }
        if ((var8 & UpdateMask.field_3396) !== 0) {
            let var12: boolean = true;

            if (arg1!.field_3405 === undefined) {
                var2 = arg0.method_321();
                var1 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3405;
            }
            const var13: Record<string, unknown> = {};
            const var14: {
                // 780 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_318;
            const var15 = var3.g1.call(var3);
            for (let var16 = 0; var16 < var15; var16++) {
                const var4: {
                    // 780 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.g1())!;
                var5 = var3.method_69.call(var3);
                const var17: {
                    // 780 obf: bootstrap._irf
                    method_2192: () => { field_2543: unknown };
                } = (
                    this.field_1457.field_1427 as { method_1446: (arg0: number, arg1: number) => unknown } & {
                        method_1975: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 780 obf: bootstrap._irf
                            method_2192: () => { field_2543: unknown };
                        };
                    }
                ).method_1975(VarDomainType.field_1439, var5);
                if (var17 === null) {
                    if (arg1!.field_3405 === undefined) {
                        arg1!.field_3405 = new Packet(var2);
                        var3.setPos(var1 as number);
                        var14.call(var3, arg1!.field_3405.getData(), 0, var2);
                    }
                    arg1!.field_3405.setPos(0);
                    var12 = false;
                    var9 = false;
                    break;
                }
                if (var17 === undefined || var17.method_2192().field_2543 !== var4) {
                    throw new Error('1254 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var13[var5] = var6;
            }
            if (var12) {
                const var18 = this.method_2996() as {
                    // 780 obf: bootstrap._mbo
                    method_2934: (arg0: number, arg1: undefined) => void;

                    // 780 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var13) {
                    (
                        var18.method_2934 as ((arg0: string, arg1: undefined) => void) & typeof var18.method_2934 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var18.method_2934)
                    )(var5, var13[var5]);
                }
                var8 ^= UpdateMask.field_3396;
            }
        }
        if ((var8 & UpdateMask.field_3381) !== 0) {
            const var19 = arg0.method_331();
            for (let var20 = 0; var20 < var19; var20++) {
                let var21: number = -1;
                let var22 = -1;
                let var23 = -1;
                let var24 = arg0.method_306();
                if (var24 == 32767) {
                    var24 = arg0.method_306();
                    var22 = arg0.method_306();
                    var21 = arg0.method_306();
                    var23 = arg0.method_306();
                } else if (var24 != 32766) {
                    var22 = arg0.method_306();
                } else {
                    var24 = -1;
                    var22 = arg0.method_333();
                }

                const var25 = arg0.method_306();
                this.method_3006().method_2979(var24, var22, var21, var23, this.field_1457.field_1459.method_1480(), var25);
            }
            const var26 = arg0.method_332();
            for (let var27 = 0; var27 < var26; var27++) {
                const var28 = arg0.method_306();
                const var29 = arg0.method_306();
                if (var29 != 32767) {
                    const var30 = arg0.method_306();
                    const var31 = arg0.method_333();
                    const var32 = var29 > 0 ? arg0.method_331() : var31;
                    this.method_3006().method_2984({
                        id: var28,
                        field_3305: var30 + this.field_1457.field_1459.method_1480(),
                        field_3306: var31,
                        field_3307: var32,
                        duration: var29
                    });
                } else {
                    this.method_3006().method_2983(var28);
                }
            }
            var8 ^= UpdateMask.field_3381;
        }
        if ((var8 & UpdateMask.field_3397) !== 0) {
            let var33: boolean = true;

            if (arg1!.field_3406 === undefined) {
                var2 = arg0.method_321();
                var1 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3406;
            }
            const var34: Record<string, unknown> = {};
            const var35: {
                // 780 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_318;
            const var36 = var3.g1.call(var3);
            for (let var37 = 0; var37 < var36; var37++) {
                const var4: {
                    // 780 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_333())!;
                var5 = var3.method_69.call(var3);
                const var38: {
                    // 780 obf: bootstrap._irf
                    method_2192: () => { field_2543: unknown };
                } = (
                    this.field_1457.field_1427 as { method_1446: (arg0: number, arg1: number) => unknown } & {
                        method_1975: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 780 obf: bootstrap._irf
                            method_2192: () => { field_2543: unknown };
                        };
                    }
                ).method_1975(VarDomainType.field_1439, var5);
                if (var38 === null) {
                    if (arg1!.field_3406 === undefined) {
                        arg1!.field_3406 = new Packet(var2);
                        var3.setPos(var1 as number);
                        var35.call(var3, arg1!.field_3406.getData(), 0, var2);
                    }
                    arg1!.field_3406.setPos(0);
                    var33 = false;
                    var9 = false;
                    break;
                }
                if (var38 === undefined || var38.method_2192().field_2543 !== var4) {
                    throw new Error('1255 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var34[var5] = var6;
            }
            if (var33) {
                const var39 = this.method_2996() as {
                    // 780 obf: bootstrap._mbo
                    method_2934: (arg0: number, arg1: undefined) => void;

                    // 780 obf: bootstrap.clear
                    clear: () => void;
                };
                var39.clear();
                for (var5 in var34) {
                    (
                        var39.method_2934 as ((arg0: string, arg1: undefined) => void) & typeof var39.method_2934 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var39.method_2934)
                    )(var5, var34[var5]);
                }
                var8 ^= UpdateMask.field_3397;
            }
        }
        if ((var8 & UpdateMask.field_3391) !== 0) {
            arg0.g1();
            arg0.method_69();
            arg0.method_69();
            arg0.method_340();
            var8 ^= UpdateMask.field_3391;
        }
        if ((var8 & UpdateMask.field_3378) !== 0) {
            for (let var40 = 0; var40 < MoveSpeed.field_1507; var40++) {
                field_5816[var40] = arg0.gSmart2or4null();
            }
            const var41 = arg0.method_332();
            (this.method_3040 as ((arg0: typeof field_5816, arg1: typeof var41, arg2: typeof var10) => void) & typeof this.method_3040)(
                field_5816,
                var41,
                var10
            );
            var8 ^= UpdateMask.field_3378;
        }
        if ((var8 & UpdateMask.field_3377) !== 0) {
            const var42 = arg0.method_69();
            const var43 = arg0.method_340();
            this.method_1836((var42 - 1) >> 1, (var43 - 1) >> 1);
            var8 ^= UpdateMask.field_3377;
        }
        if ((var8 & UpdateMask.field_3395) !== 0) {
            let var44: number;
            if (arg1!.field_3407 === undefined) {
                var44 = arg0.method_342();
            } else {
                var44 = arg1!.field_3407;
            }
            if (var44 === 65535) {
                if (this.field_2333 === null) {
                    if (arg1!.field_3407 === undefined) {
                        arg1!.field_3407 = var44;
                    }
                    var9 = false;
                } else {
                    this.field_2793 = this.field_2333!.method_2172();
                    var8 ^= UpdateMask.field_3395;
                }
            } else {
                this.field_2793 = var44;
                var8 ^= UpdateMask.field_3395;
            }
        }
        if ((var8 & UpdateMask.field_3393) !== 0) {
            if (arg1!.field_3408 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3408;
            }
            var1 = var3.getPos();
            const var45 = var3.method_333();
            if ((var45 & 1) === 1) {
                this.method_3070(null);
                var8 ^= UpdateMask.field_3393;
            } else {
                var2 = var3.method_321();
                if (this.field_2333 === null) {
                    if (arg1!.field_3408 === undefined) {
                        arg1!.field_3408 = new Packet(var2 + 3);
                        const var46: {
                            // 780 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_318;
                        var3.setPos(var1);
                        var46.call(var3, arg1!.field_3408.getData(), 0, var2 + 3);
                    }
                    arg1!.field_3408.setPos(0);
                    var9 = false;
                } else {
                    let var47: number[] | undefined = undefined;
                    if ((var45 & 2) === 2) {
                        const var48 = this.field_2333!.method_2173().length;
                        var47 = new Array<number>(var48);
                        for (let var49 = 0; var49 < var48; var49++) {
                            var47[var49] = var3.gSmart2or4null();
                        }
                    }
                    let var50: unknown[] | undefined = undefined;
                    if ((var45 & 4) === 4) {
                        let var51 = 0;
                        const var52 = this.field_2333!.method_1491() as {
                            // 780 obf: bootstrap.length
                            length: number;
                        };
                        if (var52 != null) {
                            var51 = var52.length;
                        }
                        var50 = new Array<unknown>(var51);
                        for (let var53 = 0; var53 < var51; var53++) {
                            var50[var53] = var3.method_340();
                        }
                    }
                    let var54: unknown[] | undefined = undefined;
                    if ((var45 & 8) === 8) {
                        let var55 = 0;
                        const var56 = this.field_2333!.method_1492() as {
                            // 780 obf: bootstrap.length
                            length: number;
                        };
                        if (var56 != null) {
                            var55 = var56.length;
                        }
                        var54 = new Array<unknown>(var55);
                        for (let var57 = 0; var57 < var55; var57++) {
                            var54[var57] = var3.method_69();
                        }
                    }
                    const var58 = class_23.method_3059();
                    this.method_3070(
                        (
                            class_23 as ((arg0: {
                                field_2578: number;
                                field_3350: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_1489: () => unknown;
                                method_3060: (arg0: unknown) => void;
                                method_1490: () => undefined;
                                method_1840: () => undefined;
                                method_1841: () => undefined;
                                method_1842: () => undefined;
                                method_1491: () => undefined;
                                method_1492: () => undefined;
                            }) &
                                typeof class_23
                        )({
                            field_2578: var58,
                            field_3350: var47,
                            recol_d: var50,
                            retextureTo: var54
                        })
                    );
                    var8 ^= UpdateMask.field_3393;
                    this.method_2951();
                }
            }
        }
        if ((var8 & UpdateMask.field_3398) !== 0) {
            const var59 = arg0.method_283()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var60 = 0; var60 < var59; var60++) {
                const var61 = arg0.method_333();
                const var62 = arg0.method_361();
                const var63 = arg0.method_350();
                this.method_3063(var61, var62, var63);
            }
            var8 ^= UpdateMask.field_3398;
        }
        if ((var8 & UpdateMask.field_3402) !== 0) {
            let var64 = arg0.method_69();
            if (var64 === 65535) {
                var64 = -1;
            }
            const var65 = arg0.method_363();
            let var66 = var65 >> 16;
            var66 <<= MapConstants.field_938;
            const var67 = var65 & 65535;
            const var68 = arg0.method_332();
            const var69 = var68 & 7;
            let var70 = (var68 >> 3) & 15;
            if (var70 === 15) {
                var70 = -1;
            }
            const var71 = ((var68 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var64, var66, var67, var69, var70, var71, this, 3, var10);
            var8 ^= UpdateMask.field_3402;
        }
        if ((var8 & UpdateMask.field_3388) !== 0) {
            const var72 = arg0.method_341();
            if (var72 === 65535) {
                this.method_3013(-1);
            } else {
                this.method_3013(var72);
            }
            var8 ^= UpdateMask.field_3388;
            this.method_2951();
        }
        if ((var8 & UpdateMask.field_3385) !== 0) {
            arg0.method_331();
            arg0.method_332();
            arg0.method_341();
            var8 ^= UpdateMask.field_3385;
        }
        if ((var8 & UpdateMask.field_3387) !== 0) {
            let var73 = arg0.method_342();
            if (var73 === 65535) {
                var73 = -1;
            }
            const var74 = arg0.method_362();
            let var75 = var74 >> 16;
            var75 <<= MapConstants.field_938;
            const var76 = var74 & 65535;
            const var77 = arg0.method_333();
            const var78 = var77 & 7;
            let var79 = (var77 >> 3) & 15;
            if (var79 === 15) {
                var79 = -1;
            }
            const var80 = ((var77 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var73, var75, var76, var78, var79, var80, this, 1, var10);
            var8 ^= UpdateMask.field_3387;
        }
        if ((var8 & UpdateMask.field_3401) !== 0) {
            let var81 = arg0.method_341();
            if (var81 === 65535) {
                var81 = -1;
            }
            const var82 = arg0.method_361();
            let var83 = var82 >> 16;
            var83 <<= MapConstants.field_938;
            const var84 = var82 & 65535;
            const var85 = arg0.method_333();
            const var86 = var85 & 7;
            let var87 = (var85 >> 3) & 15;
            if (var87 === 15) {
                var87 = -1;
            }
            const var88 = ((var85 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var81, var83, var84, var86, var87, var88, this, 2, var10);
            var8 ^= UpdateMask.field_3401;
        }
        if ((var8 & UpdateMask.field_3389) !== 0) {
            this.method_3005(
                arg0.method_70(),
                arg0.method_70(),
                arg0.method_336(),
                arg0.method_335(),
                arg0.method_340(),
                arg0.method_340(),
                AngleConversion.method_1821(arg0.method_342())
            );
            var8 ^= UpdateMask.field_3389;
        }
        if ((var8 & UpdateMask.field_3380) !== 0) {
            const var89 = arg0.method_315();
            this.method_3077(var89, 0, 0);
            var8 ^= UpdateMask.field_3380;
        }
        if ((var8 & UpdateMask.field_3390) !== 0) {
            if (arg1!.field_3409 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_3409;
            }
            var1 = var3.getPos();
            const var90 = var3.method_332();
            if ((var90 & 1) === 1) {
                this.method_3068(undefined);
                var8 ^= UpdateMask.field_3390;
            } else {
                var2 = var3.method_321();
                if (this.field_2333 === null) {
                    if (arg1!.field_3409 === undefined) {
                        arg1!.field_3409 = new Packet(var2 + 3);
                        const var91: {
                            // 780 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_318;
                        var3.setPos(var1);
                        var91.call(var3, arg1!.field_3409.getData(), 0, var2 + 3);
                    }
                    arg1!.field_3409.setPos(0);
                    var9 = false;
                } else {
                    let var92: number[] | undefined = undefined;
                    let var93: unknown[] | undefined = undefined;
                    let var94: unknown[][] | undefined = undefined;
                    let var95: number[][] | undefined = undefined;
                    if ((var90 & 2) === 2) {
                        const var96 = this.field_2333!.method_1843().length;
                        var92 = new Array<number>(var96);
                        if ((var90 & 16) === 16) {
                            var93 = new Array<unknown>(var96);
                            var94 = new Array<unknown[]>(var96);
                            var95 = new Array<number[]>(var96);
                        }
                        for (let var97 = 0; var97 < var96; var97++) {
                            var92[var97] = var3.gSmart2or4null();
                            if ((var90 & 16) === 16 && var92[var97] !== -1) {
                                var93![var97] = var3.method_20();
                                if (var94![var97] === undefined) {
                                    var94![var97] = new Array<unknown>(3);
                                }
                                for (let var98 = 0; var98 < 3; var98++) {
                                    var94![var97][var98] = var3.method_344();
                                }
                                if (var95![var97] === undefined) {
                                    var95![var97] = new Array<number>(3);
                                }
                                for (let var99 = 0; var99 < 3; var99++) {
                                    var95![var97][var99] = var3.method_302();
                                    if (var99 === 1) {
                                        var95![var97][var99] = -var95![var97][var99];
                                    }
                                }
                            }
                        }
                    }
                    let var100: unknown[] | undefined = undefined;
                    if ((var90 & 4) === 4) {
                        let var101 = 0;
                        const var102 = this.field_2333!.method_1491() as {
                            // 780 obf: bootstrap.length
                            length: number;
                        };
                        if (var102 !== null) {
                            var101 = var102.length;
                        }
                        var100 = new Array<unknown>(var101);
                        for (let var103 = 0; var103 < var101; var103++) {
                            var100[var103] = var3.method_340();
                        }
                    }
                    let var104: unknown[] | undefined = undefined;
                    if ((var90 & 8) === 8) {
                        let var105 = 0;
                        const var106 = this.field_2333!.method_1492() as {
                            // 780 obf: bootstrap.length
                            length: number;
                        };
                        if (var106 !== null) {
                            var105 = var106.length;
                        }
                        var104 = new Array<unknown>(var105);
                        for (let var107 = 0; var107 < var105; var107++) {
                            var104[var107] = var3.method_342();
                        }
                    }
                    const var108 = class_23.method_3058();
                    this.method_3068(
                        (
                            class_23 as ((arg0: {
                                field_2578: number;
                                field_3350: number[] | undefined;
                                field_3351: unknown[] | undefined;
                                field_3352: unknown[][] | undefined;
                                field_3353: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_1489: () => unknown;
                                method_3060: (arg0: unknown) => void;
                                method_1490: () => undefined;
                                method_1840: () => undefined;
                                method_1841: () => undefined;
                                method_1842: () => undefined;
                                method_1491: () => undefined;
                                method_1492: () => undefined;
                            }) &
                                typeof class_23
                        )({
                            field_2578: var108,
                            field_3350: var92,
                            field_3351: var93,
                            field_3352: var94,
                            field_3353: var95,
                            recol_d: var100,
                            retextureTo: var104
                        })
                    );
                    var8 ^= UpdateMask.field_3390;
                    this.method_2951();
                }
            }
        }
        if ((var8 & UpdateMask.field_3399) !== 0) {
            const var109 = arg0.method_334();
            const var110 = arg0.method_336();
            const var111 = arg0.method_335();
            const var112 = arg0.g1();
            const var113 = arg0.method_340();
            const var114 = arg0.method_341();
            var8 ^= UpdateMask.field_3399;
        }
        if ((var8 & UpdateMask.field_3383) !== 0) {
            let var115 = arg0.method_341();
            if (var115 === 65535) {
                var115 = -1;
            }
            const var116 = arg0.method_363();
            let var117 = var116 >> 16;
            var117 <<= MapConstants.field_938;
            const var118 = var116 & 65535;
            const var119 = arg0.method_331();
            const var120 = var119 & 7;
            let var121 = (var119 >> 3) & 15;
            if (var121 === 15) {
                var121 = -1;
            }
            const var122 = ((var119 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var115, var117, var118, var120, var121, var122, this, 0, var10);
            var8 ^= UpdateMask.field_3383;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3403 = var8;
            return arg1;
        }
    }

    // 780 obf: bootstrap.bsn._npo
    method_1458(): boolean {
        if (this.field_3412 !== null && this.field_3412.method_2188() === true) {
            const var1 = (this.field_3412.method_2189 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_3412.method_2189)(
                (this.field_1457 as typeof this.field_1457 & { gameState: unknown }).gameState,
                (this.field_1457 as typeof this.field_1457 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.bsn._jb
    method_1430(): void;
    method_1430(this: NPCEntity): void {
        let var1 = this.field_3412;
        if (var1 !== null && var1.method_2188() === true) {
            var1 = (var1.method_2189 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_2189)(
                (this.field_1457 as typeof this.field_1457 & { gameState: unknown }).gameState,
                (this.field_1457 as typeof this.field_1457 & { gameState: unknown }).gameState
            ) as {
                method_2178: () => number;
                method_2188: () => unknown;
                method_2189: () => unknown;
                method_2181: () => unknown;
                method_2182: () => unknown;
                method_2183: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_349.field_327, this.method_3014());
            if (var2 !== null) {
                const var3 = this.method_3007().method_2946();
                if (var3 !== null) {
                    const var4 = var3.method_1464();
                    let var5 = (var1 as typeof var1 & { method_2186: () => number }).method_2186();
                    if (var4 === -1 || var3.method_1467()) {
                        var5 = (var1 as typeof var1 & { method_2184: () => number }).method_2184();
                    } else if (var4 === (var2 as typeof var2 & { method_2207: () => unknown }).method_2207() || var4 === (var2 as typeof var2 & { method_2208: () => unknown }).method_2208() || var4 === (var2 as typeof var2 & { method_2209: () => unknown }).method_2209() || var4 === (var2 as typeof var2 & { method_2210: () => unknown }).method_2210()) {
                        var5 = (var1 as typeof var1 & { method_2187: () => number }).method_2187();
                    } else if (var4 === (var2 as typeof var2 & { method_2213: () => unknown }).method_2213() || var4 === (var2 as typeof var2 & { method_2214: () => unknown }).method_2214() || var4 === (var2 as typeof var2 & { method_2215: () => unknown }).method_2215() || var4 === (var2 as typeof var2 & { method_2216: () => unknown }).method_2216()) {
                        var5 = (var1 as typeof var1 & { method_2185: () => number }).method_2185();
                    }

                    if (this.field_1393 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1389 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1368: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1183: () => number } | undefined) &
                                typeof SoundSystem.method_1389
                        )(
                            SoundType.field_1171,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_1949: () => number }).method_1949(),
                            SubBussType.field_1272,
                            this,
                            SoundShape.field_1369,
                            {
                                field_1368: (var1 as typeof var1 & { method_1948: () => number }).method_1948(),
                                maxDistance: (var1 as typeof var1 & { method_1947: () => number }).method_1947()
                            },
                            (this.method_1100() as { method_1435: () => number[] }).method_1435(),
                            this.method_1394()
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

    // 780 obf: bootstrap.bsn._npq
    method_3010(): number;
    method_3010(this: NPCEntity): number {
        if (this.field_3412 === null || this.field_2333 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_3096: number }).field_3096;
        }
        let var1 = 0;
        if ((this.field_1457 as typeof this.field_1457 & { field_3093: { method_3084: (arg0: NPCEntity) => unknown } }).field_3093.method_3084(this)) {
            var1 += 2048;
        }
        if (!this.method_3011()) {
            var1++;
        }
        if (this.method_3006().method_2978()) {
            var1 += 2;
        }
        var1 += (5 - this.method_2179()) << 2;
        const var2 = (this.field_1457.field_1689 as { method_2647: (arg0: unknown) => void } & { method_2650: () => number }).method_2650();
        if (var2 === class_136.field_3059) {
            if (this.field_3412.method_2181()) {
                var1 += 64;
            } else {
                var1 += 128;
            }
        } else if (var2 === class_136.field_3060) {
            if (this.field_3412.method_2181()) {
                var1 += 32;
            } else {
                var1 += 64;
            }
        }

        if (this.field_3412.method_2182()) {
            var1 += 1024;
        } else if (!this.field_3412.method_2183()) {
            var1 += 256;
        }

        return var1 + 1;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
