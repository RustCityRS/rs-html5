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
import { class_170 } from '../../../unidentified/class_170';
import { class_15 } from '../../../unidentified/class_15';
import { class_138 } from '../../../unidentified/class_138';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { NPCConstants } from '../NPCConstants';
import { PathingEntity } from './PathingEntity';

// Candidate method: _fsm = getOverlayHeight

// 783 obf: bootstrap.bze.a
const field_6487 = false;
// 783 obf: bootstrap.bze.b
const field_6488 = new Int32Array(MoveSpeed.field_1743);
const NPCEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_196'
    | 'method_2285'
    | 'method_2400'
    | 'method_1663'
    | 'method_1888'
    | 'method_1887'
    | 'method_1890'
    | 'method_1889'
    | 'method_1648'
    | '_not'
    | 'method_1664'
    | 'method_2397'
> = PathingEntity;
// 783 obf: bootstrap.bze
export class NPCEntity extends NPCEntityBase {
    // 783 obf: bootstrap.bze._nmf
    field_4004: number;
    // 783 obf: bootstrap.bze._nmg
    field_4005: number;
    // 783 obf: bootstrap.bze._nmi
    field_4006: {
        method_1861: () => number;
        method_1881: () => unknown;
        method_1882: () => unknown;
        method_1865: () => unknown;
        method_1866: () => unknown;
        method_1867: () => unknown;
    } | null;
    // 783 obf: bootstrap.bze._hpw
    field_1766:
        | {
              method_1850: () => number;
              method_1861: () => number;
              method_1663: () => number;
              method_1859: () => Float32Array;
              method_1858: () => number;
              method_1862: () => number;
              method_1863: () => number;
              getName: () => unknown;
              method_1848: () => number;
              method_1855: () => number;
              method_1888: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1887: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
              method_1890: (arg0: unknown, arg1: null | undefined) => unknown;
              method_1889: (arg0: null | undefined) => unknown;
              method_1860: () => number;
              method_1851: () => unknown;
              method_1788: () => { length: number };
              method_1783: () => unknown;
              method_1784: () => unknown;
              method_1854: () => { length: number };
          }
        | null
        | undefined;
    // 783 obf: bootstrap.bze._nmk
    field_4007: unknown[];
    // 783 obf: bootstrap.bze._nmm
    field_4008: unknown[];
    // 783 obf: bootstrap.bze._nmo
    field_1830: number;
    // 783 obf: bootstrap.bze._nmp
    field_4009: number;
    // 783 obf: bootstrap.bze._nmr
    field_4010: (null | undefined)[];
    // 783 obf: bootstrap.bze._nnx
    field_4011!: EntityIcon;
    // 783 obf: bootstrap.bze._nms
    field_4012: unknown;
    // 783 obf: bootstrap.bze._nmu
    field_4013: { method_66: () => void } | null;
    // 783 obf: bootstrap.bze._nmw
    field_4014: unknown;
    // 783 obf: bootstrap.bze._nmy
    field_4015: { method_66: () => void } | null;
    // 783 obf: bootstrap.bze._nna
    field_4016: unknown;
    // 783 obf: bootstrap.bze._nnc
    field_4017: null | undefined;

    // 783 obf: bootstrap.bze.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._fpn
        field_83: number;
        // 783 mapped synthetic member
        node: GraphNode;
        // 783 mapped synthetic member
        parent: unknown;
        // 783 obf: bootstrap._csr
        world: unknown;
        // 783 mapped synthetic member
        level: number;
        // 783 obf: bootstrap._hk
        field_2814: unknown;
        // 783 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_83 = EntityType.field_1804;
        super(arg0);
        this.field_4004 = -1;
        this.field_4005 = -1;
        this.field_4006 = null;
        this.field_1766 = null;
        this.field_4007 = new Array<unknown>(NPCConstants.field_3996);
        this.field_4008 = new Array<unknown>(NPCConstants.field_3996);
        this.field_1830 = 0;
        this.field_4009 = -1;
        this.field_4010 = [undefined];
        this.field_4011;
        this.field_4012 = null;
        this.field_4013 = null;
        this.field_4014 = null;
        this.field_4015 = null;
        this.field_4016 = undefined;
        this.field_4017 = undefined;
    }

    // 783 obf: bootstrap.bze._nnd
    method_3497(): number {
        return this.field_4004;
    }

    // 783 obf: bootstrap.bze._nnf
    method_3816(): unknown {
        return this.field_4006;
    }

    // 783 obf: bootstrap.bze._nnh
    method_2283(): unknown {
        return this.field_1766;
    }

    // 783 obf: bootstrap.bze._hdc
    method_196(): number {
        return this.method_2373() + 1;
    }

    // 783 obf: bootstrap.bze._nnj
    method_3817(arg0: number, arg1: number, arg2: number): void {
        this.field_4007[arg0] = arg1;
        this.field_4008[arg0] = arg2;
    }

    // 783 obf: bootstrap.bze._nnl
    method_3495(arg0: number): unknown {
        return this.field_4007[arg0];
    }

    // 783 obf: bootstrap.bze._nnm
    method_3496(arg0: number): unknown {
        return this.field_4008[arg0];
    }

    // 783 obf: bootstrap.bze._nno
    method_1848(): number {
        return this.field_1830;
    }

    // 783 obf: bootstrap.bze._nnq
    method_2325(): unknown {
        return VarDomainType.field_1804;
    }

    // 783 obf: bootstrap.bze._nnr
    method_2285(): (null | undefined)[] {
        if (this.field_4009 !== -1) {
            const var1 = HardCodedSprites.method_2169(
                HardCodedSprites.field_2635.field_2644 as {
                    field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                    field_634: unknown;
                }
            );
            if (var1 === null) {
                this.field_4010[0] = null;
            } else {
                (this.field_4010[0] as { field_970: unknown; width: unknown; height: unknown } | null | undefined) = var1[this.field_4009];
            }
        }
        return this.field_4010;
    }

    // 783 obf: bootstrap.bze._nnt
    method_3818(arg0: number): void {
        if (arg0 === -1) {
            this.field_4010[0] = undefined;
        }
        this.field_4009 = arg0;
    }

    // 783 obf: bootstrap.bze._nnv
    method_2281(): EntityIcon | undefined {
        if (this.field_4011 !== undefined) {
            return this.field_4011;
        }
        if (this.field_1766 === undefined || this.field_1766 === null) {
            return undefined;
        }
        let var1 = this.field_1766;
        if (this.field_1766.method_1850() === -1) {
            (var1 as
                | typeof var1
                | {
                      method_1861: () => number;
                      method_1881: () => unknown;
                      method_1882: () => unknown;
                      method_1865: () => unknown;
                      method_1866: () => unknown;
                      method_1867: () => unknown;
                  }
                | null) = this.field_4006;
        }
        if (var1.method_1850() === -1) {
            return undefined;
        }
        this.field_4011 = new EntityIcon({
            graphic: var1.method_1850(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.field_4011;
    }

    // 783 obf: bootstrap.bze._nny
    method_2400(): number {
        if (this.field_2864 !== -1) {
            return this.field_2864;
        }
        let var1 = -1;
        if (this.field_1766 !== undefined) {
            var1 = this.field_1766!.method_1861();
        }
        if (var1 === -1 && this.field_4006 !== null) {
            var1 = this.field_4006.method_1861();
        }
        return var1;
    }

    // 783 obf: bootstrap.bze._fsm
    method_1663(): number {
        let var1 = -1;
        if (this.field_1766 !== null && this.field_1766 !== undefined) {
            var1 = this.field_1766.method_1663();
        }
        if (var1 !== -1) {
            return var1;
        } else {
            return this.method_2425();
        }
    }

    // 783 obf: bootstrap.bze._noa
    method_3819(arg0: unknown): void {
        this.field_4016 = arg0;
    }

    // 783 obf: bootstrap.bze._nob
    method_3820(): unknown {
        return this.field_4016;
    }

    // 783 obf: bootstrap.bze._nod
    method_3821(arg0: unknown): void {
        this.field_4017 = arg0 as null | undefined;
    }

    // 783 obf: bootstrap.bze._noe
    method_3822(): null | undefined {
        return this.field_4017;
    }

    // 783 obf: bootstrap.bze._nof
    method_3823(
        arg0?: {
            // 783 obf: bootstrap._juq
            method_65: () => void;

            // 783 obf: bootstrap._frb
            method_1287: () => Float32Array;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_65();
            let var1: AABB | Float32Array = this.field_1766!.method_1859();
            if (var1 !== null) {
                var1 = AABB(var1);
                this.method_1437(var1);
            } else {
                var1 = arg0.method_1287();
                if (var1 !== null) {
                    var1 = AABB(var1);
                    if (this.field_1766 !== undefined) {
                        const var2 = this.field_1766!.method_1858();
                        if (var2 > 0) {
                            var1.scale(Math.pow(2, var2));
                        }
                    }
                    this.method_1437(var1);
                }
            }
        }
        if (this.field_4013 !== null && this.field_4013 !== undefined) {
            this.field_4013.method_66();
        }
        (this.field_4013 as
            | { method_66: () => void }
            | {
                  // 783 obf: bootstrap._juq
                  method_65: () => void;

                  // 783 obf: bootstrap._frb
                  method_1287: () => Float32Array;
              }
            | null
            | undefined) = arg0;
    }

    // 783 obf: bootstrap.bze._nog
    method_3824(
        arg0?: {
            // 783 obf: bootstrap._juq
            method_65: () => void;
        } | null
    ): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_65();
        }
        if (this.field_4015 !== null && this.field_4015 !== undefined) {
            this.field_4015.method_66();
        }
        (this.field_4015 as
            | { method_66: () => void }
            | {
                  // 783 obf: bootstrap._juq
                  method_65: () => void;
              }
            | null
            | undefined) = arg0;
    }

    // 783 obf: bootstrap.bze._los
    method_2067(): void {
        this.method_2404();
        this.field_4012 = null;
        this.method_3823(null);
        this.field_4014 = null;
        this.method_3824(null);
        this.method_3818(-1);
    }

    // 783 obf: bootstrap.bze._noh
    method_3825(arg0: number): void {
        if (this.field_4004 !== arg0 && (this.field_2814 as typeof this.field_2814 & { field_2703: { isOpen: () => unknown } }).field_2703.isOpen() && (this.field_2814 as typeof this.field_2814 & { field_2703: { method_3774: (arg0: number) => unknown } }).field_2703.method_3774(this.method_2373())) {
            (this.field_2814 as typeof this.field_2814 & { field_2703: { method_3610: () => void } }).field_2703.method_3610();
        }
        if (this.field_4004 !== arg0) {
            this.field_1766 = this.field_4006 = null;
        }
        this.field_4004 = arg0;
        const var1 = (this.method_1862() * MapConstants.field_1586) / 2;
        const var2 = (this.method_1862() * MapConstants.field_1586) / 2;
        this.method_1437(AABB(new Float32Array([-var1, 0, -var2]), new Float32Array([var1, MapConstants.field_1599, var2])));
        this.method_2067();
    }

    // 783 obf: bootstrap.bze._noi
    method_3826(): void {
        let var1 = this.field_1766!.method_1861();
        if (var1 === -1 && this.field_4006 !== null) {
            var1 = this.field_4006.method_1861();
        }
        this.method_2399(var1);
        this.method_2410(this.field_1766!.method_1862());
        this.method_2335(this.field_1766!.method_1863() * class_170.field_2494);
        this.method_2376(this.field_1766!.getName());
        this.field_1830 = this.field_1766!.method_1848();
        this.method_3818(this.field_1766!.method_1855());
        let var2: AABB | Float32Array = this.field_1766!.method_1859();
        if (var2 !== null) {
            var2 = AABB(var2);
            this.method_1437(var2);
        } else {
            const var3 = this.field_1766!.method_1858();
            if (var3 > 0) {
                (this.method_1287() as { getHeight: () => number } & { scale: (arg0: number) => void }).scale(Math.pow(2, var3));
            }
        }
    }

    // 783 obf: bootstrap.bze._nok
    method_3827(): undefined {
        if (this.field_4006 === null && this.field_4004 !== -1) {
            this.field_4006 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1125.field_634, this.field_4004) as {
                method_1861: () => number;
                method_1881: () => unknown;
                method_1882: () => unknown;
                method_1865: () => unknown;
                method_1866: () => unknown;
                method_1867: () => unknown;
            } | null;
            if (this.field_4006 === null) {
                return;
            }
            if (this.field_4006.method_1881()) {
                this.field_1766 = this.field_4006.method_1882() as {
                    method_1850: () => number;
                    method_1861: () => number;
                    method_1663: () => number;
                    method_1859: () => Float32Array;
                    method_1858: () => number;
                    method_1862: () => number;
                    method_1863: () => number;
                    getName: () => unknown;
                    method_1848: () => number;
                    method_1855: () => number;
                    method_1888: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1887: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                    method_1890: (arg0: unknown, arg1: null | undefined) => unknown;
                    method_1889: (arg0: null | undefined) => unknown;
                    method_1860: () => number;
                    method_1851: () => unknown;
                    method_1788: () => { length: number };
                    method_1783: () => unknown;
                    method_1784: () => unknown;
                    method_1854: () => { length: number };
                } | null;
                if (this.field_1766 === undefined) {
                    return;
                }
                if (this.field_1766 === null) {
                    this.field_4006 = null;
                    return;
                }
            } else {
                (this.field_1766 as
                    | typeof this.field_1766
                    | {
                          method_1861: () => number;
                          method_1881: () => unknown;
                          method_1882: () => unknown;
                          method_1865: () => unknown;
                          method_1866: () => unknown;
                          method_1867: () => unknown;
                      }) = this.field_4006;
            }
            this.method_3826();
        }
    }

    // 783 obf: bootstrap.bze._nom
    method_1888(): { method_66: () => void } | null | undefined {
        if (this.field_4013 !== null) {
            return this.field_4013;
        }
        this.method_3827();
        if (this.field_1766 === null) {
            return null;
        }
        if (this.field_1766 === undefined) {
            return undefined;
        }
        this.method_3823(
            (
                this.field_1766.method_1888 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown
                ) =>
                    | {
                          // 783 obf: bootstrap._juq
                          method_65: () => void;

                          // 783 obf: bootstrap._frb
                          method_1287: () => Float32Array;
                      }
                    | null
                    | undefined) &
                    typeof this.field_1766.method_1888
            )(this.field_2814.field_159, this.field_2814.field_2517, this.method_3828(), this.field_4016)
        );
        return this.field_4013;
    }

    // 783 obf: bootstrap.bze._jyb
    method_1887(): unknown {
        if (this.field_4012 !== null) {
            return this.field_4012;
        }
        this.method_3827();
        if (this.field_1766 === null) {
            return null;
        }
        if (this.field_1766 === undefined) {
            return undefined;
        }
        this.field_4012 = (
            this.field_1766.method_1887 as ((arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => unknown) &
                typeof this.field_1766.method_1887
        )(this.field_2814.field_159, this.field_2814.field_2517, this.method_3828(), this.field_4016);
        return this.field_4012;
    }

    // 783 obf: bootstrap.bze._non
    method_3828(): number {
        return AssetPriority.field_2237;
        const var1 = this.method_2286().method_2291();
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== undefined && var1[var2].method_2292() > this.field_2814.field_1693.method_1746()) {
                return AssetPriority.field_2237;
            }
        }
        return AssetPriority.field_2246;
    }

    // 783 obf: bootstrap.bze._noo
    method_1890(): { method_66: () => void } | null | undefined {
        if (this.field_4015 !== null) {
            return this.field_4015;
        }
        this.method_3827();
        if (this.field_1766 === null) {
            return null;
        }
        if (this.field_1766 === undefined) {
            return undefined;
        }
        this.method_3824(
            this.field_1766.method_1890(this.field_2814.field_159, this.field_4017) as
                | {
                      // 783 obf: bootstrap._juq
                      method_65: () => void;
                  }
                | null
                | undefined
        );
        return this.field_4015;
    }

    // 783 obf: bootstrap.bze._jye
    method_1889(): unknown {
        if (this.field_4014 !== null) {
            return this.field_4014;
        }
        this.method_3827();
        if (this.field_1766 === null) {
            return null;
        }
        if (this.field_1766 === undefined) {
            return undefined;
        }
        this.field_4014 = this.field_1766.method_1889(this.field_4017);
        return this.field_4014;
    }

    // 783 obf: bootstrap.bze._nop
    method_2485(arg0: string, arg1: number, arg2: number): void {
        this.method_2394(
            new EntityChatLine({
                text: arg0,
                field_2811: arg1,
                field_2812: arg2,
                field_2813:
                    Date.now() +
                    1e3 *
                        (
                            this.field_2814.field_1693.getGraphicsDefaults() as { method_1678: () => unknown } & {
                                method_2644: () => number;
                            }
                        ).method_2644(),
                field_2814: this.field_2814
            })
        );
    }

    // 783 obf: bootstrap.bze._ir
    method_1648(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1648(this: NPCEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (this.method_1649(arg0)) {
            if (this.field_4006 === null) {
                this.method_1651(false);
                return;
            }
            const var1 = this.field_4006.method_1882();
            if (var1 === undefined) {
                this.method_68();
                this.field_1766 = var1;
                this.field_4005 = -1;
            } else if (var1 !== null && (this.method_1888() === null || this.field_4005 !== (var1 as typeof var1 & { method_1154: () => number }).method_1154())) {
                if (this.field_4006.method_1881()) {
                    this.method_68();
                }
                this.field_1766 = var1 as
                    | {
                          method_1850: () => number;
                          method_1861: () => number;
                          method_1663: () => number;
                          method_1859: () => Float32Array;
                          method_1858: () => number;
                          method_1862: () => number;
                          method_1863: () => number;
                          getName: () => unknown;
                          method_1848: () => number;
                          method_1855: () => number;
                          method_1888: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1887: (arg0: unknown, arg1: unknown, arg2: number, arg3: undefined) => unknown;
                          method_1890: (arg0: unknown, arg1: null | undefined) => unknown;
                          method_1889: (arg0: null | undefined) => unknown;
                          method_1860: () => number;
                          method_1851: () => unknown;
                          method_1788: () => { length: number };
                          method_1783: () => unknown;
                          method_1784: () => unknown;
                          method_1854: () => { length: number };
                      }
                    | null
                    | undefined;
                this.field_4005 = (var1 as typeof var1 & { method_1154: () => number }).method_1154();
                this.method_3826();
            }

            if (this.field_1766 === null || this.field_1766 === undefined) {
                this.method_1651(false);
                return;
            }
            if (this.field_2848[3] > 0) {
                if (this.field_1766.method_1860() > 0) {
                    this.method_2386(this.field_1766.method_1860());
                } else {
                    this.field_2848[3] = 0;
                }
            }
            this.method_2409(undefined, arg1, arg2, arg3, arg4);
            const var2 = EffectManager.method_1055();
            const var3 = var2!.method_707(EffectId.field_370);
            if (var3 && !this.field_1766.method_1851()) {
                this.method_1653(false);
                return;
            }
            if (!this.method_1650()) {
                return;
            }
        } else if (!this.method_1650()) {
            return;
        }

        this.method_2409(null, arg1, arg2, arg3, arg4);
        if (!this.method_1652()) {
            return;
        }
        if (ReflectionManager.method_943()) {
            if (!this.field_2354) {
                this.field_2354 = (this.method_1632() as { method_2010: (arg0: NPCEntity) => boolean }).method_2010(this);
            }
            if (!this.method_1654()) {
                this.method_1653(false);
                return;
            }
        }
    }

    // 783 obf: bootstrap.bze._nor
    method_2490(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_2950) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_2958) !== 0) {
            var1 += arg0.g1() << 16;
        }
        if ((var1 & UpdateMask.field_2966) !== 0) {
            var1 += arg0.g1() << 24;
        }
        return var1;
    }

    // 783 obf: bootstrap.bze._not
    _not(
        arg0: Packet,
        arg1?: {
            // 783 obf: bootstrap._nov
            field_3997: number;
            // 783 obf: bootstrap._hv
            field_2507: AnimationDependencies;
            // 783 obf: bootstrap._nox
            field_3998: Packet;
            // 783 obf: bootstrap._noy
            field_3999: Packet;
            // 783 obf: bootstrap._npa
            field_4000: Packet;
            // 783 obf: bootstrap._npb
            field_4001: string;
            // 783 obf: bootstrap._npe
            field_4002: Packet;
            // 783 obf: bootstrap._npg
            field_4003: number;
        }
    ): unknown;
    _not(
        this: NPCEntity,
        arg0: Packet,
        arg1?: {
            // 783 obf: bootstrap._nov
            field_3997: number;
            // 783 obf: bootstrap._hv
            field_2507: AnimationDependencies;
            // 783 obf: bootstrap._nox
            field_3998: Packet;
            // 783 obf: bootstrap._noy
            field_3999: Packet;
            // 783 obf: bootstrap._npa
            field_4000: Packet;
            // 783 obf: bootstrap._npb
            field_4001: string;
            // 783 obf: bootstrap._npe
            field_4002: Packet;
            // 783 obf: bootstrap._npg
            field_4003: number;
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
                      // 783 obf: bootstrap._nov
                      field_3997: number;
                      // 783 obf: bootstrap._hv
                      field_2507: AnimationDependencies;
                      // 783 obf: bootstrap._nox
                      field_3998: Packet;
                      // 783 obf: bootstrap._noy
                      field_3999: Packet;
                      // 783 obf: bootstrap._npa
                      field_4000: Packet;
                      // 783 obf: bootstrap._npb
                      field_4001: string;
                      // 783 obf: bootstrap._npe
                      field_4002: Packet;
                      // 783 obf: bootstrap._npg
                      field_4003: number;
                  }
                | undefined;
            arg1!.field_3997 = this.method_2490(arg0);
            arg1!.field_2507 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3997;
        let var9 = true;
        const var10 = arg1!.field_2507;
        if ((var8 & UpdateMask.field_2968) !== 0) {
            let var11 = arg0.method_171();
            if (var11 === 65535) {
                var11 = -1;
            }
            const var12 = arg0.method_530();
            let var13 = var12 >> 16;
            var13 <<= MapConstants.field_1587;
            const var14 = var12 & 65535;
            const var15 = arg0.method_499();
            const var16 = ((var15 & 7) * Math.PI) / 4;
            let var17 = (var15 >> 3) & 15;
            if (var17 === 15) {
                var17 = -1;
            }
            const var18 = ((var15 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var11, var13, var14, var16, var17, var18, this, 3, var10);
            var8 ^= UpdateMask.field_2968;
        }
        if ((var8 & UpdateMask.field_2949) !== 0) {
            let var19 = arg0.method_507();
            if (var19 === 65535) {
                var19 = -1;
            }
            const var20 = arg0.g4s();
            let var21 = var20 >> 16;
            var21 <<= MapConstants.field_1587;
            const var22 = var20 & 65535;
            const var23 = arg0.method_499();
            const var24 = ((var23 & 7) * Math.PI) / 4;
            let var25 = (var23 >> 3) & 15;
            if (var25 === 15) {
                var25 = -1;
            }
            const var26 = ((var23 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var19, var21, var22, var24, var25, var26, this, 0, var10);
            var8 ^= UpdateMask.field_2949;
        }
        if ((var8 & UpdateMask.field_2943) !== 0) {
            const var27 = arg0.method_171();
            const var28 = arg0.method_509();
            this.method_2339((var27 - 1) >> 1, (var28 - 1) >> 1);
            var8 ^= UpdateMask.field_2943;
        }
        if ((var8 & UpdateMask.field_2964) !== 0) {
            const var29 = arg0.method_451()[arg0.getPos()];
            arg0.setPos(arg0.getPos() + 1);
            for (let var30 = 0; var30 < var29; var30++) {
                const var31 = arg0.method_500();
                const var32 = arg0.method_530();
                const var33 = arg0.method_516();
                this.method_3817(var31, var32, var33);
            }
            var8 ^= UpdateMask.field_2964;
        }
        if ((var8 & UpdateMask.field_2955) !== 0) {
            this.method_2392(
                arg0.method_503(),
                arg0.method_501(),
                arg0.method_189(),
                arg0.method_502(),
                arg0.method_508(),
                arg0.method_508(),
                AngleConversion.method_1326(arg0.method_508())
            );
            var8 ^= UpdateMask.field_2955;
        }
        if ((var8 & UpdateMask.field_2962) !== 0) {
            let var34: boolean = true;

            if (arg1!.field_3998 === undefined) {
                var1 = arg0.method_488();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3998;
            }
            const var35: Record<string, unknown> = {};
            const var36: {
                // 783 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_485;
            const var37 = var3.g1.call(var3);
            for (let var38 = 0; var38 < var37; var38++) {
                const var4: {
                    // 783 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_499())!;
                var5 = var3.method_171.call(var3);
                const var39: {
                    // 783 obf: bootstrap._ira
                    method_2477: () => { field_1792: unknown };
                } = (
                    this.field_2814.field_2052 as { method_2019: (arg0: number, arg1: number) => unknown } & {
                        method_1884: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 783 obf: bootstrap._ira
                            method_2477: () => { field_1792: unknown };
                        };
                    }
                ).method_1884(VarDomainType.field_1804, var5);
                if (var39 === null) {
                    if (arg1!.field_3998 === undefined) {
                        arg1!.field_3998 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var36.call(var3, arg1!.field_3998.getData(), 0, var1);
                    }
                    arg1!.field_3998.setPos(0);
                    var34 = false;
                    var9 = false;
                    break;
                }
                if (var39 === undefined || var39.method_2477().field_1792 !== var4) {
                    throw new Error('1538 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var35[var5] = var6;
            }
            if (var34) {
                const var40 = this.method_2382() as {
                    // 783 obf: bootstrap._may
                    method_1918: (arg0: number, arg1: undefined) => void;

                    // 783 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var35) {
                    (
                        var40.method_1918 as ((arg0: string, arg1: undefined) => void) & typeof var40.method_1918 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var40.method_1918)
                    )(var5, var35[var5]);
                }
                var8 ^= UpdateMask.field_2962;
            }
        }
        if ((var8 & UpdateMask.field_2963) !== 0) {
            let var41: boolean = true;

            if (arg1!.field_3999 === undefined) {
                var1 = arg0.method_488();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3999;
            }
            const var42: Record<string, unknown> = {};
            const var43: {
                // 783 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_485;
            const var44 = var3.g1.call(var3);
            for (let var45 = 0; var45 < var44; var45++) {
                const var4: {
                    // 783 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_499())!;
                var5 = var3.method_171.call(var3);
                const var46: {
                    // 783 obf: bootstrap._ira
                    method_2477: () => { field_1792: unknown };
                } = (
                    this.field_2814.field_2052 as { method_2019: (arg0: number, arg1: number) => unknown } & {
                        method_1884: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 783 obf: bootstrap._ira
                            method_2477: () => { field_1792: unknown };
                        };
                    }
                ).method_1884(VarDomainType.field_1804, var5);
                if (var46 === null) {
                    if (arg1!.field_3999 === undefined) {
                        arg1!.field_3999 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var43.call(var3, arg1!.field_3999.getData(), 0, var1);
                    }
                    arg1!.field_3999.setPos(0);
                    var41 = false;
                    var9 = false;
                    break;
                }
                if (var46 === undefined || var46.method_2477().field_1792 !== var4) {
                    throw new Error('1539 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var42[var5] = var6;
            }
            if (var41) {
                const var47 = this.method_2382() as {
                    // 783 obf: bootstrap._may
                    method_1918: (arg0: number, arg1: undefined) => void;

                    // 783 obf: bootstrap.clear
                    clear: () => void;
                };
                var47.clear();
                for (var5 in var42) {
                    (
                        var47.method_1918 as ((arg0: string, arg1: undefined) => void) & typeof var47.method_1918 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var47.method_1918)
                    )(var5, var42[var5]);
                }
                var8 ^= UpdateMask.field_2963;
            }
        }
        if ((var8 & UpdateMask.field_2951) !== 0) {
            arg0.g1();
            arg0.method_498();
            arg0.method_507();
            var8 ^= UpdateMask.field_2951;
        }
        if ((var8 & UpdateMask.field_2947) !== 0) {
            const var48 = arg0.method_498();
            for (let var49 = 0; var49 < var48; var49++) {
                let var50: number = -1;
                let var51 = -1;
                let var52 = -1;
                let var53 = arg0.method_473();
                if (var53 == 32767) {
                    var53 = arg0.method_473();
                    var51 = arg0.method_473();
                    var50 = arg0.method_473();
                    var52 = arg0.method_473();
                } else if (var53 != 32766) {
                    var51 = arg0.method_473();
                } else {
                    var53 = -1;
                    var51 = arg0.method_499();
                }

                const var54 = arg0.method_473();
                this.method_2286().method_2319(var53, var51, var50, var52, this.field_2814.field_1693.method_1746(), var54);
            }
            const var55 = arg0.g1();
            for (let var56 = 0; var56 < var55; var56++) {
                const var57 = arg0.method_473();
                const var58 = arg0.method_473();
                if (var58 != 32767) {
                    const var59 = arg0.method_473();
                    const var60 = arg0.method_498();
                    const var61 = var58 > 0 ? arg0.method_498() : var60;
                    this.method_2286().method_2324({
                        id: var57,
                        field_1439: var59 + this.field_2814.field_1693.method_1746(),
                        field_2816: var60,
                        field_2817: var61,
                        duration: var58
                    });
                } else {
                    this.method_2286().method_2323(var57);
                }
            }
            var8 ^= UpdateMask.field_2947;
        }
        if ((var8 & UpdateMask.field_2956) !== 0) {
            if (arg1!.field_4000 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4000;
            }
            var2 = var3.getPos();
            const var62 = var3.method_498();
            if ((var62 & 1) === 1) {
                this.method_3819(undefined);
                var8 ^= UpdateMask.field_2956;
            } else {
                var1 = var3.method_488();
                if (this.field_1766 === null) {
                    if (arg1!.field_4000 === undefined) {
                        arg1!.field_4000 = new Packet(var1 + 3);
                        const var63: {
                            // 783 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_485;
                        var3.setPos(var2);
                        var63.call(var3, arg1!.field_4000.getData(), 0, var1 + 3);
                    }
                    arg1!.field_4000.setPos(0);
                    var9 = false;
                } else {
                    let var64: number[] | undefined = undefined;
                    let var65: unknown[] | undefined = undefined;
                    let var66: unknown[][] | undefined = undefined;
                    let var67: number[][] | undefined = undefined;
                    if ((var62 & 2) === 2) {
                        const var68 = this.field_1766!.method_1788().length;
                        var64 = new Array<number>(var68);
                        if ((var62 & 16) === 16) {
                            var65 = new Array<unknown>(var68);
                            var66 = new Array<unknown[]>(var68);
                            var67 = new Array<number[]>(var68);
                        }
                        for (let var69 = 0; var69 < var68; var69++) {
                            var64[var69] = var3.gSmart2or4null();
                            if ((var62 & 16) === 16 && var64[var69] !== -1) {
                                var65![var69] = var3.method_481();
                                if (var66![var69] === undefined) {
                                    var66![var69] = new Array<unknown>(3);
                                }
                                for (let var70 = 0; var70 < 3; var70++) {
                                    var66![var69][var70] = var3.method_512();
                                }
                                if (var67![var69] === undefined) {
                                    var67![var69] = new Array<number>(3);
                                }
                                for (let var71 = 0; var71 < 3; var71++) {
                                    var67![var69][var71] = var3.method_188();
                                    if (var71 === 1) {
                                        var67![var69][var71] = -var67![var69][var71];
                                    }
                                }
                            }
                        }
                    }
                    let var72: unknown[] | undefined = undefined;
                    if ((var62 & 4) === 4) {
                        let var73 = 0;
                        const var74 = this.field_1766!.method_1783() as {
                            // 783 obf: bootstrap.length
                            length: number;
                        };
                        if (var74 !== null) {
                            var73 = var74.length;
                        }
                        var72 = new Array<unknown>(var73);
                        for (let var75 = 0; var75 < var73; var75++) {
                            var72[var75] = var3.method_171();
                        }
                    }
                    let var76: unknown[] | undefined = undefined;
                    if ((var62 & 8) === 8) {
                        let var77 = 0;
                        const var78 = this.field_1766!.method_1784() as {
                            // 783 obf: bootstrap.length
                            length: number;
                        };
                        if (var78 !== null) {
                            var77 = var78.length;
                        }
                        var76 = new Array<unknown>(var77);
                        for (let var79 = 0; var79 < var77; var79++) {
                            var76[var79] = var3.method_171();
                        }
                    }
                    const var80 = class_138.method_3426();
                    this.method_3819(
                        (
                            class_138 as ((arg0: {
                                field_1779: number;
                                field_3675: number[] | undefined;
                                field_3676: unknown[] | undefined;
                                field_3677: unknown[][] | undefined;
                                field_3678: number[][] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_198: () => unknown;
                                method_3428: (arg0: unknown) => void;
                                method_1779: () => undefined;
                                method_1780: () => undefined;
                                method_1781: () => undefined;
                                method_1782: () => undefined;
                                method_1783: () => undefined;
                                method_1784: () => undefined;
                            }) &
                                typeof class_138
                        )({
                            field_1779: var80,
                            field_3675: var64,
                            field_3676: var65,
                            field_3677: var66,
                            field_3678: var67,
                            recol_d: var72,
                            retextureTo: var76
                        })
                    );
                    var8 ^= UpdateMask.field_2956;
                    this.method_2067();
                }
            }
        }
        if ((var8 & UpdateMask.field_2960) !== 0) {
            if (arg1!.field_4001 === undefined) {
                var2 = arg0.getPos();
                var7 = arg0.method_190();
            } else {
                var7 = arg1!.field_4001;
            }
            if (this.field_1766 === null || this.method_1888() === null) {
                if (arg1!.field_4001 === undefined) {
                    arg1!.field_4001 = var7;
                }
                var9 = false;
            } else {
                if (var7 === '') {
                    this.method_2376(this.field_1766!.getName());
                } else {
                    this.method_2376(var7);
                }
                var8 ^= UpdateMask.field_2960;
            }
        }
        if ((var8 & UpdateMask.field_2948) !== 0) {
            this.method_3825(arg0.gSmart2or4null());
            var8 ^= UpdateMask.field_2948;
        }
        if ((var8 & UpdateMask.field_2965) !== 0) {
            const var81 = arg0.method_503();
            const var82 = arg0.method_503();
            const var83 = arg0.method_501();
            const var84 = arg0.method_499();
            const var85 = arg0.method_507();
            const var86 = arg0.method_171();
            var8 ^= UpdateMask.field_2965;
        }
        if ((var8 & UpdateMask.field_2959) !== 0) {
            if (arg1!.field_4002 === undefined) {
                var3 = arg0;
            } else {
                var3 = arg1!.field_4002;
            }
            var2 = var3.getPos();
            const var87 = var3.method_499();
            if ((var87 & 1) === 1) {
                this.method_3821(null);
                var8 ^= UpdateMask.field_2959;
            } else {
                var1 = var3.method_488();
                if (this.field_1766 === null) {
                    if (arg1!.field_4002 === undefined) {
                        arg1!.field_4002 = new Packet(var1 + 3);
                        const var88: {
                            // 783 obf: bootstrap.call
                            call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
                        } = var3.method_485;
                        var3.setPos(var2);
                        var88.call(var3, arg1!.field_4002.getData(), 0, var1 + 3);
                    }
                    arg1!.field_4002.setPos(0);
                    var9 = false;
                } else {
                    let var89: number[] | undefined = undefined;
                    if ((var87 & 2) === 2) {
                        const var90 = this.field_1766!.method_1854().length;
                        var89 = new Array<number>(var90);
                        for (let var91 = 0; var91 < var90; var91++) {
                            var89[var91] = var3.gSmart2or4null();
                        }
                    }
                    let var92: unknown[] | undefined = undefined;
                    if ((var87 & 4) === 4) {
                        let var93 = 0;
                        const var94 = this.field_1766!.method_1783() as {
                            // 783 obf: bootstrap.length
                            length: number;
                        };
                        if (var94 != null) {
                            var93 = var94.length;
                        }
                        var92 = new Array<unknown>(var93);
                        for (let var95 = 0; var95 < var93; var95++) {
                            var92[var95] = var3.method_507();
                        }
                    }
                    let var96: unknown[] | undefined = undefined;
                    if ((var87 & 8) === 8) {
                        let var97 = 0;
                        const var98 = this.field_1766!.method_1784() as {
                            // 783 obf: bootstrap.length
                            length: number;
                        };
                        if (var98 != null) {
                            var97 = var98.length;
                        }
                        var96 = new Array<unknown>(var97);
                        for (let var99 = 0; var99 < var97; var99++) {
                            var96[var99] = var3.method_507();
                        }
                    }
                    const var100 = class_138.method_3427();
                    this.method_3821(
                        (
                            class_138 as ((arg0: {
                                field_1779: number;
                                field_3675: number[] | undefined;
                                recol_d: unknown[] | undefined;
                                retextureTo: unknown[] | undefined;
                            }) => {
                                method_198: () => unknown;
                                method_3428: (arg0: unknown) => void;
                                method_1779: () => undefined;
                                method_1780: () => undefined;
                                method_1781: () => undefined;
                                method_1782: () => undefined;
                                method_1783: () => undefined;
                                method_1784: () => undefined;
                            }) &
                                typeof class_138
                        )({
                            field_1779: var100,
                            field_3675: var89,
                            recol_d: var92,
                            retextureTo: var96
                        })
                    );
                    var8 ^= UpdateMask.field_2959;
                    this.method_2067();
                }
            }
        }
        if ((var8 & UpdateMask.field_2953) !== 0) {
            let var101 = arg0.method_508();
            if (var101 === 65535) {
                var101 = -1;
            }
            const var102 = arg0.g4s();
            let var103 = var102 >> 16;
            var103 <<= MapConstants.field_1587;
            const var104 = var102 & 65535;
            const var105 = arg0.method_498();
            const var106 = ((var105 & 7) * Math.PI) / 4;
            let var107 = (var105 >> 3) & 15;
            if (var107 === 15) {
                var107 = -1;
            }
            const var108 = ((var105 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var101, var103, var104, var106, var107, var108, this, 1, var10);
            var8 ^= UpdateMask.field_2953;
        }
        if ((var8 & UpdateMask.field_2957) !== 0) {
            arg0.method_500();
            arg0.method_508();
            arg0.method_507();
            arg0.method_508();
            var8 ^= UpdateMask.field_2957;
        }
        if ((var8 & UpdateMask.field_2946) !== 0) {
            const var109 = arg0.method_190();
            this.method_2485(var109, 0, 0);
            var8 ^= UpdateMask.field_2946;
        }
        if ((var8 & UpdateMask.field_2954) !== 0) {
            const var110 = arg0.method_507();
            if (var110 === 65535) {
                this.method_2399(-1);
            } else {
                this.method_2399(var110);
            }
            var8 ^= UpdateMask.field_2954;
        }
        if ((var8 & UpdateMask.field_2944) !== 0) {
            for (let var111 = 0; var111 < MoveSpeed.field_1743; var111++) {
                field_6488[var111] = arg0.gSmart2or4null();
            }
            const var112 = arg0.method_499();
            (this.method_2427 as ((arg0: typeof field_6488, arg1: typeof var112, arg2: typeof var10) => void) & typeof this.method_2427)(
                field_6488,
                var112,
                var10
            );
            var8 ^= UpdateMask.field_2944;
        }
        if ((var8 & UpdateMask.field_2961) !== 0) {
            let var113: number;
            if (arg1!.field_4003 === undefined) {
                var113 = arg0.method_171();
            } else {
                var113 = arg1!.field_4003;
            }
            if (var113 === 65535) {
                if (this.field_1766 === null) {
                    if (arg1!.field_4003 === undefined) {
                        arg1!.field_4003 = var113;
                    }
                    var9 = false;
                } else {
                    this.field_1830 = this.field_1766!.method_1848();
                    var8 ^= UpdateMask.field_2961;
                }
            } else {
                this.field_1830 = var113;
                var8 ^= UpdateMask.field_2961;
            }
        }
        if ((var8 & UpdateMask.field_2967) !== 0) {
            let var114 = arg0.method_507();
            if (var114 === 65535) {
                var114 = -1;
            }
            const var115 = arg0.method_530();
            let var116 = var115 >> 16;
            var116 <<= MapConstants.field_1587;
            const var117 = var115 & 65535;
            const var118 = arg0.method_499();
            const var119 = ((var118 & 7) * Math.PI) / 4;
            let var120 = (var118 >> 3) & 15;
            if (var120 === 15) {
                var120 = -1;
            }
            const var121 = ((var118 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var114, var116, var117, var119, var120, var121, this, 2, var10);
            var8 ^= UpdateMask.field_2967;
        }
        if ((var8 & UpdateMask.field_2945) !== 0) {
            const var122 = arg0.method_509();
            if (var122 === 65535) {
                this.method_2337(undefined);
            } else if (var122 < 32768) {
                this.method_2338(var122);
            } else {
                this.method_2337(var122 - 32768);
            }

            var8 ^= UpdateMask.field_2945;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3997 = var8;
            return arg1;
        }
    }

    // 783 obf: bootstrap.bze._nph
    method_2031(): boolean {
        if (this.field_4006 !== null && this.field_4006.method_1881() === true) {
            const var1 = (this.field_4006.method_1882 as ((arg0: unknown, arg1: unknown) => unknown) & typeof this.field_4006.method_1882)(
                (this.field_2814 as typeof this.field_2814 & { gameState: unknown }).gameState,
                (this.field_2814 as typeof this.field_2814 & { gameState: unknown }).gameState
            );
            if (var1 === undefined || var1 === null) {
                return false;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bze._je
    method_1664(): void;
    method_1664(this: NPCEntity): void {
        let var1 = this.field_4006;
        if (var1 !== null && var1.method_1881() === true) {
            var1 = (var1.method_1882 as ((arg0: unknown, arg1: unknown) => unknown) & typeof var1.method_1882)(
                (this.field_2814 as typeof this.field_2814 & { gameState: unknown }).gameState,
                (this.field_2814 as typeof this.field_2814 & { gameState: unknown }).gameState
            ) as {
                method_1861: () => number;
                method_1881: () => unknown;
                method_1882: () => unknown;
                method_1865: () => unknown;
                method_1866: () => unknown;
                method_1867: () => unknown;
            } | null;
        }
        if (var1 !== undefined && var1 !== null) {
            const var2 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1138.field_634, this.method_2400());
            if (var2 !== null) {
                const var3 = this.method_2393().method_2062();
                if (var3 !== null) {
                    const var4 = var3.method_2037();
                    let var5 = (var1 as typeof var1 & { method_1872: () => number }).method_1872();
                    if (var4 === -1 || var3.method_2040()) {
                        var5 = (var1 as typeof var1 & { method_1870: () => number }).method_1870();
                    } else if (var4 === (var2 as typeof var2 & { method_2358: () => unknown }).method_2358() || var4 === (var2 as typeof var2 & { method_2359: () => unknown }).method_2359() || var4 === (var2 as typeof var2 & { method_2360: () => unknown }).method_2360() || var4 === (var2 as typeof var2 & { method_2361: () => unknown }).method_2361()) {
                        var5 = (var1 as typeof var1 & { method_1873: () => number }).method_1873();
                    } else if (var4 === (var2 as typeof var2 & { method_2362: () => unknown }).method_2362() || var4 === (var2 as typeof var2 & { method_2363: () => unknown }).method_2363() || var4 === (var2 as typeof var2 & { method_2364: () => unknown }).method_2364() || var4 === (var2 as typeof var2 & { method_2365: () => unknown }).method_2365()) {
                        var5 = (var1 as typeof var1 & { method_1871: () => number }).method_1871();
                    }

                    if (this.field_1659 === 0 && var5 >= 0) {
                        const var6 = (
                            SoundSystem.method_1624 as ((
                                arg0: number,
                                arg1: typeof var5,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: NPCEntity,
                                arg6: number,
                                arg7: { field_1489: number; maxDistance: number },
                                arg8: number[],
                                arg9: number
                            ) => { method_1396: () => number } | undefined) &
                                typeof SoundSystem.method_1624
                        )(
                            SoundType.field_1475,
                            var5,
                            1,
                            (var1 as typeof var1 & { method_1876: () => number }).method_1876(),
                            SubBussType.field_1458,
                            this,
                            SoundShape.field_1560,
                            {
                                field_1489: (var1 as typeof var1 & { method_1875: () => number }).method_1875(),
                                maxDistance: (var1 as typeof var1 & { method_1874: () => number }).method_1874()
                            },
                            (this.method_1337() as { method_1432: () => number[] }).method_1432(),
                            this.method_1628()
                        );
                        if (var6 !== undefined) {
                            (var6 as typeof var6 & { start: () => void }).start();
                            (this.method_1668 as ((arg0: unknown) => void) & typeof this.method_1668)(var6);
                        }
                    }
                }
            }
        }
        this.method_1666();
    }

    // 783 obf: bootstrap.bze._npj
    method_2397(): number;
    method_2397(this: NPCEntity): number {
        if (this.field_4006 === null || this.field_1766 === undefined) {
            return (PathingEntity as typeof PathingEntity & { field_2838: number }).field_2838;
        }
        let var1 = 0;
        if ((this.field_2814 as typeof this.field_2814 & { field_3509: { method_3829: (arg0: NPCEntity) => unknown } }).field_3509.method_3829(this)) {
            var1 += 2048;
        }
        if (!this.method_2282()) {
            var1++;
        }
        if (this.method_2286().method_2295()) {
            var1 += 2;
        }
        var1 += (5 - this.method_1862()) << 2;
        const var2 = (this.field_2814.field_1691 as { method_1701: (arg0: unknown) => void } & { method_2499: () => number }).method_2499();
        if (var2 === class_15.field_2969) {
            if (this.field_4006.method_1865()) {
                var1 += 64;
            } else {
                var1 += 128;
            }
        } else if (var2 === class_15.field_2970) {
            if (this.field_4006.method_1865()) {
                var1 += 32;
            } else {
                var1 += 64;
            }
        }

        if (this.field_4006.method_1866()) {
            var1 += 1024;
        } else if (!this.field_4006.method_1867()) {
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
