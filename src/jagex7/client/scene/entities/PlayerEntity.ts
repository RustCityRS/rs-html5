// 858 bootstrap.xm (module 484)
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { PathingEntity } from './PathingEntity';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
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
import { Packet } from '../../../bytepacking/Packet';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { DrawOrder } from '../../../graphics/runetek7/renderer/DrawOrder';
const c = false;
const b = 50;
export class PlayerEntity extends PathingEntity {
    declare member7875: any;
    declare member7876: boolean;
    declare member7877: boolean;
    declare member7878: any;
    declare team: number;
    declare member7880: number;
    declare member7881: number;
    declare member7882: number;
    declare member7883: number;
    declare member7884: boolean;
    declare member7885: number;
    declare member7886: number;
    declare member7887: number;
    declare member7888: number;
    declare member7889: number;
    declare member7890: number;
    declare member7891: number;
    declare member7892: boolean;
    declare member7893: number;
    declare headIconIDs: Float32Array;
    declare headIconSubIDs: Float32Array;
    declare headIconSprites: any[];
    declare member7897: any;
    declare member4179: any;
    constructor(e) {
        e.entityType = EntityType.PLAYER;
        super(e);
        this.member7875 = null;
        this.member7876 = false;
        this.member7877 = false;
        this.member7878 = PlayerGroupMembershipStatus.NO;
        this.team = 0;
        this.member7880 = -1;
        this.member7881 = -1;
        this.member7882 = -1;
        this.member7883 = -1;
        this.member7884 = false;
        this.member7885 = 0;
        this.member7886 = 0;
        this.member7887 = 255;
        this.member7888 = 0;
        this.member7889 = 0;
        this.member7890 = -1;
        this.member7891 = 0;
        this.member7892 = false;
        this.member7893 = 8;
        this.headIconIDs = new Float32Array(this.member7893);
        for (var d = 0; d < this.headIconIDs.length; d++) {
            this.headIconIDs[d] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.member7893);
        for (var d = 0; d < this.headIconSubIDs.length; d++) {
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
        return this.member7878;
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
    member7626() {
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
    member7904(e, d, g) {
        this.member7694(
            EntityChatLine({
                text: e,
                member7775: d,
                member7776: g,
                member7777: Date.now() + 1000 * this.client.gameStateManager.getGraphicsDefaults().member7905(),
                client: this.client
            })
        );
    }
    member7693() {
        const e = this.client.relationshipManager;
        const publicChatFilter = this.client.chatHistory.getPublicChatFilter();
        if (
            publicChatFilter === PublicChatMode.PUBLICCHAT ||
            publicChatFilter === PublicChatMode.member7815 ||
            (publicChatFilter === PublicChatMode.member7814 && e.member7115(this.member7670()))
        ) {
            return false;
        }
        return true;
    }
    member4329() {
        this.member7706();
    }
    member7907(packet) {
        packet.setPos(0);
        const e = packet.g1();
        const d = e & 1;
        const g = this.member7884;
        this.member7884 = (e & 2) !== 0;
        const j = (e & 4) !== 0;
        const i = this.member7678();
        this.member7718(((e >> 3) & 7) + 1);
        const k = (e & 64) !== 0;
        const h = (e & 128) !== 0;
        if (k) {
            this.member7672(packet.gjstr(true));
        } else {
            this.member7672(undefined);
        }
        if (h) {
            this.member7673(packet.gjstr(true));
        } else {
            this.member7673(undefined);
        }
        this.member7892 = packet.g1s() === 1;
        if (this.client.clientParameters.MODEWHERE.value === ModeWhere.LIVE && this.client.getUserDetails().member7909() >= 2) {
            this.member7892 = false;
        }
        if (!this.member7910(packet, d)) {
            return false;
        }
        this.member2984(packet.gjstr());
        this.member7671(this.getDisplayName());
        if (this === this.client.getUserDetails().getPlayer()) {
            this.client.getUserDetails().member2984(this.getDisplayName());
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
    setHeadIcons(packet) {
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
    member7910(packet, r) {
        let v = -1;
        this.team = 0;
        const wearposDefaults = this.client.gameStateManager.getWearposDefaults();
        const u = wearposDefaults.member7914();
        const k = new Array(u.length);
        const m = new Array(u.length);
        const j = new Array(u.length);
        for (var E = 0; E < u.length; E++) {
            if (u[E] !== wearposDefaults.member7915) {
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
            for (var E = 0; E < u.length; E++) {
                if (u[E] !== wearposDefaults.member7916) {
                    continue;
                }
                if ((s & (1 << i)) !== 0) {
                    m[E] = ObjTypeCustomisation({
                        member7820: j[E],
                        member7917: k[E],
                        packet: packet
                    });
                }
                i++;
            }
        }
        const h = new Array(10);
        const B = this.client.gameStateManager.getGraphicsDefaults().member7804();
        for (var E = 0; E < 10; E++) {
            let C = packet.g1();
            if (B.length < 1 || C < 0 || C >= B[E][0].length) {
                C = 0;
            }
            h[E] = C;
        }
        const g = new Array(10);
        const o = this.client.gameStateManager.getGraphicsDefaults().member7807();
        for (var E = 0; E < 10; E++) {
            let x = packet.g1();
            if (o.length < 1 || x < 0 || x >= o[E][0].length) {
                x = 0;
            }
            g[E] = x;
        }
        this.member7701(packet.g2());
        if (this.member7875 === null) {
            this.member7875 = PlayerModel({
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
            this.member7718(D.member7678());
        } else {
            this.member7897 = undefined;
        }
        const t = (this.member7678() * MapConstants.FINE_PER_TILE) / 2;
        const n = (this.member7678() * MapConstants.FINE_PER_TILE) / 2;
        this.setAABB(AABB(new Float32Array([-t, 0, -n]), new Float32Array([t, MapConstants.FINE_PER_ZONE, n])));
        this.member4329();
        return true;
    }
    member7911() {
        this.member7876 = this.client.relationshipManager.member7115(this.member7670());
    }
    member7428() {
        if (this.member7875 === null) {
            return null;
        }
        const d = this.member7875.member7428(this.client.rt7Core);
        if (this.member7875.member7793(true) && d !== null && d.getAABB() !== null) {
            this.setAABB(AABB(d.getAABB()));
        }
        return d;
    }
    member7429() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.member7429();
    }
    member7426() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.member7426(this.client.rt7Core);
    }
    member7427() {
        if (this.member7875 === null) {
            return null;
        }
        return this.member7875.member7427();
    }
    member7431(d) {
        this.member7875.member7431(d);
    }
    member7432() {
        this.member7875.member7432();
    }
    member3408(d, g, h, i, e) {
        this.member7713(d, g, h, i, e);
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
        let d = packet.g1();
        if ((d & UpdateMask.member7828) !== 0) {
            d += packet.g1() << 8;
        }
        if ((d & UpdateMask.member7836) !== 0) {
            d += packet.g1() << 16;
        }
        return d;
    }
    member7669(packet, aq) {
        const slotID = this.getSlotID();
        let A;
        if (aq === undefined) {
            aq = {};
            aq.member7919 = this.member7918(packet);
            aq.member4259 = new AnimationDependencies();
        }
        A = aq.member7919;
        let ae = true;
        const ad = aq.member4259;
        if ((A & UpdateMask.member7832) !== 0) {
            const sequences = packet.g1();
            for (let sequence = 0; sequence < sequences; sequence++) {
                packet.gSmart2or4null();
                packet.g1();
                packet.g2_alt3();
            }
            A ^= UpdateMask.member7832;
        }
        if ((A & UpdateMask.member7844) !== 0) {
            var an = packet.g2_alt3();
            if (an === 65535) {
                an = -1;
            }
            var Z = packet.g4s();
            var h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            var af: any = Z & 65535;
            var ao = packet.g1_alt2();
            var ah = ((ao & 7) * Math.PI) / 4;
            var M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            var F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(an, h, af, ah, M, F, this, 4, ad);
            A ^= UpdateMask.member7844;
        }
        if ((A & UpdateMask.member7827) !== 0) {
            const z = packet.g1s_alt2();
            const T = packet.g1s();
            const B = packet.g1s_alt2();
            const R = packet.g1s();
            const E = packet.g1s_alt2();
            const C = packet.g1s_alt2();
            const P = packet.g2_alt2();
            const N = packet.g2_alt3();
            const W = AngleConversion.member4655(packet.g2_alt1());
            this.member7689(z, T, B, R, P, N, W);
            A ^= UpdateMask.member7827;
        }
        if ((A & UpdateMask.member7835) !== 0) {
            var an = packet.g2_alt1();
            if (an === 65535) {
                an = -1;
            }
            var Z = packet.g4s_alt2();
            var h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            var af: any = Z & 65535;
            var ao = packet.g1();
            var ah = ((ao & 7) * Math.PI) / 4;
            var M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            var F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(an, h, af, ah, M, F, this, 2, ad);
            A ^= UpdateMask.member7835;
        }
        if ((A & UpdateMask.member7843) !== 0) {
            const q = packet.g1s_alt1();
            const n = packet.g1s_alt3();
            const m = packet.g1s_alt2();
            const y = packet.g1();
            const d = packet.g2_alt1();
            const i = packet.g2_alt3();
            A ^= UpdateMask.member7843;
        }
        if ((A & UpdateMask.member7825) !== 0) {
            const X = AngleConversion.member4655(packet.g2_alt1());
            this.member7621(X);
            A ^= UpdateMask.member7825;
        }
        if ((A & UpdateMask.member7833) !== 0) {
            var an = packet.g2();
            if (an === 65535) {
                an = -1;
            }
            var Z = packet.g4s();
            var h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            var af: any = Z & 65535;
            var ao = packet.g1_alt3();
            var ah = ((ao & 7) * Math.PI) / 4;
            var M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            var F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(an, h, af, ah, M, F, this, 1, ad);
            A ^= UpdateMask.member7833;
        }
        if ((A & UpdateMask.member7842) !== 0) {
            var Y = packet.gjstr();
            const L = packet.g1();
            if ((L & (1 << 0)) !== 0) {
                this.client.chatHistory.addChat(ChatType.PUBLICCHAT, L, this.member7674(true), this.member7670(), this.getDisplayName(), Y);
            }
            this.member7904(Y, 0, 0);
            A ^= UpdateMask.member7842;
        }
        if ((A & UpdateMask.member7834) !== 0) {
            const H = packet.g1_alt1();
            const ac = new Packet(H);
            packet.gArrayBuffer(ac.getData(), 0, H);
            this.setHeadIcons(ac);
            this.client.playerList.member7921(slotID, ac);
            A ^= UpdateMask.member7834;
        }
        if ((A & UpdateMask.member7841) !== 0) {
            var j = true;
            var D, I, g;
            if (aq.member7922 === undefined) {
                D = packet.gsize2();
                I = packet.getPos();
                g = packet;
            } else {
                g = aq.member7922;
            }
            var v: any = {};
            var ag = g.gArrayBuffer;
            var K = g.g1.call(g);
            for (var am = 0; am < K; am++) {
                var al = BaseVarType.getByID(g.g1_alt2());
                const ab = g.g2();
                var e = this.client.configProvider.getVarType(VarDomainType.PLAYER, ab);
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
                var aa;
                if (e === undefined || e.getScriptVarType().baseVarType !== al) {
                    throw new Error('1720 ');
                } else {
                    aa = al.decode(g);
                }
                v[ab] = aa;
            }
            if (j) {
                var ak = this.member7675();
                ak.clear();
                for (const key in v) {
                    ak.member2921(Number(key), v[key]);
                }
                A ^= UpdateMask.member7841;
            }
        }
        if ((A & UpdateMask.member7839) !== 0) {
            var an = packet.g2_alt2();
            if (an === 65535) {
                an = -1;
            }
            var Z = packet.g4s();
            var h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            var af: any = Z & 65535;
            var ao = packet.g1_alt2();
            var ah = ((ao & 7) * Math.PI) / 4;
            var M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            var F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(an, h, af, ah, M, F, this, 3, ad);
            A ^= UpdateMask.member7839;
        }
        if ((A & UpdateMask.member7824) !== 0) {
            const k = packet.g1_alt2();
            if (k > 0) {
                for (var am = 0; am < k; am++) {
                    var O,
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
                    this.member7690().member7603(O, V, o, ap, this.client.gameStateManager.getGameCycle(), r);
                }
            }
            const U = packet.g1_alt1();
            if (U > 0) {
                for (var am = 0; am < U; am++) {
                    const x = packet.gSmart1or2();
                    const J = packet.gSmart1or2();
                    if (J !== 32767) {
                        var af: any = packet.gSmart1or2();
                        const u = packet.g1();
                        const t = J > 0 ? packet.g1() : u;
                        this.member7690().member7609({
                            id: x,
                            member3295: af + this.client.gameStateManager.getGameCycle(),
                            member7566: u,
                            member7567: t,
                            duration: J
                        });
                    } else {
                        this.member7690().member7608(x);
                    }
                }
            }
            A ^= UpdateMask.member7824;
        }
        if ((A & UpdateMask.member7829) !== 0) {
            this.member7878 = packet.g1();
            A ^= UpdateMask.member7829;
        }
        if ((A & UpdateMask.member7840) !== 0) {
            var j = true;
            var D, I, g;
            if (aq.member7924 === undefined) {
                D = packet.gsize2();
                I = packet.getPos();
                g = packet;
            } else {
                g = aq.member7924;
            }
            var v: any = {} as Record<string, any>;
            var ag = g.gArrayBuffer;
            var K = g.g1.call(g);
            for (var am = 0; am < K; am++) {
                var al = BaseVarType.getByID(g.g1_alt2());
                const ab = g.g2();
                var e = this.client.configProvider.getVarType(VarDomainType.PLAYER, ab);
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
                var aa;
                if (e === undefined || e.getScriptVarType().baseVarType !== al) {
                    throw new Error('1721 ');
                } else {
                    aa = al.decode(g);
                }
                v[ab] = aa;
            }
            if (j) {
                var ak = this.member7675();
                for (const key in v) {
                    ak.member2921(Number(key), v[key]);
                }
                A ^= UpdateMask.member7840;
            }
        }
        if ((A & UpdateMask.member7826) !== 0) {
            var an = packet.g2_alt1();
            if (an === 65535) {
                an = -1;
            }
            var Z = packet.g4s_alt2();
            var h = Z >> 16;
            h <<= MapConstants.TILE_BITS_SCALE;
            var af: any = Z & 65535;
            var ao = packet.g1_alt1();
            var ah = ((ao & 7) * Math.PI) / 4;
            var M = (ao >> 3) & 15;
            if (M === 15) {
                M = -1;
            }
            var F = ((ao >> 7) & 1) === 1;
            this.client.spotAnimationList.member7920(an, h, af, ah, M, F, this, 0, ad);
            A ^= UpdateMask.member7826;
        }
        if ((A & UpdateMask.member7838) !== 0) {
            this.member7877 = packet.g1() == 1;
            A ^= UpdateMask.member7838;
        }
        if ((A & UpdateMask.member7823) !== 0) {
            const s = packet.g2_alt3();
            if (s === 65535) {
                this.member7617(undefined);
            } else if (s < 32768) {
                this.member7618(s);
            } else {
                this.member7617(s - 32768);
            }
            A ^= UpdateMask.member7823;
        }
        if ((A & UpdateMask.member7821) !== 0) {
            if (aq.member7925 === undefined) {
                const aj = packet.g1_alt3();
                aq.member7925 = new Packet(aj);
                packet.gArrayBuffer(aq.member7925.getData(), 0, aj);
            }
            if (!this.member7907(aq.member7925)) {
                aq.member7925.setPos(0);
                ae = false;
            } else {
                this.client.playerList.member7926(slotID, aq.member7925);
                aq.member7925 = undefined;
                A ^= UpdateMask.member7821;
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
        if ((A & UpdateMask.member7822) !== 0) {
            const ai = new Array(MoveSpeed.COUNT);
            for (var am = 0; am < MoveSpeed.COUNT; am++) {
                ai[am] = packet.gSmart2or4null();
            }
            const Q = packet.g1_alt1();
            this.member7765(ai, Q, ad);
            A ^= UpdateMask.member7822;
        }
        if ((A & UpdateMask.member7831) !== 0) {
            var Y = packet.gjstr();
            if (this === this.client.getUserDetails().getPlayer()) {
                this.client.chatHistory.addChat(ChatType.PUBLICCHAT, 0, this.member7674(true), this.member7670(), this.getDisplayName(), Y);
            }
            this.member7904(Y, 0, 0);
            A ^= UpdateMask.member7831;
        }
        if (ae) {
            return undefined;
        } else {
            aq.member7919 = A;
            return aq;
        }
    }
    member4093() {
        const e = this.member7703();
        if (e !== null) {
            const g = this.member7691().member4325();
            if (g !== null) {
                const i = g.member4261();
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
        if (!this.member7698()) {
            d++;
        }
        if (this.member7690().member7602()) {
            d += 2;
        }
        d += (5 - this.member7678()) << 2;
        if (this.member7878 !== PlayerGroupMembershipStatus.NO || this.member7877) {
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
            this.member4355.member4318() === null
        ) {
            const d = this.member4355.member4314();
            if (d !== null && d.member4264()) {
                return false;
            }
        }
        return true;
    }
}
