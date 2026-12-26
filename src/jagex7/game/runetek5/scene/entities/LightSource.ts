import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 858 obf: bootstrap.boa
export interface LightSource extends Entity {
    // 858 obf: bootstrap.boa._iv
    destroy(): void;

    // 858 obf: bootstrap.boa._qos
    method_1283(): number;

    // 858 obf: bootstrap.boa._qot
    method_1357(): Float32Array | Float64Array | number[];

    // 858 obf: bootstrap.boa._qou
    method_1358(): void;

    // 858 obf: bootstrap.boa._jp
    update(arg0: number, arg1: unknown): undefined;

    // 858 obf: bootstrap.boa._qow
    method_1359(arg0: number[] | Float32Array<ArrayBufferLike>): number;

    // 858 obf: bootstrap.boa._qox
    method_1360(arg0: number[] | Float32Array<ArrayBufferLike>): number;

    // 858 obf: bootstrap.boa._lic
    method_1361(arg0: unknown): unknown;
    // 858 obf: bootstrap.boa._ib
    configProvider: unknown;
    // 858 obf: bootstrap.boa._qop
    field_1352: number;
    // 858 obf: bootstrap.boa._qor
    field_1353: {
        getRadius: () => number;
        getRGB: () => unknown;
        method_1353: () => unknown;
        getPosition: () => unknown;
        method_1362: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_1361: (arg0: unknown) => unknown;
    } | null;
    // 858 obf: bootstrap.boa._bli
    field_1160: number;
}

// 858 obf: bootstrap.boa

// 858 obf: bootstrap.boa.b
const field_3760 = new Float32Array(3);

// 858 obf: bootstrap.boa.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 858 obf: bootstrap._ftz
        getLevel: () => number;
    }
): void {
    this.configProvider = undefined;
    this.field_1352 = -1;
    this.field_1353 = null;
    this.field_1160 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.LIGHTSOURCE, arg4.getLevel());
        this.configProvider = arg3;
        (this.field_1353 as
            | {
                  getRadius: () => number;
                  getRGB: () => unknown;
                  method_1353: () => unknown;
                  getPosition: () => unknown;
                  method_1362: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_1361: (arg0: unknown) => unknown;
              }
            | {
                  // 858 obf: bootstrap._ftz
                  getLevel: () => number;
              }
            | null) = arg4;
        this.field_1352 = arg2.method_1363();
        const var1 = (this.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation();
        const var2 = this.field_1353!.getRadius();
        this.setAABB(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (PointLight.call as ((arg0: LightSource, arg1: number, arg2: unknown, arg3: unknown) => void) & typeof PointLight.call)(
            this,
            this.field_1353!.getRadius(),
            this.field_1353!.getRGB(),
            this.field_1353!.method_1353()
        );
        (
            DynamicPointLightManager.add as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.add>) &
                typeof DynamicPointLightManager.add
        )(this);
    } else {
        throw new Error('1596 ');
    }
} as {
    // 858 obf: bootstrap.boa.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 858 obf: bootstrap._ftz
            getLevel: () => number;
        }
    ): LightSource;

    // 858 obf: bootstrap.boa.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 858 obf: bootstrap._ftz
            getLevel: () => number;
        }
    ): void;
    // 858 obf: bootstrap.boa.prototype
    prototype: Pick<
        LightSource,
        'destroy' | 'method_1283' | 'method_1357' | 'method_1358' | 'update' | 'method_1359' | 'method_1360' | 'method_1361'
    >;
};
BrowserRuntime.method_14(Entity, LightSourceInitializer);

// 858 obf: bootstrap.boa
class LightSourceMethods {
    // 858 obf: bootstrap.boa._iv
    destroy(this: LightSource): void {
        (
            DynamicPointLightManager.remove as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.remove>) &
                typeof DynamicPointLightManager.remove
        )(this);
    }

    // 858 obf: bootstrap.boa._qos
    method_1283(this: LightSource): number {
        return this.field_1352;
    }

    // 858 obf: bootstrap.boa._qot
    method_1357(this: LightSource): unknown {
        return this.field_1353!.getPosition();
    }

    // 858 obf: bootstrap.boa._qou
    method_1358(this: LightSource): void {
        const var1 = this.getAABB();
        const var2 = (this.getNode() as { getWorldTranslation: () => unknown }).getWorldTranslation();
        const var3 = this.field_1353!.getRadius();
        const var4 = (var1 as typeof var1 & { getMinPoint: () => number[] }).getMinPoint();
        const var5 = (var1 as typeof var1 & { getMaxPoint: () => number[] }).getMaxPoint();
        (var4 as unknown[])[0] = (var5 as unknown[])[0] = (var2 as unknown[])[0];
        (var4 as unknown[])[1] = (var5 as unknown[])[1] = (var2 as unknown[])[1];
        (var4 as unknown[])[2] = (var5 as unknown[])[2] = (var2 as unknown[])[2];
        var4[0] -= var3;
        var4[1] -= var3;
        var4[2] -= var3;
        var5[0] += var3;
        var5[1] += var3;
        var5[2] += var3;
    }

    // 858 obf: bootstrap.boa._jp
    update(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_1160) {
            return;
        }
        (this as LightSource & { method_1356: (arg0: number) => void }).method_1356(arg0);
        const var1 = (this.field_1353!.method_1362 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.configProvider,
            arg0,
            arg1
        );
        let var2 = (this as LightSource & { getRGB: () => number }).getRGB();
        let var3 = (var2 >> 16) * var1;
        let var4 = ((var2 >> 8) & 255) * var1;
        let var5 = (var2 & 255) * var1;
        if (var3 > 255) {
            var3 = 255;
        }
        if (var4 > 255) {
            var4 = 255;
        }
        if (var5 > 255) {
            var5 = 255;
        }
        var2 = (var3 << 16) | (var4 << 8) | var5;
        (this as LightSource & { method_1354: (arg0: number) => void }).method_1354(var2);
        this.field_1160 = arg0;
    }

    // 858 obf: bootstrap.boa._qow
    method_1359(this: LightSource, arg0: number[] | Float32Array<ArrayBufferLike>): number {
        vec3.subtract(
            arg0,
            (this.getNode() as { getWorldTranslation: () => number[] | Float32Array<ArrayBufferLike> }).getWorldTranslation(),
            field_3760
        );
        const var1 = vec3.dot(field_3760, field_3760);
        const var2 = this.field_1353!.getRadius() * this.field_1353!.getRadius();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 858 obf: bootstrap.boa._qox
    method_1360(this: LightSource, arg0: number[] | Float32Array<ArrayBufferLike>): number {
        vec3.subtract(
            arg0,
            (this.getNode() as { getWorldTranslation: () => number[] | Float32Array<ArrayBufferLike> }).getWorldTranslation(),
            field_3760
        );
        return vec3.dot(field_3760, field_3760);
    }

    // 858 obf: bootstrap.boa._lic
    method_1361(this: LightSource, arg0: unknown): unknown {
        return this.field_1353!.method_1361(arg0);
    }
    static {
        const target = LightSourceInitializer.prototype as Record<string, unknown>;
        const mixin = PointLight.prototype as Record<string, unknown>;
        for (const key in mixin) {
            if (target[key] === undefined) target[key] = mixin[key];
        }
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(target, key, { ...descriptor, enumerable: true });
        }
    }
}

// 858 obf: bootstrap.boa
export const LightSource = (
    arg0: GraphNode,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 858 obf: bootstrap._ftz
        getLevel: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
