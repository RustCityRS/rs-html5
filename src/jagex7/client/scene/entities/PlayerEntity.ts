import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_13 } from '../../../unidentified/class_13';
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

// Candidate method: _oia = getHeadIcons
// Candidate method: _oid = setHeadIcons

// 854 obf: bootstrap.le.c
const field_6630 = false;
// 854 obf: bootstrap.le.b
const field_6631 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_2624'
    | 'method_2563'
    | 'method_2118'
    | 'method_2116'
    | 'method_2064'
    | 'method_2063'
    | 'method_2066'
    | 'method_2065'
    | 'method_3099'
    | 'method_3100'
    | 'method_1467'
    | 'method_3817'
    | 'method_1483'
    | 'method_3833'
    | 'method_3861'
> = PathingEntity;
// 854 obf: bootstrap.le
export class PlayerEntity extends PlayerEntityBase {
    // 854 obf: bootstrap.le._vme
    field_4058: {
        method_3760: (
            arg0: { method_2925: () => unknown[]; field_3407: unknown; field_3406: unknown },
            arg1: ({ field_3524: number; field_3487: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: number[],
            arg5: boolean,
            arg6: number
        ) => void;
        method_2064: (arg0: unknown) => { method_89: () => unknown };
        method_3759: (arg0: boolean) => boolean;
        method_2063: () => Model | null;
        method_2066: (arg0: unknown) => ModelRT7 | null | undefined;
        method_2065: () => Model | null;
        method_3099: (arg0: unknown) => void;
        method_3100: () => void;
    } | null;
    // 854 obf: bootstrap.le._vmg
    field_4059: boolean;
    // 854 obf: bootstrap.le._vmh
    field_4060: boolean;
    // 854 obf: bootstrap.le._vmj
    field_4061: number;
    // 854 obf: bootstrap.le._dvy
    team: number;
    // 854 obf: bootstrap.le._vml
    field_4062: number;
    // 854 obf: bootstrap.le._vmn
    field_4063: number;
    // 854 obf: bootstrap.le._vmp
    field_4064: number;
    // 854 obf: bootstrap.le._vmr
    field_4065: number;
    // 854 obf: bootstrap.le._vmt
    field_4066: boolean;
    // 854 obf: bootstrap.le._vmv
    field_4067: number;
    // 854 obf: bootstrap.le._vmw
    field_4068: number;
    // 854 obf: bootstrap.le._vmy
    field_4069: number;
    // 854 obf: bootstrap.le._vmz
    field_4070: number;
    // 854 obf: bootstrap.le._vnb
    field_4071: number;
    // 854 obf: bootstrap.le._vnd
    field_4072: number;
    // 854 obf: bootstrap.le._vnf
    field_4073: number;
    // 854 obf: bootstrap.le._vnh
    field_4074: boolean;
    // 854 obf: bootstrap.le._vni
    field_4075: number;
    // 854 obf: bootstrap.le._vnj
    headIconIDs: Float32Array;
    // 854 obf: bootstrap.le._vnk
    headIconSubIDs: Float32Array;
    // 854 obf: bootstrap.le._vnl
    headIconSprites: (null | undefined)[];
    // 854 obf: bootstrap.le._vnn
    field_4076: unknown;

    // 854 obf: bootstrap.le.<init>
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
        arg0.field_435 = EntityType.field_1043;
        super(arg0);
        this.field_4058 = null;
        this.field_4059 = false;
        this.field_4060 = false;
        this.field_4061 = PlayerGroupMembershipStatus.field_2326;
        this.team = 0;
        this.field_4062 = -1;
        this.field_4063 = -1;
        this.field_4064 = -1;
        this.field_4065 = -1;
        this.field_4066 = false;
        this.field_4067 = 0;
        this.field_4068 = 0;
        this.field_4069 = 255;
        this.field_4070 = 0;
        this.field_4071 = 0;
        this.field_4072 = -1;
        this.field_4073 = 0;
        this.field_4074 = false;
        this.field_4075 = 8;
        this.headIconIDs = new Float32Array(this.field_4075);
        for (let var1 = 0; var1 < this.headIconIDs.length; var1++) {
            this.headIconIDs[var1] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.field_4075);
        for (let var2 = 0; var2 < this.headIconSubIDs.length; var2++) {
            this.headIconSubIDs[var2] = -1;
        }
        this.headIconSprites = new Array<null | undefined>(this.field_4075);
        this.field_4076 = undefined;
    }

    // 854 obf: bootstrap.le._vnp
    method_3098(): unknown {
        return this.field_4058;
    }

    // 854 obf: bootstrap.le._hjo
    method_2624(): number {
        return -this.method_2312() - 1;
    }

    // 854 obf: bootstrap.le._vnq
    method_2564(): boolean {
        return this.field_4059;
    }

    // 854 obf: bootstrap.le._vnr
    method_2563(): boolean {
        return this.field_4060;
    }

    // 854 obf: bootstrap.le._vns
    method_2118(): number {
        return this.field_4061;
    }

    // 854 obf: bootstrap.le._lcu
    method_2547(): number {
        return this.team;
    }

    // 854 obf: bootstrap.le._vnt
    method_3638(): number {
        return this.field_4070;
    }

    // 854 obf: bootstrap.le._vnu
    method_3891(): number {
        return this.field_4071;
    }

    // 854 obf: bootstrap.le._vnw
    method_3892(): number {
        return this.field_4072;
    }

    // 854 obf: bootstrap.le._vnx
    method_3893(): number {
        return this.field_4073;
    }

    // 854 obf: bootstrap.le._ohw
    method_3320(): unknown {
        return VarDomainType.field_1043;
    }

    // 854 obf: bootstrap.le._vny
    method_2562(): unknown {
        return this.field_4076;
    }

    // 854 obf: bootstrap.le._oia
    method_2116(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.headIconSprites.length; var1++) {
            if (this.headIconIDs[var1] === -1) {
                this.headIconSprites[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.method_2106(this.headIconSubIDs[var1], true)!;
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

    // 854 obf: bootstrap.le._vnz
    method_2115(): boolean {
        return this.field_4074;
    }

    // 854 obf: bootstrap.le._ojg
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
                                method_2944: () => number;
                            }
                        ).method_2944(),
                field_2833: this.field_2833
            })
        );
    }

    // 854 obf: bootstrap.le._voa
    method_3868(): boolean {
        const var1 = (this.field_2833 as typeof this.field_2833 & { field_2899: unknown }).field_2899;
        const var2 = (
            this.field_2833 as typeof this.field_2833 & { field_2900: { getPublicChatFilter: () => number } }
        ).field_2900.getPublicChatFilter();
        if (var2 === PublicChatMode.field_2865 || var2 === PublicChatMode.field_3603 || (var2 === PublicChatMode.field_3602 && (var1 as { method_3308: (arg0: unknown) => boolean }).method_3308(this.method_2331()))) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.le._meb
    method_1652(): void {
        this.method_3839();
    }

    // 854 obf: bootstrap.le._voc
    method_3894(arg0: Packet): boolean;
    method_3894(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_4066;
        this.field_4066 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_2043();
        this.method_3845(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_3819(arg0.method_111(true));
        } else {
            (this.method_3819 as ((arg0: undefined) => void) & typeof this.method_3819)(undefined);
        }
        if (var7) {
            this.method_3820(arg0.method_111(true));
        } else {
            this.method_3820(undefined);
        }
        this.field_4074 = arg0.method_113() === 1;
        if ((this.field_2833 as typeof this.field_2833 & { clientParameters: { field_2584: { value: unknown } } }).clientParameters.field_2584.value === ModeWhere.field_1063 && (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_2912: () => number }).method_2912() >= 2) {
            this.field_4074 = false;
        }
        if (!this.method_3793(arg0, var2)) {
            return false;
        }
        this.method_2789(arg0.method_111());
        this.method_3818(this.getDisplayName());
        if (this === this.field_2833.method_2311().method_2315()) {
            (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_2789: (arg0: unknown) => void }).method_2789(
                this.getDisplayName()
            );
        }
        this.method_3315();
        this.field_4070 = arg0.g1();
        if (var4) {
            this.field_4073 = arg0.method_112();
            if (this.field_4073 === 65535) {
                this.field_4073 = -1;
            }
            this.field_4071 = this.field_4070;
            this.field_4072 = -1;
        } else {
            this.field_4073 = 0;
            this.field_4071 = arg0.g1();
            this.field_4072 = arg0.g1();
            if (this.field_4072 === 255) {
                this.field_4072 = -1;
            }
        }
        this.field_4067 = arg0.g1();
        if (this.field_4067 != 0) {
            this.field_4062 = arg0.method_112();
            this.field_4063 = arg0.method_112();
            this.field_4064 = arg0.method_112();
            this.field_4065 = arg0.method_112();
            this.field_4069 = arg0.g1();
        } else {
            this.field_4062 = -1;
            this.field_4063 = -1;
            this.field_4064 = -1;
            this.field_4065 = -1;
            this.field_4069 = -1;
        }
        return true;
    }

    // 854 obf: bootstrap.le._oid
    method_3875(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.headIconSprites.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.headIconIDs[var2] = arg0.g1();
                this.headIconSubIDs[var2] = arg0.method_112();
            } else {
                this.headIconIDs[var2] = -1;
                this.headIconSubIDs[var2] = -1;
            }
        }
    }

    // 854 obf: bootstrap.le._vod
    method_3793(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_2833.field_2329 as { method_2107: () => number; getGraphicsDefaults: () => { method_2356: () => unknown } } & {
                method_2989: () => class_13;
            }
        ).method_2989();
        const var3 = var2.method_2925();
        const var4 = new Array<{ field_3524: number } | { field_3487: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_3407) {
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
                    var4[var7] = { field_3524: var10 };
                    const var11 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_2547();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_3487: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_112();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_3406) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_3928: var6[var15],
                        field_4077: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_2833.field_2329.getGraphicsDefaults() as { method_2356: () => unknown } & { method_2940: () => unknown }
        ).method_2940();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        const var20 = new Array<number>(10);
        const var21 = (
            this.field_2833.field_2329.getGraphicsDefaults() as { method_2356: () => unknown } & { method_2942: () => unknown }
        ).method_2942();
        for (let var22 = 0; var22 < 10; var22++) {
            let var23 = arg0.g1();
            if ((var21 as { length: number }).length < 1 || var23 < 0 || var23 >= (var21 as { length: number }[][])[var22][0].length) {
                var23 = 0;
            }
            var20[var22] = var23;
        }
        this.method_3834(arg0.method_112());
        if (this.field_4058 === null) {
            (this.field_4058 as typeof this.field_4058 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1662: { method_1522: (arg0: number, arg1: number) => unknown };
                    field_1679: unknown;
                    field_3893: { method_2356: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_2833 as typeof this.field_2833 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1662: this.field_2833.field_1662,
                field_1679: this.field_2833.field_1679,
                field_3893: this.field_2833.field_2329.getGraphicsDefaults()
            });
        }
        (
            this.field_4058!.method_3760 as (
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
            const var24 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_596.field_587, var1);
            this.field_4076 = var24;
            if (var24 === null) {
                return false;
            }
            this.method_3845((var24 as typeof var24 & { method_2043: () => number }).method_2043());
        } else {
            this.field_4076 = undefined;
        }
        const var25 = (this.method_2043() * MapConstants.field_982) / 2;
        const var26 = (this.method_2043() * MapConstants.field_982) / 2;
        this.method_1458(AABB(new Float32Array([-var25, 0, -var26]), new Float32Array([var25, MapConstants.field_995, var26])));
        this.method_1652();
        return true;
    }

    // 854 obf: bootstrap.le._voh
    method_3315(): void {
        this.field_4059 = (
            this.field_2833 as typeof this.field_2833 & { field_2899: { method_3308: (arg0: unknown) => boolean } }
        ).field_2899.method_3308(this.method_2331());
    }

    // 854 obf: bootstrap.le._ojb
    method_2064(): { method_89: () => unknown } | null {
        if (this.field_4058 === null) {
            return null;
        }
        const var1 = this.field_4058.method_2064(this.field_2833.field_261);
        if (this.field_4058.method_3759(true) && var1 !== null && var1.method_89() !== null) {
            this.method_1458(AABB(var1.method_89() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 854 obf: bootstrap.le._kis
    method_2063(): Model | null {
        if (this.field_4058 === null) {
            return null;
        }
        return this.field_4058.method_2063();
    }

    // 854 obf: bootstrap.le._ojf
    method_2066(): ModelRT7 | null | undefined {
        if (this.field_4058 === null) {
            return null;
        }
        return this.field_4058.method_2066(this.field_2833.field_261);
    }

    // 854 obf: bootstrap.le._kiw
    method_2065(): Model | null {
        if (this.field_4058 === null) {
            return null;
        }
        return this.field_4058.method_2065();
    }

    // 854 obf: bootstrap.le._qae
    method_3099(arg0: unknown): void {
        this.field_4058!.method_3099(arg0);
    }

    // 854 obf: bootstrap.le._qag
    method_3100(): void {
        this.field_4058!.method_3100();
    }

    // 854 obf: bootstrap.le._jh
    method_1467(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1467(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_3844(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1471()) {
            return;
        }
        if (ReflectionManager.method_344()) {
            if (!this.field_1715) {
                this.field_1715 = (this.method_1450() as { method_1712: (arg0: PlayerEntity) => boolean }).method_1712(this);
            }
            if (!this.method_1473()) {
                this.method_1472(false);
                return;
            }
        }
    }

    // 854 obf: bootstrap.le._ojh
    method_3888(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3954) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3962) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 854 obf: bootstrap.le._ojj
    method_3817(
        arg0: Packet,
        arg1?: {
            // 854 obf: bootstrap._voi
            field_4054: number;
            // 854 obf: bootstrap._ie
            field_1663: AnimationDependencies;
            // 854 obf: bootstrap._vok
            field_4055: Packet;
            // 854 obf: bootstrap._voo
            field_4056: Packet;
            // 854 obf: bootstrap._vom
            field_4057: Packet | undefined;
        }
    ): unknown;
    method_3817(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 854 obf: bootstrap._voi
            field_4054: number;
            // 854 obf: bootstrap._ie
            field_1663: AnimationDependencies;
            // 854 obf: bootstrap._vok
            field_4055: Packet;
            // 854 obf: bootstrap._voo
            field_4056: Packet;
            // 854 obf: bootstrap._vom
            field_4057: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_2312();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 854 obf: bootstrap._voi
                      field_4054: number;
                      // 854 obf: bootstrap._ie
                      field_1663: AnimationDependencies;
                      // 854 obf: bootstrap._vok
                      field_4055: Packet;
                      // 854 obf: bootstrap._voo
                      field_4056: Packet;
                      // 854 obf: bootstrap._vom
                      field_4057: Packet | undefined;
                  }
                | undefined;
            arg1!.field_4054 = this.method_3888(arg0);
            arg1!.field_1663 = new AnimationDependencies();
        }
        let var8 = arg1!.field_4054;
        let var9 = true;
        const var10 = arg1!.field_1663;
        if ((var8 & UpdateMask.field_3950) !== 0) {
            const var11 = arg0.method_191();
            if (var11 > 0) {
                for (let var12 = 0; var12 < var11; var12++) {
                    let var13: number = -1;
                    let var14 = -1;
                    let var15 = -1;
                    let var16 = arg0.method_167();
                    if (var16 === 32767) {
                        var16 = arg0.method_167();
                        var14 = arg0.method_167();
                        var13 = arg0.method_167();
                        var15 = arg0.method_167();
                    } else if (var16 !== 32766) {
                        var14 = arg0.method_167();
                    } else {
                        var16 = -1;
                        var14 = arg0.g1();
                    }

                    const var17 = arg0.method_167();
                    this.method_2117().method_3808(var16, var14, var13, var15, this.field_2833.field_2329.method_2107(), var17);
                }
            }
            const var18 = arg0.method_191();
            if (var18 > 0) {
                for (let var19 = 0; var19 < var18; var19++) {
                    const var20 = arg0.method_167();
                    const var21 = arg0.method_167();
                    if (var21 !== 32767) {
                        const var22 = arg0.method_167();
                        const var23 = arg0.method_190();
                        const var24 = var21 > 0 ? arg0.method_191() : var23;
                        this.method_2117().method_3812({
                            id: var20,
                            field_1129: var22 + this.field_2833.field_2329.method_2107(),
                            field_3934: var23,
                            field_3935: var24,
                            duration: var21
                        });
                    } else {
                        this.method_2117().method_3811(var20);
                    }
                }
            }
            var8 ^= UpdateMask.field_3950;
        }
        if ((var8 & UpdateMask.field_3968) !== 0) {
            const var25: string = arg0.method_111();
            const var26 = arg0.method_192();
            if ((var26 & 1) !== 0) {
                (
                    this.field_2833 as typeof this.field_2833 & {
                        field_2900: {
                            addChat: (
                                arg0: number,
                                arg1: unknown,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_2900.addChat(ChatType.field_2865, var26, this.method_2333(true), this.method_2331(), this.getDisplayName(), var25);
            }
            this.method_2332(var25, 0, 0);
            var8 ^= UpdateMask.field_3968;
        }
        if ((var8 & UpdateMask.field_3965) !== 0) {
            let var27 = arg0.method_199();
            if (var27 === 65535) {
                var27 = -1;
            }
            const var28 = arg0.method_220();
            let var29 = var28 >> 16;
            var29 <<= MapConstants.field_983;
            const var30 = var28 & 65535;
            const var31 = arg0.method_190();
            const var32 = ((var31 & 7) * Math.PI) / 4;
            let var33 = (var31 >> 3) & 15;
            if (var33 === 15) {
                var33 = -1;
            }
            const var34 = ((var31 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2826.method_3890(var27, var29, var30, var32, var33, var34, this, 3, var10);
            var8 ^= UpdateMask.field_3965;
        }
        if ((var8 & UpdateMask.field_3959) !== 0) {
            let var35 = arg0.method_112();
            if (var35 === 65535) {
                var35 = -1;
            }
            const var36 = arg0.method_221();
            let var37 = var36 >> 16;
            var37 <<= MapConstants.field_983;
            const var38 = var36 & 65535;
            const var39 = arg0.method_192();
            const var40 = ((var39 & 7) * Math.PI) / 4;
            let var41 = (var39 >> 3) & 15;
            if (var41 === 15) {
                var41 = -1;
            }
            const var42 = ((var39 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2826.method_3890(var35, var37, var38, var40, var41, var42, this, 1, var10);
            var8 ^= UpdateMask.field_3959;
        }
        if ((var8 & UpdateMask.field_3966) !== 0) {
            let var43: boolean = true;

            if (arg1!.field_4055 === undefined) {
                var1 = arg0.method_180();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4055;
            }
            const var44: Record<number, unknown> = {};
            const var45: {
                // 854 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_177;
            const var46 = var3.g1.call(var3);
            for (let var47 = 0; var47 < var46; var47++) {
                const var4: {
                    // 854 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_190())!;
                var5 = var3.method_112.call(var3);
                const var48: {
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
                ).method_2061(VarDomainType.field_1043, var5);
                if (var48 === null) {
                    if (arg1!.field_4056 === undefined) {
                        arg1!.field_4055 = Packet(var1);
                        var3.setPos(var2 as number);
                        var45.call(var3, arg1!.field_4055.getData(), 0, var1);
                    }
                    arg1!.field_4055.setPos(0);
                    var43 = false;
                    var9 = false;
                    break;
                }
                if (var48 === undefined || var48.method_2967().field_1921 !== var4) {
                    throw new Error('1856 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var44[var5] = var6;
            }
            if (var43) {
                const var49 = this.method_3714() as {
                    // 854 obf: bootstrap._mpo
                    method_2795: (arg0: number, arg1: undefined) => void;

                    // 854 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var44) {
                    (
                        var49.method_2795 as ((arg0: string, arg1: undefined) => void) & typeof var49.method_2795 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var49.method_2795)
                    )(var5, var44[var5]);
                }
                var8 ^= UpdateMask.field_3966;
            }
        }
        if ((var8 & UpdateMask.field_3948) !== 0) {
            const var50 = new Array<number>(MoveSpeed.field_2207);
            for (let var51 = 0; var51 < MoveSpeed.field_2207; var51++) {
                var50[var51] = arg0.gSmart2or4null();
            }
            const var52 = arg0.method_190();
            this.method_3863(var50, var52, var10);
            var8 ^= UpdateMask.field_3948;
        }
        if ((var8 & UpdateMask.field_3951) !== 0) {
            const var53 = AngleConversion.method_1848(arg0.method_112());
            this.method_3803(var53);
            var8 ^= UpdateMask.field_3951;
        }
        if ((var8 & UpdateMask.field_3955) !== 0) {
            this.field_4061 = arg0.g1();
            var8 ^= UpdateMask.field_3955;
        }
        if ((var8 & UpdateMask.field_3953) !== 0) {
            this.method_3830(
                arg0.method_193(),
                arg0.method_195(),
                arg0.method_195(),
                arg0.method_113(),
                arg0.method_200(),
                arg0.method_199(),
                AngleConversion.method_1848(arg0.method_201())
            );
            var8 ^= UpdateMask.field_3953;
        }
        if ((var8 & UpdateMask.field_3961) !== 0) {
            let var54 = arg0.method_199();
            if (var54 === 65535) {
                var54 = -1;
            }
            const var55 = arg0.method_221();
            let var56 = var55 >> 16;
            var56 <<= MapConstants.field_983;
            const var57 = var55 & 65535;
            const var58 = arg0.method_190();
            const var59 = ((var58 & 7) * Math.PI) / 4;
            let var60 = (var58 >> 3) & 15;
            if (var60 === 15) {
                var60 = -1;
            }
            const var61 = ((var58 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2826.method_3890(var54, var56, var57, var59, var60, var61, this, 2, var10);
            var8 ^= UpdateMask.field_3961;
        }
        if ((var8 & UpdateMask.field_3964) !== 0) {
            this.field_4060 = arg0.method_191() == 1;
            var8 ^= UpdateMask.field_3964;
        }
        if ((var8 & UpdateMask.field_3957) !== 0) {
            const var62: string = arg0.method_111();
            if (this === this.field_2833.method_2311().method_2315()) {
                (
                    this.field_2833 as typeof this.field_2833 & {
                        field_2900: {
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
                ).field_2900.addChat(ChatType.field_2865, 0, this.method_2333(true), this.method_2331(), this.getDisplayName(), var62);
            }
            this.method_2332(var62, 0, 0);
            var8 ^= UpdateMask.field_3957;
        }
        if ((var8 & UpdateMask.field_3960) !== 0) {
            const var63 = arg0.method_190();
            const var64 = Packet(var63);
            arg0.method_234(var64.getData(), 0, var63);
            this.method_3875(var64);
            (
                this.field_2833 as typeof this.field_2833 & { field_2342: { method_3895: (arg0: number, arg1: Packet) => void } }
            ).field_2342.method_3895(var7, var64);
            var8 ^= UpdateMask.field_3960;
        }
        if ((var8 & UpdateMask.field_3952) !== 0) {
            let var65 = arg0.method_199();
            if (var65 === 65535) {
                var65 = -1;
            }
            const var66 = arg0.method_222();
            let var67 = var66 >> 16;
            var67 <<= MapConstants.field_983;
            const var68 = var66 & 65535;
            const var69 = arg0.g1();
            const var70 = ((var69 & 7) * Math.PI) / 4;
            let var71 = (var69 >> 3) & 15;
            if (var71 === 15) {
                var71 = -1;
            }
            const var72 = ((var69 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2826.method_3890(var65, var67, var68, var70, var71, var72, this, 0, var10);
            var8 ^= UpdateMask.field_3952;
        }
        if ((var8 & UpdateMask.field_3963) !== 0) {
            arg0.method_192();
            arg0.method_199();
            arg0.method_201();
            arg0.method_199();
            var8 ^= UpdateMask.field_3963;
        }
        if ((var8 & UpdateMask.field_3947) !== 0) {
            if (arg1!.field_4057 === undefined) {
                const var73 = arg0.g1();
                arg1!.field_4057 = Packet(var73);
                arg0.method_233(arg1!.field_4057.getData(), 0, var73);
            }
            if (!this.method_3894(arg1!.field_4057)) {
                arg1!.field_4057.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_2833 as typeof this.field_2833 & { field_2342: { method_3896: (arg0: number, arg1: Packet) => void } }
                ).field_2342.method_3896(var7, arg1!.field_4057);
                arg1!.field_4057 = undefined;
                var8 ^= UpdateMask.field_3947;
            }
        }
        if ((var8 & UpdateMask.field_3967) !== 0) {
            let var74: boolean = true;

            if (arg1!.field_4056 === undefined) {
                var1 = arg0.method_180();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_4056;
            }
            const var75: Record<number, unknown> = {};
            const var76: {
                // 854 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_177;
            const var77 = var3.g1.call(var3);
            for (let var78 = 0; var78 < var77; var78++) {
                const var4: {
                    // 854 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.g1())!;
                var5 = var3.method_112.call(var3);
                const var79: {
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
                ).method_2061(VarDomainType.field_1043, var5);
                if (var79 === null) {
                    if (arg1!.field_4056 === undefined) {
                        arg1!.field_4056 = Packet(var1);
                        var3.setPos(var2 as number);
                        var76.call(var3, arg1!.field_4056.getData(), 0, var1);
                    }
                    arg1!.field_4056.setPos(0);
                    var74 = false;
                    var9 = false;
                    break;
                }
                if (var79 === undefined || var79.method_2967().field_1921 !== var4) {
                    throw new Error('1857 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var75[var5] = var6;
            }
            if (var74) {
                const var80 = this.method_3714() as {
                    // 854 obf: bootstrap._mpo
                    method_2795: (arg0: number, arg1: undefined) => void;

                    // 854 obf: bootstrap.clear
                    clear: () => void;
                };
                var80.clear();
                for (var5 in var75) {
                    (
                        var80.method_2795 as ((arg0: string, arg1: undefined) => void) & typeof var80.method_2795 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var80.method_2795)
                    )(var5, var75[var5]);
                }
                var8 ^= UpdateMask.field_3967;
            }
        }
        if ((var8 & UpdateMask.field_3969) !== 0) {
            const var81 = arg0.method_194();
            const var82 = arg0.method_195();
            const var83 = arg0.method_194();
            const var84 = arg0.g1();
            const var85 = arg0.method_199();
            const var86 = arg0.method_200();
            var8 ^= UpdateMask.field_3969;
        }
        if ((var8 & UpdateMask.field_3949) !== 0) {
            const var87 = arg0.method_200();
            if (var87 === 65535) {
                this.method_3799(undefined);
            } else if (var87 < 32768) {
                this.method_3800(var87);
            } else {
                this.method_3799(var87 - 32768);
            }

            var8 ^= UpdateMask.field_3949;
        }
        if ((var8 & UpdateMask.field_3970) !== 0) {
            let var88 = arg0.method_199();
            if (var88 === 65535) {
                var88 = -1;
            }
            const var89 = arg0.method_220();
            let var90 = var89 >> 16;
            var90 <<= MapConstants.field_983;
            const var91 = var89 & 65535;
            const var92 = arg0.method_191();
            const var93 = ((var92 & 7) * Math.PI) / 4;
            let var94 = (var92 >> 3) & 15;
            if (var94 === 15) {
                var94 = -1;
            }
            const var95 = ((var92 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_2826.method_3890(var88, var90, var91, var93, var94, var95, this, 4, var10);
            var8 ^= UpdateMask.field_3970;
        }
        if ((var8 & UpdateMask.field_3958) !== 0) {
            arg0.method_191();
            arg0.g1();
            arg0.method_200();
            var8 ^= UpdateMask.field_3958;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_4054 = var8;
            return arg1;
        }
    }

    // 854 obf: bootstrap.le._jr
    method_1483(): void;
    method_1483(this: PlayerEntity): void {
        const var1 = this.method_3836();
        if (var1 !== null) {
            const var2 = this.method_3831().method_1648();
            if (var2 !== null) {
                const var3 = var2.method_1610();
                let var4 = this.field_4064;
                if (var3 === -1 || var2.method_1613()) {
                    var4 = this.field_4062;
                } else if (var3 === (var1 as typeof var1 & { method_2249: () => unknown }).method_2249() || var3 === (var1 as typeof var1 & { method_2250: () => unknown }).method_2250() || var3 === (var1 as typeof var1 & { method_2251: () => unknown }).method_2251() || var3 === (var1 as typeof var1 & { method_2252: () => unknown }).method_2252()) {
                    var4 = this.field_4065;
                } else if (var3 === (var1 as typeof var1 & { method_2255: () => unknown }).method_2255() || var3 === (var1 as typeof var1 & { method_2256: () => unknown }).method_2256() || var3 === (var1 as typeof var1 & { method_2257: () => unknown }).method_2257() || var3 === (var1 as typeof var1 & { method_2258: () => unknown }).method_2258()) {
                    var4 = this.field_4063;
                }

                if (this.field_1503 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1438 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1377: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1025: () => number } | undefined) &
                            typeof SoundSystem.method_1438
                    )(
                        SoundType.field_1450,
                        var4,
                        1,
                        this.field_4069,
                        SubBussType.field_1136,
                        this,
                        this.field_4067 + this.field_4068 > 0 ? SoundShape.field_1440 : SoundShape.field_1444,
                        {
                            field_1377: 1,
                            maxDistance: this.field_4067 + this.field_4068
                        },
                        (this.method_1079() as { method_1488: () => number[] }).method_1488(),
                        this.method_1446()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1487 as ((arg0: unknown) => void) & typeof this.method_1487)(var5);
                    }
                }
            }
        }
        this.method_1485();
    }

    // 854 obf: bootstrap.le._ojv
    method_3833(): number;
    method_3833(this: PlayerEntity): number {
        if (this.field_4074) {
            return (PathingEntity as typeof PathingEntity & { field_3696: number }).field_3696;
        }
        const var1 = this.field_2833.method_2311();
        if (var1 !== undefined && var1.method_2315() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_2113()) {
            var2++;
        }
        if (this.method_2117().method_2137()) {
            var2 += 2;
        }
        var2 += (5 - this.method_2043()) << 2;
        if (this.field_4061 !== PlayerGroupMembershipStatus.field_2326 || this.field_4060) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_2833.field_2582 as { method_2378: (arg0: unknown) => void } & { method_3428: () => number }
            ).method_3428();
            if (var3 === DrawOrder.field_3680) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        if (var1 !== undefined && (var1 as typeof var1 & { method_2753: () => number }).method_2753() === this.method_2624()) {
            var2 += 2047;
        }
        return var2 + 1;
    }

    // 854 obf: bootstrap.le._vop
    method_3861(): boolean {
        if ((this.field_2833 as typeof this.field_2833 & { field_2342: { method_3897: () => number } }).field_2342.method_3897() > field_6631 && (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_2312: () => number }).method_2312() !== this.method_2312() && this.field_1717.method_1641() === null) {
            const var1 = this.field_1717.method_1637();
            if (var1 !== null && var1.method_1613()) {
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
