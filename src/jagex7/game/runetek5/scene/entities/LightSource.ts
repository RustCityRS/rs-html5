// 858 bootstrap.boa (module 390)
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { vec3 } from '../../../../glMatrix/vec3';
const b = new Float32Array(3);
export class LightSource extends Entity {
    declare configProvider: any;
    declare member4535: number;
    declare member4536: any;
    declare member4235: number;
    constructor(node, parent, d, configProvider, i) {
        super();
        this.configProvider = undefined;
        this.member4535 = -1;
        this.member4536 = null;
        this.member4235 = -1;
        if (node !== undefined && parent !== undefined && d !== undefined && configProvider !== undefined && i !== undefined) {
            this.initEntity(node, parent, d, EntityType.LIGHTSOURCE, i.getLevel());
            this.configProvider = configProvider;
            this.member4536 = i;
            this.member4535 = d.member4537();
            const worldTranslation = this.getNode().getWorldTranslation();
            const radius = this.member4536.getRadius();
            this.setAABB(
                AABB(
                    new Float32Array([worldTranslation[0] - radius, worldTranslation[1] - radius, worldTranslation[2] - radius]),
                    new Float32Array([worldTranslation[0] + radius, worldTranslation[1] + radius, worldTranslation[2] + radius])
                )
            );
            Object.assign(this, new PointLight(radius, i.getRGB(), i.member4531()));
            DynamicPointLightManager.add(this);
        } else {
            throw new Error('1596 ');
        }
    }
    destroy() {
        DynamicPointLightManager.remove(this);
    }
    member4414() {
        return this.member4535;
    }
    member4538() {
        return this.member4536.getPosition();
    }
    member4539() {
        const aabb = this.getAABB();
        const worldTranslation = this.getNode().getWorldTranslation();
        const radius = this.member4536.getRadius();
        const minPoint = aabb.getMinPoint();
        const maxPoint = aabb.getMaxPoint();
        minPoint[0] = maxPoint[0] = worldTranslation[0];
        minPoint[1] = maxPoint[1] = worldTranslation[1];
        minPoint[2] = maxPoint[2] = worldTranslation[2];
        minPoint[0] -= radius;
        minPoint[1] -= radius;
        minPoint[2] -= radius;
        maxPoint[0] += radius;
        maxPoint[1] += radius;
        maxPoint[2] += radius;
    }
    update(j, h) {
        if (j <= this.member4235) {
            return;
        }
        this.member4534(j);
        const e = this.member4536.member4540(this.configProvider, j, h);
        let rgb = this.getRGB();
        let g = (rgb >> 16) * e;
        let i = ((rgb >> 8) & 255) * e;
        let d = (rgb & 255) * e;
        if (g > 255) {
            g = 255;
        }
        if (i > 255) {
            i = 255;
        }
        if (d > 255) {
            d = 255;
        }
        rgb = (g << 16) | (i << 8) | d;
        this.member4532(rgb);
        this.member4235 = j;
    }
    member4541(d) {
        vec3.subtract(d, this.getNode().getWorldTranslation(), b);
        const e = vec3.dot(b, b);
        const g = this.member4536.getRadius() * this.member4536.getRadius();
        if (e < g) {
            return e;
        } else {
            return -1;
        }
    }
    member4542(d) {
        vec3.subtract(d, this.getNode().getWorldTranslation(), b);
        return vec3.dot(b, b);
    }
    member4543(d) {
        return this.member4536.member4543(d);
    }
}
// Point lights share the entity transform. Keep Entity.getWorldPosition and
// install the remaining light methods, including non-enumerable class methods.
export interface LightSource extends Omit<PointLight, 'getWorldPosition'> {}
for (const key of Object.getOwnPropertyNames(PointLight.prototype)) {
    if (!(key in LightSource.prototype)) {
        Object.defineProperty(LightSource.prototype, key, Object.getOwnPropertyDescriptor(PointLight.prototype, key)!);
    }
}
