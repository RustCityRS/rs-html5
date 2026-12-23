// 858 bootstrap.boa (module 390)
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import type { StaticPointLight } from '../StaticPointLight';
import type { World } from '../World';

const delta = new Float32Array(3);

export class LightSource extends Entity {
    private readonly configProvider: typeof ConfigProvider;
    private readonly lightId: number;
    private readonly source: StaticPointLight;
    private readonly light: PointLight;

    private lastCycle = -1;

    constructor(node: GraphNode, parent: GraphNode, world: World, configProvider: typeof ConfigProvider, source: StaticPointLight) {
        super();

        this.initEntity(node, parent, world, EntityType.LIGHTSOURCE, source.getLevel());
        this.configProvider = configProvider;
        this.source = source;
        this.lightId = world.allocateLightId();

        const position = this.getNode().getWorldTranslation();
        const radius = source.getRadius();
        this.setAABB(
            AABB.acquire(
                new Float32Array([position[0] - radius, position[1] - radius, position[2] - radius]),
                new Float32Array([position[0] + radius, position[1] + radius, position[2] + radius])
            )
        );
        this.light = new PointLight(radius, source.getRGB(), source.member4531());
        DynamicPointLightManager.add(this);
    }

    destroy(): void {
        DynamicPointLightManager.remove(this);
    }

    // The entity supplies the world transform. The point light owns the colour transition.
    get colour$1(): number {
        return this.light.colour$1;
    }

    getRadius(): number {
        return this.light.getRadius();
    }

    getRGB(): number {
        return this.light.getRGB();
    }

    member4531(): number {
        return this.light.member4531();
    }

    member4532(rgb: number): void {
        this.light.member4532(rgb);
    }

    member4533(rgb: number, startCycle: number, endCycle: number): void {
        this.light.member4533(rgb, startCycle, endCycle);
    }

    member4534(cycle: number): void {
        this.light.member4534(cycle);
    }

    getLightId(): number {
        return this.lightId;
    }

    member4538(): Float32Array {
        return this.source.getPosition();
    }

    member4539(): void {
        const bounds = this.getAABB();
        const position = this.getNode().getWorldTranslation();
        const radius = this.source.getRadius();
        const min = bounds.getMinPoint();
        const max = bounds.getMaxPoint();
        for (let axis = 0; axis < 3; axis++) {
            min[axis] = position[axis] - radius;
            max[axis] = position[axis] + radius;
        }
    }

    update(cycle: number, disableAnimation: boolean): void {
        if (cycle <= this.lastCycle) {
            return;
        }
        this.member4534(cycle);
        const intensity = this.source.member4540(this.configProvider, cycle, disableAnimation);
        const rgb = this.getRGB();
        const red = Math.min(255, (rgb >> 16) * intensity);
        const green = Math.min(255, ((rgb >> 8) & 255) * intensity);
        const blue = Math.min(255, (rgb & 255) * intensity);
        this.member4532((red << 16) | (green << 8) | blue);
        this.lastCycle = cycle;
    }

    member4541(position: Float32Array): number {
        const distanceSquared = this.member4542(position);
        const radius = this.source.getRadius();
        return distanceSquared < radius * radius ? distanceSquared : -1;
    }

    member4542(position: Float32Array): number {
        vec3.subtract(position, this.getNode().getWorldTranslation(), delta);
        return vec3.dot(delta, delta);
    }

    member4543(level: number): boolean {
        return this.source.member4543(level);
    }
}
