// 858 bootstrap.ml (module 758)
import { mat3 } from '../../../glMatrix/mat3';
import { vec3 } from '../../../glMatrix/vec3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { MapConstants } from '../../../constants/MapConstants';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { mat4 } from '../../../glMatrix/mat4';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
const a = mat3.create();
const c = vec3.create();
export class HintTrail extends Entity {
    declare member10273: number;
    declare member10276: any[];
    declare member10277: any[];
    declare member10278: any;
    declare member2375: ModelRT7;
    declare member10279: number;
    declare member8460: boolean;
    declare client: any;
    declare model$1: any;
    declare member7638: any;
    declare member10274: any;
    declare member10275: any;
    constructor(client, node, parent, d, g) {
        super();
        this.member10273 = 0;
        this.member10276 = Array(64);
        this.member10277 = Array(64);
        this.member10278 = Array(64);
        this.member2375 = null;
        this.member10279 = 0;
        this.member8460 = false;
        if (node !== undefined && parent !== undefined && d !== undefined && g !== undefined) {
            this.initEntity(node, parent, d, EntityType.HINTTRAIL, g);
            this.client = client;
        } else {
            throw new Error('1048 ');
        }
    }
    build() {
        if (this.member2375 !== null) {
            return null;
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
        this.node.removeFromParent();
    }
    member3408(e, j, k, m, i) {
        if (this.member4074(e)) {
            if (!this.member8460) {
                for (let d = 0; d < this.member10279; d++) {
                    const h = this.member10280(d);
                    if (!h) {
                        this.member4076(false);
                        return;
                    }
                }
                this.member8460 = true;
            }
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        if (this.member2375 === null) {
            this.member4078(false);
            return;
        }
        const effectState = EffectManager.getEffectState();
        if (effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
            this.member4078(false);
            return;
        }
        if (ReflectionManager.member1194()) {
            this.member4078(false);
            return;
        }
        this.member4078(true);
    }
    gatherDrawCommands(k, j, i, h, g) {
        for (let e = 0; e < this.member10279; e++) {
            i[12] = this.member10276[e];
            i[13] = this.member10278[e];
            i[14] = this.member10277[e];
            const d = mat4.create(i);
            this.member2375.gatherDrawCommands(k, h, j, d, a, undefined, false, g, undefined);
        }
    }
    mainDraw(i, h, g, e) {
        for (let d = 0; d < this.member10279; d++) {
            h[12] = this.member10276[d];
            h[13] = this.member10278[d];
            h[14] = this.member10277[d];
            this.member2375.member1630(g, i, h, a, undefined, false, e, undefined);
        }
    }
    member4073() {
        this.member4072(DrawableSortFlags.FLAG_OPAQUE);
    }
    member10281(i, g, k, j) {
        this.member10276 = new Array();
        this.member10277 = new Array();
        if (this.model$1 !== i) {
            this.member2375 = null;
        }
        this.model$1 = i;
        this.member7638 = g;
        this.member10274 = k;
        this.member10275 = j;
        let coordGrid = new CoordGrid(this.getLevel(), this.member10274[0], this.member10275[0]);
        this.member10279 = 0;
        this.member8460 = true;
        for (let d = 0; d < this.member7638; d++) {
            const e = new CoordGrid(this.getLevel(), this.member10274[d], this.member10275[d]);
            while (coordGrid.x !== e.x || coordGrid.z !== e.z) {
                if (coordGrid.x < e.x) {
                    coordGrid.x++;
                } else if (coordGrid.x > e.x) {
                    coordGrid.x--;
                }
                if (coordGrid.z < e.z) {
                    coordGrid.z++;
                } else if (coordGrid.z > e.z) {
                    coordGrid.z--;
                }
                this.member10276[this.member10279] = coordGrid.x * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.member10277[this.member10279] = coordGrid.z * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.member10280(this.member10279);
                this.member10279++;
            }
            coordGrid = e;
        }
    }
    member10280(g) {
        let level = this.getLevel();
        const e = this.getWorld().member4082();
        if (e.isLinkBelow(this.member10276[g] >> MapConstants.TILE_BITS, this.member10277[g] >> MapConstants.TILE_BITS)) {
            level++;
        }
        const d = this.world.getHeightMap().member4086(level, this.member10276[g], this.member10277[g], true, true);
        if (d === -1) {
            this.member8460 = false;
        } else {
            this.member10278[g] = d;
        }
        return d !== -1;
    }
}
