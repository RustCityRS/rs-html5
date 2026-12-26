import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 854 obf: bootstrap.ib
export interface LightSource extends Entity {
    // 854 obf: bootstrap.ib._jl
    method_302(): void;

    // 854 obf: bootstrap.ib._qqb
    method_1789(): number;

    // 854 obf: bootstrap.ib._qqc
    method_1841(): unknown;

    // 854 obf: bootstrap.ib._qqe
    method_1842(): void;

    // 854 obf: bootstrap.ib._kf
    method_87(arg0: number, arg1: unknown): undefined;

    // 854 obf: bootstrap.ib._qqg
    method_1843(arg0: number[]): number;

    // 854 obf: bootstrap.ib._qqi
    method_1844(arg0: number[]): number;

    // 854 obf: bootstrap.ib._lie
    method_1526(arg0: unknown): unknown;
    // 854 obf: bootstrap.ib._iv
    field_1662: unknown;
    // 854 obf: bootstrap.ib._qpy
    field_1836: number;
    // 854 obf: bootstrap.ib._qpz
    field_1837: {
        method_593: () => number;
        method_594: () => unknown;
        method_1508: () => unknown;
        method_828: () => unknown;
        method_1521: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_1526: (arg0: unknown) => unknown;
    } | null;
    // 854 obf: bootstrap.ib._bkk
    field_1656: number;
}

// 854 obf: bootstrap.ib

// Candidate method: _kf = update

// 854 obf: bootstrap.ib.b
const field_5463 = new Float32Array(3);

// 854 obf: bootstrap.ib.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 854 obf: bootstrap._fuk
        method_1446: () => number;
    }
): void {
    this.field_1662 = undefined;
    this.field_1836 = -1;
    this.field_1837 = null;
    this.field_1656 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1050, arg4.method_1446());
        this.field_1662 = arg3;
        (this.field_1837 as
            | {
                  method_593: () => number;
                  method_594: () => unknown;
                  method_1508: () => unknown;
                  method_828: () => unknown;
                  method_1521: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_1526: (arg0: unknown) => unknown;
              }
            | {
                  // 854 obf: bootstrap._fuk
                  method_1446: () => number;
              }
            | null) = arg4;
        this.field_1836 = arg2.method_1845();
        const var1 = (this.method_1079() as { method_1488: () => number[] }).method_1488();
        const var2 = this.field_1837!.method_593();
        this.method_1458(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (PointLight.call as ((arg0: LightSource, arg1: number, arg2: unknown, arg3: unknown) => void) & typeof PointLight.call)(
            this,
            this.field_1837!.method_593(),
            this.field_1837!.method_594(),
            this.field_1837!.method_1508()
        );
        (
            DynamicPointLightManager.add as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.add>) &
                typeof DynamicPointLightManager.add
        )(this);
    } else {
        throw new Error('1732 ');
    }
} as {
    // 854 obf: bootstrap.ib.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._fuk
            method_1446: () => number;
        }
    ): LightSource;

    // 854 obf: bootstrap.ib.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 854 obf: bootstrap._fuk
            method_1446: () => number;
        }
    ): void;
    // 854 obf: bootstrap.ib.prototype
    prototype: Pick<
        LightSource,
        'method_302' | 'method_1789' | 'method_1841' | 'method_1842' | 'method_87' | 'method_1843' | 'method_1844' | 'method_1526'
    >;
};
BrowserRuntime.method_15(Entity, LightSourceInitializer);

// 854 obf: bootstrap.ib
class LightSourceMethods {
    // 854 obf: bootstrap.ib._jl
    method_302(this: LightSource): void {
        (
            DynamicPointLightManager.remove as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.remove>) &
                typeof DynamicPointLightManager.remove
        )(this);
    }

    // 854 obf: bootstrap.ib._qqb
    method_1789(this: LightSource): number {
        return this.field_1836;
    }

    // 854 obf: bootstrap.ib._qqc
    method_1841(this: LightSource): unknown {
        return this.field_1837!.method_828();
    }

    // 854 obf: bootstrap.ib._qqe
    method_1842(this: LightSource): void {
        const var1 = this.method_89();
        const var2 = (this.method_1079() as { method_1488: () => unknown }).method_1488();
        const var3 = this.field_1837!.method_593();
        const var4 = (var1 as typeof var1 & { method_59: () => number[] }).method_59();
        const var5 = (var1 as typeof var1 & { method_60: () => number[] }).method_60();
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

    // 854 obf: bootstrap.ib._kf
    method_87(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_1656) {
            return;
        }
        (this as LightSource & { method_1511: (arg0: number) => void }).method_1511(arg0);
        const var1 = (this.field_1837!.method_1521 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1662,
            arg0,
            arg1
        );
        let var2 = (this as LightSource & { method_594: () => number }).method_594();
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
        (this as LightSource & { method_1509: (arg0: number) => void }).method_1509(var2);
        this.field_1656 = arg0;
    }

    // 854 obf: bootstrap.ib._qqg
    method_1843(this: LightSource, arg0: number[]): number {
        (vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof field_5463) => number[]) & typeof vec3.method_23)(
            arg0,
            (this.method_1079() as { method_1488: () => number[] }).method_1488(),
            field_5463
        );
        const var1 = (vec3.method_28 as ((arg0: typeof field_5463, arg1: typeof field_5463) => number) & typeof vec3.method_28)(
            field_5463,
            field_5463
        );
        const var2 = this.field_1837!.method_593() * this.field_1837!.method_593();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 854 obf: bootstrap.ib._qqi
    method_1844(this: LightSource, arg0: number[]): number {
        (vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof field_5463) => number[]) & typeof vec3.method_23)(
            arg0,
            (this.method_1079() as { method_1488: () => number[] }).method_1488(),
            field_5463
        );
        return (vec3.method_28 as ((arg0: typeof field_5463, arg1: typeof field_5463) => number) & typeof vec3.method_28)(
            field_5463,
            field_5463
        );
    }

    // 854 obf: bootstrap.ib._lie
    method_1526(this: LightSource, arg0: unknown): unknown {
        return this.field_1837!.method_1526(arg0);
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

// 854 obf: bootstrap.ib
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 854 obf: bootstrap._fuk
        method_1446: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
