// 858 bootstrap.boi (module 474)
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityVarDomain } from '../../../game/runetek5/config/vartype/EntityVarDomain';
import { ArrayQueue } from '../../../datastructure/ArrayQueue';
import { mat3 } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { PointLightList } from '../../../graphics/runetek7/lighting/PointLightList';
import { PointLightConstants } from '../../../graphics/runetek7/lighting/PointLightConstants';
import { AnimatedModel } from '../../../game/runetek5/animation/AnimatedModel';
import { FacingController } from '../../../game/runetek5/scene/entities/components/FacingController';
import { EffectAnimConstants } from '../../../game/runetek5/config/effectanimtype/EffectAnimConstants';
import { SequenceConstants } from '../../../game/runetek5/animation/SequenceConstants';
import { Capsule } from '../../../math/primitives/Capsule';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { AngleUtils } from '../../../math/AngleUtils';
import { LinkMapConstants } from '../../../game/runetek5/scene/LinkMapConstants';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
const e = -1;
const k = 5;
const a = new Float32Array([0, 1, 0]);
const coordGrid = new CoordGrid();
const coordFine = new CoordFine();
const g = vec3.create();
const h = vec3.create();
const c = quat4.create();
// The player and NPC subclasses supply different animation and visibility hooks.
export interface PathingEntity {
    member7693?(): boolean;
    member7714?(): boolean;
    member4329(): void;
}
export class PathingEntity extends Entity {
    declare member7667: number;
    declare member7496?: { walksmoothing: boolean };
    declare slotID: number;
    declare client: any;
    declare member7627: any;
    declare name: any;
    declare member7629: any;
    declare member7630: any;
    declare member7631: any;
    declare member7632: any;
    declare member3369: number;
    declare tileUnit: number;
    declare member7633: number;
    declare member7634: number;
    declare member7635: Float32Array;
    declare member7636: ArrayQueue;
    declare member7637: number;
    declare member7638: number;
    declare member7639: any[];
    declare member7641: number[];
    declare member7642: number;
    declare member7643: number[];
    declare member7644: number;
    declare member7645: number;
    declare member1611: any;
    declare member4350: any;
    declare member4351: any;
    declare member7646: boolean;
    declare member7647: any;
    declare member7648: HitmarksAndHeadbars;
    declare member7649: any;
    declare getSharedVertex0: any;
    declare getSharedVertex1: boolean;
    declare getSharedVertex2: boolean;
    declare getSharedVertex3: boolean;
    declare lightSources: PointLightList;
    declare getSharedVertex4: number;
    declare getSharedVertex5: any;
    declare getSharedVertex6: Int32Array;
    declare getSharedVertex7: any;
    declare getSharedVertex8: number;
    declare getSharedVertex9: number;
    declare member4355: AnimatedModel;
    declare member1728: any;
    declare member7660: any;
    declare member7661: any[];
    declare member7663: boolean;
    declare member7664: any;
    declare member4179: boolean;
    declare turnspeed: any;
    declare member7666: any;
    declare member7665: any;
    constructor(m) {
        super();
        this.slotID = -1;
        if (
            m.node !== undefined &&
            m.parent !== undefined &&
            m.world !== undefined &&
            m.entityType !== undefined &&
            m.level !== undefined &&
            m.client !== undefined &&
            m.slotID !== undefined
        ) {
            this.initEntity(m.node, m.parent, m.world, m.entityType, m.level);
            this.client = m.client;
            this.member7627 = this.client.interfaceManager.member7628();
            this.slotID = m.slotID;
        } else {
            throw new Error('1755 ');
        }
        this.name = undefined;
        this.member7629 = undefined;
        this.member7630 = undefined;
        this.member7631 = undefined;
        this.member7632 = EntityVarDomain({
            entity: this
        });
        this.member3369 = 0;
        this.tileUnit = 1;
        this.member7633 = 0;
        this.member7634 = 0;
        this.member7635 = new Float32Array(4);
        this.member7636 = new ArrayQueue(false);
        this.member7637 = 10;
        this.member7638 = 0;
        this.member7639 = new Array();
        this.member7641 = [0, 0, 0];
        this.member7642 = -1;
        this.member7643 = [0, 0, 0];
        this.member7644 = -1;
        this.member7645 = 0;
        this.member1611 = mat3.create();
        this.member4350 = undefined;
        this.member4351 = mat4.create();
        this.member7646 = false;
        this.member7647 = mat4.create();
        this.member7648 = new HitmarksAndHeadbars(this.client);
        this.member7649 = undefined;
        this.getSharedVertex0 = e;
        this.getSharedVertex1 = false;
        this.getSharedVertex2 = false;
        this.getSharedVertex3 = true;
        this.lightSources = new PointLightList(undefined, PointLightConstants.MAX_MODEL_POINTLIGHTS);
        this.getSharedVertex4 = -1;
        this.getSharedVertex5 = null;
        this.getSharedVertex6 = null;
        this.getSharedVertex7 = undefined;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.member4355 = new AnimatedModel(
            this.client.configProvider,
            this.client.assetBuilder,
            undefined,
            undefined,
            this.member4274,
            this,
            undefined
        );
        this.member1728 = null;
        this.member7660 = FacingController(this.client);
        this.member7661 = new Array(EffectAnimConstants.member7152);
        this.member7615(SequenceConstants.member2824 * SequenceConstants.member2825);
        this.member4067(
            new Capsule({
                empty: true
            })
        );
        this.member7662(new CoordFine(0, 0, 0, 0));
        this.member7663 = true;
        this.member7664 = null;
        this.member4179 = false;
    }
    member7668() {
        return this.client;
    }
    getSlotID() {
        return this.slotID;
    }
    getParentLayer$0() {
        return undefined;
    }
    member7428() {
        return null;
    }
    member7429() {
        return null;
    }
    member7426() {
        return null;
    }
    member7427() {
        return null;
    }
    member7431(m) {}
    member7432() {}
    member7669(m, n) {
        return undefined;
    }
    getDisplayName() {
        return this.name;
    }
    member2984(m) {
        this.name = m;
    }
    member7670() {
        return this.member7629;
    }
    member7671(m) {
        this.member7629 = m;
    }
    member7672(m) {
        this.member7630 = m;
    }
    member7673(m) {
        this.member7631 = m;
    }
    member7674(m) {
        let n = '';
        if (this.member7630 !== undefined) {
            n = this.member7630;
        }
        if (m) {
            n += this.name;
        } else {
            n += this.member7629;
        }
        if (this.member7631 !== undefined) {
            n += this.member7631;
        }
        return n;
    }
    member7675() {
        return this.member7632;
    }
    member7676() {
        return this.member3369;
    }
    member7677(m) {
        this.member3369 = m;
    }
    member7679(m) {
        this.member7635[3] = 1;
    }
    member7680(m) {
        this.member7635[3] = -1;
        this.member7633 = Date.now();
        this.member7634 = m;
    }
    isPlayerGroupMember() {
        return PlayerGroupMembershipStatus.NO;
    }
    isFriendChatMember() {
        return false;
    }
    member7683(getSharedVertex2) {
        this.getSharedVertex2 = getSharedVertex2;
    }
    member7684() {
        return this.getSharedVertex2;
    }
    member7685(q, o) {
        if (o === 0) {
            return;
        }
        const pos = q.getPos();
        let r = undefined;
        let n = 0;
        if (this.member7636.getLength() === 0) {
            r = this.member7669(q, undefined);
            n = q.getPos() - pos;
        }
        if (r !== undefined || this.member7636.getLength() !== 0) {
            const m = Object.assign(new Packet(undefined, q.getData().slice(pos, pos + o)), { state: r });
            m.setPos(n);
            this.member7636.member2698(m);
            q.setPos(pos + o);
        }
    }
    member7686(m) {
        return this.member7639[m];
    }
    member7662(n, o?: any) {
        if (this.member7638 < this.member7637) {
            this.member7638++;
        } else {
            for (let m = 0; m < this.member7638 - 1; m++) {
                this.member7639[m] = this.member7639[m + 1];
            }
        }
        this.member7639[this.member7638 - 1] = {
            fine: new CoordFine(n),
            member7687: o
        };
        this.member4340();
    }
    member7688() {
        this.member7639.splice(0, 1);
        this.member7638--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }
    member7615(turnspeed) {
        this.turnspeed = turnspeed;
        this.member7660.member7615(turnspeed);
    }
    member7689(n, r, m, q, t, s, u) {
        const gameCycle = this.client.gameStateManager.getGameCycle();
        this.member7641[0] = n * MapConstants.FINE_PER_TILE;
        this.member7641[2] = r * MapConstants.FINE_PER_TILE;
        this.member7643[0] = m * MapConstants.FINE_PER_TILE;
        this.member7643[2] = q * MapConstants.FINE_PER_TILE;
        this.member7642 = t + gameCycle;
        this.member7644 = s + gameCycle;
        this.member7645 = u;
        let position;
        if (this.member7638 === 0) {
            this.getPosition(g);
            position = g;
        } else {
            position = this.member7639[this.member7639.length - 1].fine.position;
            this.member7639.splice(0, this.member7639.length - 1);
            this.member7638 = 1;
        }
        this.member7641[0] += position[0];
        this.member7641[2] += position[2];
        this.member7643[0] += position[0];
        this.member7643[2] += position[2];
        this.getSharedVertex8 = 0;
    }
    member4274(x, n, r, q, y, o, m, v, u) {
        if (y <= 0) {
            if (this.client === undefined) {
                return;
            }
            const userDetails = this.client.getUserDetails();
            if (userDetails.getPlayer() !== this) {
                return;
            }
        }
        const s = SoundSystem.createSound(
            SoundType.member3757,
            x,
            n,
            q != -1 ? (r * q) / 100 : r,
            SubBussType.NPC_ANIMATION_SUB,
            this,
            y > 0 ? SoundShape.member3889 : SoundShape.member3893,
            {
                member3985: 0,
                maxDistance: y
            },
            this.getNode().getWorldTranslation(),
            this.getLevel(),
            u
        );
        if (s !== undefined) {
            s.start();
            this.member4099(s);
        }
    }
    member7690() {
        return this.member7648;
    }
    member7691() {
        return this.member4355;
    }
    member7692() {
        if (this.member7693 === undefined || !this.member7693()) {
            return this.member7649;
        }
    }
    member7694(m) {
        this.member7649 = m;
    }
    member7695() {
        return this.getSharedVertex0;
    }
    member7696(getSharedVertex0) {
        this.getSharedVertex0 = getSharedVertex0;
    }
    member7697() {
        return e;
    }
    member7698() {
        return this.getSharedVertex1;
    }
    member7699(getSharedVertex1) {
        this.getSharedVertex1 = getSharedVertex1;
    }
    getHeadIcons() {
        return null;
    }
    member7701(getSharedVertex4) {
        this.getSharedVertex4 = getSharedVertex4;
        this.getSharedVertex5 = null;
    }
    member7702() {
        return this.getSharedVertex4;
    }
    member7703() {
        return this.getSharedVertex5;
    }
    member7617(m) {
        this.member7660.member7617(m);
    }
    member7618(m) {
        this.member7660.member7618(m);
    }
    member7619(n, m) {
        this.member7660.member7619(n, m);
    }
    member7621(m) {
        this.member7660.member7621(m);
    }
    member7620(m) {
        this.member7660.member7620(m);
    }
    member7575() {
        return this.member7660.member7575();
    }
    member7704(m) {
        return this.member7661[m];
    }
    member7705(m, n) {
        if (n < 0 || n >= EffectAnimConstants.member7152) {
            throw new Error('1756 ' + n);
        }
        this.member7661[n] = m;
    }
    member7706() {
        this.getSharedVertex5 = null;
        this.getSharedVertex7 = undefined;
        this.member4355.member4329();
    }
    member7707(n) {
        for (let m = 0; m < this.member7661.length; m++) {
            if (this.member7661[m] !== undefined) {
                this.member7661[m].build(n, this.getSharedVertex8);
                if (this.member7661[m].member1999()) {
                    this.member7661[m].destroy();
                    this.member7661[m] = undefined;
                }
            }
        }
    }
    member7708() {
        let m = this.member7636.member2700();
        while (m !== undefined) {
            m.state = this.member7669(m, m.state);
            if (m.state === undefined) {
                this.member7636.member2699();
                m = this.member7636.member2700();
            } else {
                break;
            }
        }
    }
    build() {
        const gameCycle = this.client.gameStateManager.getGameCycle();
        this.getSharedVertex0 = e;
        if (this.member4075()) {
            this.getSharedVertex0 = this.member7697();
        }
        const u = this.member7428();
        const r = this.member7429();
        if (u === undefined) {
            return true;
        }
        if (u === null) {
            return false;
        }
        const q = this.member4355.member4318();
        const o = q !== null && q.isLoaded();
        if (o) {
            this.member7431(q);
        }
        const t = this.member4355.member4319();
        if (this.getSharedVertex5 === null && this.member7702() !== -1) {
            this.getSharedVertex5 = this.client.configProvider.getConfigType(Js5ConfigGroup.BASTYPE.groupId, this.member7702());
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.member7709();
        }
        const n = this.member4355.build(gameCycle, this.client.rt7Core, u, r);
        const m = this.member4355.member4318() !== null || this.member4355.member4320();
        if (!m) {
            this.member7432();
        } else {
            this.member7431(t);
        }
        this.member7707(gameCycle);
        if (this.member7649 !== undefined && Date.now() > this.member7649.member7710()) {
            this.member7649 = undefined;
        }
        if (!n) {
            return false;
        }
        return true;
    }
    destroy() {
        this.member4094();
        this.member4329();
        this.member4355.destroy();
        this.member1728 = null;
        for (let m = 0; m < this.member7661.length; m++) {
            if (this.member7661[m] !== undefined) {
                this.member7661[m].destroy();
                this.member7661[m] = undefined;
            }
        }
        this.getNode().removeFromParent();
    }
    member7709() {
        const m = this.member4355.member4314();
        if (
            this.getSharedVertex5 !== null &&
            this.getSharedVertex5.member7711() !== -1 &&
            (m === null || m.member4261() !== this.getSharedVertex5.member7711())
        ) {
            this.member4355.member4328(this.getSharedVertex5.member7711(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.member7711() === -1) {
            this.member4355.member4300 = null;
        }
    }
    member7712(m) {
        return this.member7642 > m || this.member7644 > m;
    }
    member7713(q, C, z, m, B) {
        if (q !== null && (q === undefined || this.member4074(q))) {
            const o = this.member4355.member4326();
            if (o === null || o === undefined || (this.member7714 !== undefined && this.member7714() === true)) {
                this.member4076(false);
                return;
            }
            if (this.getWorld().member4719()) {
                this.member4076(false);
                return;
            }
            if (o.member2106() === 0) {
                this.member4076(false);
                return;
            }
            if (this.member4350 !== undefined) {
                mat4.multiply(C, this.member4350, this.member4351);
                this.member7646 = true;
            } else {
                this.member7646 = false;
            }
            const v = this.member7646 ? this.member4351 : C;
            mat4.member334(v, this.member1611);
            this.member1728 = this.member7715() ? this.member4355.member4334(B, this.getSharedVertex8) : null;
            if (this.member4355.member4318() === null && !this.member4355.member4320() && !this.member7712(B)) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            }
            this.member4355.member4337(v);
            const x = this.member4066();
            if (x !== undefined) {
                const A = this.getWorld().member4137();
                const u = this.getNode().getWorldBoundingBox().testVisibility(m, z, A.width, A.height, x);
                this.member4069(u);
                if (u) {
                    this.getWorld().member4139(this);
                }
            }
            if (this.member7635[3] < 0) {
                this.member7635[3] = Math.min(0, -(1 - (Date.now() - this.member7633) / this.member7634));
            }
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        if (this.getSharedVertex3) {
            this.member7716(B);
        }
        if (this.member7663) {
            this.member7717();
        }
        if (q !== undefined) {
            if (this.getSharedVertex0 === e || this.getSharedVertex1) {
                this.member4078(false);
                return;
            }
            const effectState = EffectManager.getEffectState();
            const t = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
            if (t) {
                const effect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
                let r = effect.member971;
                if (this.client !== undefined) {
                    const userDetails = this.client.getUserDetails();
                    if (userDetails.getPlayer() === this) {
                        r = effect.member969;
                    }
                }
                if (effect.member972() < r) {
                    this.member4078(false);
                    return;
                }
            }
            this.member4078(true);
        }
    }
    member4073() {
        let m = 0;
        if (this.member4355 !== null) {
            if (this.member4355.isModifiesAlpha()) {
                this.member4072(DrawableSortFlags.member4143);
                return;
            }
            if (this.member4355.member4322() !== null) {
                m |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.member7635[3] < 0) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        const n = this.member4355.member4326();
        if (n !== null && n !== undefined) {
            if (n.member2121()) {
                m |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (n.member2122()) {
                m |= DrawableSortFlags.FLAG_OPAQUE;
            }
            this.member4072(m);
        }
    }
    gatherDrawCommands(m, r, x, v, u) {
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const q = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const s = this.lightSources.member989() > 0 && !q && effect.isEnabled();
        if (s) {
            effect.member990(this.lightSources);
        }
        let n = undefined;
        if (this.member7635[3] < 0) {
            n = this.member7635;
        }
        this.member4355
            .member4326()
            .gatherDrawCommands(m, v, r, this.member7646 ? this.member4351 : x, this.member1611, this.member1728, false, u, n);
        m.setDrawGathering(RenderPassType.member96, false);
        if (!q && (u === undefined || u === AlphaMode.BLENDED)) {
            this.member4355.member4339(m, r);
        }
        m.decreaseDrawCount(RenderPassType.member96);
        if (s) {
            effect.member991();
        }
    }
    mainDraw(q, x, v, u) {
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const o = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const s = this.lightSources.member989() > 0 && !o && effect.isEnabled();
        if (s) {
            effect.member990(this.lightSources);
        }
        const t = this.member4355.member4326();
        let m = undefined;
        if (this.member7635[3] < 0) {
            m = this.member7635;
        }
        t.member1630(v, q, this.member7646 ? this.member4351 : x, this.member1611, this.member1728, false, u, m);
        if (!o && !effectState.member522(EffectId.member96) && (u === undefined || u === AlphaMode.BLENDED)) {
            this.member4355.member4338(q);
        }
        if (s) {
            effect.member991();
        }
    }
    member7678() {
        return this.tileUnit;
    }
    member7718(tileUnit) {
        const o = tileUnit - this.tileUnit;
        if (o !== 0) {
            const node = this.getNode();
            node.getTranslation(g);
            g[0] += (o * MapConstants.FINE_PER_TILE) / 2;
            g[2] += (o * MapConstants.FINE_PER_TILE) / 2;
            node.setPosition(g);
            this.tileUnit = tileUnit;
            this.member7663 = true;
        }
    }
    member7719(m, o) {
        this.getNode().getTranslation(g);
        let n = 0;
        if (!o) {
            n = this.tileUnit / 2;
        }
        m.level = this.getLevel();
        m.x = Math.floor(g[0] / MapConstants.FINE_PER_TILE - n);
        m.z = Math.floor(g[2] / MapConstants.FINE_PER_TILE - n);
    }
    member7720(m) {
        if (this.member7638 < 1) {
            this.member7719(m, false);
        } else {
            const o = this.tileUnit / 2;
            const n = this.member7686(this.member7638 - 1);
            m.level = n.fine.level;
            m.x = Math.floor(n.fine.position[0] / MapConstants.FINE_PER_TILE - o);
            m.z = Math.floor(n.fine.position[2] / MapConstants.FINE_PER_TILE - o);
        }
    }
    member7721(m) {
        m.level = this.getLevel();
        this.getNode().getTranslation(m.position);
    }
    member7722(n) {
        if (this.member7638 < 1) {
            this.member7721(n);
        } else {
            const m = this.member7686(this.member7638 - 1);
            n.set(m.fine);
        }
    }
    member7723() {
        if (this.member7638 < 1) {
            return MoveSpeed.member6110;
        } else {
            const m = this.member7686(this.member7638 - 1);
            return m.member7687;
        }
    }
    member7724(m) {
        this.getNode().getTranslation(m);
        m[1] += 512 * 2;
    }
    member3400() {
        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return false;
        }
        const node = this.getNode();
        if (!node.hasParent()) {
            const sceneRootNode = activeWorld.getSceneRootNode();
            sceneRootNode.addChild(node);
            this.setParent(sceneRootNode);
            this.setWorld(activeWorld);
            if (this.slotID === this.client.getUserDetails().getSlotID() && this.client.getUserDetails().member7726()) {
                this.client.mainLogicManager.member7727(this.client.gameStateManager.getGraphicsDefaults().member7728());
                this.client.getUserDetails().member7729(false);
            }
        }
        const gameCycle = this.client.gameStateManager.getGameCycle();
        if (this.member7712(gameCycle)) {
            if (this.getSharedVertex6 !== null && !this.member4355.member4320()) {
                this.member4355.setAnimation(this.getSharedVertex6[0], 0, this.getSharedVertex7);
            }
            if (this.member4355.member4320()) {
                this.member7642++;
                this.member7644++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.member7642 > gameCycle) {
            this.member7730(gameCycle);
            return true;
        }
        if (this.member7644 > gameCycle) {
            this.member7731(gameCycle);
            return true;
        }
        let s = MoveSpeed.member6110;
        const q = g;
        if (this.member7638 > 0) {
            const y = this.member4355.member4318();
            if (y !== null && !y.member4280(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let u = 0; u < this.member7661.length; u++) {
                if (this.member7661[u] !== undefined && !this.member7661[u].member4280(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const A = h;
            node.getTranslation(q);
            const t = this.member7686(0);
            const position = t.fine.position;
            vec3.subtract(position, q, A);
            s = t.member7687;
            if (
                t.fine.level !== this.getLevel() ||
                Math.abs(A[0]) > MapConstants.FINE_PER_TILE * 2 ||
                Math.abs(A[2]) > MapConstants.FINE_PER_TILE * 2
            ) {
                const B = this.member7686(this.member7638 - 1);
                this.member7732(B.fine, true);
                this.member7688();
                return true;
            }
            var x = AngleUtils.member4432(A[0], A[2]);
            if (A[0] !== 0 || A[2] !== 0) {
                this.member7620(x);
            }
            let m = MapConstants.FINE_PER_TILE / 32;
            const C = false;
            let v = true;
            if (this.member7496 !== undefined && this.member7496 !== null) {
                v = this.member7496.walksmoothing;
            }
            if (v) {
                if (!C) {
                    if (this.member7638 > 3) {
                        m = MapConstants.FINE_PER_TILE / 16;
                    } else if (this.member7638 > 2) {
                        m = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                    }
                }
            } else if (!C) {
                if (this.member7638 > 2) {
                    m = MapConstants.FINE_PER_TILE / 16;
                } else if (this.member7638 > 1) {
                    m = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                }
            }
            if (s === MoveSpeed.member6111) {
                m /= 2;
            } else if (s === MoveSpeed.member6113) {
                m *= 2;
            }
            if (this.getSharedVertex9 > 0) {
                m = MapConstants.FINE_PER_TILE / 16;
                this.getSharedVertex9--;
            }
            if (A[0] > 0) {
                q[0] += m;
                if (q[0] > position[0]) {
                    q[0] = position[0];
                }
            } else if (A[0] < 0) {
                q[0] -= m;
                if (q[0] < position[0]) {
                    q[0] = position[0];
                }
            }
            if (A[2] > 0) {
                q[2] += m;
                if (q[2] > position[2]) {
                    q[2] = position[2];
                }
            } else if (A[2] < 0) {
                q[2] -= m;
                if (q[2] < position[2]) {
                    q[2] = position[2];
                }
            }
            node.setPosition(q);
            if (q[0] === position[0] && q[2] === position[2]) {
                this.member7688();
            }
            this.getSharedVertex3 = true;
            this.member7663 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.member7734(s, x);
        }
        if (this.getSharedVertex6 !== null && !this.member4355.member4320()) {
            if (this.member4355.setAnimation(this.getSharedVertex6[MoveSpeed.member6116(s)], 0, this.getSharedVertex7) !== null) {
                this.getSharedVertex8 = this.member7638;
            }
        }
        node.setPositionY(this.member4088(0, 0, true) + k);
        if (this.member4048 === false) {
            return true;
        }
        this.member7735();
        return true;
    }
    member7736() {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.getOffsetX() !== 0 || this.getSharedVertex5.getOffsetY() !== 0) {
                this.member7739(
                    this.getSharedVertex5.getOffsetX(),
                    this.getSharedVertex5.getOffsetY(),
                    this.getSharedVertex5.member7740(),
                    this.getSharedVertex5.member7741()
                );
                return;
            }
        }
        this.member4350 = undefined;
        this.member4179 = false;
    }
    member7739(u, s, q, o) {
        const m = Math.PI * 2;
        let K, I, J, H;
        this.member4350 = undefined;
        const z = u / 2;
        const r = s / 2;
        g[0] = g[1] = 0;
        g[2] = 1;
        quat4.multiplyVec3(this.getNode().getRotationQuat(c), g);
        const G = Math.atan2(g[0], g[2]);
        const C = Math.sin(G);
        const F = Math.cos(G);
        K = -z;
        I = -r;
        J = I * C + K * F;
        H = I * F - K * C;
        const x = this.member4087(J, H, true);
        K = z;
        I = -r;
        J = I * C + K * F;
        H = I * F - K * C;
        const B = this.member4087(J, H, true);
        K = -z;
        I = r;
        J = I * C + K * F;
        H = I * F - K * C;
        const E = this.member4087(J, H, true);
        K = z;
        I = r;
        J = I * C + K * F;
        H = I * F - K * C;
        const n = this.member4087(J, H, true);
        const D = x > B ? x : B;
        const N = E > n ? E : n;
        const A = B > n ? B : n;
        const O = x > E ? x : E;
        if (s !== 0) {
            let y = Math.atan2(D - N, s) % m;
            if (y !== 0) {
                if (q !== 0) {
                    if (y > Math.PI) {
                        const M = m - q;
                        if (y < M) {
                            y = M;
                        }
                    } else if (y > q) {
                        y = q;
                    }
                }
                this.member4350 = mat4.identity(this.member7647);
                mat4.rotateX(this.member4350, y);
            }
        }
        if (u !== 0) {
            let v = -Math.atan2(O - A, u) % m;
            if (v !== 0) {
                if (o !== 0) {
                    if (v > Math.PI) {
                        const L = m - o;
                        if (v < L) {
                            v = L;
                        }
                    } else if (v > o) {
                        v = o;
                    }
                }
                if (this.member4350 === undefined) {
                    this.member4350 = mat4.identity(this.member7647);
                }
                mat4.rotateZ(this.member4350, v);
            }
        }
        let t = x + n;
        if (B + E > t) {
            t = B + E;
        }
        if (t !== 0) {
            g[0] = g[2] = 0;
            g[1] = t / 2;
            if (this.member4350 === undefined) {
                this.member4350 = mat4.identity(this.member7647);
            }
            mat4.translate(this.member4350, g);
        }
    }
    member7730(o) {
        const n = this.member7642 - o;
        this.getPosition(g);
        g[0] += (this.member7641[0] - g[0]) / n;
        g[2] += (this.member7641[2] - g[2]) / n;
        const node = this.getNode();
        node.setPosition(g);
        node.setPositionY(this.member4088(0, 0, true) + k);
        this.getSharedVertex9 = 0;
        this.member7620(this.member7645);
        this.member7735();
    }
    member7731(q) {
        const m = this.member7644 - this.member7642;
        const o = q - this.member7642;
        g[0] = (this.member7641[0] * (m - o) + this.member7643[0] * o) / m;
        g[2] = (this.member7641[2] * (m - o) + this.member7643[2] * o) / m;
        const node = this.getNode();
        node.setPosition(g);
        node.setPositionY(this.member4088(0, 0, true) + k);
        this.getSharedVertex9 = 0;
        this.member7620(this.member7645);
        this.member7735();
    }
    member7734(n, u) {
        if (n === MoveSpeed.member6110) {
            if (!this.member7660.member1999()) {
                if (this.member7660.member7577()) {
                    const readyAnimL = this.getSharedVertex5.getReadyAnimL();
                    if (readyAnimL !== -1) {
                        this.member4355.member4328(readyAnimL);
                        return;
                    }
                } else {
                    const readyAnimR = this.getSharedVertex5.getReadyAnimR();
                    if (readyAnimR !== -1) {
                        this.member4355.member4328(readyAnimR);
                        return;
                    }
                }
            }
            const x = this.member4355.member4314();
            if (x === null || !x.member4264()) {
                this.member7709();
                return;
            }
        } else {
            var o;
            var A;
            var s;
            g[0] = 0;
            g[1] = 0;
            g[2] = -1;
            this.getNode().getRotationQuat(c);
            quat4.multiplyVec3(c, g);
            o = AngleUtils.member4432(g[0], g[2]);
            g[0] = 0;
            g[1] = 0;
            g[2] = -1;
            this.member7660.member7574(c);
            quat4.multiplyVec3(c, g);
            A = AngleUtils.member4432(g[0], g[2]);
            s = AngleUtils.member4433(A - o);
            if (this.member7660.member7616() && s <= Math.PI / 4 && s >= -Math.PI / 4) {
                const y = AngleUtils.member4433(u - o);
                var q = this.getSharedVertex5.getWalkAnim;
                let z = this.getSharedVertex5.getWalkAnimB;
                var m = this.getSharedVertex5.getWalkAnimL;
                var t = this.getSharedVertex5.getWalkAnimR;
                if (n === MoveSpeed.member6113 && this.getSharedVertex5.getRunAnim() !== -1) {
                    q = this.getSharedVertex5.getRunAnim;
                    z = this.getSharedVertex5.getRunAnimB;
                    m = this.getSharedVertex5.getRunAnimL;
                    t = this.getSharedVertex5.getRunAnimR;
                } else if (n === MoveSpeed.member6111 && this.getSharedVertex5.getCrawlAnim() !== -1) {
                    q = this.getSharedVertex5.getCrawlAnim;
                    z = this.getSharedVertex5.getCrawlAnimB;
                    m = this.getSharedVertex5.getCrawlAnimL;
                    t = this.getSharedVertex5.getCrawlAnimR;
                }
                if (y >= Math.PI / 4 && y <= (3 * Math.PI) / 4 && t.call(this.getSharedVertex5) !== -1) {
                    this.member4355.member4328(t.call(this.getSharedVertex5));
                } else if (y <= -Math.PI / 4 && y >= (-3 * Math.PI) / 4 && m.call(this.getSharedVertex5) !== -1) {
                    this.member4355.member4328(m.call(this.getSharedVertex5));
                } else if (y > (3 * Math.PI) / 4 || (y < (-3 * Math.PI) / 4 && z.call(this.getSharedVertex5) !== -1)) {
                    this.member4355.member4328(z.call(this.getSharedVertex5));
                } else {
                    this.member4355.member4328(q.call(this.getSharedVertex5));
                }
                return;
            }
            if (!this.member7660.member1999()) {
                var q = this.getSharedVertex5.getWalkAnim;
                var m = this.getSharedVertex5.member7756;
                var t = this.getSharedVertex5.member7757;
                if (n === MoveSpeed.member6113 && this.getSharedVertex5.getRunAnim() !== -1) {
                    q = this.getSharedVertex5.getRunAnim;
                    m = this.getSharedVertex5.member7758;
                    t = this.getSharedVertex5.member7759;
                } else if (n === MoveSpeed.member6111 && this.getSharedVertex5.getCrawlAnim() !== -1) {
                    q = this.getSharedVertex5.getCrawlAnim;
                    m = this.getSharedVertex5.member7760;
                    t = this.getSharedVertex5.member7761;
                }
                if (this.member7660.member7577() && m.call(this.getSharedVertex5) !== -1) {
                    this.member4355.member4328(m.call(this.getSharedVertex5));
                } else if (!this.member7660.member7577() && t.call(this.getSharedVertex5) !== -1) {
                    this.member4355.member4328(t.call(this.getSharedVertex5));
                } else {
                    this.member4355.member4328(q.call(this.getSharedVertex5));
                }
                return;
            }
            if (n === MoveSpeed.member6113 && this.getSharedVertex5.getRunAnim() !== -1) {
                this.member4355.member4328(this.getSharedVertex5.getRunAnim());
            } else if (n === MoveSpeed.member6111 && this.getSharedVertex5.getCrawlAnim() !== -1) {
                this.member4355.member4328(this.getSharedVertex5.getCrawlAnim());
            } else {
                this.member4355.member4328(this.getSharedVertex5.getWalkAnim());
            }
        }
    }
    member7716(r) {
        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            this.getNode().getTranslation(coordFine.position);
            coordFine.level = this.getLevel();
            const recents = this.lightSources.getRecents();
            const n = activeWorld.member4374(coordFine, recents, false);
            if (n === -1) {
                return;
            }
            this.lightSources.member3617(n);
            for (let m = 0; m < n; m++) {
                recents[m].update(r, false);
            }
            this.getSharedVertex3 = false;
        }
    }
    member7717() {
        const activeWorld = this.client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return;
        }
        this.getNode().getTranslation(g);
        const m = d(
            activeWorld.member4082(),
            this.getLevel(),
            Math.floor(g[0] / MapConstants.FINE_PER_TILE),
            Math.floor(g[2] / MapConstants.FINE_PER_TILE),
            this.tileUnit
        );
        if (m === null) {
            return;
        } else {
            this.member4055(m);
            this.member7663 = false;
        }
    }
    member7732(q, n?: any) {
        if (!n) {
            const o = g;
            const m = h;
            this.node.getTranslation(o);
            vec3.subtract(q.position, o, m);
            if (
                q.level === this.getLevel() &&
                Math.abs(m[0]) < MapConstants.FINE_PER_TILE * 4 &&
                Math.abs(m[2]) < MapConstants.FINE_PER_TILE * 4
            ) {
                this.member7662(q, MoveSpeed.WALK);
                return;
            }
        }
        this.member7638 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.member7662(q, MoveSpeed.member6110);
        this.setLevel(q.level);
        this.getNode().setPosition(q.position);
        this.getNode().setPositionY(this.member4088(0, 0, true) + k);
    }
    member7762(m) {
        quat4.fromAngleAxis(a, m, c);
        this.getNode().setRotationQuat(c);
    }
    member7735() {
        const node = this.getNode();
        node.getRotationQuat(c);
        this.member7719(coordGrid, true);
        g[0] = coordGrid.x;
        g[1] = coordGrid.level;
        g[2] = coordGrid.z;
        this.getPosition(h);
        const n = this.member7638 > 0 && this.getSharedVertex9 === 0;
        node.setRotationQuat(this.member7660.member7622(g, h, c, n));
    }
    getOverlayHeight() {
        return this.member7763();
    }
    member7763() {
        let overlayHeight = 0;
        if (this.getSharedVertex5 !== null) {
            overlayHeight = this.getSharedVertex5.getOverlayHeight();
        }
        const o = this.member4355.member4326();
        if (o !== null && o !== undefined) {
            const aabb = o.getAABB();
            overlayHeight += aabb.getHeight();
        }
        return overlayHeight;
    }
    member7715() {
        return true;
    }
    member6338(n, o, m) {
        this.member7764(n, o, true, m);
    }
    member7765(n, o, m) {
        this.member7764(n, o, false, m);
    }
    member7764(m, o, x, getSharedVertex7) {
        if (this.getSharedVertex6 !== null) {
            let u = true;
            for (var q = 0; q < MoveSpeed.COUNT; q++) {
                if (this.getSharedVertex6[q] !== m[q]) {
                    u = false;
                    break;
                }
            }
            if (u) {
                const t = this.member4355.member4318();
                if (t !== null && t.isLoaded()) {
                    const z = t.member4262().member2903();
                    if (z === AnimationConstants.member372) {
                        t.reset(this.client.gameStateManager.getGameCycle(), o);
                    }
                    if (z === AnimationConstants.member373) {
                        t.member4240();
                    }
                }
                return;
            }
        }
        let y = true;
        let n = this.getSharedVertex6 === null;
        let r = null;
        let v = null;
        for (var q = 0; q < MoveSpeed.COUNT; q++) {
            if (m[q] !== -1) {
                y = false;
            }
            if (n) {
                continue;
            }
            r =
                this.getSharedVertex6 !== null && this.getSharedVertex6[q] !== -1
                    ? this.client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, this.getSharedVertex6[q])
                    : null;
            v = m[q] !== -1 ? this.client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, m[q]) : null;
            if (r === null || v === null || r.getPriority() <= v.getPriority()) {
                n = true;
            }
        }
        if (y || n) {
            this.member4355.member4341(o);
            if (x) {
                this.getSharedVertex8 = this.member7638;
            }
            this.member4355.setAnimation(null);
            if (y) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.COUNT);
                }
                for (var q = 0; q < MoveSpeed.COUNT; q++) {
                    this.getSharedVertex6[q] = m[q];
                }
                this.getSharedVertex7 = getSharedVertex7;
            }
        }
    }
    member4340() {
        if (this.member4355.member4340()) {
            this.getSharedVertex6 = null;
        }
        for (let m = 0; m < this.member7661.length; m++) {
            if (this.member7661[m] !== undefined && this.member7661[m].member4281()) {
                this.member7661[m].destroy();
                this.member7661[m] = undefined;
            }
        }
    }
    member7766(m) {
        if (this.member7666 !== this.member7665) {
            this.member7767();
        }
        if (m === -1) {
            m = undefined;
        }
        this.member7666 = m;
    }
    member7767() {
        if (this.member7665 !== undefined) {
            this.client.interfaceManager.member7628().member7768(this.member7665);
            this.member7664 = null;
            this.member7665 = undefined;
        }
    }
    member7769() {
        if (this.member7666 === undefined) {
            return false;
        }
        if (this.member7665 === this.member7666) {
            return true;
        }
        this.member7664 = this.member7627.getInterface(this.member7666, true, this.client.interfaceManager.member7323);
        if (this.member7664 === null) {
            return false;
        }
        this.member7665 = this.member7666;
        this.client.scriptRunner.member7771(this.member7665);
        return true;
    }
    member7772() {
        return this.member7664;
    }
    member7773() {
        return this.member7665;
    }
}
PathingEntity.prototype.member7667 = e;
var d = function (u, m, r, q, v) {
    for (let o = m - 1; o >= 0; o--) {
        for (let t = r; t < r + v; t++) {
            for (let n = q; n < q + v; n++) {
                const tileLink = u.getTileLink(o, t, n);
                if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                    return o;
                } else if (tileLink === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
