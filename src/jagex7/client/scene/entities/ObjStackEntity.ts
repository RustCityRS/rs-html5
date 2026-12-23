// 858 bootstrap.bxf (module 761)
import type { LightSource } from '../../../game/runetek5/scene/entities/LightSource';
import { mat4 } from '../../../glMatrix/mat4';
import { mat3 } from '../../../glMatrix/mat3';
import { AABB } from '../../../math/primitives/AABB';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { MapConstants } from '../../../constants/MapConstants';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { Capsule } from '../../../math/primitives/Capsule';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../../glMatrix/vec3';
import { PointLightConstants } from '../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../graphics/runetek7/lighting/PointLightList';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

import type { Client } from '../../../../Client';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { World } from '../../../game/runetek5/scene/World';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { LinkMap } from '../../../game/runetek5/scene/LinkMap';

const e = new Float32Array(3);

const d = mat3.create();
const h = AABB.acquire(new Float32Array(3), new Float32Array(3));
const c = AABB.acquire(new Float32Array(3), new Float32Array(3));
const coordFine = new CoordFine();

interface ObjStackOptions {
    client: typeof Client;
    parent: GraphNode | null;
    node: GraphNode;
    world: World | null;
    member10295: CoordFine;
}
interface StackEntry {
    objTypeID: number;
    count: number;
    renderModel: ModelRT7 | null;
    member4585: Float32Array | null;
    member10296?: boolean;
}

export class ObjStackEntity extends Entity {
    private readonly client: typeof Client;
    private readonly serverLocationFine: CoordFine;

    private sorted = false;

    private readonly allObjs: StackEntry[] = [];
    private readonly displayObjs = new Array<StackEntry | undefined>(3);

    private pointLights: PointLightList | undefined;

    constructor(options: ObjStackOptions) {
        super();
        this.initEntity(options.node, options.parent, options.world, EntityType.OBJECT, options.member10295.level);
        this.client = options.client;
        this.serverLocationFine = options.member10295;
        options.node.setPosition(this.serverLocationFine.position);
        this.updatePosition();
        this.member4067(
            new Capsule({
                empty: true
            })
        );
    }

    member4373(D: LinkMap, I: number, G: number, E: number) {
        for (let F = I - 1; F >= 0; F--) {
            for (let C = G - 1; C < G + 1; C++) {
                for (let H = E - 1; H < E + 1; H++) {
                    if (D.isRemoveRoofs(F, C, H)) {
                        return F;
                    }
                }
            }
        }
        return undefined;
    }

    getServerLocationFine() {
        return this.serverLocationFine;
    }

    getLength() {
        return this.allObjs.length;
    }

    member9478(C: number) {
        return this.allObjs[C];
    }

    member8377(D: number, C: number) {
        this.allObjs.push({
            objTypeID: D,
            count: C,
            renderModel: null,
            member4585: null
        });
        this.sorted = false;
        this.sortObjects();
    }

    member8379(E: number) {
        for (let C = 0; C < this.allObjs.length; C++) {
            const D = this.allObjs[C];
            if (D.objTypeID === E) {
                this.allObjs.splice(C, 1);
                this.updateDisplayedObjects();
                break;
            }
        }
    }

    member9791(E: number, F: number, G: number) {
        for (let C = 0; C < this.allObjs.length; C++) {
            const D = this.allObjs[C];
            if (D.objTypeID === E && D.count === F) {
                D.count = G;
                this.sorted = false;
                break;
            }
        }
    }

    build() {
        this.sortObjects();
        const node = this.getNode();
        if (!node.hasParent()) {
            const sceneRootNode = this.getWorld().getSceneRootNode();
            sceneRootNode.addChild(node);
            this.setParent(sceneRootNode);
        }
        if (node.getPositionY() === -1) {
            this.updatePosition();
        }
        for (let D = 0; D < this.displayObjs.length; D++) {
            if (this.displayObjs[D] === undefined) {
                continue;
            }
            if (this.displayObjs[D].renderModel === null) {
                const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.displayObjs[D].objTypeID);
                if (configType === null) {
                    continue;
                }
                this.displayObjs[D].renderModel = configType.getCountModelRT7(this.client.rt7Core, this.displayObjs[D].count);
                if (this.displayObjs[D].renderModel !== null) {
                    this.displayObjs[D].renderModel.incRefCount();
                }
            }
        }
        if (this.pointLights === undefined) {
            coordFine.level = this.getLevel();
            vec3.set(this.getWorldPosition(), coordFine.position);
            const lights = new Array<LightSource>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const count = this.getWorld().collectPointLights(coordFine, lights, false);
            if (count === -1) {
                return;
            }
            lights.length = count;
            this.pointLights = new PointLightList(lights);
        }
    }

    gatherDrawCommands(I: DrawableQueueManager, H: ViewTransforms, G: Float32Array, F: number, E: number) {
        for (let C = this.displayObjs.length - 1; C >= 0; C--) {
            const D = this.displayObjs[C];
            if (D === undefined || D.renderModel === null) {
                continue;
            }
            D.renderModel.gatherDrawCommands(I, F, H, D.member4585, d, undefined, false, E, undefined);
        }
    }

    mainDraw(H: ViewTransforms, G: Float32Array, F: number, E: number) {
        for (let C = this.displayObjs.length - 1; C >= 0; C--) {
            const D = this.displayObjs[C];
            if (D === undefined || D.renderModel === null) {
                continue;
            }
            D.renderModel.member1630(F, H, D.member4585, d, undefined, false, E, undefined);
        }
    }

    member3408(L: number, U: Float32Array, I: Float32Array, Z: Float32Array, S: number): void {
        let X: number;
        let R: number;

        const effectState = EffectManager.getEffectState();
        const M = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        if (this.member4074(L)) {
            const node = this.getNode();
            if (node.getPositionY() === -1) {
                this.member4076(false);
                return;
            }
            if (this.getWorld().isWorldMap3DView()) {
                this.member4076(false);
                return;
            }
            mat4.member334(U, d);
            let J = false;
            let K = true;
            for (let aa = this.displayObjs.length - 1; aa >= 0; aa--) {
                const N = this.displayObjs[aa];
                if (N === undefined) {
                    continue;
                }
                if (N.renderModel !== null) {
                    let configType = undefined;
                    if (N.member4585 === null) {
                        let W = false;
                        if (configType === undefined) {
                            configType = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, N.objTypeID);
                        }
                        if (configType !== null) {
                            W = configType.shouldRandomisePos();
                        }

                        if (W) {
                            X = 0.5 + Math.random();
                            R = 0.5 + Math.random();
                        } else {
                            X = R = 1;
                        }
                        const G = mat4.create(U);
                        e[0] = Math.floor(X * (MapConstants.FINE_PER_TILE / 2));
                        e[2] = Math.floor(R * (MapConstants.FINE_PER_TILE / 2));
                        e[1] = this.member4087(e[0], e[2], true);
                        mat4.translate(G, e);
                        if (W) {
                            mat4.rotateY(G, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!this.getWorld().getHeightMap().member8211(this.member4081(), N.renderModel.getAABB(), G, true)) {
                            this.member4076(false);
                            return;
                        }
                        N.member4585 = G;
                    }
                    N.member4585[13] = this.member4088(
                        N.member4585[12] % MapConstants.FINE_PER_TILE,
                        N.member4585[14] % MapConstants.FINE_PER_TILE,
                        true
                    );
                    J = true;
                    if (N.member10296 === undefined) {
                        if (configType === undefined) {
                            configType = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, N.objTypeID);
                        }
                        if (configType !== null) {
                            N.member10296 = configType.castsShadow();
                        }
                    }
                    if (M && !N.member10296) {
                        K = false;
                    }
                }
            }
            if (!J) {
                this.member4076(false);
                return;
            }
            const Y = this.member4066();
            if (Y !== undefined) {
                h.reset();
                for (let aa = 0; aa < this.displayObjs.length; aa++) {
                    if (this.displayObjs[aa] !== undefined && this.displayObjs[aa].renderModel !== null) {
                        c.setAabb(this.displayObjs[aa].renderModel.getAABB());
                        c.transform(this.displayObjs[aa].member4585);
                        h.addBox(c);
                    }
                }
                const E = this.getWorld().getViewportSize();
                const T = h.testVisibility(Z, I, E.width, E.height, Y);
                this.member4069(T);
                if (T) {
                    this.getWorld().registerPickableEntity(this);
                }
            }
            this.member4073();
            this.member4076(true);
            this.member4078(K);
            if (!K) {
                return;
            }
        } else if (!this.member4075()) {
            return;
        }
        if (ReflectionManager.member1194() && !this.member4079()) {
            this.member4078(false);
            return;
        }
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const V = this.pointLights !== undefined && !M && effect.isEnabled();
        if (V) {
            const recents = this.pointLights.getRecents();
            for (let F = 0; F < recents.length; F++) {
                const H = recents[F];
                if (H !== undefined) {
                    H.update(S, false);
                }
            }
        }
    }

    member4073() {
        let D = 0;
        for (let C = 0; C < this.displayObjs.length; C++) {
            if (this.displayObjs[C] === undefined) {
                continue;
            }
            if (this.displayObjs[C].renderModel !== null) {
                if (this.displayObjs[C].renderModel.member2121()) {
                    D |= DrawableSortFlags.FLAG_ALPHA_LAST;
                }
                if (this.displayObjs[C].renderModel.member2122()) {
                    D |= DrawableSortFlags.FLAG_OPAQUE;
                }
            }
        }
        this.member4072(D);
    }

    destroy() {
        for (let C = 0; C < this.displayObjs.length; C++) {
            this.setDisplayObj(undefined, C);
        }
        this.getNode().removeFromParent();
    }

    member10297() {
        return this.allObjs.length === 0;
    }

    toString() {
        let C: number;

        let D = '{serverLocationFine:' + this.serverLocationFine.toString() + ', sorted:' + this.sorted + ', allObjs:[\n';
        for (C = 0; C < this.allObjs.length; C++) {
            D += '\t{objTypeID:' + this.allObjs[C].objTypeID + ', count:' + this.allObjs[C].count + '}\n';
        }
        D += '], displayObjs:[';
        for (C = 0; C < this.displayObjs.length; C++) {
            if (this.displayObjs[C] === undefined) {
                continue;
            }
            D += '\t{objTypeID:' + this.displayObjs[C].objTypeID + '}\n';
        }
        D += ']}\n';
        return D;
    }

    getPosition(C: Float32Array) {
        this.getNode().getTranslation(C);
    }

    private updatePosition() {
        const node = this.getNode();
        const C = this.member4088(0, 0, true);
        node.setPositionY(C);
        if (C !== -1) {
            node.getTranslation(e);
            this.setRoofRemovalLevel(
                this.member4373(
                    this.getWorld().getLinkMap(),
                    this.getLevel(),
                    Math.floor(e[0] / MapConstants.FINE_PER_TILE),
                    Math.floor(e[2] / MapConstants.FINE_PER_TILE)
                )
            );
        }
    }

    private getObjCost(E: ObjType, D: number) {
        let cost = E.getCost();
        if (E.getStackable() === 1) {
            cost *= D + 1;
        }
        return cost;
    }

    private compareObjects(E: StackEntry, C: StackEntry) {
        const configType = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, E.objTypeID);
        const F = this.client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, C.objTypeID);
        if (configType === null && F !== null) {
            return 1;
        }
        if (configType !== null && F === null) {
            return -1;
        }
        if (configType === null && F === null) {
            return 0;
        }
        return this.getObjCost(F, C.count) - this.getObjCost(configType, E.count);
    }

    private setDisplayObj(C: StackEntry | undefined, D: number) {
        if (this.displayObjs[D] !== undefined && this.displayObjs[D].renderModel !== null) {
            this.displayObjs[D].renderModel.decRefCount();
            this.displayObjs[D].renderModel = null;
        }
        this.displayObjs[D] = C;
    }

    private updateDisplayedObjects() {
        if (this.getWorld() === null) {
            return;
        }
        for (let D = 0; D < this.displayObjs.length; D++) {
            this.setDisplayObj(undefined, D);
        }
        let G = -1,
            C = -1,
            H = null;
        for (let D = 0; D < this.allObjs.length; D++) {
            const F = this.allObjs[D];
            const E = F.objTypeID;
            if (G === -1) {
                G = E;
                this.setDisplayObj(F, 0);
                continue;
            }
            if (C === -1 && E !== G) {
                C = E;
                this.setDisplayObj(F, 1);
                continue;
            }
            if (E !== G && E !== C) {
                H = F;
            }
        }
        if (H !== null) {
            this.setDisplayObj(H, 2);
        }
    }

    private sortObjects() {
        if (!this.sorted) {
            this.allObjs.sort((a, b) => this.compareObjects(a, b));
            if (
                this.client.configProvider.getConfigType(
                    Js5ConfigGroup.OBJTYPE.groupId,
                    this.allObjs[this.allObjs.length - 1].objTypeID
                ) !== null
            ) {
                this.sorted = true;
            }
            this.updateDisplayedObjects();
        }
    }
}
