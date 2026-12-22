// 858 bootstrap.bon (module 718)
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { PathingEntity } from './PathingEntity';
import { NPCConstants } from '../NPCConstants';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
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
import { Packet } from '../../../bytepacking/Packet';
import { NPCTypeCustomisation } from '../../../game/runetek5/config/npctype/NPCTypeCustomisation';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';
const a = false;
const d = 8;
const b = new Int32Array(MoveSpeed.COUNT);
export class NPCEntity extends PathingEntity {
    declare member10006: number;
    declare member10007: number;
    declare member10008: any;
    declare member7496: any;
    declare member10009: number;
    declare member10010: any[];
    declare member10011: any[];
    declare vislevel: number;
    declare member10012: any;
    declare member10013: any[];
    declare member10015: any;
    declare member10016: any;
    declare member10017: any;
    declare member10018: any;
    declare member10019: any;
    declare member10020: any;
    declare member10014: EntityIcon;
    declare member4179: any;
    constructor(e) {
        e.entityType = EntityType.NPC;
        super(e);
        this.member10006 = -1;
        this.member10007 = -1;
        this.member10008 = null;
        this.member7496 = null;
        this.member10009 = 0;
        this.member10010 = new Array(NPCConstants.member10000);
        this.member10011 = new Array(NPCConstants.member10000);
        this.vislevel = 0;
        this.member10012 = undefined;
        this.member10013 = undefined;
        this.member10015 = null;
        this.member10016 = null;
        this.member10017 = null;
        this.member10018 = null;
        this.member10019 = undefined;
        this.member10020 = undefined;
    }
    member9114() {
        return this.member10006;
    }
    member10021() {
        return this.member10008;
    }
    member9510() {
        return this.member7496;
    }
    getParentLayer$0() {
        return this.getSlotID() + 1;
    }
    member10022(e, h, g) {
        this.member10010[e] = h;
        this.member10011[e] = g;
    }
    member9508(e) {
        return this.member10010[e];
    }
    member9509(e) {
        return this.member10011[e];
    }
    getVisLevel() {
        return this.vislevel;
    }
    member7626() {
        return VarDomainType.NPC;
    }
    member10023() {
        return this.member10012;
    }
    member10024(e) {
        this.member10012 = e;
        if (this.member10013 === undefined) {
            this.member10013 = new Array(d);
        }
    }
    getHeadIcons() {
        if (this.member10013 !== undefined) {
            const i = this.member10012 !== undefined ? this.member10012.getGraphic$1() : this.member7496.headicon_id;
            const h = this.member10012 !== undefined ? this.member10012.getIndex() : this.member7496.headicon_subid;
            if (i !== undefined && h !== undefined) {
                for (let e = 0; e < i.length; e++) {
                    if (i[e] < 0 || h[e] < 0) {
                        this.member10013[e] = undefined;
                        continue;
                    }
                    let spriteFromGroupID = undefined;
                    spriteFromGroupID = HardCodedSprites.getSpriteFromGroupID(i[e], true);
                    if (spriteFromGroupID === null) {
                        this.member10013[e] = null;
                    } else if (spriteFromGroupID === undefined) {
                        this.member10013[e] = undefined;
                    } else {
                        this.member10013[e] = spriteFromGroupID[h[e]];
                    }
                }
                return this.member10013;
            }
        }
        return null;
    }
    member9883(e, h, g) {
        if (this.member10012 === undefined) {
            if (this.member7496 !== null && this.member7496 !== undefined) {
                this.member10024(
                    NPCHeadIconCustomisation({
                        member7496: this.member7496
                    })
                );
            } else {
                this.member10024(
                    NPCHeadIconCustomisation({
                        member8452: true
                    })
                );
            }
        }
        this.member10012.member8360(e, h, g);
    }
    setHeadIcons(g, e) {
        if (this.member10012 === undefined) {
            if (this.member7496 !== null && this.member7496 !== undefined) {
                this.member10024(
                    NPCHeadIconCustomisation({
                        member7496: this.member7496
                    })
                );
            } else {
                this.member10024(
                    NPCHeadIconCustomisation({
                        member8450: g,
                        member8451: e
                    })
                );
                return;
            }
        }
        this.member10012.member8446(g, e);
    }
    member10025() {
        if (this.member10014 !== undefined) {
            return this.member10014;
        }
        if (this.member7496 === undefined || this.member7496 === null) {
            return undefined;
        }
        let e = this.member7496;
        if (this.member7496.getIcon() === -1) {
            e = this.member10008;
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
    member10026(e) {
        this.member10009 = e;
    }
    member9732() {
        return this.member10009;
    }
    member7702() {
        if (this.getSharedVertex4 !== -1) {
            return this.getSharedVertex4;
        }
        let bas = -1;
        if (this.member7496 !== undefined) {
            bas = this.member7496.getBAS();
        }
        if (bas === -1 && this.member10008 !== null) {
            bas = this.member10008.getBAS();
        }
        return bas;
    }
    getOverlayHeight() {
        let overlayHeight = -1;
        if (this.member7496 !== null && this.member7496 !== undefined) {
            overlayHeight = this.member7496.getOverlayHeight();
        }
        if (overlayHeight !== -1) {
            return overlayHeight;
        } else {
            return this.member7763();
        }
    }
    member10027(e) {
        this.member10019 = e;
    }
    member10028() {
        return this.member10019;
    }
    member10029(e) {
        this.member10020 = e;
    }
    member10030() {
        return this.member10020;
    }
    member10031(h) {
        if (h !== null && h !== undefined) {
            h.incRefCount();
            let clickbox = this.member7496.getClickbox();
            if (clickbox !== null) {
                clickbox = AABB(clickbox);
                this.setAABB(clickbox);
            } else {
                clickbox = h.getAABB();
                if (clickbox !== null) {
                    clickbox = AABB(clickbox);
                    if (this.member7496 !== undefined) {
                        const pickSizeShift = this.member7496.getPickSizeShift();
                        if (pickSizeShift > 0) {
                            clickbox.scale(Math.pow(2, pickSizeShift));
                        }
                    }
                    this.setAABB(clickbox);
                }
            }
        }
        if (this.member10016 !== null && this.member10016 !== undefined) {
            this.member10016.decRefCount();
        }
        this.member10016 = h;
    }
    member10032(e) {
        if (e !== null && e !== undefined) {
            e.incRefCount();
        }
        if (this.member10018 !== null && this.member10018 !== undefined) {
            this.member10018.decRefCount();
        }
        this.member10018 = e;
    }
    member4329() {
        this.member7706();
        this.member10015 = null;
        this.member10031(null);
        this.member10017 = null;
        this.member10032(null);
    }
    member10033(e) {
        if (this.member10006 !== e && this.client.miniMenu.isOpen() && this.client.miniMenu.member9734(this.getSlotID())) {
            this.client.miniMenu.member9427();
        }
        if (this.member10006 !== e) {
            this.member7496 = this.member10008 = null;
        }
        this.member10006 = e;
        const h = (this.member7678() * MapConstants.FINE_PER_TILE) / 2;
        const g = (this.member7678() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB(new Float32Array([-h, 0, -g]), new Float32Array([h, MapConstants.FINE_PER_ZONE, g])));
        this.member4329();
        this.member10012 = undefined;
        this.member10013 = undefined;
    }
    member10034() {
        let bas = this.member7496.getBAS();
        if (bas === -1 && this.member10008 !== null) {
            bas = this.member10008.getBAS();
        }
        this.member7701(bas);
        this.member7718(this.member7496.member7678());
        this.member7615(this.member7496.getTurnSpeed() * SequenceConstants.member2825);
        this.member2984(this.member7496.getName());
        this.vislevel = this.member7496.getVisLevel();
        if (this.member10012 !== undefined) {
            this.member10012.member8449(this.member7496);
        } else if (this.member7496.headicon_id !== undefined) {
            this.member10013 = new Array(d);
        } else {
            this.member10013 = undefined;
        }
        let clickbox = this.member7496.getClickbox();
        if (clickbox !== null) {
            clickbox = AABB(clickbox);
            this.setAABB(clickbox);
        } else {
            const pickSizeShift = this.member7496.getPickSizeShift();
            if (pickSizeShift > 0) {
                this.getAABB().scale(Math.pow(2, pickSizeShift));
            }
        }
    }
    member10035() {
        if (this.member10008 === null && this.member10006 !== -1) {
            this.member10008 = this.client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.member10006);
            if (this.member10008 === null) {
                return;
            }
            if (this.member10008.isMultiNPC()) {
                this.member7496 = this.member10008.getMultiNPC();
                if (this.member7496 === undefined) {
                    return;
                }
                if (this.member7496 === null) {
                    this.member10008 = null;
                    return;
                }
            } else {
                this.member7496 = this.member10008;
            }
            this.member10034();
        }
    }
    member7428() {
        if (this.member10016 !== null) {
            return this.member10016;
        }
        this.member10035();
        if (this.member7496 === null) {
            return null;
        }
        if (this.member7496 === undefined) {
            return undefined;
        }
        this.member10031(this.member7496.member7428(this.client.rt7Core, this.client.assetBuilder, this.member10036(), this.member10019));
        return this.member10016;
    }
    member7429() {
        if (this.member10015 !== null) {
            return this.member10015;
        }
        this.member10035();
        if (this.member7496 === null) {
            return null;
        }
        if (this.member7496 === undefined) {
            return undefined;
        }
        this.member10015 = this.member7496.member7429(this.client.rt7Core, this.client.assetBuilder, this.member10036(), this.member10019);
        return this.member10015;
    }
    member10036() {
        return AssetPriority.member4282;
        const g = this.member7690().member7599();
        for (let e = 0; e < g.length; e++) {
            if (g[e] !== undefined && g[e].member7568() > this.client.gameStateManager.getGameCycle()) {
                return AssetPriority.member4282;
            }
        }
        return AssetPriority.member4291;
    }
    member7426() {
        if (this.member10018 !== null) {
            return this.member10018;
        }
        this.member10035();
        if (this.member7496 === null) {
            return null;
        }
        if (this.member7496 === undefined) {
            return undefined;
        }
        this.member10032(this.member7496.member7426(this.client.rt7Core, this.member10020));
        return this.member10018;
    }
    member7427() {
        if (this.member10017 !== null) {
            return this.member10017;
        }
        this.member10035();
        if (this.member7496 === null) {
            return null;
        }
        if (this.member7496 === undefined) {
            return undefined;
        }
        this.member10017 = this.member7496.member7427(this.member10020);
        return this.member10017;
    }
    member7904(g, e, h) {
        this.member7694(
            EntityChatLine({
                text: g,
                member7775: e,
                member7776: h,
                member7777: Date.now() + 1000 * this.client.gameStateManager.getGraphicsDefaults().member8656(),
                client: this.client
            })
        );
    }
    member3408(e, j, m, n, i) {
        if (this.member4074(e)) {
            if (this.member10008 === null) {
                this.member4076(false);
                return;
            }
            const multiNPC = this.member10008.getMultiNPC();
            if (multiNPC === undefined) {
                this.destroy();
                this.member7496 = multiNPC;
                this.member10007 = -1;
            } else if (multiNPC !== null && (this.member7428() === null || this.member10007 !== multiNPC.member682())) {
                if (this.member10008.isMultiNPC()) {
                    this.destroy();
                }
                this.member7496 = multiNPC;
                this.member10007 = multiNPC.member682();
                this.member10034();
            }
            if (this.member7496 === null || this.member7496 === undefined) {
                this.member4076(false);
                return;
            }
            if (this.member7635[3] > 0) {
                if (this.member7496.member8548() > 0) {
                    this.member7680(this.member7496.member8548());
                } else {
                    this.member7635[3] = 0;
                }
            }
            this.member7713(undefined, j, m, n, i);
            const effectState = EffectManager.getEffectState();
            const h = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
            if (h && !this.member7496.member4383()) {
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
                this.member4179 = this.getWorld().member4194(this);
            }
            if (!this.member4079()) {
                this.member4078(false);
                return;
            }
        }
    }
    member7918(packet) {
        let e = packet.g1();
        if ((e & UpdateMask.member7852) !== 0) {
            e += packet.g1() << 8;
        }
        if ((e & UpdateMask.member7860) !== 0) {
            e += packet.g1() << 16;
        }
        if ((e & UpdateMask.member7868) !== 0) {
            e += packet.g1() << 24;
        }
        return e;
    }
    member7669(packet, aJ) {
        if (aJ === undefined) {
            aJ = {};
            aJ.member10037 = this.member7918(packet);
            aJ.member4259 = new AnimationDependencies();
        }
        let K = aJ.member10037;
        let ak = true;
        const ac = aJ.member4259;
        if ((K & UpdateMask.member7856) !== 0) {
            const az = packet.g2();
            if (az === 65535) {
                this.member7701(-1);
            } else {
                this.member7701(az);
            }
            K ^= UpdateMask.member7856;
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
        if ((K & UpdateMask.member7847) !== 0) {
            const aA = packet.g2();
            if (aA === 65535) {
                this.member7617(undefined);
            } else if (aA < 32768) {
                this.member7618(aA);
            } else {
                this.member7617(aA - 32768);
            }
            K ^= UpdateMask.member7847;
        }
        if ((K & UpdateMask.member7873) !== 0) {
            this.member10026(packet.g1_alt2());
            K ^= UpdateMask.member7873;
        }
        if ((K & UpdateMask.member7866) !== 0) {
            var aM = true;
            var q, C, v;
            if (aJ.member10038 === undefined) {
                q = packet.gsize2();
                C = packet.getPos();
                v = packet;
            } else {
                v = aJ.member10038;
            }
            var ab: any = {};
            var G = v.gArrayBuffer;
            var Y = v.g1.call(v);
            for (var A = 0; A < Y; A++) {
                var P = BaseVarType.getByID(v.g1_alt2());
                const aH = v.g2();
                var J = this.client.configProvider.getVarType(VarDomainType.NPC, aH);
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
                var T;
                if (J === undefined || J.getScriptVarType().baseVarType !== P) {
                    throw new Error('1521 ');
                } else {
                    T = P.decode(v);
                }
                ab[aH] = T;
            }
            if (aM) {
                var s = this.member7675();
                s.clear();
                for (const key in ab) {
                    s.member2921(Number(key), ab[key]);
                }
                K ^= UpdateMask.member7866;
            }
        }
        if ((K & UpdateMask.member7864) !== 0) {
            const ah = packet.g1_alt1();
            const B = new Array(d);
            const aG = new Array(d);
            for (var A = 0; A < d; A++) {
                if ((ah & (1 << A)) !== 0) {
                    B[A] = packet.gSmart2or4null();
                    aG[A] = packet.gSmart1or2null();
                } else {
                    B[A] = -1;
                    aG[A] = -1;
                }
            }
            this.setHeadIcons(B, aG);
            K ^= UpdateMask.member7864;
        }
        if ((K & UpdateMask.member7861) !== 0) {
            var v;
            if (aJ.member10039 === undefined) {
                v = packet;
            } else {
                v = aJ.member10039;
            }
            var C = v.getPos();
            var I = v.g1_alt1();
            if ((I & 1) === 1) {
                this.member10029(null);
                K ^= UpdateMask.member7861;
            } else {
                var q = v.gsize2();
                if (this.member7496 === null) {
                    if (aJ.member10039 === undefined) {
                        aJ.member10039 = new Packet(q + 3);
                        var G = v.gArrayBuffer;
                        v.setPos(C);
                        G.call(v, aJ.member10039.getData(), 0, q + 3);
                    }
                    aJ.member10039.setPos(0);
                    ak = false;
                } else {
                    var aw = undefined;
                    if ((I & 2) === 2) {
                        var O = this.member7496.getHeadModels().length;
                        aw = new Array(O);
                        for (var A = 0; A < O; A++) {
                            aw[A] = v.gSmart2or4null();
                        }
                    }
                    var F = undefined;
                    if ((I & 4) === 4) {
                        var aL = 0;
                        var z = this.member7496.getRecolD();
                        if (z != null) {
                            aL = z.length;
                        }
                        F = new Array(aL);
                        for (var A = 0; A < aL; A++) {
                            F[A] = v.g2();
                        }
                    }
                    var h = undefined;
                    if ((I & 8) === 8) {
                        var ad = 0;
                        var ap = this.member7496.getRetexD();
                        if (ap != null) {
                            ad = ap.length;
                        }
                        h = new Array(ad);
                        for (var A = 0; A < ad; A++) {
                            h[A] = v.g2_alt1();
                        }
                    }
                    var an = NPCTypeCustomisation.member7501();
                    this.member10029(
                        NPCTypeCustomisation({
                            member2145: an,
                            member7492: aw,
                            recol_d: F,
                            member2602: h
                        })
                    );
                    K ^= UpdateMask.member7861;
                    this.member4329();
                }
            }
        }
        if ((K & UpdateMask.member7851) !== 0) {
            var aj = packet.g2_alt2();
            if (aj === 65535) {
                aj = -1;
            }
            var R = packet.g4s_alt2();
            var E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            var ae: any = R & 65535;
            var ao = packet.g1();
            var af = ((ao & 7) * Math.PI) / 4;
            var t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            var m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(aj, E, ae, af, t, m, this, 0, ac);
            K ^= UpdateMask.member7851;
        }
        if ((K & UpdateMask.member7848) !== 0) {
            const au = packet.gjstr();
            this.member7904(au, 0, 0);
            K ^= UpdateMask.member7848;
        }
        if ((K & UpdateMask.member7872) !== 0) {
            var aj = packet.g2_alt3();
            if (aj === 65535) {
                aj = -1;
            }
            var R = packet.g4s_alt3();
            var E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            var ae: any = R & 65535;
            var ao = packet.g1_alt1();
            var af = ((ao & 7) * Math.PI) / 4;
            var t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            var m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(aj, E, ae, af, t, m, this, 4, ac);
            K ^= UpdateMask.member7872;
        }
        if ((K & UpdateMask.member7858) !== 0) {
            var v;
            if (aJ.member10040 === undefined) {
                v = packet;
            } else {
                v = aJ.member10040;
            }
            var C = v.getPos();
            var I = v.g1();
            if ((I & 1) === 1) {
                this.member10027(undefined);
                K ^= UpdateMask.member7858;
            } else {
                var q = v.gsize2();
                if (this.member7496 === null) {
                    if (aJ.member10040 === undefined) {
                        aJ.member10040 = new Packet(q + 3);
                        var G = v.gArrayBuffer;
                        v.setPos(C);
                        G.call(v, aJ.member10040.getData(), 0, q + 3);
                    }
                    aJ.member10040.setPos(0);
                    ak = false;
                } else {
                    var aw = undefined;
                    let i = undefined;
                    let ai = undefined;
                    let at = undefined;
                    if ((I & 2) === 2) {
                        var O = this.member7496.getModels$1().length;
                        aw = new Array(O);
                        if ((I & 16) === 16) {
                            i = new Array(O);
                            ai = new Array(O);
                            at = new Array(O);
                        }
                        for (var A = 0; A < O; A++) {
                            aw[A] = v.gSmart2or4null();
                            if ((I & 16) === 16 && aw[A] !== -1) {
                                i[A] = v.gFloat();
                                if (ai[A] === undefined) {
                                    ai[A] = new Array(3);
                                }
                                for (var X = 0; X < 3; X++) {
                                    ai[A][X] = v.g2s_alt2();
                                }
                                if (at[A] === undefined) {
                                    at[A] = new Array(3);
                                }
                                for (var X = 0; X < 3; X++) {
                                    at[A][X] = v.g2s_alt1();
                                    if (X === 1) {
                                        at[A][X] = -at[A][X];
                                    }
                                }
                            }
                        }
                    }
                    var F = undefined;
                    if ((I & 4) === 4) {
                        var aL = 0;
                        var z = this.member7496.getRecolD();
                        if (z !== null) {
                            aL = z.length;
                        }
                        F = new Array(aL);
                        for (var A = 0; A < aL; A++) {
                            F[A] = v.g2();
                        }
                    }
                    var h = undefined;
                    if ((I & 8) === 8) {
                        var ad = 0;
                        var ap = this.member7496.getRetexD();
                        if (ap !== null) {
                            ad = ap.length;
                        }
                        h = new Array(ad);
                        for (var A = 0; A < ad; A++) {
                            h[A] = v.g2_alt1();
                        }
                    }
                    var an = NPCTypeCustomisation.member7500();
                    this.member10027(
                        NPCTypeCustomisation({
                            member2145: an,
                            member7492: aw,
                            member7493: i,
                            member7494: ai,
                            member7495: at,
                            recol_d: F,
                            member2602: h
                        })
                    );
                    K ^= UpdateMask.member7858;
                    this.member4329();
                }
            }
        }
        if ((K & UpdateMask.member7869) !== 0) {
            const M = packet.g1s();
            const L = packet.g1s_alt2();
            const H = packet.g1s();
            const ar = packet.g1();
            const o = packet.g2_alt1();
            const W = packet.g2_alt2();
            K ^= UpdateMask.member7869;
        }
        if ((K & UpdateMask.member7862) !== 0) {
            var am, C;
            if (aJ.member10041 === undefined) {
                C = packet.getPos();
                am = packet.gjstr();
            } else {
                am = aJ.member10041;
            }
            if (this.member7496 === null || this.member7428() === null) {
                if (aJ.member10041 === undefined) {
                    aJ.member10041 = am;
                }
                ak = false;
            } else {
                if (am === '') {
                    this.member2984(this.member7496.getName());
                } else {
                    this.member2984(am);
                }
                K ^= UpdateMask.member7862;
            }
        }
        if ((K & UpdateMask.member7850) !== 0) {
            this.member10033(packet.gSmart2or4null());
            K ^= UpdateMask.member7850;
        }
        if ((K & UpdateMask.member7863) !== 0) {
            var vislevel;
            if (aJ.member10042 === undefined) {
                vislevel = packet.g2();
            } else {
                vislevel = aJ.member10042;
            }
            if (vislevel === 65535) {
                if (this.member7496 === null) {
                    if (aJ.member10042 === undefined) {
                        aJ.member10042 = vislevel;
                    }
                    ak = false;
                } else {
                    this.vislevel = this.member7496.getVisLevel();
                    K ^= UpdateMask.member7863;
                }
            } else {
                this.vislevel = vislevel;
                K ^= UpdateMask.member7863;
            }
        }
        if ((K & UpdateMask.member7855) !== 0) {
            var aj = packet.g2_alt1();
            if (aj === 65535) {
                aj = -1;
            }
            var R = packet.g4s_alt1();
            var E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            var ae: any = R & 65535;
            var ao = packet.g1_alt2();
            var af = ((ao & 7) * Math.PI) / 4;
            var t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            var m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(aj, E, ae, af, t, m, this, 1, ac);
            K ^= UpdateMask.member7855;
        }
        if ((K & UpdateMask.member7871) !== 0) {
            var aj = packet.g2_alt1();
            if (aj === 65535) {
                aj = -1;
            }
            var R = packet.g4s_alt2();
            var E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            var ae: any = R & 65535;
            var ao = packet.g1_alt3();
            var af = ((ao & 7) * Math.PI) / 4;
            var t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            var m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(aj, E, ae, af, t, m, this, 3, ac);
            K ^= UpdateMask.member7871;
        }
        if ((K & UpdateMask.member7870) !== 0) {
            var aj = packet.g2();
            if (aj === 65535) {
                aj = -1;
            }
            var R = packet.g4s_alt3();
            var E = R >> 16;
            E <<= MapConstants.TILE_BITS_SCALE;
            var ae: any = R & 65535;
            var ao = packet.g1_alt1();
            var af = ((ao & 7) * Math.PI) / 4;
            var t = (ao >> 3) & 15;
            if (t === 15) {
                t = -1;
            }
            var m = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(aj, E, ae, af, t, m, this, 2, ac);
            K ^= UpdateMask.member7870;
        }
        if ((K & UpdateMask.member7845) !== 0) {
            const r = packet.g2_alt2();
            const n = packet.g2_alt1();
            this.member7619((r - 1) >> 1, (n - 1) >> 1);
            K ^= UpdateMask.member7845;
        }
        if ((K & UpdateMask.member7867) !== 0) {
            const ay = packet.getArray()[packet.getPos()];
            packet.setPos(packet.getPos() + 1);
            for (var A = 0; A < ay; A++) {
                const al = packet.g1();
                const y = packet.g4s_alt3();
                const k = packet.g3();
                this.member10022(al, y, k);
            }
            K ^= UpdateMask.member7867;
        }
        if ((K & UpdateMask.member7857) !== 0) {
            const N = packet.g1s_alt2();
            const aF = packet.g1s_alt1();
            const av = packet.g1s_alt1();
            const aE = packet.g1s();
            const aK = packet.g1s_alt1();
            const aI = packet.g1s_alt2();
            const aC = packet.g2_alt1();
            const aB = packet.g2_alt1();
            const aD = AngleConversion.member4655(packet.g2_alt1());
            this.member7689(N, aF, av, aE, aC, aB, aD);
            K ^= UpdateMask.member7857;
        }
        if ((K & UpdateMask.member7853) !== 0) {
            const sequences = packet.g1_alt3();
            for (let sequence = 0; sequence < sequences; sequence++) {
                packet.gSmart2or4null();
                packet.g1();
                packet.g2_alt2();
            }
            K ^= UpdateMask.member7853;
        }
        if ((K & UpdateMask.member7865) !== 0) {
            var aM = true;
            var q, C, v;
            if (aJ.member10043 === undefined) {
                q = packet.gsize2();
                C = packet.getPos();
                v = packet;
            } else {
                v = aJ.member10043;
            }
            var ab: any = {} as Record<string, any>;
            var G = v.gArrayBuffer;
            var Y = v.g1.call(v);
            for (var A = 0; A < Y; A++) {
                var P = BaseVarType.getByID(v.g1_alt3());
                const aH = v.g2();
                var J = this.client.configProvider.getVarType(VarDomainType.NPC, aH);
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
                var T;
                if (J === undefined || J.getScriptVarType().baseVarType !== P) {
                    throw new Error('1520 ');
                } else {
                    T = P.decode(v);
                }
                ab[aH] = T;
            }
            if (aM) {
                var s = this.member7675();
                for (const key in ab) {
                    s.member2921(Number(key), ab[key]);
                }
                K ^= UpdateMask.member7865;
            }
        }
        if ((K & UpdateMask.member7846) !== 0) {
            for (var A = 0; A < MoveSpeed.COUNT; A++) {
                b[A] = packet.gSmart2or4null();
            }
            const x = packet.g1_alt1();
            this.member6338(b, x, ac);
            K ^= UpdateMask.member7846;
        }
        if ((K & UpdateMask.member7849) !== 0) {
            const Z = packet.g1();
            for (var A = 0; A < Z; A++) {
                var aq,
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
                this.member7690().member7603(aq, ax, ag, Q, this.client.gameStateManager.getGameCycle(), V);
            }
            const S = packet.g1();
            for (var A = 0; A < S; A++) {
                const aa = packet.gSmart1or2();
                const U = packet.gSmart1or2();
                if (U != 32767) {
                    var ae: any = packet.gSmart1or2();
                    const g = packet.g1_alt1();
                    const e = U > 0 ? packet.g1_alt1() : g;
                    this.member7690().member7609({
                        id: aa,
                        member3295: ae + this.client.gameStateManager.getGameCycle(),
                        member7566: g,
                        member7567: e,
                        duration: U
                    });
                } else {
                    this.member7690().member7608(aa);
                }
            }
            K ^= UpdateMask.member7849;
        }
        if ((K & UpdateMask.member7874) !== 0) {
            this.member7683(packet.g1_alt3() === 1);
            K ^= UpdateMask.member7874;
        }
        if (ak) {
            return undefined;
        } else {
            aJ.member10037 = K;
            return aJ;
        }
    }
    member4279() {
        if (this.member10008 !== null && this.member10008.isMultiNPC() === true) {
            const multiNPC = this.member10008.getMultiNPC(this.client.gameState, this.client.gameState);
            if (multiNPC === undefined || multiNPC === null) {
                return false;
            }
        }
        return true;
    }
    member4093() {
        let multiNPC = this.member10008;
        if (multiNPC !== null && multiNPC.isMultiNPC() === true) {
            multiNPC = multiNPC.getMultiNPC(this.client.gameState, this.client.gameState);
        }
        if (multiNPC !== undefined && multiNPC !== null) {
            const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.BASTYPE.groupId, this.member7702());
            if (configType !== null) {
                const i = this.member7691().member4325();
                if (i !== null) {
                    const k = i.member4261();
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
        if (this.member10008 === null || this.member7496 === undefined) {
            return this.member7667;
        }
        const userDetails = this.client.getUserDetails();
        let e = 0;
        if (this.client.hintArrowList.member10044(this)) {
            e += 2048;
        }
        if (!this.member7698()) {
            e++;
        }
        if (this.member7690().member7602()) {
            e += 2;
        }
        if (this.member7678() < 5) {
            e += (5 - this.member7678()) << 2;
        }
        const h = this.client.mainLogicManager.member7927();
        if (h === DrawOrder.member7816) {
            if (this.member10008.getFollower()) {
                e += 64;
            } else {
                e += 128;
            }
        } else if (h === DrawOrder.member7817) {
            if (this.member10008.getFollower()) {
                e += 32;
            } else {
                e += 64;
            }
        }
        if (this.member10008.getDrawAbove()) {
            e += 1024;
        } else if (!this.member10008.getDrawBelow()) {
            e += 256;
        }
        if (userDetails !== undefined && userDetails.member7928() === this.getParentLayer$0()) {
            e += 2047;
        }
        return e + 1;
    }
}
