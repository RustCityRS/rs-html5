import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { class_151 } from '../../../../unidentified/class_151';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 789 obf: bootstrap.pi
export interface LightSource extends Entity {
    // 789 obf: bootstrap.pi._jc
    method_135(): void;

    // 789 obf: bootstrap.pi._pxt
    method_3305(): number;

    // 789 obf: bootstrap.pi._pxu
    method_3340(): unknown;

    // 789 obf: bootstrap.pi._pxv
    method_3341(): void;

    // 789 obf: bootstrap.pi._kyw
    method_1803(arg0: number, arg1: unknown): undefined;

    // 789 obf: bootstrap.pi._pxx
    method_3342(arg0: number[]): number;

    // 789 obf: bootstrap.pi._pxy
    method_3343(arg0: number[]): number;

    // 789 obf: bootstrap.pi._kyy
    method_3292(arg0: unknown): unknown;
    // 789 obf: bootstrap.pi._ih
    field_1523: unknown;
    // 789 obf: bootstrap.pi._pxo
    field_3701: number;
    // 789 obf: bootstrap.pi._pxq
    field_3702: {
        method_627: () => number;
        method_628: () => number;
        method_573: () => unknown;
        method_1803: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_3292: (arg0: unknown) => unknown;
    } | null;
    // 789 obf: bootstrap.pi._pxs
    field_3703: number;
}

// 789 obf: bootstrap.pi

// 789 obf: bootstrap.pi.b
const field_6117 = new Float32Array(3);

// 789 obf: bootstrap.pi.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 789 obf: bootstrap._fsv
        method_1393: () => number;
    }
): void {
    this.field_1523 = undefined;
    this.field_3701 = -1;
    this.field_3702 = null;
    this.field_3703 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1672, arg4.method_1393());
        this.field_1523 = arg3;
        (this.field_3702 as
            | {
                  method_627: () => number;
                  method_628: () => unknown;
                  method_573: () => unknown;
                  method_1803: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_3292: (arg0: unknown) => unknown;
              }
            | {
                  // 789 obf: bootstrap._fsv
                  method_1393: () => number;
              }
            | null) = arg4;
        this.field_3701 = arg2.method_3344();
        const var1 = (this.method_1266() as { method_1435: () => number[] }).method_1435();
        const var2 = this.field_3702!.method_627();
        this.method_1405(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (class_151.call as ((arg0: LightSource, arg1: number, arg2: unknown) => void) & typeof class_151.call)(
            this,
            this.field_3702!.method_627(),
            this.field_3702!.method_628()
        );
    } else {
        throw new Error('1148 ');
    }
} as {
    // 789 obf: bootstrap.pi.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._fsv
            method_1393: () => number;
        }
    ): LightSource;

    // 789 obf: bootstrap.pi.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 789 obf: bootstrap._fsv
            method_1393: () => number;
        }
    ): void;
    // 789 obf: bootstrap.pi.prototype
    prototype: Pick<
        LightSource,
        'method_135' | 'method_3305' | 'method_3340' | 'method_3341' | 'method_1803' | 'method_3342' | 'method_3343' | 'method_3292'
    >;
};
BrowserRuntime.method_35(Entity, LightSourceInitializer);

// 789 obf: bootstrap.pi
class LightSourceMethods {
    // 789 obf: bootstrap.pi._jc
    method_135(): void {}

    // 789 obf: bootstrap.pi._pxt
    method_3305(this: LightSource): number {
        return this.field_3701;
    }

    // 789 obf: bootstrap.pi._pxu
    method_3340(this: LightSource): unknown {
        return this.field_3702!.method_573();
    }

    // 789 obf: bootstrap.pi._pxv
    method_3341(this: LightSource): void {
        const var1 = this.method_1005();
        const var2 = (this.method_1266() as { method_1435: () => unknown }).method_1435();
        const var3 = this.field_3702!.method_627();
        const var4 = (var1 as typeof var1 & { method_521: () => number[] }).method_521();
        const var5 = (var1 as typeof var1 & { method_522: () => number[] }).method_522();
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

    // 789 obf: bootstrap.pi._kyw
    method_1803(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_3703) {
            return;
        }
        const var1 = (this.field_3702!.method_1803 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1523,
            arg0,
            arg1
        );
        let var2 = this.field_3702!.method_628();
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
        (this as LightSource & { method_2113: (arg0: number) => void }).method_2113(var2);
        this.field_3703 = arg0;
    }

    // 789 obf: bootstrap.pi._pxx
    method_3342(this: LightSource, arg0: number[]): number {
        (vec3.method_370 as ((arg0: number[], arg1: number[], arg2: typeof field_6117) => number[]) & typeof vec3.method_370)(
            arg0,
            (this.method_1266() as { method_1435: () => number[] }).method_1435(),
            field_6117
        );
        const var1 = (vec3.method_375 as ((arg0: typeof field_6117, arg1: typeof field_6117) => number) & typeof vec3.method_375)(
            field_6117,
            field_6117
        );
        const var2 = this.field_3702!.method_627() * this.field_3702!.method_627();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 789 obf: bootstrap.pi._pxy
    method_3343(this: LightSource, arg0: number[]): number {
        (vec3.method_370 as ((arg0: number[], arg1: number[], arg2: typeof field_6117) => number[]) & typeof vec3.method_370)(
            arg0,
            (this.method_1266() as { method_1435: () => number[] }).method_1435(),
            field_6117
        );
        return (vec3.method_375 as ((arg0: typeof field_6117, arg1: typeof field_6117) => number) & typeof vec3.method_375)(
            field_6117,
            field_6117
        );
    }

    // 789 obf: bootstrap.pi._kyy
    method_3292(this: LightSource, arg0: unknown): unknown {
        return this.field_3702!.method_3292(arg0);
    }
    static {
        const target = LightSourceInitializer.prototype as Record<string, unknown>;
        const mixin = class_151.prototype as Record<string, unknown>;
        for (const key in mixin) {
            if (target[key] === undefined) target[key] = mixin[key];
        }
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(target, key, { ...descriptor, enumerable: true });
        }
    }
}

// 789 obf: bootstrap.pi
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 789 obf: bootstrap._fsv
        method_1393: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
