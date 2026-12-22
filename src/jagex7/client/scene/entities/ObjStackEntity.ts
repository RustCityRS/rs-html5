// 858 bootstrap.bxf (module 761)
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
const e = new Float32Array(3);
const g = mat4.identity();
const d = mat3.create();
const h = AABB(new Float32Array(3), new Float32Array(3));
const c = AABB(new Float32Array(3), new Float32Array(3));
const coordFine = new CoordFine();
export function ObjStackEntity(options) {
    let entity = null;
    let i;
    let serverLocationFine;
    let sorted = false;
    const allObjs = new Array();
    const displayObjs = new Array(3);
    let u = undefined;
    const m = function (D, I, G, E) {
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
    };
    const x = function () {
        const node = entity.getNode();
        const C = entity.member4088(0, 0, true);
        node.setPositionY(C);
        if (C !== -1) {
            node.getTranslation(e);
            entity.member4055(
                m(
                    entity.getWorld().member4082(),
                    entity.getLevel(),
                    Math.floor(e[0] / MapConstants.FINE_PER_TILE),
                    Math.floor(e[2] / MapConstants.FINE_PER_TILE)
                )
            );
        }
    };
    if (
        options.node !== undefined &&
        options.parent !== undefined &&
        options.world !== undefined &&
        options.client !== undefined &&
        options.member10295 !== undefined
    ) {
        entity = new Entity(options.node, options.parent, options.world, EntityType.OBJECT, options.member10295.level);
        i = options.client;
        serverLocationFine = options.member10295;
        options.node.setPosition(serverLocationFine.position);
        x();
        entity.member4067(
            new Capsule({
                empty: true
            })
        );
    } else {
        throw new Error('1129 ');
    }
    entity.member8376 = function () {
        return serverLocationFine;
    };
    entity.getLength = function () {
        return allObjs.length;
    };
    entity.member9478 = function (C) {
        return allObjs[C];
    };
    entity.member4373 = m;
    entity.member8377 = function (D, C) {
        allObjs.push({
            objTypeID: D,
            count: C,
            member2375: null,
            member4585: null
        });
        sorted = false;
        z();
    };
    entity.member8379 = function (E) {
        for (let C = 0; C < allObjs.length; C++) {
            const D = allObjs[C];
            if (D.objTypeID === E) {
                allObjs.splice(C, 1);
                A();
                break;
            }
        }
    };
    entity.member9791 = function (E, F, G) {
        for (let C = 0; C < allObjs.length; C++) {
            const D = allObjs[C];
            if (D.objTypeID === E && D.count === F) {
                D.count = G;
                sorted = false;
                break;
            }
        }
    };
    entity.build = function () {
        z();
        const node = entity.getNode();
        if (!node.hasParent()) {
            const sceneRootNode = entity.getWorld().getSceneRootNode();
            sceneRootNode.addChild(node);
            entity.setParent(sceneRootNode);
        }
        if (node.getPositionY() === -1) {
            x();
        }
        for (let D = 0; D < displayObjs.length; D++) {
            if (displayObjs[D] === undefined) {
                continue;
            }
            if (displayObjs[D].member2375 === null) {
                const configType = i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, displayObjs[D].objTypeID);
                if (configType === null) {
                    continue;
                }
                displayObjs[D].member2375 = configType.member9864(i.rt7Core, displayObjs[D].count);
                if (displayObjs[D].member2375 !== null) {
                    displayObjs[D].member2375.incRefCount();
                }
            }
        }
        if (u === undefined) {
            const G = entity.getWorld();
            coordFine.level = entity.getLevel();
            vec3.set(entity.getWorldPosition(), coordFine.position);
            const I = new Array(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const F = entity.getWorld().member4374(coordFine, I, false);
            if (F === -1) {
                return;
            }
            I.length = F;
            u = new PointLightList(I);
        }
    };
    entity.gatherDrawCommands = function (I, H, G, F, E) {
        for (let C = displayObjs.length - 1; C >= 0; C--) {
            const D = displayObjs[C];
            if (D === undefined || D.member2375 === null) {
                continue;
            }
            D.member2375.gatherDrawCommands(I, F, H, D.member4585, d, undefined, false, E, undefined);
        }
    };
    entity.mainDraw = function (H, G, F, E) {
        for (let C = displayObjs.length - 1; C >= 0; C--) {
            const D = displayObjs[C];
            if (D === undefined || D.member2375 === null) {
                continue;
            }
            D.member2375.member1630(F, H, D.member4585, d, undefined, false, E, undefined);
        }
    };
    entity.member3408 = function (L, U, I, Z, S) {
        const effectState = EffectManager.getEffectState();
        const M = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        if (entity.member4074(L)) {
            const node = entity.getNode();
            if (node.getPositionY() === -1) {
                entity.member4076(false);
                return;
            }
            if (entity.getWorld().member4719()) {
                entity.member4076(false);
                return;
            }
            mat4.member334(U, d);
            let J = false;
            let K = true;
            for (var aa = displayObjs.length - 1; aa >= 0; aa--) {
                const N = displayObjs[aa];
                if (N === undefined) {
                    continue;
                }
                if (N.member2375 !== null) {
                    let configType = undefined;
                    if (N.member4585 === null) {
                        let W = false;
                        if (configType === undefined) {
                            configType = i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, N.objTypeID);
                        }
                        if (configType !== null) {
                            W = configType.shouldRandomisePos();
                        }
                        var X, R;
                        if (W) {
                            X = 0.5 + Math.random();
                            R = 0.5 + Math.random();
                        } else {
                            X = R = 1;
                        }
                        const G = mat4.create(U);
                        e[0] = Math.floor(X * (MapConstants.FINE_PER_TILE / 2));
                        e[2] = Math.floor(R * (MapConstants.FINE_PER_TILE / 2));
                        e[1] = entity.member4087(e[0], e[2], true);
                        mat4.translate(G, e);
                        if (W) {
                            mat4.rotateY(G, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!entity.getWorld().getHeightMap().member8211(entity.member4081(), N.member2375.getAABB(), G, true)) {
                            entity.member4076(false);
                            return;
                        }
                        N.member4585 = G;
                    }
                    N.member4585[13] = entity.member4088(
                        N.member4585[12] % MapConstants.FINE_PER_TILE,
                        N.member4585[14] % MapConstants.FINE_PER_TILE,
                        true
                    );
                    J = true;
                    if (N.member10296 === undefined) {
                        if (configType === undefined) {
                            configType = i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, N.objTypeID);
                        }
                        if (configType !== null) {
                            N.member10296 = configType.member4383();
                        }
                    }
                    if (M && !N.member10296) {
                        K = false;
                    }
                }
            }
            if (!J) {
                entity.member4076(false);
                return;
            }
            const Y = entity.member4066();
            if (Y !== undefined) {
                h.reset();
                for (var aa = 0; aa < displayObjs.length; aa++) {
                    if (displayObjs[aa] !== undefined && displayObjs[aa].member2375 !== null) {
                        c.setAabb(displayObjs[aa].member2375.getAABB());
                        c.transform(displayObjs[aa].member4585);
                        h.addBox(c);
                    }
                }
                const E = entity.getWorld().member4137();
                const T = h.testVisibility(Z, I, E.width, E.height, Y);
                entity.member4069(T);
                if (T) {
                    entity.getWorld().member4139(entity);
                }
            }
            entity.member4073();
            entity.member4076(true);
            entity.member4078(K);
            if (!K) {
                return;
            }
        } else if (!entity.member4075()) {
            return;
        }
        if (ReflectionManager.member1194() && !this.member4079()) {
            entity.member4078(false);
            return;
        }
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const V = u !== undefined && !M && effect.isEnabled();
        if (V) {
            const recents = u.getRecents();
            for (let F = 0; F < recents.length; F++) {
                const H = recents[F];
                if (H !== undefined) {
                    H.update(S, false);
                }
            }
        }
    };
    entity.member4073 = function () {
        let D = 0;
        for (let C = 0; C < displayObjs.length; C++) {
            if (displayObjs[C] === undefined) {
                continue;
            }
            if (displayObjs[C].member2375 !== null) {
                if (displayObjs[C].member2375.member2121()) {
                    D |= DrawableSortFlags.FLAG_ALPHA_LAST;
                }
                if (displayObjs[C].member2375.member2122()) {
                    D |= DrawableSortFlags.FLAG_OPAQUE;
                }
            }
        }
        entity.member4072(D);
    };
    entity.destroy = function () {
        for (let C = 0; C < displayObjs.length; C++) {
            setDisplayObj(undefined, C);
        }
        entity.getNode().removeFromParent();
    };
    entity.member10297 = function () {
        return allObjs.length === 0;
    };
    entity.toString = function () {
        let D = '{serverLocationFine:' + serverLocationFine.toString() + ', sorted:' + sorted + ', allObjs:[\n';
        for (var C = 0; C < allObjs.length; C++) {
            D += '\t{objTypeID:' + allObjs[C].objTypeID + ', count:' + allObjs[C].count + '}\n';
        }
        D += '], displayObjs:[';
        for (C = 0; C < displayObjs.length; C++) {
            if (displayObjs[C] === undefined) {
                continue;
            }
            D += '\t{objTypeID:' + displayObjs[C].objTypeID + '}\n';
        }
        D += ']}\n';
        return D;
    };
    const getObjCost = function (E, D) {
        let cost = E.getCost();
        if (E.getStackable() === 1) {
            cost *= D + 1;
        }
        return cost;
    };
    const t = function (E, C) {
        const configType = i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, E.objTypeID);
        const F = i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, C.objTypeID);
        if (configType === null && F !== null) {
            return 1;
        }
        if (configType !== null && F === null) {
            return -1;
        }
        if (configType === null && F === null) {
            return 0;
        }
        return getObjCost(F, C.count) - getObjCost(configType, E.count);
    };
    var setDisplayObj = function (C, D) {
        if (displayObjs[D] !== undefined && displayObjs[D].member2375 !== null) {
            displayObjs[D].member2375.decRefCount();
            displayObjs[D].member2375 = null;
        }
        displayObjs[D] = C;
    };
    var A = function () {
        if (entity.getWorld() === null) {
            return;
        }
        for (var D = 0; D < displayObjs.length; D++) {
            setDisplayObj(undefined, D);
        }
        let G = -1,
            C = -1,
            H = null;
        for (var D = 0; D < allObjs.length; D++) {
            const F = allObjs[D];
            const E = F.objTypeID;
            if (G === -1) {
                G = E;
                setDisplayObj(F, 0);
                continue;
            }
            if (C === -1 && E !== G) {
                C = E;
                setDisplayObj(F, 1);
                continue;
            }
            if (E !== G && E !== C) {
                H = F;
            }
        }
        if (H !== null) {
            setDisplayObj(H, 2);
        }
    };
    var z = function () {
        if (!sorted) {
            allObjs.sort(t);
            if (i.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, allObjs[allObjs.length - 1].objTypeID) !== null) {
                sorted = true;
            }
            A();
        }
    };
    entity.getPosition = function (C) {
        entity.getNode().getTranslation(C);
    };
    const y = entity.getPosition;
    options = undefined;
    return entity;
}
