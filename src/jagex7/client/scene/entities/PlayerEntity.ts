// 858 bootstrap.xm (module 484)
import type { VarType } from '../../../game/runetek5/config/vartype/VarType';
import type { CoordFine } from '../../../game/shared/movement/CoordFine';
import type { EntityVarDomain } from '../../../game/runetek5/config/vartype/EntityVarDomain';
import type { PlayerEquipment } from '../../../game/runetek5/player/PlayerModelCache';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { type EntityVariableValue, type PathingEntityOptions, type EntityUpdate, PathingEntity } from './PathingEntity';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { HardCodedSprites, type HeadIconSprite } from '../../draw/HardCodedSprites';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { ModeWhere } from '../../../constants/ModeWhere';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ObjTypeCustomisation } from '../../../game/runetek5/config/objtype/ObjTypeCustomisation';
import { PlayerModel } from '../../../game/runetek5/player/PlayerModel';
import { MapConstants } from '../../../constants/MapConstants';
import { AABB } from '../../../math/primitives/AABB';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { UpdateMask } from '../../network/UpdateMask';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { type PacketLong, Packet } from '../../../bytepacking/Packet';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';

const b = 50;

export class PlayerEntity extends PathingEntity {
    member7875: PlayerModel | null = null;
    member7876: boolean = false;
    member7877: boolean = false;
    playerGroupStatus: number;
    team: number = 0;
    member7880: number = -1;
    member7881: number = -1;
    member7882: number = -1;
    member7883: number = -1;
    member7884: boolean = false;
    member7885: number = 0;

    readonly member7886: number = 0;

    member7887: number = 255;
    member7888: number = 0;
    member7889: number = 0;
    member7890: number = -1;
    member7891: number = 0;
    member7892: boolean = false;

    readonly member7893: number = 8;
    readonly headIconIDs: Float32Array;
    readonly headIconSubIDs: Float32Array;
    readonly headIconSprites: (HeadIconSprite | null | undefined)[];

    member7897: NPCType | undefined | null;

    constructor(options: Omit<PathingEntityOptions, 'entityType'>) {
        super({ ...options, entityType: EntityType.PLAYER });
        this.playerGroupStatus = PlayerGroupMembershipStatus.NO;
        this.headIconIDs = new Float32Array(this.member7893);
        for (let d = 0; d < this.headIconIDs.length; d++) {
            this.headIconIDs[d] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.member7893);
        for (let d = 0; d < this.headIconSubIDs.length; d++) {
            this.headIconSubIDs[d] = -1;
        }
        this.headIconSprites = new Array(this.member7893);
        this.member7897 = undefined;
    }

    member7019() {
        return this.member7875;
    }

    getParentLayer$0() {
        return -this.getSlotID() - 1;
    }

    isFriend() {
        return this.member7876;
    }

    isFriendChatMember() {
        return this.member7877;
    }

    isPlayerGroupMember() {
        return this.playerGroupStatus;
    }

    getTeam() {
        return this.team;
    }

    member7899() {
        return this.member7888;
    }

    member7900() {
        return this.member7889;
    }

    member7901() {
        return this.member7890;
    }

    member7902() {
        return this.member7891;
    }

    getVarDomainType() {
        return VarDomainType.PLAYER;
    }

    member7903() {
        return this.member7897;
    }

    getHeadIcons() {
        for (let d = 0; d < this.headIconSprites.length; d++) {
            if (this.headIconIDs[d] === -1) {
                this.headIconSprites[d] = undefined;
                continue;
            }
            let spriteFromGroupID = undefined;
            spriteFromGroupID = HardCodedSprites.getSpriteFromGroupID(this.headIconSubIDs[d], true);
            if (spriteFromGroupID === null) {
                this.headIconSprites[d] = null;
            } else if (spriteFromGroupID === undefined) {
                this.headIconSprites[d] = undefined;
            } else {
                this.headIconSprites[d] = spriteFromGroupID[this.headIconIDs[d]];
            }
        }
        return this.headIconSprites;
    }

    member7714() {
        return this.member7892;
    }

    showChat(text: string, colour: number, effect: number): void {
        this.setChatLine(
            new EntityChatLine({
                text,
                colour,
                effect,
                expires: Date.now() + 1000 * this.client.gameStateManager.getGraphicsDefaults().playerChatTimeout,
                client: this.client
            })
        );
    }

    isChatFiltered(): boolean {
        const relationships = this.client.relationshipManager;
        const publicChatFilter = this.client.chatHistory.getPublicChatFilter();
        if (
            publicChatFilter === PublicChatMode.ON ||
            publicChatFilter === PublicChatMode.HIDE ||
            (publicChatFilter === PublicChatMode.FRIENDS && relationships.member7115(this.getUnfilteredName()))
        ) {
            return false;
        }
        return true;
    }

    member4329() {
        this.member7706();
    }

    member7907(packet: Packet) {
        packet.setPos(0);
        const e = packet.g1();
        const d = e & 1;

        this.member7884 = (e & 2) !== 0;
        const j = (e & 4) !== 0;
        this.getSize();
        this.member7718(((e >> 3) & 7) + 1);
        const k = (e & 64) !== 0;
        const h = (e & 128) !== 0;
        if (k) {
            this.setNamePrefix(packet.gjstr(true));
        } else {
            this.setNamePrefix(undefined);
        }
        if (h) {
            this.setNameSuffix(packet.gjstr(true));
        } else {
            this.setNameSuffix(undefined);
        }
        this.member7892 = packet.g1s() === 1;
        if (this.client.clientParameters.MODEWHERE.value === ModeWhere.LIVE && this.client.getUserDetails().getStaffModLevel() >= 2) {
            this.member7892 = false;
        }
        if (!this.member7910(packet, d)) {
            return false;
        }
        this.setDisplayName(packet.gjstr());
        this.setUnfilteredName(this.getDisplayName());
        if (this === this.client.getUserDetails().getPlayer()) {
            this.client.getUserDetails().setDisplayName(this.getDisplayName());
        }
        this.member7911();
        this.member7888 = packet.g1();
        if (j) {
            this.member7891 = packet.g2();
            if (this.member7891 === 65535) {
                this.member7891 = -1;
            }
            this.member7889 = this.member7888;
            this.member7890 = -1;
        } else {
            this.member7891 = 0;
            this.member7889 = packet.g1();
            this.member7890 = packet.g1();
            if (this.member7890 === 255) {
                this.member7890 = -1;
            }
        }
        this.member7885 = packet.g1();
        if (this.member7885 != 0) {
            this.member7880 = packet.g2();
            this.member7881 = packet.g2();
            this.member7882 = packet.g2();
            this.member7883 = packet.g2();
            this.member7887 = packet.g1();
        } else {
            this.member7880 = -1;
            this.member7881 = -1;
            this.member7882 = -1;
            this.member7883 = -1;
            this.member7887 = -1;
        }
        return true;
    }

    setHeadIcons(packet: Packet) {
        packet.setPos(0);
        const d = packet.g1();
        for (let e = 0; e < this.headIconSprites.length; e++) {
            if ((d & (1 << e)) != 0) {
                this.headIconIDs[e] = packet.g1();
                this.headIconSubIDs[e] = packet.g2();
            } else {
                this.headIconIDs[e] = -1;
                this.headIconSubIDs[e] = -1;
            }
        }
    }

    member7910(packet: Packet, r: number) {
        let v = -1;
        this.team = 0;
        const wearposDefaults = this.client.gameStateManager.getWearposDefaults();
        const u = wearposDefaults.wearposTypes;
        const k = new Array<PlayerEquipment | undefined>(u.length);
        const m = new Array<ObjTypeCustomisation | undefined>(u.length);
        const j = new Array<ObjType>(u.length);
        for (let E = 0; E < u.length; E++) {
            if (u[E] !== wearposDefaults.hidden) {
                const z = packet.g1();
                if (z === 0) {
                    k[E] = undefined;
                    continue;
                }
                const F = packet.g1();
                let A = (z << 8) + F;
                if (E === 0 && A === 65535) {
                    v = packet.gSmart2or4null();
                    this.team = packet.g1();
                    break;
                }
                if (A >= 16384) {
                    A = A - 16384;
                    k[E] = {
                        member7790: A
                    };
                    const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, A);
                    if (configType === null) {
                        return false;
                    }
                    j[E] = configType;
                    const team = configType.getTeam();
                    if (team !== 0) {
                        this.team = team;
                    }
                    continue;
                }
                k[E] = {
                    member7353: A - 256
                };
            }
        }
        if (v === -1) {
            const s = packet.g2();
            let i = 0;
            for (let E = 0; E < u.length; E++) {
                if (u[E] !== wearposDefaults.customisable) {
                    continue;
                }
                if ((s & (1 << i)) !== 0) {
                    m[E] = new ObjTypeCustomisation(j[E], packet);
                }
                i++;
            }
        }
        const h = new Array<number>(10);
        const B = this.client.gameStateManager.getGraphicsDefaults().playerRecolDest;
        for (let E = 0; E < 10; E++) {
            let C = packet.g1();
            if (B.length < 1 || C < 0 || C >= B[E][0].length) {
                C = 0;
            }
            h[E] = C;
        }
        const g = new Array<number>(10);
        const o = this.client.gameStateManager.getGraphicsDefaults().playerRematDest;
        for (let E = 0; E < 10; E++) {
            let x = packet.g1();
            if (o.length < 1 || x < 0 || x >= o[E][0].length) {
                x = 0;
            }
            g[E] = x;
        }
        this.setBasTypeId(packet.g2());
        if (this.member7875 === null) {
            this.member7875 = new PlayerModel({
                js5ResourceProvider: this.client.js5ResourceProvider,
                configProvider: this.client.configProvider,
                assetBuilder: this.client.assetBuilder,
                member7794: this.client.gameStateManager.getGraphicsDefaults()
            });
        }
        this.member7875.member7795(wearposDefaults, k, m, h, g, r === 1, v);
        if (v !== -1) {
            const D = this.client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, v);
            this.member7897 = D;
            if (D === null) {
                return false;
            }
            this.member7718(D.getSize());
        } else {
            this.member7897 = undefined;
        }
        const t = (this.getSize() * MapConstants.FINE_PER_TILE) / 2;
        const n = (this.getSize() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB.acquire(new Float32Array([-t, 0, -n]), new Float32Array([t, MapConstants.FINE_PER_ZONE, n])));
        this.member4329();
        return true;
    }

    member7911() {
        this.member7876 = this.client.relationshipManager.member7115(this.getUnfilteredName());
    }

    getBodyModelRT7() {
        if (this.member7875 === null) {
            return null;
        }
        const d = this.member7875.getBodyModelRT7(this.client.rt7Core);
        if (this.member7875.member7793(true) && d !== null && d.getAABB() !== null) {
            this.setAABB(AABB.acquire(d.getAABB()));
        }
        return d;
    }

    getBodyModel() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.getBodyModel();
    }

    getHeadModelRT7() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.getHeadModelRT7(this.client.rt7Core);
    }

    getHeadModel() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.getHeadModel();
    }

    member7431(d: AnimationWrapper | null) {
        this.member7875.member7431(d);
    }

    member7432() {
        this.member7875.member7432();
    }

    member3408(d: number, g: Float32Array, h: Float32Array, i: Float32Array, e: number) {
        this.member7713(d, g, h, i, e);
        if (!this.member4077()) {
            return;
        }
        if (ReflectionManager.member1194()) {
            if (!this.member4179) {
                this.member4179 = this.getWorld().updateReflectionVisibility(this);
            }
            if (!this.member4079()) {
                this.member4078(false);
                return;
            }
        }
    }

    member7918(packet: Packet) {
        let d = packet.g1();
        if ((d & UpdateMask.PLAYER_EXTENDED) !== 0) {
            d += packet.g1() << 8;
        }
        if ((d & UpdateMask.PLAYER_EXTENDED_2) !== 0) {
            d += packet.g1() << 16;
        }
        return d;
    }

    member7669(packet: Packet, aq?: EntityUpdate) {
        let an: number;
        let Z: number;
        let h: number;
        let af: number;
        let ao: number;
        let ah: number;
        let M: number;
        let F: boolean;
        let Y: string;
        let j: boolean;
        let D: number;
        let I: number;
        let g: Packet;
        let v: Record<number, EntityVariableValue>;
        let ag;
        let K;
        let al: BaseVarType | null;
        let e: VarType | null;
        let aa: string | number | PacketLong | CoordFine;
        let ak: EntityVarDomain;
        let O: number;
        let o: number;

        const slotID = this.getSlotID();
        let A: number | undefined;
        if (aq === undefined) {
            aq = { member7919: this.member7918(packet), member4259: new AnimationDependencies() };
        }
        A = aq.member7919;
        let ae = true;
        const ad = aq.member4259;
        if ((A & UpdateMask.PLAYER_ANIMATION_BATCH) !== 0) {
            const sequences = packet.g1();
            for (let sequence = 0; sequence < sequences; sequence++) {
                packet.gSmart2or4null();
                packet.g1();
                packet.g2_alt3();
            }
            A ^= UpdateMask.PLAYER_ANIMATION_BATCH;
        }
        if ((A & UpdateMask.PLAYER_SPOTANIM_4) !== 0) {
            an = packet.g2_alt3();
            if (an === 65535) {
                an = -1;
            }
            Z = packet.g4s();
            h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            af = Z & 65535;
            ao = packet.g1_alt2();
            ah = ((ao & 7) * Math.PI) / 4;
            M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(an, h, af, ah, M, F, this, 4, ad);
            A ^= UpdateMask.PLAYER_SPOTANIM_4;
        }
        if ((A & UpdateMask.PLAYER_FORCE_MOVEMENT) !== 0) {
            const z = packet.g1s_alt2();
            const T = packet.g1s();
            const B = packet.g1s_alt2();
            const R = packet.g1s();
            packet.g1s_alt2();
            packet.g1s_alt2();
            const P = packet.g2_alt2();
            const N = packet.g2_alt3();
            const W = AngleConversion.normaliseAngle(packet.g2_alt1());
            this.setForcedMovement(z, T, B, R, P, N, W);
            A ^= UpdateMask.PLAYER_FORCE_MOVEMENT;
        }
        if ((A & UpdateMask.PLAYER_SPOTANIM_2) !== 0) {
            an = packet.g2_alt1();
            if (an === 65535) {
                an = -1;
            }
            Z = packet.g4s_alt2();
            h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            af = Z & 65535;
            ao = packet.g1();
            ah = ((ao & 7) * Math.PI) / 4;
            M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(an, h, af, ah, M, F, this, 2, ad);
            A ^= UpdateMask.PLAYER_SPOTANIM_2;
        }
        if ((A & UpdateMask.PLAYER_TINT) !== 0) {
            packet.g1s_alt1();
            packet.g1s_alt3();
            packet.g1s_alt2();
            packet.g1();
            packet.g2_alt1();
            packet.g2_alt3();
            A ^= UpdateMask.PLAYER_TINT;
        }
        if ((A & UpdateMask.PLAYER_FACE_ANGLE) !== 0) {
            const X = AngleConversion.normaliseAngle(packet.g2_alt1());
            this.setForcedAngle(X);
            A ^= UpdateMask.PLAYER_FACE_ANGLE;
        }
        if ((A & UpdateMask.PLAYER_SPOTANIM_1) !== 0) {
            an = packet.g2();
            if (an === 65535) {
                an = -1;
            }
            Z = packet.g4s();
            h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            af = Z & 65535;
            ao = packet.g1_alt3();
            ah = ((ao & 7) * Math.PI) / 4;
            M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(an, h, af, ah, M, F, this, 1, ad);
            A ^= UpdateMask.PLAYER_SPOTANIM_1;
        }
        if ((A & UpdateMask.PLAYER_CHAT_WITH_FLAGS) !== 0) {
            Y = packet.gjstr();
            const L = packet.g1();
            if ((L & (1 << 0)) !== 0) {
                this.client.chatHistory.addChat(ChatType.PUBLICCHAT, L, this.member7674(true), this.getUnfilteredName(), this.getDisplayName(), Y);
            }
            this.showChat(Y, 0, 0);
            A ^= UpdateMask.PLAYER_CHAT_WITH_FLAGS;
        }
        if ((A & UpdateMask.PLAYER_HEAD_ICONS) !== 0) {
            const H = packet.g1_alt1();
            const ac = new Packet(H);
            packet.gArrayBuffer(ac.getData(), 0, H);
            this.setHeadIcons(ac);
            this.client.playerList.cacheHeadIcons(slotID, ac);
            A ^= UpdateMask.PLAYER_HEAD_ICONS;
        }
        if ((A & UpdateMask.PLAYER_VAR_RESET) !== 0) {
            j = true;

            if (aq.member7922 === undefined) {
                D = packet.gsize2();
                I = packet.getPos();
                g = packet;
            } else {
                g = aq.member7922;
            }
            v = {};
            ag = g.gArrayBuffer;
            K = g.g1.call(g);
            for (let am = 0; am < K; am++) {
                al = BaseVarType.getByID(g.g1_alt2());
                const ab = g.g2();
                e = this.client.configProvider.getVarType(VarDomainType.PLAYER, ab);
                if (e === null) {
                    if (aq.member7922 === undefined) {
                        aq.member7922 = new Packet(D);
                        g.setPos(I);
                        ag.call(g, aq.member7922.getData(), 0, D);
                    }
                    aq.member7922.setPos(0);
                    j = false;
                    ae = false;
                    break;
                }

                if (e === undefined || e.getScriptVarType().baseVarType !== al) {
                    throw new Error('1720 ');
                } else {
                    aa = al.decode(g);
                }
                v[ab] = aa;
            }
            if (j) {
                ak = this.getVarDomain();
                ak.clear();
                for (const key in v) {
                    ak.setVariable(Number(key), v[key]);
                }
                A ^= UpdateMask.PLAYER_VAR_RESET;
            }
        }
        if ((A & UpdateMask.PLAYER_SPOTANIM_3) !== 0) {
            an = packet.g2_alt2();
            if (an === 65535) {
                an = -1;
            }
            Z = packet.g4s();
            h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            af = Z & 65535;
            ao = packet.g1_alt2();
            ah = ((ao & 7) * Math.PI) / 4;
            M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(an, h, af, ah, M, F, this, 3, ad);
            A ^= UpdateMask.PLAYER_SPOTANIM_3;
        }
        if ((A & UpdateMask.PLAYER_HITMARKS) !== 0) {
            const k = packet.g1_alt2();
            if (k > 0) {
                for (let am = 0; am < k; am++) {
                    o = -1;
                    let V = -1,
                        ap = -1;
                    O = packet.gSmart1or2();
                    if (O === 32767) {
                        O = packet.gSmart1or2();
                        V = packet.gSmart1or2();
                        o = packet.gSmart1or2();
                        ap = packet.gSmart1or2();
                    } else if (O !== 32766) {
                        V = packet.gSmart1or2();
                    } else {
                        O = -1;
                        V = packet.g1_alt1();
                    }
                    const r = packet.gSmart1or2();
                    this.getHitmarksAndHeadbars().addHitmark(O, V, o, ap, this.client.gameStateManager.getGameCycle(), r);
                }
            }
            const U = packet.g1_alt1();
            if (U > 0) {
                for (let am = 0; am < U; am++) {
                    const x = packet.gSmart1or2();
                    const J = packet.gSmart1or2();
                    if (J !== 32767) {
                        af = packet.gSmart1or2();
                        const u = packet.g1();
                        const t = J > 0 ? packet.g1() : u;
                        this.getHitmarksAndHeadbars().addHeadbar({
                            id: x,
                            startCycle: af + this.client.gameStateManager.getGameCycle(),
                            startHealth: u,
                            endHealth: t,
                            duration: J
                        });
                    } else {
                        this.getHitmarksAndHeadbars().removeHeadbar(x);
                    }
                }
            }
            A ^= UpdateMask.PLAYER_HITMARKS;
        }
        if ((A & UpdateMask.PLAYER_GROUP_STATUS) !== 0) {
            this.playerGroupStatus = packet.g1();
            A ^= UpdateMask.PLAYER_GROUP_STATUS;
        }
        if ((A & UpdateMask.PLAYER_VAR_UPDATE) !== 0) {
            j = true;

            if (aq.member7924 === undefined) {
                D = packet.gsize2();
                I = packet.getPos();
                g = packet;
            } else {
                g = aq.member7924;
            }
            v = {};
            ag = g.gArrayBuffer;
            K = g.g1.call(g);
            for (let am = 0; am < K; am++) {
                al = BaseVarType.getByID(g.g1_alt2());
                const ab = g.g2();
                e = this.client.configProvider.getVarType(VarDomainType.PLAYER, ab);
                if (e === null) {
                    if (aq.member7924 === undefined) {
                        aq.member7924 = new Packet(D);
                        g.setPos(I);
                        ag.call(g, aq.member7924.getData(), 0, D);
                    }
                    aq.member7924.setPos(0);
                    j = false;
                    ae = false;
                    break;
                }

                if (e === undefined || e.getScriptVarType().baseVarType !== al) {
                    throw new Error('1721 ');
                } else {
                    aa = al.decode(g);
                }
                v[ab] = aa;
            }
            if (j) {
                ak = this.getVarDomain();
                for (const key in v) {
                    ak.setVariable(Number(key), v[key]);
                }
                A ^= UpdateMask.PLAYER_VAR_UPDATE;
            }
        }
        if ((A & UpdateMask.PLAYER_SPOTANIM_0) !== 0) {
            an = packet.g2_alt1();
            if (an === 65535) {
                an = -1;
            }
            Z = packet.g4s_alt2();
            h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            af = Z & 65535;
            ao = packet.g1_alt1();
            ah = ((ao & 7) * Math.PI) / 4;
            M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(an, h, af, ah, M, F, this, 0, ad);
            A ^= UpdateMask.PLAYER_SPOTANIM_0;
        }
        if ((A & UpdateMask.member7838) !== 0) {
            this.member7877 = packet.g1() == 1;
            A ^= UpdateMask.member7838;
        }
        if ((A & UpdateMask.PLAYER_FACE_ENTITY) !== 0) {
            const s = packet.g2_alt3();
            if (s === 65535) {
                this.facePlayer(undefined);
            } else if (s < 32768) {
                this.faceNpc(s);
            } else {
                this.facePlayer(s - 32768);
            }
            A ^= UpdateMask.PLAYER_FACE_ENTITY;
        }
        if ((A & UpdateMask.PLAYER_APPEARANCE) !== 0) {
            if (aq.appearanceBuffer === undefined) {
                const aj = packet.g1_alt3();
                aq.appearanceBuffer = new Packet(aj);
                packet.gArrayBuffer(aq.appearanceBuffer.getData(), 0, aj);
            }
            if (!this.member7907(aq.appearanceBuffer)) {
                aq.appearanceBuffer.setPos(0);
                ae = false;
            } else {
                this.client.playerList.applyAppearance(slotID, aq.appearanceBuffer);
                aq.appearanceBuffer = undefined;
                A ^= UpdateMask.PLAYER_APPEARANCE;
            }
        }
        if ((A & UpdateMask.member7837) !== 0) {
            const targets = packet.g1_alt2();
            for (let target = 0; target < targets; target++) {
                if ((packet.g2_alt1() & 49152) === 49152) {
                    packet.g2_alt2();
                }
                packet.g2_alt1();
            }
            A ^= UpdateMask.member7837;
        }
        if ((A & UpdateMask.PLAYER_ANIMATION) !== 0) {
            const ai = new Array<number>(MoveSpeed.COUNT);
            for (let am = 0; am < MoveSpeed.COUNT; am++) {
                ai[am] = packet.gSmart2or4null();
            }
            const Q = packet.g1_alt1();
            this.applyPlayerAnimations(ai, Q, ad);
            A ^= UpdateMask.PLAYER_ANIMATION;
        }
        if ((A & UpdateMask.PLAYER_CHAT) !== 0) {
            Y = packet.gjstr();
            if (this === this.client.getUserDetails().getPlayer()) {
                this.client.chatHistory.addChat(ChatType.PUBLICCHAT, 0, this.member7674(true), this.getUnfilteredName(), this.getDisplayName(), Y);
            }
            this.showChat(Y, 0, 0);
            A ^= UpdateMask.PLAYER_CHAT;
        }
        if (ae) {
            return undefined;
        } else {
            aq.member7919 = A;
            return aq;
        }
    }

    member4093() {
        const e = this.getBasType();
        if (e !== null) {
            const g = this.getAnimatedModel().member4325();
            if (g !== null) {
                const i = g.getSeq();
                let h = this.member7882;
                if (i === -1 || g.member4264()) {
                    h = this.member7880;
                } else if (i === e.getRunAnim() || i === e.getRunAnimB() || i === e.getRunAnimL() || i === e.getRunAnimR()) {
                    h = this.member7883;
                } else if (i === e.getCrawlAnim() || i === e.getCrawlAnimB() || i === e.getCrawlAnimL() || i === e.getCrawlAnimR()) {
                    h = this.member7881;
                }
                if (this.member4039 === 0 && h >= 0) {
                    const d = SoundSystem.createSound(
                        SoundType.member3752,
                        h,
                        1,
                        this.member7887,
                        SubBussType.PLAYER_ANIMATION_SUB,
                        this,
                        this.member7885 + this.member7886 > 0 ? SoundShape.member3889 : SoundShape.member3893,
                        {
                            member3985: 1,
                            maxDistance: this.member7885 + this.member7886
                        },
                        this.getNode().getWorldTranslation(),
                        this.getLevel()
                    );
                    if (d !== undefined) {
                        d.start();
                        this.member4099(d);
                    }
                }
            }
        }
        this.member4096();
    }

    member7697() {
        if (this.member7892) {
            return this.member7667;
        }
        const userDetails = this.client.getUserDetails();
        if (userDetails !== undefined && userDetails.getPlayer() === this) {
            return 2147483647;
        }
        let d = 0;
        if (!this.getHiddenByPriority()) {
            d++;
        }
        if (this.getHitmarksAndHeadbars().hasHeadbars()) {
            d += 2;
        }
        d += (5 - this.getSize()) << 2;
        if (this.playerGroupStatus !== PlayerGroupMembershipStatus.NO || this.member7877) {
            d += 512;
        } else {
            const g = this.client.mainLogicManager.member7927();
            if (g === DrawOrder.member7816) {
                d += 32;
            } else {
                d += 128;
            }
            d += 256;
        }
        if (userDetails !== undefined && userDetails.member7928() === this.getParentLayer$0()) {
            d += 2047;
        }
        return d + 1;
    }

    member7715() {
        if (
            this.client.playerList.member7929() > b &&
            this.client.getUserDetails().getSlotID() !== this.getSlotID() &&
            this.animatedModel.member4318() === null
        ) {
            const d = this.animatedModel.member4314();
            if (d !== null && d.member4264()) {
                return false;
            }
        }
        return true;
    }
}
