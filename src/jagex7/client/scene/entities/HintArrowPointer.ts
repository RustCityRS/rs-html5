// 858 bootstrap.bhx (module 755)
import { mat3 } from '../../../glMatrix/mat3';
import { vec3 } from '../../../glMatrix/vec3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { HintArrowType } from '../HintArrowType';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { MapConstants } from '../../../constants/MapConstants';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
const b = mat3.create();
const d = vec3.create();
const c = vec3.create();
export class HintArrowPointer extends Entity {
    declare member2375: ModelRT7;
    declare member10268: any;
    declare member8460: boolean;
    declare client: any;
    declare member3672: any;
    declare model$1: any;
    declare member8459: any;
    declare fine: any;
    declare member3270: any;
    constructor(client, node, parent, o, h, g, e, k, fine, m) {
        super();
        this.member2375 = null;
        this.member10268 = undefined;
        this.member8460 = false;
        if (node !== undefined && parent !== undefined && o !== undefined && h !== undefined) {
            this.initEntity(node, parent, o, EntityType.HINTARROW, h);
            this.client = client;
            this.member3672 = g;
            this.model$1 = e;
            this.member8459 = k;
            this.fine = fine;
            this.member3270 = m;
            if (this.member3672 === HintArrowType.TARGET_NPC) {
                this.member10268 = this.client.npcList.getNPC(this.member8459).node;
            }
            if (this.member3672 === HintArrowType.TARGET_PLAYER) {
                this.member10268 = this.client.playerList.getPlayer(this.member8459).node;
            }
        } else {
            throw new Error('903 ');
        }
    }
    member10269() {
        return this.model$1;
    }
    gatherDrawCommands(j, i, h, g, e) {
        mat4.member334(h, b);
        this.member2375.gatherDrawCommands(j, g, i, h, b, undefined, false, e, undefined);
    }
    member3408(g, j, k, n, i) {
        if (this.member4074(g)) {
            if (this.member2375 === null || this.member2375.member2106() === 0) {
                this.member4076(false);
                return;
            }
            this.getWorld().getHeightMap().member8211(this.member4081(), this.member2375.getAABB(), j, true, true);
            this.member4073();
            this.member4076(true);
            const effectState = EffectManager.getEffectState();
            if (effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
                this.member4078(false);
                return;
            }
        } else if (!this.member4075()) {
            return;
        }
        const worldTranslation = this.getNode().getWorldTranslation();
        if (this.member3672 === HintArrowType.TARGET_COORD) {
            if (this.member3270 !== -1) {
                if (
                    (this.member3270 << 9) * (this.member3270 << 9) <
                    (worldTranslation[0] - this.fine.position[0]) * (worldTranslation[0] - this.fine.position[0]) +
                        (worldTranslation[2] - this.fine.position[2]) * (worldTranslation[2] - this.fine.position[2])
                ) {
                    this.member4078(false);
                    return;
                }
            }
        }
        if (this.member3672 === HintArrowType.TARGET_NPC || this.member3672 === HintArrowType.TARGET_PLAYER) {
            const e = this.member10268.getWorldTranslation();
            if (
                600 * 600 >
                (worldTranslation[0] - e[0]) * (worldTranslation[0] - e[0]) + (worldTranslation[2] - e[2]) * (worldTranslation[2] - e[2])
            ) {
                this.member4078(false);
                return;
            }
        }
        this.member4078(true);
    }
    mainDraw(i, h, g, e) {
        mat4.member334(h, b);
        this.member2375.member1630(g, i, h, b, undefined, false, e, undefined);
    }
    member9792() {
        const worldTranslation = this.getNode().getWorldTranslation();
        let yaw = this.getParent().getYaw();
        if (this.member3672 === HintArrowType.TARGET_COORD) {
            yaw += Math.atan2(this.fine.position[0] - worldTranslation[0], this.fine.position[2] - worldTranslation[2]);
        } else if (this.member3672 === HintArrowType.TARGET_NPC || this.member3672 === HintArrowType.TARGET_PLAYER) {
            const e = this.member10268.getWorldTranslation();
            yaw += Math.atan2(e[0] - worldTranslation[0], e[2] - worldTranslation[2]);
        }
        this.node.setRotationAngle(yaw);
    }
    build() {
        if (this.member2375 !== null) {
            return;
        }
        const file = this.client.js5ResourceProvider.getFile(Js5Archive.JS5_MODELS, this.model$1, 0, Js5FetchPriority.member841);
        if (file === null) {
            return null;
        }
        const model = new Model(file);
        if (model.member2197() < 13) {
            model.member2226(MapConstants.TILE_BITS_SCALE);
        }
        this.member2375 = new ModelRT7(model, undefined, this.client.rt7Core);
        this.member2375.incRefCount();
    }
    destroy() {
        if (this.member2375 !== null) {
            this.member2375.decRefCount();
            this.member2375 = null;
        }
        this.getNode().removeFromParent();
    }
    member4073() {
        let e;
        if (this.member2375 !== null) {
            if (this.member2375.member2121()) {
                e |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.member2375.member2122()) {
                e |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        this.member4072(e);
    }
}
