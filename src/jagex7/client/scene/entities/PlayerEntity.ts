import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { WearposDefaults } from '../../../game/runetek5/config/defaults/WearposDefaults';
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

// 858 obf: bootstrap.xm.c
const field_4112 = false;
// 858 obf: bootstrap.xm.b
const field_4113 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'getParentLayer$0'
    | 'isFriendChatMember'
    | 'isPlayerGroupMember'
    | 'getHeadIcons'
    | 'method_1710'
    | 'getBodyModel'
    | 'method_1707'
    | 'getHeadModel'
    | 'method_1708'
    | 'method_1709'
    | 'method_806'
    | 'method_1859'
    | 'method_1122'
    | 'method_1885'
    | 'method_1917'
> = PathingEntity;
// 858 obf: bootstrap.xm
export class PlayerEntity extends PlayerEntityBase {
    // 858 obf: bootstrap.xm._vky
    field_1744: {
        method_1945: (
            arg0: { method_1968: () => unknown[]; field_1745: unknown; field_1746: unknown },
            arg1: ({ field_1724: number; field_1615: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: number[],
            arg5: boolean,
            arg6: number
        ) => void;
        method_1710: (arg0: unknown) => { getAABB: () => unknown };
        method_1944: (arg0: boolean) => boolean;
        getBodyModel: () => Model | null;
        method_1707: (arg0: unknown) => ModelRT7 | null | undefined;
        getHeadModel: () => Model | null;
        method_1708: (arg0: unknown) => void;
        method_1709: () => void;
    } | null;
    // 858 obf: bootstrap.xm._vla
    field_1747: boolean;
    // 858 obf: bootstrap.xm._vlc
    field_1748: boolean;
    // 858 obf: bootstrap.xm._vle
    field_1749: number;
    // 858 obf: bootstrap.xm._dvz
    team: number;
    // 858 obf: bootstrap.xm._vlg
    field_1750: number;
    // 858 obf: bootstrap.xm._vlh
    field_1751: number;
    // 858 obf: bootstrap.xm._vli
    field_1752: number;
    // 858 obf: bootstrap.xm._vlj
    field_1753: number;
    // 858 obf: bootstrap.xm._vlk
    field_1754: boolean;
    // 858 obf: bootstrap.xm._vlm
    field_1755: number;
    // 858 obf: bootstrap.xm._vln
    field_1756: number;
    // 858 obf: bootstrap.xm._vlo
    field_1757: number;
    // 858 obf: bootstrap.xm._vlq
    field_1758: number;
    // 858 obf: bootstrap.xm._vls
    field_1759: number;
    // 858 obf: bootstrap.xm._vlu
    field_1760: number;
    // 858 obf: bootstrap.xm._vlw
    field_1761: number;
    // 858 obf: bootstrap.xm._vlx
    field_1762: boolean;
    // 858 obf: bootstrap.xm._vly
    field_1763: number;
    // 858 obf: bootstrap.xm._vma
    headIconIDs: Float32Array;
    // 858 obf: bootstrap.xm._vmb
    headIconSubIDs: Float32Array;
    // 858 obf: bootstrap.xm._vmd
    headIconSprites: (null | undefined)[];
    // 858 obf: bootstrap.xm._vme
    field_1764: unknown;

    // 858 obf: bootstrap.xm.<init>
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
        arg0.entityType = EntityType.PLAYER;
        super(arg0);
        this.field_1744 = null;
        this.field_1747 = false;
        this.field_1748 = false;
        this.field_1749 = PlayerGroupMembershipStatus.NO;
        this.team = 0;
        this.field_1750 = -1;
        this.field_1751 = -1;
        this.field_1752 = -1;
        this.field_1753 = -1;
        this.field_1754 = false;
        this.field_1755 = 0;
        this.field_1756 = 0;
        this.field_1757 = 255;
        this.field_1758 = 0;
        this.field_1759 = 0;
        this.field_1760 = -1;
        this.field_1761 = 0;
        this.field_1762 = false;
        this.field_1763 = 8;
        this.headIconIDs = new Float32Array(this.field_1763);
        for (let var1 = 0; var1 < this.headIconIDs.length; var1++) {
            this.headIconIDs[var1] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.field_1763);
        for (let var2 = 0; var2 < this.headIconSubIDs.length; var2++) {
            this.headIconSubIDs[var2] = -1;
        }
        this.headIconSprites = new Array<null | undefined>(this.field_1763);
        this.field_1764 = undefined;
    }

    // 858 obf: bootstrap.xm._vmg
    method_1633(): unknown {
        return this.field_1744;
    }

    // 858 obf: bootstrap.xm._hjd
    getParentLayer$0(): number {
        return -this.getSlotID() - 1;
    }

    // 858 obf: bootstrap.xm._vmi
    isFriend(): boolean {
        return this.field_1747;
    }

    // 858 obf: bootstrap.xm._vmj
    isFriendChatMember(): boolean {
        return this.field_1748;
    }

    // 858 obf: bootstrap.xm._vml
    isPlayerGroupMember(): number {
        return this.field_1749;
    }

    // 858 obf: bootstrap.xm._lcq
    getTeam(): number {
        return this.team;
    }

    // 858 obf: bootstrap.xm._vmm
    method_1958(): number {
        return this.field_1758;
    }

    // 858 obf: bootstrap.xm._vmo
    method_1959(): number {
        return this.field_1759;
    }

    // 858 obf: bootstrap.xm._vmq
    method_1960(): number {
        return this.field_1760;
    }

    // 858 obf: bootstrap.xm._vms
    method_1961(): number {
        return this.field_1761;
    }

    // 858 obf: bootstrap.xm._ohv
    method_1845(): unknown {
        return VarDomainType.PLAYER;
    }

    // 858 obf: bootstrap.xm._vmu
    method_1962(): unknown {
        return this.field_1764;
    }

    // 858 obf: bootstrap.xm._ohy
    getHeadIcons(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.headIconSprites.length; var1++) {
            if (this.headIconIDs[var1] === -1) {
                this.headIconSprites[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.getSpriteFromGroupID(this.headIconSubIDs[var1], true)!;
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

    // 858 obf: bootstrap.xm._vmw
    method_1930(): boolean {
        return this.field_1762;
    }

    // 858 obf: bootstrap.xm._ojc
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
                                method_1969: () => number;
                            }
                        ).method_1969(),
                field_1686: this.field_1686
            })
        );
    }

    // 858 obf: bootstrap.xm._vmy
    method_1929(): boolean {
        const var1 = (this.field_1686 as typeof this.field_1686 & { relationshipManager: unknown }).relationshipManager;
        const var2 = (
            this.field_1686 as typeof this.field_1686 & { chatHistory: { getPublicChatFilter: () => number } }
        ).chatHistory.getPublicChatFilter();
        if (var2 === PublicChatMode.PUBLICCHAT || var2 === PublicChatMode.HIDE || (var2 === PublicChatMode.FRIENDS && (var1 as { method_1662: (arg0: unknown) => boolean }).method_1662(this.method_1860()))) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.xm._mdy
    method_1244(): void {
        this.method_1893();
    }

    // 858 obf: bootstrap.xm._vna
    method_1964(arg0: Packet): boolean;
    method_1964(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_1754;
        this.field_1754 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1868();
        this.method_1899(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_1862(arg0.gjstr(true));
        } else {
            (this.method_1862 as ((arg0: undefined) => void) & typeof this.method_1862)(undefined);
        }
        if (var7) {
            this.method_1863(arg0.gjstr(true));
        } else {
            this.method_1863(undefined);
        }
        this.field_1762 = arg0.g1s() === 1;
        if ((this.field_1686 as typeof this.field_1686 & { clientParameters: { MODEWHERE: { value: unknown } } }).clientParameters.MODEWHERE.value === ModeWhere.LIVE && (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { method_1970: () => number }).method_1970() >= 2) {
            this.field_1762 = false;
        }
        if (!this.method_1965(arg0, var2)) {
            return false;
        }
        this.method_649(arg0.gjstr());
        this.method_1861(this.getDisplayName());
        if (this === this.field_1686.getUserDetails().getPlayer()) {
            (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { method_649: (arg0: unknown) => void }).method_649(
                this.getDisplayName()
            );
        }
        this.method_1966();
        this.field_1758 = arg0.g1();
        if (var4) {
            this.field_1761 = arg0.g2();
            if (this.field_1761 === 65535) {
                this.field_1761 = -1;
            }
            this.field_1759 = this.field_1758;
            this.field_1760 = -1;
        } else {
            this.field_1761 = 0;
            this.field_1759 = arg0.g1();
            this.field_1760 = arg0.g1();
            if (this.field_1760 === 255) {
                this.field_1760 = -1;
            }
        }
        this.field_1755 = arg0.g1();
        if (this.field_1755 != 0) {
            this.field_1750 = arg0.g2();
            this.field_1751 = arg0.g2();
            this.field_1752 = arg0.g2();
            this.field_1753 = arg0.g2();
            this.field_1757 = arg0.g1();
        } else {
            this.field_1750 = -1;
            this.field_1751 = -1;
            this.field_1752 = -1;
            this.field_1753 = -1;
            this.field_1757 = -1;
        }
        return true;
    }

    // 858 obf: bootstrap.xm._oic
    setHeadIcons(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.headIconSprites.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.headIconIDs[var2] = arg0.g1();
                this.headIconSubIDs[var2] = arg0.g2();
            } else {
                this.headIconIDs[var2] = -1;
                this.headIconSubIDs[var2] = -1;
            }
        }
    }

    // 858 obf: bootstrap.xm._vnb
    method_1965(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_1686.field_1434 as { method_1634: () => number; getGraphicsDefaults: () => { method_1926: () => unknown } } & {
                getWearposDefaults: () => WearposDefaults;
            }
        ).getWearposDefaults();
        const var3 = var2.method_1968();
        const var4 = new Array<{ field_1724: number } | { field_1615: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_1745) {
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
                    var4[var7] = { field_1724: var10 };
                    const var11 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.getTeam();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_1615: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.g2();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_1746) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_1731: var6[var15],
                        field_1765: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_1686.field_1434.getGraphicsDefaults() as { method_1926: () => unknown } & { method_1940: () => unknown }
        ).method_1940();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        const var20 = new Array<number>(10);
        const var21 = (
            this.field_1686.field_1434.getGraphicsDefaults() as { method_1926: () => unknown } & { method_1942: () => unknown }
        ).method_1942();
        for (let var22 = 0; var22 < 10; var22++) {
            let var23 = arg0.g1();
            if ((var21 as { length: number }).length < 1 || var23 < 0 || var23 >= (var21 as { length: number }[][])[var22][0].length) {
                var23 = 0;
            }
            var20[var22] = var23;
        }
        this.method_1888(arg0.g2());
        if (this.field_1744 === null) {
            (this.field_1744 as typeof this.field_1744 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    configProvider: { getConfigType: (arg0: number, arg1: number) => unknown };
                    field_1194: unknown;
                    field_1728: { method_1926: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_1686 as typeof this.field_1686 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                configProvider: this.field_1686.configProvider,
                field_1194: this.field_1686.field_1194,
                field_1728: this.field_1686.field_1434.getGraphicsDefaults()
            });
        }
        (
            this.field_1744!.method_1945 as (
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
            const var24 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var1);
            this.field_1764 = var24;
            if (var24 === null) {
                return false;
            }
            this.method_1899((var24 as typeof var24 & { method_1868: () => number }).method_1868());
        } else {
            this.field_1764 = undefined;
        }
        const var25 = (this.method_1868() * MapConstants.FINE_PER_TILE) / 2;
        const var26 = (this.method_1868() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB(new Float32Array([-var25, 0, -var26]), new Float32Array([var25, MapConstants.FINE_PER_ZONE, var26])));
        this.method_1244();
        return true;
    }

    // 858 obf: bootstrap.xm._vng
    method_1966(): void {
        this.field_1747 = (
            this.field_1686 as typeof this.field_1686 & { relationshipManager: { method_1662: (arg0: unknown) => boolean } }
        ).relationshipManager.method_1662(this.method_1860());
    }

    // 858 obf: bootstrap.xm._oiz
    method_1710(): { getAABB: () => unknown } | null {
        if (this.field_1744 === null) {
            return null;
        }
        const var1 = this.field_1744.method_1710(this.field_1686.field_33);
        if (this.field_1744.method_1944(true) && var1 !== null && var1.getAABB() !== null) {
            this.setAABB(AABB(var1.getAABB() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 858 obf: bootstrap.xm._kji
    getBodyModel(): Model | null {
        if (this.field_1744 === null) {
            return null;
        }
        return this.field_1744.getBodyModel();
    }

    // 858 obf: bootstrap.xm._ojb
    method_1707(): ModelRT7 | null | undefined {
        if (this.field_1744 === null) {
            return null;
        }
        return this.field_1744.method_1707(this.field_1686.field_33);
    }

    // 858 obf: bootstrap.xm._kjl
    getHeadModel(): Model | null {
        if (this.field_1744 === null) {
            return null;
        }
        return this.field_1744.getHeadModel();
    }

    // 858 obf: bootstrap.xm._pzo
    method_1708(arg0: unknown): void {
        this.field_1744!.method_1708(arg0);
    }

    // 858 obf: bootstrap.xm._pzq
    method_1709(): void {
        this.field_1744!.method_1709();
    }

    // 858 obf: bootstrap.xm._ir
    method_806(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_806(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_1898(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1111()) {
            return;
        }
        if (ReflectionManager.method_276()) {
            if (!this.field_1131) {
                this.field_1131 = (this.getWorld() as { method_1151: (arg0: PlayerEntity) => boolean }).method_1151(this);
            }
            if (!this.method_1113()) {
                this.method_1112(false);
                return;
            }
        }
    }

    // 858 obf: bootstrap.xm._oje
    method_1967(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.PLAYER_EXTENDED) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.PLAYER_EXTENDED_2) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 858 obf: bootstrap.xm._ojg
    method_1859(
        arg0: Packet,
        arg1?: {
            // 858 obf: bootstrap._vni
            field_1740: number;
            // 858 obf: bootstrap._hq
            field_1172: AnimationDependencies;
            // 858 obf: bootstrap._vnj
            field_1741: Packet | undefined;
            // 858 obf: bootstrap._vnk
            field_1742: Packet;
            // 858 obf: bootstrap._vnl
            field_1743: Packet;
        }
    ): unknown;
    method_1859(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 858 obf: bootstrap._vni
            field_1740: number;
            // 858 obf: bootstrap._hq
            field_1172: AnimationDependencies;
            // 858 obf: bootstrap._vnj
            field_1741: Packet | undefined;
            // 858 obf: bootstrap._vnk
            field_1742: Packet;
            // 858 obf: bootstrap._vnl
            field_1743: Packet;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.getSlotID();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 858 obf: bootstrap._vni
                      field_1740: number;
                      // 858 obf: bootstrap._hq
                      field_1172: AnimationDependencies;
                      // 858 obf: bootstrap._vnj
                      field_1741: Packet | undefined;
                      // 858 obf: bootstrap._vnk
                      field_1742: Packet;
                      // 858 obf: bootstrap._vnl
                      field_1743: Packet;
                  }
                | undefined;
            arg1!.field_1740 = this.method_1967(arg0);
            arg1!.field_1172 = new AnimationDependencies();
        }
        let var8 = arg1!.field_1740;
        let var9 = true;
        const var10 = arg1!.field_1172;
        if ((var8 & UpdateMask.PLAYER_ANIMATION) !== 0) {
            const var11 = new Array<number>(MoveSpeed.COUNT);
            for (let var12 = 0; var12 < MoveSpeed.COUNT; var12++) {
                var11[var12] = arg0.gSmart2or4null();
            }
            const var13 = arg0.g1_alt2();
            this.method_1918(var11, var13, var10);
            var8 ^= UpdateMask.PLAYER_ANIMATION;
        }
        if ((var8 & UpdateMask.PLAYER_SPOTANIM_1) !== 0) {
            let var14 = arg0.g2();
            if (var14 === 65535) {
                var14 = -1;
            }
            const var15 = arg0.g4s_alt2();
            let var16 = var15 >> 16;
            var16 <<= MapConstants.TILE_BITS_SCALE;
            const var17 = var15 & 65535;
            const var18 = arg0.g1_alt2();
            const var19 = ((var18 & 7) * Math.PI) / 4;
            let var20 = (var18 >> 3) & 15;
            if (var20 === 15) {
                var20 = -1;
            }
            const var21 = ((var18 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var14, var16, var17, var19, var20, var21, this, 1, var10);
            var8 ^= UpdateMask.PLAYER_SPOTANIM_1;
        }
        if ((var8 & UpdateMask.field_1732) !== 0) {
            this.field_1749 = arg0.g1_alt1();
            var8 ^= UpdateMask.field_1732;
        }
        if ((var8 & UpdateMask.PLAYER_SPOTANIM_4) !== 0) {
            let var22 = arg0.g2_alt2();
            if (var22 === 65535) {
                var22 = -1;
            }
            const var23 = arg0.g4s_alt3();
            let var24 = var23 >> 16;
            var24 <<= MapConstants.TILE_BITS_SCALE;
            const var25 = var23 & 65535;
            const var26 = arg0.g1_alt3();
            const var27 = ((var26 & 7) * Math.PI) / 4;
            let var28 = (var26 >> 3) & 15;
            if (var28 === 15) {
                var28 = -1;
            }
            const var29 = ((var26 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var22, var24, var25, var27, var28, var29, this, 4, var10);
            var8 ^= UpdateMask.PLAYER_SPOTANIM_4;
        }
        if ((var8 & UpdateMask.PLAYER_FORCE_MOVEMENT) !== 0) {
            const var30 = arg0.g1s();
            const var31 = arg0.g1s_alt1();
            const var32 = arg0.g1s_alt2();
            const var33 = arg0.g1s_alt1();
            const var34 = arg0.g1s_alt2();
            const var35 = arg0.g1s_alt1();
            const var36 = arg0.g2_alt2();
            const var37 = arg0.g2_alt2();
            const var38 = AngleConversion.method_1384(arg0.g2_alt1());
            this.method_1877(var30, var31, var32, var33, var36, var37, var38);
            var8 ^= UpdateMask.PLAYER_FORCE_MOVEMENT;
        }
        if ((var8 & UpdateMask.PLAYER_FACE_ENTITY) !== 0) {
            const var39 = arg0.g2();
            if (var39 === 65535) {
                this.method_1839(undefined);
            } else if (var39 < 32768) {
                this.method_1840(var39);
            } else {
                this.method_1839(var39 - 32768);
            }

            var8 ^= UpdateMask.PLAYER_FACE_ENTITY;
        }
        if ((var8 & UpdateMask.PLAYER_APPEARANCE) !== 0) {
            if (arg1!.field_1741 === undefined) {
                const var40 = arg0.g1_alt1();
                arg1!.field_1741 = new Packet(var40);
                arg0.gdata_alt2(arg1!.field_1741.getData(), 0, var40);
            }
            if (!this.method_1964(arg1!.field_1741)) {
                arg1!.field_1741.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_1686 as typeof this.field_1686 & { playerList: { method_1972: (arg0: number, arg1: Packet) => void } }
                ).playerList.method_1972(var7, arg1!.field_1741);
                arg1!.field_1741 = undefined;
                var8 ^= UpdateMask.PLAYER_APPEARANCE;
            }
        }
        if ((var8 & UpdateMask.PLAYER_VAR_RESET) !== 0) {
            let var41: boolean = true;

            if (arg1!.field_1742 === undefined) {
                var1 = arg0.gsize2();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1742;
            }
            const var42: Record<number, unknown> = {};
            const var43: {
                // 858 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.gArrayBuffer;
            const var44 = var3.g1.call(var3);
            for (let var45 = 0; var45 < var44; var45++) {
                const var4:
                    | {
                          // 858 obf: bootstrap.decode
                          decode: (arg0: Packet) => unknown;
                      }
                    | ReturnType<typeof BaseVarType.getByID> = BaseVarType.getByID(var3.g1());
                var5 = var3.g2.call(var3);
                const var46: {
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
                ).getVarType(VarDomainType.PLAYER, var5);
                if (var46 === null) {
                    if (arg1!.field_1742 === undefined) {
                        arg1!.field_1742 = new Packet(var1);
                        var3.setPos(var2!);
                        var43.call(var3, arg1!.field_1742.getData(), 0, var1);
                    }
                    arg1!.field_1742.setPos(0);
                    var41 = false;
                    var9 = false;
                    break;
                }
                if (var46 === undefined || var46.getScriptVarType().baseVarType !== var4) {
                    throw new Error('1720 ');
                } else {
                    var6 = var4!.decode(var3);
                }
                var42[var5] = var6;
            }
            if (var41) {
                const var47 = this.method_1865() as {
                    // 858 obf: bootstrap.clear
                    clear: () => void;

                    // 858 obf: bootstrap._mpt
                    method_641: (arg0: number, arg1: undefined) => void;
                };
                var47.clear();
                for (var5 in var42) {
                    (
                        var47.method_641 as ((arg0: string, arg1: undefined) => void) & typeof var47.method_641 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var47.method_641)
                    )(var5, var42[var5]);
                }
                var8 ^= UpdateMask.PLAYER_VAR_RESET;
            }
        }
        if ((var8 & UpdateMask.PLAYER_HEAD_ICONS) !== 0) {
            const var48 = arg0.g1_alt3();
            const var49 = new Packet(var48);
            arg0.gArrayBuffer(var49.getData(), 0, var48);
            this.setHeadIcons(var49);
            (
                this.field_1686 as typeof this.field_1686 & { playerList: { method_1973: (arg0: number, arg1: Packet) => void } }
            ).playerList.method_1973(var7, var49);
            var8 ^= UpdateMask.PLAYER_HEAD_ICONS;
        }
        if ((var8 & UpdateMask.PLAYER_SPOTANIM_0) !== 0) {
            let var50 = arg0.g2_alt1();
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var50, var52, var53, var55, var56, var57, this, 0, var10);
            var8 ^= UpdateMask.PLAYER_SPOTANIM_0;
        }
        if ((var8 & UpdateMask.PLAYER_TINT) !== 0) {
            const var58 = arg0.g1s();
            const var59 = arg0.g1s();
            const var60 = arg0.g1s();
            const var61 = arg0.g1_alt3();
            const var62 = arg0.g2_alt2();
            const var63 = arg0.g2_alt2();
            var8 ^= UpdateMask.PLAYER_TINT;
        }
        if ((var8 & UpdateMask.PLAYER_CHAT) !== 0) {
            const var64 = arg0.gjstr();
            if (this === this.field_1686.getUserDetails().getPlayer()) {
                (
                    this.field_1686 as typeof this.field_1686 & {
                        chatHistory: {
                            addChat: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: string
                            ) => void;
                        };
                    }
                ).chatHistory.addChat(ChatType.PUBLICCHAT, 0, this.method_1864(true), this.method_1860(), this.getDisplayName(), var64);
            }
            this.method_1963(var64, 0, 0);
            var8 ^= UpdateMask.PLAYER_CHAT;
        }
        if ((var8 & UpdateMask.PLAYER_CHAT_WITH_FLAGS) !== 0) {
            const var65 = arg0.gjstr();
            const var66 = arg0.g1_alt3();
            if ((var66 & 1) !== 0) {
                (
                    this.field_1686 as typeof this.field_1686 & {
                        chatHistory: {
                            addChat: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: string
                            ) => void;
                        };
                    }
                ).chatHistory.addChat(ChatType.PUBLICCHAT, var66, this.method_1864(true), this.method_1860(), this.getDisplayName(), var65);
            }
            this.method_1963(var65, 0, 0);
            var8 ^= UpdateMask.PLAYER_CHAT_WITH_FLAGS;
        }
        if ((var8 & UpdateMask.PLAYER_ANIMATION_BATCH) !== 0) {
            arg0.g1_alt2();
            arg0.g1_alt3();
            arg0.g2_alt1();
            var8 ^= UpdateMask.PLAYER_ANIMATION_BATCH;
        }
        if ((var8 & UpdateMask.PLAYER_FACE_ANGLE) !== 0) {
            const var67 = AngleConversion.method_1384(arg0.g2_alt2());
            this.method_1843(var67);
            var8 ^= UpdateMask.PLAYER_FACE_ANGLE;
        }
        if ((var8 & UpdateMask.field_1734) !== 0) {
            arg0.g1_alt3();
            arg0.g2_alt1();
            arg0.g2_alt3();
            arg0.g2_alt3();
            var8 ^= UpdateMask.field_1734;
        }
        if ((var8 & UpdateMask.PLAYER_SPOTANIM_3) !== 0) {
            let var68 = arg0.g2_alt3();
            if (var68 === 65535) {
                var68 = -1;
            }
            const var69 = arg0.g4s_alt3();
            let var70 = var69 >> 16;
            var70 <<= MapConstants.TILE_BITS_SCALE;
            const var71 = var69 & 65535;
            const var72 = arg0.g1();
            const var73 = ((var72 & 7) * Math.PI) / 4;
            let var74 = (var72 >> 3) & 15;
            if (var74 === 15) {
                var74 = -1;
            }
            const var75 = ((var72 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var68, var70, var71, var73, var74, var75, this, 3, var10);
            var8 ^= UpdateMask.PLAYER_SPOTANIM_3;
        }
        if ((var8 & UpdateMask.PLAYER_HITMARKS) !== 0) {
            const var76 = arg0.g1();
            if (var76 > 0) {
                for (let var77 = 0; var77 < var76; var77++) {
                    let var78: number = -1;
                    let var79 = -1;
                    let var80 = -1;
                    let var81 = arg0.gSmart1or2();
                    if (var81 === 32767) {
                        var81 = arg0.gSmart1or2();
                        var79 = arg0.gSmart1or2();
                        var78 = arg0.gSmart1or2();
                        var80 = arg0.gSmart1or2();
                    } else if (var81 !== 32766) {
                        var79 = arg0.gSmart1or2();
                    } else {
                        var81 = -1;
                        var79 = arg0.g1_alt1();
                    }

                    const var82 = arg0.gSmart1or2();
                    this.method_1878().method_1832(var81, var79, var78, var80, this.field_1686.field_1434.method_1634(), var82);
                }
            }
            const var83 = arg0.g1_alt2();
            if (var83 > 0) {
                for (let var84 = 0; var84 < var83; var84++) {
                    const var85 = arg0.gSmart1or2();
                    const var86 = arg0.gSmart1or2();
                    if (var86 !== 32767) {
                        const var87 = arg0.gSmart1or2();
                        const var88 = arg0.g1();
                        const var89 = var86 > 0 ? arg0.g1_alt3() : var88;
                        this.method_1878().method_1836({
                            id: var85,
                            field_811: var87 + this.field_1686.field_1434.method_1634(),
                            field_1674: var88,
                            field_1675: var89,
                            duration: var86
                        });
                    } else {
                        this.method_1878().clearHeadbar(var85);
                    }
                }
            }
            var8 ^= UpdateMask.PLAYER_HITMARKS;
        }
        if ((var8 & UpdateMask.PLAYER_VAR_UPDATE) !== 0) {
            let var90: boolean = true;

            if (arg1!.field_1743 === undefined) {
                var1 = arg0.gsize2();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1743;
            }
            const var91: Record<number, unknown> = {};
            const var92: {
                // 858 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.gArrayBuffer;
            const var93 = var3.g1.call(var3);
            for (let var94 = 0; var94 < var93; var94++) {
                const var4:
                    | {
                          // 858 obf: bootstrap.decode
                          decode: (arg0: Packet) => unknown;
                      }
                    | ReturnType<typeof BaseVarType.getByID> = BaseVarType.getByID(var3.g1_alt2());
                var5 = var3.g2.call(var3);
                const var95: {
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
                ).getVarType(VarDomainType.PLAYER, var5);
                if (var95 === null) {
                    if (arg1!.field_1742 === undefined) {
                        arg1!.field_1743 = new Packet(var1);
                        var3.setPos(var2!);
                        var92.call(var3, arg1!.field_1743.getData(), 0, var1);
                    }
                    arg1!.field_1743.setPos(0);
                    var90 = false;
                    var9 = false;
                    break;
                }
                if (var95 === undefined || var95.getScriptVarType().baseVarType !== var4) {
                    throw new Error('1721 ');
                } else {
                    var6 = var4!.decode(var3);
                }
                var91[var5] = var6;
            }
            if (var90) {
                const var96 = this.method_1865() as {
                    // 858 obf: bootstrap.clear
                    clear: () => void;

                    // 858 obf: bootstrap._mpt
                    method_641: (arg0: number, arg1: undefined) => void;
                };
                for (var5 in var91) {
                    (
                        var96.method_641 as ((arg0: string, arg1: undefined) => void) & typeof var96.method_641 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var96.method_641)
                    )(var5, var91[var5]);
                }
                var8 ^= UpdateMask.PLAYER_VAR_UPDATE;
            }
        }
        if ((var8 & UpdateMask.PLAYER_SPOTANIM_2) !== 0) {
            let var97 = arg0.g2_alt3();
            if (var97 === 65535) {
                var97 = -1;
            }
            const var98 = arg0.g4s_alt3();
            let var99 = var98 >> 16;
            var99 <<= MapConstants.TILE_BITS_SCALE;
            const var100 = var98 & 65535;
            const var101 = arg0.g1_alt2();
            const var102 = ((var101 & 7) * Math.PI) / 4;
            let var103 = (var101 >> 3) & 15;
            if (var103 === 15) {
                var103 = -1;
            }
            const var104 = ((var101 >> 7) & 1) === 1;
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
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).spotAnimationList.method_1971(var97, var99, var100, var102, var103, var104, this, 2, var10);
            var8 ^= UpdateMask.PLAYER_SPOTANIM_2;
        }
        if ((var8 & UpdateMask.field_1735) !== 0) {
            this.field_1748 = arg0.g1() == 1;
            var8 ^= UpdateMask.field_1735;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_1740 = var8;
            return arg1;
        }
    }

    // 858 obf: bootstrap.xm._jf
    method_1122(): void;
    method_1122(this: PlayerEntity): void {
        const var1 = this.method_1890();
        if (var1 !== null) {
            const var2 = this.method_1879().method_1241();
            if (var2 !== null) {
                const var3 = var2.method_1217();
                let var4 = this.field_1752;
                if (var3 === -1 || var2.method_1220()) {
                    var4 = this.field_1750;
                } else if (var3 === (var1 as typeof var1 & { getRunAnim: () => unknown }).getRunAnim() || var3 === (var1 as typeof var1 & { getRunAnimB: () => unknown }).getRunAnimB() || var3 === (var1 as typeof var1 & { getRunAnimL: () => unknown }).getRunAnimL() || var3 === (var1 as typeof var1 & { getRunAnimR: () => unknown }).getRunAnimR()) {
                    var4 = this.field_1753;
                } else if (var3 === (var1 as typeof var1 & { getCrawlAnim: () => unknown }).getCrawlAnim() || var3 === (var1 as typeof var1 & { getCrawlAnimB: () => unknown }).getCrawlAnimB() || var3 === (var1 as typeof var1 & { getCrawlAnimL: () => unknown }).getCrawlAnimL() || var3 === (var1 as typeof var1 & { getCrawlAnimR: () => unknown }).getCrawlAnimR()) {
                    var4 = this.field_1751;
                }

                if (this.field_1099 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.createSound as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1088: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_921: () => number } | undefined) &
                            typeof SoundSystem.createSound
                    )(
                        SoundType.field_961,
                        var4,
                        1,
                        this.field_1757,
                        SubBussType.PLAYER_ANIMATION_SUB,
                        this,
                        this.field_1755 + this.field_1756 > 0 ? SoundShape.field_1036 : SoundShape.field_1040,
                        {
                            field_1088: 1,
                            maxDistance: this.field_1755 + this.field_1756
                        },
                        (this.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation(),
                        this.getLevel()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1092 as ((arg0: unknown) => void) & typeof this.method_1092)(var5);
                    }
                }
            }
        }
        this.method_1124();
    }

    // 858 obf: bootstrap.xm._ojt
    method_1885(): number;
    method_1885(this: PlayerEntity): number {
        if (this.field_1762) {
            return (PathingEntity as typeof PathingEntity & { field_1688: number }).field_1688;
        }
        const var1 = this.field_1686.getUserDetails();
        if (var1 !== undefined && var1.getPlayer() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_1886()) {
            var2++;
        }
        if (this.method_1878().method_1831()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1868()) << 2;
        if (this.field_1749 !== PlayerGroupMembershipStatus.NO || this.field_1748) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_1686.mainLogicManager as { method_1927: (arg0: unknown) => void } & { method_1974: () => number }
            ).method_1974();
            if (var3 === DrawOrder.field_1729) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        if (var1 !== undefined && (var1 as typeof var1 & { method_1975: () => number }).method_1975() === this.getParentLayer$0()) {
            var2 += 2047;
        }
        return var2 + 1;
    }

    // 858 obf: bootstrap.xm._vnn
    method_1917(): boolean {
        if ((this.field_1686 as typeof this.field_1686 & { playerList: { method_1976: () => number } }).playerList.method_1976() > field_4113 && (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { getSlotID: () => number }).getSlotID() !== this.getSlotID() && this.field_1231.method_1234() === null) {
            const var1 = this.field_1231.method_1230();
            if (var1 !== null && var1.method_1220()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
