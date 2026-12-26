import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_123 } from '../../../unidentified/class_123';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';

import type { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ObjTypeCustomisation } from '../../../game/runetek5/config/objtype/ObjTypeCustomisation';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { PlayerModel } from '../../../game/runetek5/player/PlayerModel';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// Candidate method: _oiy = getHeadIcons
// Candidate method: _ojc = setHeadIcons

// 855 obf: bootstrap.bxj.c
const field_5968 = false;
// 855 obf: bootstrap.bxj.b
const field_5969 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1293'
    | 'method_1345'
    | 'method_2996'
    | 'method_3009'
    | 'method_2847'
    | 'method_2478'
    | 'method_2844'
    | 'method_2480'
    | 'method_2845'
    | 'method_2846'
    | 'method_1736'
    | 'method_2986'
    | 'method_1846'
    | 'method_3007'
    | 'method_3037'
> = PathingEntity;
// 855 obf: bootstrap.bxj
export class PlayerEntity extends PlayerEntityBase {
    // 855 obf: bootstrap.bxj._vlu
    field_3304: {
        method_3063: (
            arg0: { method_3082: () => unknown[]; field_3305: unknown; field_3306: unknown },
            arg1: ({ field_3294: number; field_3098: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: number[],
            arg5: boolean,
            arg6: number
        ) => void;
        method_2847: (arg0: unknown) => { method_976: () => unknown };
        method_3062: (arg0: boolean) => boolean;
        method_2478: () => Model | null;
        method_2844: (arg0: unknown) => ModelRT7 | null | undefined;
        method_2480: () => Model | null;
        method_2845: (arg0: unknown) => void;
        method_2846: () => void;
    } | null;
    // 855 obf: bootstrap.bxj._vlw
    field_3307: boolean;
    // 855 obf: bootstrap.bxj._vlx
    field_3308: boolean;
    // 855 obf: bootstrap.bxj._vlz
    field_3309: number;
    // 855 obf: bootstrap.bxj._dvg
    team: number;
    // 855 obf: bootstrap.bxj._vma
    field_3310: number;
    // 855 obf: bootstrap.bxj._vmc
    field_3311: number;
    // 855 obf: bootstrap.bxj._vme
    field_3312: number;
    // 855 obf: bootstrap.bxj._vmg
    field_3313: number;
    // 855 obf: bootstrap.bxj._vmh
    field_3314: boolean;
    // 855 obf: bootstrap.bxj._vmi
    field_3315: number;
    // 855 obf: bootstrap.bxj._vmk
    field_3316: number;
    // 855 obf: bootstrap.bxj._vml
    field_3317: number;
    // 855 obf: bootstrap.bxj._vmn
    field_3318: number;
    // 855 obf: bootstrap.bxj._vmp
    field_3319: number;
    // 855 obf: bootstrap.bxj._vmq
    field_3320: number;
    // 855 obf: bootstrap.bxj._vms
    field_3321: number;
    // 855 obf: bootstrap.bxj._vmt
    field_3322: boolean;
    // 855 obf: bootstrap.bxj._vmv
    field_3323: number;
    // 855 obf: bootstrap.bxj._vmw
    headIconIDs: Float32Array;
    // 855 obf: bootstrap.bxj._vmx
    headIconSubIDs: Float32Array;
    // 855 obf: bootstrap.bxj._vmy
    headIconSprites: (null | undefined)[];
    // 855 obf: bootstrap.bxj._vna
    field_3324: unknown;

    // 855 obf: bootstrap.bxj.<init>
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
        arg0.field_127 = EntityType.field_1111;
        super(arg0);
        this.field_3304 = null;
        this.field_3307 = false;
        this.field_3308 = false;
        this.field_3309 = PlayerGroupMembershipStatus.field_3159;
        this.team = 0;
        this.field_3310 = -1;
        this.field_3311 = -1;
        this.field_3312 = -1;
        this.field_3313 = -1;
        this.field_3314 = false;
        this.field_3315 = 0;
        this.field_3316 = 0;
        this.field_3317 = 255;
        this.field_3318 = 0;
        this.field_3319 = 0;
        this.field_3320 = -1;
        this.field_3321 = 0;
        this.field_3322 = false;
        this.field_3323 = 8;
        this.headIconIDs = new Float32Array(this.field_3323);
        for (let var1 = 0; var1 < this.headIconIDs.length; var1++) {
            this.headIconIDs[var1] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.field_3323);
        for (let var2 = 0; var2 < this.headIconSubIDs.length; var2++) {
            this.headIconSubIDs[var2] = -1;
        }
        this.headIconSprites = new Array<null | undefined>(this.field_3323);
        this.field_3324 = undefined;
    }

    // 855 obf: bootstrap.bxj._vnc
    method_2286(): unknown {
        return this.field_3304;
    }

    // 855 obf: bootstrap.bxj._hkc
    method_1293(): number {
        return -this.method_1153() - 1;
    }

    // 855 obf: bootstrap.bxj._vne
    method_3076(): boolean {
        return this.field_3307;
    }

    // 855 obf: bootstrap.bxj._vng
    method_1345(): boolean {
        return this.field_3308;
    }

    // 855 obf: bootstrap.bxj._vnh
    method_2996(): number {
        return this.field_3309;
    }

    // 855 obf: bootstrap.bxj._lde
    method_1321(): number {
        return this.team;
    }

    // 855 obf: bootstrap.bxj._vnj
    method_1319(): number {
        return this.field_3318;
    }

    // 855 obf: bootstrap.bxj._vnk
    method_1340(): number {
        return this.field_3319;
    }

    // 855 obf: bootstrap.bxj._vnl
    method_1320(): number {
        return this.field_3320;
    }

    // 855 obf: bootstrap.bxj._vnn
    method_1341(): number {
        return this.field_3321;
    }

    // 855 obf: bootstrap.bxj._oiu
    method_2920(): unknown {
        return VarDomainType.field_1111;
    }

    // 855 obf: bootstrap.bxj._vno
    method_1342(): unknown {
        return this.field_3324;
    }

    // 855 obf: bootstrap.bxj._oiy
    method_3009(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.headIconSprites.length; var1++) {
            if (this.headIconIDs[var1] === -1) {
                this.headIconSprites[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.method_1126(this.headIconSubIDs[var1], true)!;
            if (var2 === null) {
                this.headIconSprites[var1] = null;
            } else if (var2 === undefined) {
                this.headIconSprites[var1] = undefined;
            } else {
                this.headIconSprites[var1] = var2[this.headIconIDs[var1]] as null | undefined;
            }
        }
        return this.headIconSprites;
    }

    // 855 obf: bootstrap.bxj._vnq
    method_3049(): boolean {
        return this.field_3322;
    }

    // 855 obf: bootstrap.bxj._okj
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
                                method_3083: () => number;
                            }
                        ).method_3083(),
                field_3189: this.field_3189
            })
        );
    }

    // 855 obf: bootstrap.bxj._vnr
    method_3048(): boolean {
        const var1 = (this.field_3189 as typeof this.field_3189 & { field_2749: unknown }).field_2749;
        const var2 = (
            this.field_3189 as typeof this.field_3189 & { field_3325: { getPublicChatFilter: () => number } }
        ).field_3325.getPublicChatFilter();
        if (var2 === PublicChatMode.field_2701 || var2 === PublicChatMode.field_3291 || (var2 === PublicChatMode.field_3290 && (var1 as { method_2457: (arg0: unknown) => boolean }).method_2457(this.method_1166()))) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bxj._mee
    method_1764(): void {
        this.method_3015();
    }

    // 855 obf: bootstrap.bxj._vnt
    method_3078(arg0: Packet): boolean;
    method_3078(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_3314;
        this.field_3314 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1318();
        this.method_3021(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_2989(arg0.method_661(true));
        } else {
            (this.method_2989 as ((arg0: undefined) => void) & typeof this.method_2989)(undefined);
        }
        if (var7) {
            this.method_2990(arg0.method_661(true));
        } else {
            this.method_2990(undefined);
        }
        this.field_3322 = arg0.method_145() === 1;
        if ((this.field_3189 as typeof this.field_3189 & { clientParameters: { field_3326: { value: unknown } } }).clientParameters.field_3326.value === ModeWhere.field_1122 && (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_1152: () => number }).method_1152() >= 2) {
            this.field_3322 = false;
        }
        if (!this.method_3080(arg0, var2)) {
            return false;
        }
        this.method_2987(arg0.method_661());
        this.method_2988(this.getDisplayName());
        if (this === this.field_3189.method_1149().method_1150()) {
            (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_2987: (arg0: unknown) => void }).method_2987(
                this.getDisplayName()
            );
        }
        this.method_2476();
        this.field_3318 = arg0.g1();
        if (var4) {
            this.field_3321 = arg0.method_142();
            if (this.field_3321 === 65535) {
                this.field_3321 = -1;
            }
            this.field_3319 = this.field_3318;
            this.field_3320 = -1;
        } else {
            this.field_3321 = 0;
            this.field_3319 = arg0.g1();
            this.field_3320 = arg0.g1();
            if (this.field_3320 === 255) {
                this.field_3320 = -1;
            }
        }
        this.field_3315 = arg0.g1();
        if (this.field_3315 != 0) {
            this.field_3310 = arg0.method_142();
            this.field_3311 = arg0.method_142();
            this.field_3312 = arg0.method_142();
            this.field_3313 = arg0.method_142();
            this.field_3317 = arg0.g1();
        } else {
            this.field_3310 = -1;
            this.field_3311 = -1;
            this.field_3312 = -1;
            this.field_3313 = -1;
            this.field_3317 = -1;
        }
        return true;
    }

    // 855 obf: bootstrap.bxj._ojc
    method_3079(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.headIconSprites.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.headIconIDs[var2] = arg0.g1();
                this.headIconSubIDs[var2] = arg0.method_142();
            } else {
                this.headIconIDs[var2] = -1;
                this.headIconSubIDs[var2] = -1;
            }
        }
    }

    // 855 obf: bootstrap.bxj._vnv
    method_3080(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_3189.field_1322 as { method_2287: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } } & {
                method_3084: () => class_123;
            }
        ).method_3084();
        const var3 = var2.method_3082();
        const var4 = new Array<{ field_3294: number } | { field_3098: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_3305) {
                const var8 = arg0.g1();
                if (var8 === 0) {
                    var4[var7] = undefined;
                    continue;
                }
                const var9 = arg0.g1();
                let var10 = (var8 << 8) + var9;
                if (var7 === 0 && var10 === 65535) {
                    var1 = arg0.gSmart2or4null();
                    this.team = arg0.g1();
                    break;
                }
                if (var10 >= 16384) {
                    var10 = var10 - 16384;
                    var4[var7] = { field_3294: var10 };
                    const var11 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_1321();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_3098: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_142();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_3306) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_3299: var6[var15],
                        field_3327: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_3189.field_1322.getGraphicsDefaults() as { method_3046: () => unknown } & { method_3058: () => unknown }
        ).method_3058();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        const var20 = new Array<number>(10);
        const var21 = (
            this.field_3189.field_1322.getGraphicsDefaults() as { method_3046: () => unknown } & { method_3060: () => unknown }
        ).method_3060();
        for (let var22 = 0; var22 < 10; var22++) {
            let var23 = arg0.g1();
            if ((var21 as { length: number }).length < 1 || var23 < 0 || var23 >= (var21 as { length: number }[][])[var22][0].length) {
                var23 = 0;
            }
            var20[var22] = var23;
        }
        this.method_3010(arg0.method_142());
        if (this.field_3304 === null) {
            (this.field_3304 as typeof this.field_3304 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1634: { method_1317: (arg0: number, arg1: number) => unknown };
                    field_2016: unknown;
                    field_3298: { method_3046: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_3189 as typeof this.field_3189 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1634: this.field_3189.field_1634,
                field_2016: this.field_3189.field_2016,
                field_3298: this.field_3189.field_1322.getGraphicsDefaults()
            });
        }
        (
            this.field_3304!.method_3063 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: typeof var20,
                arg5: boolean,
                arg6: number
            ) => void
        )(var2, var4, var5, var16, var20, arg1 === 1, var1);
        if (var1 !== -1) {
            const var24 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_339.field_330, var1);
            this.field_3324 = var24;
            if (var24 === null) {
                return false;
            }
            this.method_3021((var24 as typeof var24 & { method_1318: () => number }).method_1318());
        } else {
            this.field_3324 = undefined;
        }
        const var25 = (this.method_1318() * MapConstants.field_1418) / 2;
        const var26 = (this.method_1318() * MapConstants.field_1418) / 2;
        this.method_1822(AABB(new Float32Array([-var25, 0, -var26]), new Float32Array([var25, MapConstants.field_1431, var26])));
        this.method_1764();
        return true;
    }

    // 855 obf: bootstrap.bxj._vnz
    method_2476(): void {
        this.field_3307 = (
            this.field_3189 as typeof this.field_3189 & { field_2749: { method_2457: (arg0: unknown) => boolean } }
        ).field_2749.method_2457(this.method_1166());
    }

    // 855 obf: bootstrap.bxj._oke
    method_2847(): { method_976: () => unknown } | null {
        if (this.field_3304 === null) {
            return null;
        }
        const var1 = this.field_3304.method_2847(this.field_3189.field_129);
        if (this.field_3304.method_3062(true) && var1 !== null && var1.method_976() !== null) {
            this.method_1822(AABB(var1.method_976() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 855 obf: bootstrap.bxj._kjm
    method_2478(): Model | null {
        if (this.field_3304 === null) {
            return null;
        }
        return this.field_3304.method_2478();
    }

    // 855 obf: bootstrap.bxj._oki
    method_2844(): ModelRT7 | null | undefined {
        if (this.field_3304 === null) {
            return null;
        }
        return this.field_3304.method_2844(this.field_3189.field_129);
    }

    // 855 obf: bootstrap.bxj._kjp
    method_2480(): Model | null {
        if (this.field_3304 === null) {
            return null;
        }
        return this.field_3304.method_2480();
    }

    // 855 obf: bootstrap.bxj._qau
    method_2845(arg0: unknown): void {
        this.field_3304!.method_2845(arg0);
    }

    // 855 obf: bootstrap.bxj._qav
    method_2846(): void {
        this.field_3304!.method_2846();
    }

    // 855 obf: bootstrap.bxj._ja
    method_1736(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1736(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_3020(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1834()) {
            return;
        }
        if (ReflectionManager.method_910()) {
            if (!this.field_2136) {
                this.field_2136 = (this.method_1814() as { method_1907: (arg0: PlayerEntity) => boolean }).method_1907(this);
            }
            if (!this.method_1836()) {
                this.method_1835(false);
                return;
            }
        }
    }

    // 855 obf: bootstrap.bxj._okk
    method_3081(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3205) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3213) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 855 obf: bootstrap.bxj._okl
    method_2986(
        arg0: Packet,
        arg1?: {
            // 855 obf: bootstrap._vob
            field_3300: number;
            // 855 obf: bootstrap._hx
            field_1958: AnimationDependencies;
            // 855 obf: bootstrap._vod
            field_3301: Packet;
            // 855 obf: bootstrap._vof
            field_3302: Packet;
            // 855 obf: bootstrap._vog
            field_3303: Packet | undefined;
        }
    ): unknown;
    method_2986(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 855 obf: bootstrap._vob
            field_3300: number;
            // 855 obf: bootstrap._hx
            field_1958: AnimationDependencies;
            // 855 obf: bootstrap._vod
            field_3301: Packet;
            // 855 obf: bootstrap._vof
            field_3302: Packet;
            // 855 obf: bootstrap._vog
            field_3303: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_1153();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 855 obf: bootstrap._vob
                      field_3300: number;
                      // 855 obf: bootstrap._hx
                      field_1958: AnimationDependencies;
                      // 855 obf: bootstrap._vod
                      field_3301: Packet;
                      // 855 obf: bootstrap._vof
                      field_3302: Packet;
                      // 855 obf: bootstrap._vog
                      field_3303: Packet | undefined;
                  }
                | undefined;
            arg1!.field_3300 = this.method_3081(arg0);
            arg1!.field_1958 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3300;
        let var9 = true;
        const var10 = arg1!.field_1958;
        if ((var8 & UpdateMask.field_3209) !== 0) {
            arg0.method_678();
            arg0.method_679();
            arg0.method_142();
            var8 ^= UpdateMask.field_3209;
        }
        if ((var8 & UpdateMask.field_3210) !== 0) {
            let var11 = arg0.method_688();
            if (var11 === 65535) {
                var11 = -1;
            }
            const var12 = arg0.method_708();
            let var13 = var12 >> 16;
            var13 <<= MapConstants.field_1419;
            const var14 = var12 & 65535;
            const var15 = arg0.method_677();
            const var16 = ((var15 & 7) * Math.PI) / 4;
            let var17 = (var15 >> 3) & 15;
            if (var17 === 15) {
                var17 = -1;
            }
            const var18 = ((var15 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2490.method_3085(var11, var13, var14, var16, var17, var18, this, 1, var10);
            var8 ^= UpdateMask.field_3210;
        }
        if ((var8 & UpdateMask.field_3199) !== 0) {
            const var19 = new Array<number>(MoveSpeed.field_2500);
            for (let var20 = 0; var20 < MoveSpeed.field_2500; var20++) {
                var19[var20] = arg0.gSmart2or4null();
            }
            const var21 = arg0.g1();
            this.method_3039(var19, var21, var10);
            var8 ^= UpdateMask.field_3199;
        }
        if ((var8 & UpdateMask.field_3202) !== 0) {
            const var22 = AngleConversion.method_311(arg0.method_688());
            this.method_2955(var22);
            var8 ^= UpdateMask.field_3202;
        }
        if ((var8 & UpdateMask.field_3217) !== 0) {
            let var23: boolean = true;

            if (arg1!.field_3301 === undefined) {
                var1 = arg0.method_667();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3301;
            }
            const var24: Record<string, unknown> = {};
            const var25: {
                // 855 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_664;
            const var26 = var3.g1.call(var3);
            for (let var27 = 0; var27 < var26; var27++) {
                const var4: {
                    // 855 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_679())!;
                var5 = var3.method_142.call(var3);
                const var28: {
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
                ).method_1999(VarDomainType.field_1111, var5);
                if (var28 === null) {
                    if (arg1!.field_3302 === undefined) {
                        arg1!.field_3301 = Packet(var1);
                        var3.setPos(var2 as number);
                        var25.call(var3, arg1!.field_3301.getData(), 0, var1);
                    }
                    arg1!.field_3301.setPos(0);
                    var23 = false;
                    var9 = false;
                    break;
                }
                if (var28 === undefined || var28.method_2774().field_2169 !== var4) {
                    throw new Error('1647 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var24[var5] = var6;
            }
            if (var23) {
                const var29 = this.method_2991() as {
                    // 855 obf: bootstrap._mpz
                    method_2919: (arg0: number, arg1: undefined) => void;

                    // 855 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var24) {
                    (
                        var29.method_2919 as ((arg0: string, arg1: undefined) => void) & typeof var29.method_2919 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var29.method_2919)
                    )(var5, var24[var5]);
                }
                var8 ^= UpdateMask.field_3217;
            }
        }
        if ((var8 & UpdateMask.field_3201) !== 0) {
            const var30 = arg0.g1();
            if (var30 > 0) {
                for (let var31 = 0; var31 < var30; var31++) {
                    let var32: number = -1;
                    let var33 = -1;
                    let var34 = -1;
                    let var35 = arg0.method_652();
                    if (var35 === 32767) {
                        var35 = arg0.method_652();
                        var33 = arg0.method_652();
                        var32 = arg0.method_652();
                        var34 = arg0.method_652();
                    } else if (var35 !== 32766) {
                        var33 = arg0.method_652();
                    } else {
                        var35 = -1;
                        var33 = arg0.g1();
                    }

                    const var36 = arg0.method_652();
                    this.method_3003().method_2943(var35, var33, var32, var34, this.field_3189.field_1322.method_2287(), var36);
                }
            }
            const var37 = arg0.method_678();
            if (var37 > 0) {
                for (let var38 = 0; var38 < var37; var38++) {
                    const var39 = arg0.method_652();
                    const var40 = arg0.method_652();
                    if (var40 !== 32767) {
                        const var41 = arg0.method_652();
                        const var42 = arg0.method_678();
                        const var43 = var40 > 0 ? arg0.g1() : var42;
                        this.method_3003().method_2948({
                            id: var39,
                            field_1663: var41 + this.field_3189.field_1322.method_2287(),
                            field_3167: var42,
                            field_3168: var43,
                            duration: var40
                        });
                    } else {
                        this.method_3003().method_2947(var39);
                    }
                }
            }
            var8 ^= UpdateMask.field_3201;
        }
        if ((var8 & UpdateMask.field_3219) !== 0) {
            const var44: string = arg0.method_661();
            const var45 = arg0.g1();
            if ((var45 & 1) !== 0) {
                (
                    this.field_3189 as typeof this.field_3189 & {
                        field_3325: {
                            addChat: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_3325.addChat(ChatType.field_2701, var45, this.method_1339(true), this.method_1166(), this.getDisplayName(), var44);
            }
            this.method_3077(var44, 0, 0);
            var8 ^= UpdateMask.field_3219;
        }
        if ((var8 & UpdateMask.field_3212) !== 0) {
            let var46 = arg0.method_686();
            if (var46 === 65535) {
                var46 = -1;
            }
            const var47 = arg0.g4s();
            let var48 = var47 >> 16;
            var48 <<= MapConstants.field_1419;
            const var49 = var47 & 65535;
            const var50 = arg0.method_679();
            const var51 = ((var50 & 7) * Math.PI) / 4;
            let var52 = (var50 >> 3) & 15;
            if (var52 === 15) {
                var52 = -1;
            }
            const var53 = ((var50 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2490.method_3085(var46, var48, var49, var51, var52, var53, this, 2, var10);
            var8 ^= UpdateMask.field_3212;
        }
        if ((var8 & UpdateMask.field_3220) !== 0) {
            const var54 = arg0.method_682();
            const var55 = arg0.method_682();
            const var56 = arg0.method_145();
            const var57 = arg0.g1();
            const var58 = arg0.method_686();
            const var59 = arg0.method_686();
            var8 ^= UpdateMask.field_3220;
        }
        if ((var8 & UpdateMask.field_3206) !== 0) {
            this.field_3309 = arg0.method_679();
            var8 ^= UpdateMask.field_3206;
        }
        if ((var8 & UpdateMask.field_3214) !== 0) {
            arg0.method_679();
            arg0.method_142();
            arg0.method_142();
            arg0.method_687();
            var8 ^= UpdateMask.field_3214;
        }
        if ((var8 & UpdateMask.field_3200) !== 0) {
            const var60 = arg0.method_687();
            if (var60 === 65535) {
                this.method_2951(undefined);
            } else if (var60 < 32768) {
                this.method_2952(var60);
            } else {
                this.method_2951(var60 - 32768);
            }

            var8 ^= UpdateMask.field_3200;
        }
        if ((var8 & UpdateMask.field_3218) !== 0) {
            let var61: boolean = true;

            if (arg1!.field_3302 === undefined) {
                var1 = arg0.method_667();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3302;
            }
            const var62: Record<string, unknown> = {};
            const var63: {
                // 855 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_664;
            const var64 = var3.g1.call(var3);
            for (let var65 = 0; var65 < var64; var65++) {
                const var4: {
                    // 855 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_679())!;
                var5 = var3.method_142.call(var3);
                const var66: {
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
                ).method_1999(VarDomainType.field_1111, var5);
                if (var66 === null) {
                    if (arg1!.field_3302 === undefined) {
                        arg1!.field_3302 = Packet(var1);
                        var3.setPos(var2 as number);
                        var63.call(var3, arg1!.field_3302.getData(), 0, var1);
                    }
                    arg1!.field_3302.setPos(0);
                    var61 = false;
                    var9 = false;
                    break;
                }
                if (var66 === undefined || var66.method_2774().field_2169 !== var4) {
                    throw new Error('1648 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var62[var5] = var6;
            }
            if (var61) {
                const var67 = this.method_2991() as {
                    // 855 obf: bootstrap._mpz
                    method_2919: (arg0: number, arg1: undefined) => void;

                    // 855 obf: bootstrap.clear
                    clear: () => void;
                };
                var67.clear();
                for (var5 in var62) {
                    (
                        var67.method_2919 as ((arg0: string, arg1: undefined) => void) & typeof var67.method_2919 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var67.method_2919)
                    )(var5, var62[var5]);
                }
                var8 ^= UpdateMask.field_3218;
            }
        }
        if ((var8 & UpdateMask.field_3203) !== 0) {
            let var68 = arg0.method_142();
            if (var68 === 65535) {
                var68 = -1;
            }
            const var69 = arg0.method_708();
            let var70 = var69 >> 16;
            var70 <<= MapConstants.field_1419;
            const var71 = var69 & 65535;
            const var72 = arg0.method_679();
            const var73 = ((var72 & 7) * Math.PI) / 4;
            let var74 = (var72 >> 3) & 15;
            if (var74 === 15) {
                var74 = -1;
            }
            const var75 = ((var72 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2490.method_3085(var68, var70, var71, var73, var74, var75, this, 0, var10);
            var8 ^= UpdateMask.field_3203;
        }
        if ((var8 & UpdateMask.field_3208) !== 0) {
            const var76: string = arg0.method_661();
            if (this === this.field_3189.method_1149().method_1150()) {
                (
                    this.field_3189 as typeof this.field_3189 & {
                        field_3325: {
                            addChat: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_3325.addChat(ChatType.field_2701, 0, this.method_1339(true), this.method_1166(), this.getDisplayName(), var76);
            }
            this.method_3077(var76, 0, 0);
            var8 ^= UpdateMask.field_3208;
        }
        if ((var8 & UpdateMask.field_3211) !== 0) {
            const var77 = arg0.method_679();
            const var78 = Packet(var77);
            arg0.method_664(var78.getData(), 0, var77);
            this.method_3079(var78);
            (
                this.field_3189 as typeof this.field_3189 & { field_1583: { method_3086: (arg0: number, arg1: Packet) => void } }
            ).field_1583.method_3086(var7, var78);
            var8 ^= UpdateMask.field_3211;
        }
        if ((var8 & UpdateMask.field_3215) !== 0) {
            this.field_3308 = arg0.method_678() == 1;
            var8 ^= UpdateMask.field_3215;
        }
        if ((var8 & UpdateMask.field_3198) !== 0) {
            if (arg1!.field_3303 === undefined) {
                const var79 = arg0.method_677();
                arg1!.field_3303 = Packet(var79);
                arg0.method_719(arg1!.field_3303.getData(), 0, var79);
            }
            if (!this.method_3078(arg1!.field_3303)) {
                arg1!.field_3303.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_3189 as typeof this.field_3189 & { field_1583: { method_3087: (arg0: number, arg1: Packet) => void } }
                ).field_1583.method_3087(var7, arg1!.field_3303);
                arg1!.field_3303 = undefined;
                var8 ^= UpdateMask.field_3198;
            }
        }
        if ((var8 & UpdateMask.field_3216) !== 0) {
            let var80 = arg0.method_686();
            if (var80 === 65535) {
                var80 = -1;
            }
            const var81 = arg0.method_708();
            let var82 = var81 >> 16;
            var82 <<= MapConstants.field_1419;
            const var83 = var81 & 65535;
            const var84 = arg0.g1();
            const var85 = ((var84 & 7) * Math.PI) / 4;
            let var86 = (var84 >> 3) & 15;
            if (var86 === 15) {
                var86 = -1;
            }
            const var87 = ((var84 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2490.method_3085(var80, var82, var83, var85, var86, var87, this, 3, var10);
            var8 ^= UpdateMask.field_3216;
        }
        if ((var8 & UpdateMask.field_3204) !== 0) {
            this.method_3002(
                arg0.method_682(),
                arg0.method_145(),
                arg0.method_682(),
                arg0.method_145(),
                arg0.method_687(),
                arg0.method_687(),
                AngleConversion.method_311(arg0.method_688())
            );
            var8 ^= UpdateMask.field_3204;
        }
        if ((var8 & UpdateMask.field_3221) !== 0) {
            let var88 = arg0.method_687();
            if (var88 === 65535) {
                var88 = -1;
            }
            const var89 = arg0.method_709();
            let var90 = var89 >> 16;
            var90 <<= MapConstants.field_1419;
            const var91 = var89 & 65535;
            const var92 = arg0.method_678();
            const var93 = ((var92 & 7) * Math.PI) / 4;
            let var94 = (var92 >> 3) & 15;
            if (var94 === 15) {
                var94 = -1;
            }
            const var95 = ((var92 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2490.method_3085(var88, var90, var91, var93, var94, var95, this, 4, var10);
            var8 ^= UpdateMask.field_3221;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3300 = var8;
            return arg1;
        }
    }

    // 855 obf: bootstrap.bxj._jl
    method_1846(): void;
    method_1846(this: PlayerEntity): void {
        const var1 = this.method_3012();
        if (var1 !== null) {
            const var2 = this.method_3004().method_1760();
            if (var2 !== null) {
                const var3 = var2.method_1706();
                let var4 = this.field_3312;
                if (var3 === -1 || var2.method_1709()) {
                    var4 = this.field_3310;
                } else if (var3 === (var1 as typeof var1 & { method_2971: () => unknown }).method_2971() || var3 === (var1 as typeof var1 & { method_2972: () => unknown }).method_2972() || var3 === (var1 as typeof var1 & { method_2973: () => unknown }).method_2973() || var3 === (var1 as typeof var1 & { method_2974: () => unknown }).method_2974()) {
                    var4 = this.field_3313;
                } else if (var3 === (var1 as typeof var1 & { method_2975: () => unknown }).method_2975() || var3 === (var1 as typeof var1 & { method_2976: () => unknown }).method_2976() || var3 === (var1 as typeof var1 & { method_2977: () => unknown }).method_2977() || var3 === (var1 as typeof var1 & { method_2978: () => unknown }).method_2978()) {
                    var4 = this.field_3311;
                }

                if (this.field_2097 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1684 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1941: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1471: () => number } | undefined) &
                            typeof SoundSystem.method_1684
                    )(
                        SoundType.field_1676,
                        var4,
                        1,
                        this.field_3317,
                        SubBussType.field_1714,
                        this,
                        this.field_3315 + this.field_3316 > 0 ? SoundShape.field_1696 : SoundShape.field_1700,
                        {
                            field_1941: 1,
                            maxDistance: this.field_3315 + this.field_3316
                        },
                        (this.method_1336() as { method_1335: () => number[] }).method_1335(),
                        this.method_1151()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1850 as ((arg0: unknown) => void) & typeof this.method_1850)(var5);
                    }
                }
            }
        }
        this.method_1848();
    }

    // 855 obf: bootstrap.bxj._oky
    method_3007(): number;
    method_3007(this: PlayerEntity): number {
        if (this.field_3322) {
            return (PathingEntity as typeof PathingEntity & { field_2492: number }).field_2492;
        }
        const var1 = this.field_3189.method_1149();
        if (var1 !== undefined && var1.method_1150() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_3008()) {
            var2++;
        }
        if (this.method_3003().method_2942()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1318()) << 2;
        if (this.field_3309 !== PlayerGroupMembershipStatus.field_3159 || this.field_3308) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_3189.field_2774 as { method_2397: (arg0: unknown) => void } & { method_2402: () => number }
            ).method_2402();
            if (var3 === DrawOrder.field_2471) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        if (var1 !== undefined && (var1 as typeof var1 & { method_3088: () => number }).method_3088() === this.method_1293()) {
            var2 += 2047;
        }
        return var2 + 1;
    }

    // 855 obf: bootstrap.bxj._voh
    method_3037(): boolean {
        if ((this.field_3189 as typeof this.field_3189 & { field_1583: { method_3089: () => number } }).field_1583.method_3089() > field_5969 && (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_1153: () => number }).method_1153() !== this.method_1153() && this.field_2138.method_1753() === null) {
            const var1 = this.field_2138.method_1749();
            if (var1 !== null && var1.method_1709()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
