// 858 bootstrap.bon (module 718)
import type { VarType } from '../../../game/runetek5/config/vartype/VarType';
import type { CoordFine } from '../../../game/shared/movement/CoordFine';
import type { EntityVarDomain } from '../../../game/runetek5/config/vartype/EntityVarDomain';
import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { type EntityVariableValue, type PathingEntityOptions, type EntityUpdate, PathingEntity } from './PathingEntity';
import { NPCConstants } from '../NPCConstants';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { HardCodedSprites, type HeadIconSprite } from '../../draw/HardCodedSprites';
import { NPCHeadIconCustomisation } from '../../../game/runetek5/config/npctype/NPCHeadIconCustomisation';
import { EntityIcon } from '../../../game/runetek5/scene/entities/EntityIcon';
import { AABB } from '../../../math/primitives/AABB';
import { MapConstants } from '../../../constants/MapConstants';
import { SequenceConstants } from '../../../game/runetek5/animation/SequenceConstants';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { UpdateMask } from '../../network/UpdateMask';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { type PacketLong, Packet } from '../../../bytepacking/Packet';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import { NPCTypeCustomisation } from '../../../game/runetek5/config/npctype/NPCTypeCustomisation';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';

const d = 8;
const b = new Int32Array(MoveSpeed.COUNT);

export class NPCEntity extends PathingEntity {
    npcTypeID: number = -1;
    resolvedTypeID: number = -1;
    baseNPCType: NPCType | null = null;

    member10009: number = 0;

    readonly member10010: number[];
    readonly member10011: number[];

    vislevel: number = 0;
    headIconCustomisation?: NPCHeadIconCustomisation;
    headIconSprites: (HeadIconSprite | null | undefined)[] | undefined;
    bodyModel: Model | null = null;
    bodyModelRT7: ModelRT7 | null = null;
    headModel: Model | null = null;
    headModelRT7: ModelRT7 | null = null;
    bodyCustomisation?: NPCTypeCustomisation;
    headCustomisation?: NPCTypeCustomisation | null;
    member10014: EntityIcon;

    constructor(options: Omit<PathingEntityOptions, 'entityType'>) {
        super({ ...options, entityType: EntityType.NPC });
        this.npcType = null;
        this.member10010 = new Array(NPCConstants.member10000);
        this.member10011 = new Array(NPCConstants.member10000);
    }

    getNpcTypeID() {
        return this.npcTypeID;
    }

    getBaseNPCType() {
        return this.baseNPCType;
    }

    getNpcType() {
        return this.npcType;
    }

    getParentLayer$0() {
        return this.getSlotID() + 1;
    }

    member10022(e: number, h: number, g: number) {
        this.member10010[e] = h;
        this.member10011[e] = g;
    }

    member9508(e: number) {
        return this.member10010[e];
    }

    member9509(e: number) {
        return this.member10011[e];
    }

    getVisLevel() {
        return this.vislevel;
    }

    getVarDomainType() {
        return VarDomainType.NPC;
    }

    getHeadIconCustomisation() {
        return this.headIconCustomisation;
    }

    setHeadIconCustomisation(e: NPCHeadIconCustomisation) {
        this.headIconCustomisation = e;
        if (this.headIconSprites === undefined) {
            this.headIconSprites = new Array(d);
        }
    }

    getHeadIcons() {
        if (this.headIconSprites !== undefined) {
            const i = this.headIconCustomisation !== undefined ? this.headIconCustomisation.getHeadIconIDs() : this.npcType.headIconIDs;
            const h =
                this.headIconCustomisation !== undefined ? this.headIconCustomisation.getHeadIconSubIDs() : this.npcType.headIconSubIDs;
            if (i !== undefined && h !== undefined) {
                for (let e = 0; e < i.length; e++) {
                    if (i[e] < 0 || h[e] < 0) {
                        this.headIconSprites[e] = undefined;
                        continue;
                    }
                    let spriteFromGroupID = undefined;
                    spriteFromGroupID = HardCodedSprites.getSpriteFromGroupID(i[e], true);
                    if (spriteFromGroupID === null) {
                        this.headIconSprites[e] = null;
                    } else if (spriteFromGroupID === undefined) {
                        this.headIconSprites[e] = undefined;
                    } else {
                        this.headIconSprites[e] = spriteFromGroupID[h[e]];
                    }
                }
                return this.headIconSprites;
            }
        }
        return null;
    }

    member9883(e: number, h: number, g: number) {
        if (this.headIconCustomisation === undefined) {
            if (this.npcType !== null && this.npcType !== undefined) {
                this.setHeadIconCustomisation(
                    new NPCHeadIconCustomisation({
                        npcType: this.npcType
                    })
                );
            } else {
                this.setHeadIconCustomisation(
                    new NPCHeadIconCustomisation({
                        pending: true
                    })
                );
            }
        }
        this.headIconCustomisation.setIcon(e, h, g);
    }

    setHeadIcons(g: Array<number | null>, e: Array<number | null>) {
        if (this.headIconCustomisation === undefined) {
            if (this.npcType !== null && this.npcType !== undefined) {
                this.setHeadIconCustomisation(
                    new NPCHeadIconCustomisation({
                        npcType: this.npcType
                    })
                );
            } else {
                this.setHeadIconCustomisation(
                    new NPCHeadIconCustomisation({
                        headIconIDs: g,
                        headIconSubIDs: e
                    })
                );
                return;
            }
        }
        this.headIconCustomisation.setIcons(g, e);
    }

    member10025() {
        if (this.member10014 !== undefined) {
            return this.member10014;
        }
        if (this.npcType === undefined || this.npcType === null) {
            return undefined;
        }
        let e = this.npcType;
        if (this.npcType.getIcon() === -1) {
            e = this.baseNPCType;
        }
        if (e.getIcon() === -1) {
            return undefined;
        }
        this.member10014 = new EntityIcon({
            graphic: e.getIcon(),
            position: {
                x: 0,
                y: 0
            }
        });
        return this.member10014;
    }

    member10026(e: number) {
        this.member10009 = e;
    }

    member9732() {
        return this.member10009;
    }

    member7702() {
        if (this.basTypeId !== -1) {
            return this.basTypeId;
        }
        let bas = -1;
        if (this.npcType !== undefined) {
            bas = this.npcType.getBAS();
        }
        if (bas === -1 && this.baseNPCType !== null) {
            bas = this.baseNPCType.getBAS();
        }
        return bas;
    }

    getOverlayHeight() {
        let overlayHeight = -1;
        if (this.npcType !== null && this.npcType !== undefined) {
            overlayHeight = this.npcType.getOverlayHeight();
        }
        if (overlayHeight !== -1) {
            return overlayHeight;
        } else {
            return this.member7763();
        }
    }

    setBodyCustomisation(e?: NPCTypeCustomisation) {
        this.bodyCustomisation = e;
    }

    getBodyCustomisation() {
        return this.bodyCustomisation;
    }

    setHeadCustomisation(e: NPCTypeCustomisation | undefined | null) {
        this.headCustomisation = e;
    }

    getHeadCustomisation() {
        return this.headCustomisation;
    }

    setBodyModelRT7(h: ModelRT7 | null) {
        if (h !== null && h !== undefined) {
            h.incRefCount();
            let clickbox = this.npcType.getClickbox();
            if (clickbox !== null) {
                clickbox = AABB.acquire(clickbox);
                this.setAABB(clickbox);
            } else {
                clickbox = h.getAABB();
                if (clickbox !== null) {
                    clickbox = AABB.acquire(clickbox);
                    if (this.npcType !== undefined) {
                        const pickSizeShift = this.npcType.getPickSizeShift();
                        if (pickSizeShift > 0) {
                            clickbox.scale(Math.pow(2, pickSizeShift));
                        }
                    }
                    this.setAABB(clickbox);
                }
            }
        }
        if (this.bodyModelRT7 !== null && this.bodyModelRT7 !== undefined) {
            this.bodyModelRT7.decRefCount();
        }
        this.bodyModelRT7 = h;
    }

    setHeadModelRT7(e: ModelRT7 | null) {
        if (e !== null && e !== undefined) {
            e.incRefCount();
        }
        if (this.headModelRT7 !== null && this.headModelRT7 !== undefined) {
            this.headModelRT7.decRefCount();
        }
        this.headModelRT7 = e;
    }

    member4329() {
        this.member7706();
        this.bodyModel = null;
        this.setBodyModelRT7(null);
        this.headModel = null;
        this.setHeadModelRT7(null);
    }

    setNpcTypeId(e: number) {
        if (this.npcTypeID !== e && this.client.miniMenu.isOpen() && this.client.miniMenu.member9734(this.getSlotID())) {
            this.client.miniMenu.member9427();
        }
        if (this.npcTypeID !== e) {
            this.npcType = this.baseNPCType = null;
        }
        this.npcTypeID = e;
        const h = (this.getSize() * MapConstants.FINE_PER_TILE) / 2;
        const g = (this.getSize() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB.acquire(new Float32Array([-h, 0, -g]), new Float32Array([h, MapConstants.FINE_PER_ZONE, g])));
        this.member4329();
        this.headIconCustomisation = undefined;
        this.headIconSprites = undefined;
    }

    member10034() {
        let bas = this.npcType.getBAS();
        if (bas === -1 && this.baseNPCType !== null) {
            bas = this.baseNPCType.getBAS();
        }
        this.setBasTypeId(bas);
        this.member7718(this.npcType.getSize());
        this.setTurnSpeed(this.npcType.getTurnSpeed() * SequenceConstants.member2825);
        this.setDisplayName(this.npcType.getName());
        this.vislevel = this.npcType.getVisLevel();
        if (this.headIconCustomisation !== undefined) {
            this.headIconCustomisation.applyNPCType(this.npcType);
        } else if (this.npcType.headIconIDs !== undefined) {
            this.headIconSprites = new Array(d);
        } else {
            this.headIconSprites = undefined;
        }
        let clickbox = this.npcType.getClickbox();
        if (clickbox !== null) {
            clickbox = AABB.acquire(clickbox);
            this.setAABB(clickbox);
        } else {
            const pickSizeShift = this.npcType.getPickSizeShift();
            if (pickSizeShift > 0) {
                this.getAABB().scale(Math.pow(2, pickSizeShift));
            }
        }
    }

    member10035() {
        if (this.baseNPCType === null && this.npcTypeID !== -1) {
            this.baseNPCType = this.client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.npcTypeID);
            if (this.baseNPCType === null) {
                return;
            }
            if (this.baseNPCType.isMultiNPC()) {
                this.npcType = this.baseNPCType.getMultiNPC();
                if (this.npcType === undefined) {
                    return;
                }
                if (this.npcType === null) {
                    this.baseNPCType = null;
                    return;
                }
            } else {
                this.npcType = this.baseNPCType;
            }
            this.member10034();
        }
    }

    getBodyModelRT7() {
        if (this.bodyModelRT7 !== null) {
            return this.bodyModelRT7;
        }
        this.member10035();
        if (this.npcType === null) {
            return null;
        }
        if (this.npcType === undefined) {
            return undefined;
        }
        this.setBodyModelRT7(
            this.npcType.getBodyModelRT7(this.client.rt7Core, this.client.assetBuilder, this.member10036(), this.bodyCustomisation)
        );
        return this.bodyModelRT7;
    }

    getBodyModel() {
        if (this.bodyModel !== null) {
            return this.bodyModel;
        }
        this.member10035();
        if (this.npcType === null) {
            return null;
        }
        if (this.npcType === undefined) {
            return undefined;
        }
        this.bodyModel = this.npcType.getBodyModel(
            this.client.rt7Core,
            this.client.assetBuilder,
            this.member10036(),
            this.bodyCustomisation
        );
        return this.bodyModel;
    }

    member10036() {
        return AssetPriority.member4282;
        const g = this.getHitmarksAndHeadbars().hitmarks;
        for (let e = 0; e < g.length; e++) {
            if (g[e] !== undefined && g[e].expiryCycle > this.client.gameStateManager.getGameCycle()) {
                return AssetPriority.member4282;
            }
        }
        return AssetPriority.member4291;
    }

    getHeadModelRT7() {
        if (this.headModelRT7 !== null) {
            return this.headModelRT7;
        }
        this.member10035();
        if (this.npcType === null) {
            return null;
        }
        if (this.npcType === undefined) {
            return undefined;
        }
        this.setHeadModelRT7(this.npcType.getHeadModelRT7(this.client.rt7Core, this.headCustomisation));
        return this.headModelRT7;
    }

    getHeadModel() {
        if (this.headModel !== null) {
            return this.headModel;
        }
        this.member10035();
        if (this.npcType === null) {
            return null;
        }
        if (this.npcType === undefined) {
            return undefined;
        }
        this.headModel = this.npcType.getHeadModel(this.headCustomisation);
        return this.headModel;
    }

    showChat(text: string, colour: number, effect: number): void {
        this.setChatLine(
            new EntityChatLine({
                text,
                colour,
                effect,
                expires: Date.now() + 1000 * this.client.gameStateManager.getGraphicsDefaults().npcChatTimeout,
                client: this.client
            })
        );
    }

    member3408(e: number, j: Float32Array, m: Float32Array, n: Float32Array, i: number) {
        if (this.member4074(e)) {
            if (this.baseNPCType === null) {
                this.member4076(false);
                return;
            }
            const multiNPC = this.baseNPCType.getMultiNPC();
            if (multiNPC === undefined) {
                this.destroy();
                this.npcType = multiNPC;
                this.resolvedTypeID = -1;
            } else if (multiNPC !== null && (this.getBodyModelRT7() === null || this.resolvedTypeID !== multiNPC.getID())) {
                if (this.baseNPCType.isMultiNPC()) {
                    this.destroy();
                }
                this.npcType = multiNPC;
                this.resolvedTypeID = multiNPC.getID();
                this.member10034();
            }
            if (this.npcType === null || this.npcType === undefined) {
                this.member4076(false);
                return;
            }
            if (this.member7635[3] > 0) {
                if (this.npcType.getFadeInDurationMs() > 0) {
                    this.member7680(this.npcType.getFadeInDurationMs());
                } else {
                    this.member7635[3] = 0;
                }
            }
            this.member7713(undefined, j, m, n, i);
            const effectState = EffectManager.getEffectState();
            const h = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
            if (h && !this.npcType.castsShadow()) {
                this.member4078(false);
                return;
            }
            if (!this.member4075()) {
                return;
            }
        } else if (!this.member4075()) {
            return;
        }
        this.member7713(null, j, m, n, i);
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
        let e = packet.g1();
        if ((e & UpdateMask.NPC_EXTENDED) !== 0) {
            e += packet.g1() << 8;
        }
        if ((e & UpdateMask.NPC_EXTENDED_2) !== 0) {
            e += packet.g1() << 16;
        }
        if ((e & UpdateMask.NPC_EXTENDED_3) !== 0) {
            e += packet.g1() << 24;
        }
        return e;
    }

    member7669(packet: Packet, aJ?: EntityUpdate) {
        let aM: boolean;
        let q: number;
        let C: number;
        let v: Packet;
        let ab: Record<number, EntityVariableValue>;
        let G;
        let Y;
        let P: BaseVarType | null;
        let J: VarType | null;
        let T: string | number | PacketLong | CoordFine;
        let s: EntityVarDomain;
        let I: number;
        let aw;
        let O: number;
        let F;
        let aL: number;
        let z: number[] | null;
        let h;
        let ad: number;
        let ap: number[] | null;
        let an: number;
        let aj: number;
        let R: number;
        let E: number;
        let ae: number;
        let ao: number;
        let af: number;
        let t: number;
        let m: boolean;
        let am: string;
        let aq: number;
        let ag: number;

        if (aJ === undefined) {
            aJ = { member10037: this.member7918(packet), member4259: new AnimationDependencies() };
        }
        let K = aJ.member10037;
        let ak = true;
        const ac = aJ.member4259;
        if ((K & UpdateMask.NPC_BASE_ANIMATION_SET) !== 0) {
            const az = packet.g2();
            if (az === 65535) {
                this.setBasTypeId(-1);
            } else {
                this.setBasTypeId(az);
            }
            K ^= UpdateMask.NPC_BASE_ANIMATION_SET;
        }
        if ((K & UpdateMask.member7859) !== 0) {
            const targets = packet.g1_alt3();
            for (let target = 0; target < targets; target++) {
                if ((packet.g2_alt2() & 49152) === 49152) {
                    packet.g2_alt2();
                }
                packet.g2_alt2();
            }
            K ^= UpdateMask.member7859;
        }
        if ((K & UpdateMask.NPC_FACE_ENTITY) !== 0) {
            const aA = packet.g2();
            if (aA === 65535) {
                this.facePlayer(undefined);
            } else if (aA < 32768) {
                this.faceNpc(aA);
            } else {
                this.facePlayer(aA - 32768);
            }
            K ^= UpdateMask.NPC_FACE_ENTITY;
        }
        if ((K & UpdateMask.member7873) !== 0) {
            this.member10026(packet.g1_alt2());
            K ^= UpdateMask.member7873;
        }
        if ((K & UpdateMask.NPC_VAR_RESET) !== 0) {
            aM = true;

            if (aJ.member10038 === undefined) {
                q = packet.gsize2();
                C = packet.getPos();
                v = packet;
            } else {
                v = aJ.member10038;
            }
            ab = {};
            G = v.gArrayBuffer;
            Y = v.g1.call(v);
            for (let A = 0; A < Y; A++) {
                P = BaseVarType.getByID(v.g1_alt2());
                const aH = v.g2();
                J = this.client.configProvider.getVarType(VarDomainType.NPC, aH);
                if (J === null) {
                    if (aJ.member10038 === undefined) {
                        aJ.member10038 = new Packet(q);
                        v.setPos(C);
                        G.call(v, aJ.member10038.getData(), 0, q);
                    }
                    aJ.member10038.setPos(0);
                    aM = false;
                    ak = false;
                    break;
                }

                if (J === undefined || J.getScriptVarType().baseVarType !== P) {
                    throw new Error('1521 ');
                } else {
                    T = P.decode(v);
                }
                ab[aH] = T;
            }
            if (aM) {
                s = this.getVarDomain();
                s.clear();
                for (const key in ab) {
                    s.setVariable(Number(key), ab[key]);
                }
                K ^= UpdateMask.NPC_VAR_RESET;
            }
        }
        if ((K & UpdateMask.NPC_HEAD_ICONS) !== 0) {
            const ah = packet.g1_alt1();
            const B = new Array<number>(d);
            const aG = new Array<number>(d);
            for (let A = 0; A < d; A++) {
                if ((ah & (1 << A)) !== 0) {
                    B[A] = packet.gSmart2or4null();
                    aG[A] = packet.gSmart1or2null();
                } else {
                    B[A] = -1;
                    aG[A] = -1;
                }
            }
            this.setHeadIcons(B, aG);
            K ^= UpdateMask.NPC_HEAD_ICONS;
        }
        if ((K & UpdateMask.NPC_HEAD_CUSTOMISATION) !== 0) {
            if (aJ.member10039 === undefined) {
                v = packet;
            } else {
                v = aJ.member10039;
            }
            C = v.getPos();
            I = v.g1_alt1();
            if ((I & 1) === 1) {
                this.setHeadCustomisation(null);
                K ^= UpdateMask.NPC_HEAD_CUSTOMISATION;
            } else {
                q = v.gsize2();
                if (this.npcType === null) {
                    if (aJ.member10039 === undefined) {
                        aJ.member10039 = new Packet(q + 3);
                        G = v.gArrayBuffer;
                        v.setPos(C);
                        G.call(v, aJ.member10039.getData(), 0, q + 3);
                    }
                    aJ.member10039.setPos(0);
                    ak = false;
                } else {
                    aw = undefined;
                    if ((I & 2) === 2) {
                        O = this.npcType.getHeadModels().length;
                        aw = new Array(O);
                        for (let A = 0; A < O; A++) {
                            aw[A] = v.gSmart2or4null();
                        }
                    }
                    F = undefined;
                    if ((I & 4) === 4) {
                        aL = 0;
                        z = this.npcType.getRecolD();
                        if (z != null) {
                            aL = z.length;
                        }
                        F = new Array(aL);
                        for (let A = 0; A < aL; A++) {
                            F[A] = v.g2();
                        }
                    }
                    h = undefined;
                    if ((I & 8) === 8) {
                        ad = 0;
                        ap = this.npcType.getRetexD();
                        if (ap != null) {
                            ad = ap.length;
                        }
                        h = new Array(ad);
                        for (let A = 0; A < ad; A++) {
                            h[A] = v.g2_alt1();
                        }
                    }
                    an = NPCTypeCustomisation.nextHeadKey();
                    this.setHeadCustomisation(
                        new NPCTypeCustomisation({
                            key: an,
                            models: aw,
                            recolourDest: F,
                            retextureDest: h
                        })
                    );
                    K ^= UpdateMask.NPC_HEAD_CUSTOMISATION;
                    this.member4329();
                }
            }
        }
        if ((K & UpdateMask.NPC_SPOTANIM_0) !== 0) {
            aj = packet.g2_alt2();
            if (aj === 65535) {
                aj = -1;
            }
            R = packet.g4s_alt2();
            E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            ae = R & 65535;
            ao = packet.g1();
            af = ((ao & 7) * Math.PI) / 4;
            t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(aj, E, ae, af, t, m, this, 0, ac);
            K ^= UpdateMask.NPC_SPOTANIM_0;
        }
        if ((K & UpdateMask.NPC_CHAT) !== 0) {
            const au = packet.gjstr();
            this.showChat(au, 0, 0);
            K ^= UpdateMask.NPC_CHAT;
        }
        if ((K & UpdateMask.NPC_SPOTANIM_4) !== 0) {
            aj = packet.g2_alt3();
            if (aj === 65535) {
                aj = -1;
            }
            R = packet.g4s_alt3();
            E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            ae = R & 65535;
            ao = packet.g1_alt1();
            af = ((ao & 7) * Math.PI) / 4;
            t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(aj, E, ae, af, t, m, this, 4, ac);
            K ^= UpdateMask.NPC_SPOTANIM_4;
        }
        if ((K & UpdateMask.NPC_BODY_CUSTOMISATION) !== 0) {
            if (aJ.member10040 === undefined) {
                v = packet;
            } else {
                v = aJ.member10040;
            }
            C = v.getPos();
            I = v.g1();
            if ((I & 1) === 1) {
                this.setBodyCustomisation(undefined);
                K ^= UpdateMask.NPC_BODY_CUSTOMISATION;
            } else {
                q = v.gsize2();
                if (this.npcType === null) {
                    if (aJ.member10040 === undefined) {
                        aJ.member10040 = new Packet(q + 3);
                        G = v.gArrayBuffer;
                        v.setPos(C);
                        G.call(v, aJ.member10040.getData(), 0, q + 3);
                    }
                    aJ.member10040.setPos(0);
                    ak = false;
                } else {
                    aw = undefined;
                    let i = undefined;
                    let ai = undefined;
                    let at = undefined;
                    if ((I & 2) === 2) {
                        O = this.npcType.getModels().length;
                        aw = new Array(O);
                        if ((I & 16) === 16) {
                            i = new Array(O);
                            ai = new Array(O);
                            at = new Array(O);
                        }
                        for (let A = 0; A < O; A++) {
                            aw[A] = v.gSmart2or4null();
                            if ((I & 16) === 16 && aw[A] !== -1) {
                                i[A] = v.gFloat();
                                if (ai[A] === undefined) {
                                    ai[A] = new Array(3);
                                }
                                for (let X = 0; X < 3; X++) {
                                    ai[A][X] = v.g2s_alt2();
                                }
                                if (at[A] === undefined) {
                                    at[A] = new Array(3);
                                }
                                for (let X = 0; X < 3; X++) {
                                    at[A][X] = v.g2s_alt1();
                                    if (X === 1) {
                                        at[A][X] = -at[A][X];
                                    }
                                }
                            }
                        }
                    }
                    F = undefined;
                    if ((I & 4) === 4) {
                        aL = 0;
                        z = this.npcType.getRecolD();
                        if (z !== null) {
                            aL = z.length;
                        }
                        F = new Array(aL);
                        for (let A = 0; A < aL; A++) {
                            F[A] = v.g2();
                        }
                    }
                    h = undefined;
                    if ((I & 8) === 8) {
                        ad = 0;
                        ap = this.npcType.getRetexD();
                        if (ap !== null) {
                            ad = ap.length;
                        }
                        h = new Array(ad);
                        for (let A = 0; A < ad; A++) {
                            h[A] = v.g2_alt1();
                        }
                    }
                    an = NPCTypeCustomisation.nextBodyKey();
                    this.setBodyCustomisation(
                        new NPCTypeCustomisation({
                            key: an,
                            models: aw,
                            modelScales: i,
                            modelRotations: ai,
                            modelTranslations: at,
                            recolourDest: F,
                            retextureDest: h
                        })
                    );
                    K ^= UpdateMask.NPC_BODY_CUSTOMISATION;
                    this.member4329();
                }
            }
        }
        if ((K & UpdateMask.NPC_TINT) !== 0) {
            packet.g1s();
            packet.g1s_alt2();
            packet.g1s();
            packet.g1();
            packet.g2_alt1();
            packet.g2_alt2();
            K ^= UpdateMask.NPC_TINT;
        }
        if ((K & UpdateMask.NPC_NAME) !== 0) {
            if (aJ.member10041 === undefined) {
                C = packet.getPos();
                am = packet.gjstr();
            } else {
                am = aJ.member10041;
            }
            if (this.npcType === null || this.getBodyModelRT7() === null) {
                if (aJ.member10041 === undefined) {
                    aJ.member10041 = am;
                }
                ak = false;
            } else {
                if (am === '') {
                    this.setDisplayName(this.npcType.getName());
                } else {
                    this.setDisplayName(am);
                }
                K ^= UpdateMask.NPC_NAME;
            }
        }
        if ((K & UpdateMask.NPC_TYPE) !== 0) {
            this.setNpcTypeId(packet.gSmart2or4null());
            K ^= UpdateMask.NPC_TYPE;
        }
        if ((K & UpdateMask.NPC_COMBAT_LEVEL) !== 0) {
            let vislevel: number;
            if (aJ.member10042 === undefined) {
                vislevel = packet.g2();
            } else {
                vislevel = aJ.member10042;
            }
            if (vislevel === 65535) {
                if (this.npcType === null) {
                    if (aJ.member10042 === undefined) {
                        aJ.member10042 = vislevel;
                    }
                    ak = false;
                } else {
                    this.vislevel = this.npcType.getVisLevel();
                    K ^= UpdateMask.NPC_COMBAT_LEVEL;
                }
            } else {
                this.vislevel = vislevel;
                K ^= UpdateMask.NPC_COMBAT_LEVEL;
            }
        }
        if ((K & UpdateMask.NPC_SPOTANIM_1) !== 0) {
            aj = packet.g2_alt1();
            if (aj === 65535) {
                aj = -1;
            }
            R = packet.g4s_alt1();
            E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            ae = R & 65535;
            ao = packet.g1_alt2();
            af = ((ao & 7) * Math.PI) / 4;
            t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(aj, E, ae, af, t, m, this, 1, ac);
            K ^= UpdateMask.NPC_SPOTANIM_1;
        }
        if ((K & UpdateMask.NPC_SPOTANIM_3) !== 0) {
            aj = packet.g2_alt1();
            if (aj === 65535) {
                aj = -1;
            }
            R = packet.g4s_alt2();
            E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            ae = R & 65535;
            ao = packet.g1_alt3();
            af = ((ao & 7) * Math.PI) / 4;
            t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(aj, E, ae, af, t, m, this, 3, ac);
            K ^= UpdateMask.NPC_SPOTANIM_3;
        }
        if ((K & UpdateMask.NPC_SPOTANIM_2) !== 0) {
            aj = packet.g2();
            if (aj === 65535) {
                aj = -1;
            }
            R = packet.g4s_alt3();
            E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            ae = R & 65535;
            ao = packet.g1_alt1();
            af = ((ao & 7) * Math.PI) / 4;
            t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.applySpotAnimation(aj, E, ae, af, t, m, this, 2, ac);
            K ^= UpdateMask.NPC_SPOTANIM_2;
        }
        if ((K & UpdateMask.NPC_FACE_COORD) !== 0) {
            const r = packet.g2_alt2();
            const n = packet.g2_alt1();
            this.faceCoordinate((r - 1) >> 1, (n - 1) >> 1);
            K ^= UpdateMask.NPC_FACE_COORD;
        }
        if ((K & UpdateMask.member7867) !== 0) {
            const ay = packet.getArray()[packet.getPos()];
            packet.setPos(packet.getPos() + 1);
            for (let A = 0; A < ay; A++) {
                const al = packet.g1();
                const y = packet.g4s_alt3();
                const k = packet.g3();
                this.member10022(al, y, k);
            }
            K ^= UpdateMask.member7867;
        }
        if ((K & UpdateMask.NPC_FORCE_MOVEMENT) !== 0) {
            const N = packet.g1s_alt2();
            const aF = packet.g1s_alt1();
            const av = packet.g1s_alt1();
            const aE = packet.g1s();
            packet.g1s_alt1();
            packet.g1s_alt2();
            const aC = packet.g2_alt1();
            const aB = packet.g2_alt1();
            const aD = AngleConversion.normaliseAngle(packet.g2_alt1());
            this.setForcedMovement(N, aF, av, aE, aC, aB, aD);
            K ^= UpdateMask.NPC_FORCE_MOVEMENT;
        }
        if ((K & UpdateMask.NPC_ANIMATION_BATCH) !== 0) {
            const sequences = packet.g1_alt3();
            for (let sequence = 0; sequence < sequences; sequence++) {
                packet.gSmart2or4null();
                packet.g1();
                packet.g2_alt2();
            }
            K ^= UpdateMask.NPC_ANIMATION_BATCH;
        }
        if ((K & UpdateMask.NPC_VAR_UPDATE) !== 0) {
            aM = true;

            if (aJ.member10043 === undefined) {
                q = packet.gsize2();
                C = packet.getPos();
                v = packet;
            } else {
                v = aJ.member10043;
            }
            ab = {};
            G = v.gArrayBuffer;
            Y = v.g1.call(v);
            for (let A = 0; A < Y; A++) {
                P = BaseVarType.getByID(v.g1_alt3());
                const aH = v.g2();
                J = this.client.configProvider.getVarType(VarDomainType.NPC, aH);
                if (J === null) {
                    if (aJ.member10043 === undefined) {
                        aJ.member10043 = new Packet(q);
                        v.setPos(C);
                        G.call(v, aJ.member10043.getData(), 0, q);
                    }
                    aJ.member10043.setPos(0);
                    aM = false;
                    ak = false;
                    break;
                }

                if (J === undefined || J.getScriptVarType().baseVarType !== P) {
                    throw new Error('1520 ');
                } else {
                    T = P.decode(v);
                }
                ab[aH] = T;
            }
            if (aM) {
                s = this.getVarDomain();
                for (const key in ab) {
                    s.setVariable(Number(key), ab[key]);
                }
                K ^= UpdateMask.NPC_VAR_UPDATE;
            }
        }
        if ((K & UpdateMask.NPC_ANIMATION) !== 0) {
            for (let A = 0; A < MoveSpeed.COUNT; A++) {
                b[A] = packet.gSmart2or4null();
            }
            const x = packet.g1_alt1();
            this.applyNpcAnimations(b, x, ac);
            K ^= UpdateMask.NPC_ANIMATION;
        }
        if ((K & UpdateMask.NPC_HITMARKS) !== 0) {
            const Z = packet.g1();
            for (let A = 0; A < Z; A++) {
                ag = -1;
                let ax = -1,
                    Q = -1;
                aq = packet.gSmart1or2();
                if (aq == 32767) {
                    aq = packet.gSmart1or2();
                    ax = packet.gSmart1or2();
                    ag = packet.gSmart1or2();
                    Q = packet.gSmart1or2();
                } else if (aq != 32766) {
                    ax = packet.gSmart1or2();
                } else {
                    aq = -1;
                    ax = packet.g1_alt1();
                }
                const V = packet.gSmart1or2();
                this.getHitmarksAndHeadbars().addHitmark(aq, ax, ag, Q, this.client.gameStateManager.getGameCycle(), V);
            }
            const S = packet.g1();
            for (let A = 0; A < S; A++) {
                const aa = packet.gSmart1or2();
                const U = packet.gSmart1or2();
                if (U != 32767) {
                    ae = packet.gSmart1or2();
                    const g = packet.g1_alt1();
                    const e = U > 0 ? packet.g1_alt1() : g;
                    this.getHitmarksAndHeadbars().addHeadbar({
                        id: aa,
                        startCycle: ae + this.client.gameStateManager.getGameCycle(),
                        startHealth: g,
                        endHealth: e,
                        duration: U
                    });
                } else {
                    this.getHitmarksAndHeadbars().removeHeadbar(aa);
                }
            }
            K ^= UpdateMask.NPC_HITMARKS;
        }
        if ((K & UpdateMask.NPC_SKIP_PRIORITY_CHECK) !== 0) {
            this.setSkipPriorityCheck(packet.g1_alt3() === 1);
            K ^= UpdateMask.NPC_SKIP_PRIORITY_CHECK;
        }
        if (ak) {
            return undefined;
        } else {
            aJ.member10037 = K;
            return aJ;
        }
    }

    member4279() {
        if (this.baseNPCType !== null && this.baseNPCType.isMultiNPC() === true) {
            const multiNPC = this.baseNPCType.getMultiNPC();
            if (multiNPC === undefined || multiNPC === null) {
                return false;
            }
        }
        return true;
    }

    member4093() {
        let multiNPC = this.baseNPCType;
        if (multiNPC !== null && multiNPC.isMultiNPC() === true) {
            multiNPC = multiNPC.getMultiNPC();
        }
        if (multiNPC !== undefined && multiNPC !== null) {
            const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.BASTYPE.groupId, this.member7702());
            if (configType !== null) {
                const i = this.getAnimatedModel().member4325();
                if (i !== null) {
                    const k = i.getSeq();
                    let backgroundSoundWalk = multiNPC.getBackgroundSoundWalk();
                    if (k === -1 || i.member4264()) {
                        backgroundSoundWalk = multiNPC.getBackgroundSoundReady();
                    } else if (
                        k === configType.getRunAnim() ||
                        k === configType.getRunAnimB() ||
                        k === configType.getRunAnimL() ||
                        k === configType.getRunAnimR()
                    ) {
                        backgroundSoundWalk = multiNPC.getBackgroundSoundRun();
                    } else if (
                        k === configType.getCrawlAnim() ||
                        k === configType.getCrawlAnimB() ||
                        k === configType.getCrawlAnimL() ||
                        k === configType.getCrawlAnimR()
                    ) {
                        backgroundSoundWalk = multiNPC.getBackgroundSoundCrawl();
                    }
                    if (this.member4039 === 0 && backgroundSoundWalk >= 0) {
                        const e = SoundSystem.createSound(
                            SoundType.member3752,
                            backgroundSoundWalk,
                            1,
                            multiNPC.getBackgroundSoundVolume(),
                            SubBussType.NPC_ANIMATION_SUB,
                            this,
                            SoundShape.member3889,
                            {
                                member3985: multiNPC.getBackgroundSoundSize(),
                                maxDistance: multiNPC.getBackgroundSoundRange()
                            },
                            this.getNode().getWorldTranslation(),
                            this.getLevel()
                        );
                        if (e !== undefined) {
                            e.start();
                            this.member4099(e);
                        }
                    }
                }
            }
        }
        this.member4096();
    }

    member7697() {
        if (this.baseNPCType === null || this.npcType === undefined) {
            return this.member7667;
        }
        const userDetails = this.client.getUserDetails();
        let e = 0;
        if (this.client.hintArrowList.member10044(this)) {
            e += 2048;
        }
        if (!this.getHiddenByPriority()) {
            e++;
        }
        if (this.getHitmarksAndHeadbars().hasHeadbars()) {
            e += 2;
        }
        if (this.getSize() < 5) {
            e += (5 - this.getSize()) << 2;
        }
        const h = this.client.mainLogicManager.member7927();
        if (h === DrawOrder.member7816) {
            if (this.baseNPCType.getFollower()) {
                e += 64;
            } else {
                e += 128;
            }
        } else if (h === DrawOrder.member7817) {
            if (this.baseNPCType.getFollower()) {
                e += 32;
            } else {
                e += 64;
            }
        }
        if (this.baseNPCType.getDrawAbove()) {
            e += 1024;
        } else if (!this.baseNPCType.getDrawBelow()) {
            e += 256;
        }
        if (userDetails !== undefined && userDetails.member7928() === this.getParentLayer$0()) {
            e += 2047;
        }
        return e + 1;
    }
}
