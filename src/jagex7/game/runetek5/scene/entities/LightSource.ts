import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 822 obf: bootstrap.ko
export interface LightSource extends Entity {
    // 822 obf: bootstrap.ko._jk
    method_150(): void;

    // 822 obf: bootstrap.ko._qgw
    method_2072(): number;

    // 822 obf: bootstrap.ko._qgx
    method_3876(): unknown;

    // 822 obf: bootstrap.ko._qgy
    method_3877(): void;

    // 822 obf: bootstrap.ko._kd
    method_1052(arg0: number, arg1: unknown): undefined;

    // 822 obf: bootstrap.ko._qgz
    method_3878(arg0: number[]): number;

    // 822 obf: bootstrap.ko._qhb
    method_3879(arg0: number[]): number;

    // 822 obf: bootstrap.ko._ldk
    method_3593(arg0: unknown): unknown;
    // 822 obf: bootstrap.ko._ir
    field_1488: unknown;
    // 822 obf: bootstrap.ko._qgs
    field_4079: number;
    // 822 obf: bootstrap.ko._qgu
    field_4080: {
        method_518: () => number;
        method_519: () => unknown;
        method_3371: () => unknown;
        method_347: () => unknown;
        method_3589: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_3593: (arg0: unknown) => unknown;
    } | null;
    // 822 obf: bootstrap.ko._bkm
    field_1063: number;
}

// 822 obf: bootstrap.ko

// Candidate method: _kd = update

// 822 obf: bootstrap.ko.b
const field_6648 = new Float32Array(3);

// 822 obf: bootstrap.ko.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 822 obf: bootstrap._fwe
        method_1630: () => number;
    }
): void {
    this.field_1488 = undefined;
    this.field_4079 = -1;
    this.field_4080 = null;
    this.field_1063 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1602, arg4.method_1630());
        this.field_1488 = arg3;
        (this.field_4080 as
            | {
                  method_518: () => number;
                  method_519: () => unknown;
                  method_3371: () => unknown;
                  method_347: () => unknown;
                  method_3589: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_3593: (arg0: unknown) => unknown;
              }
            | {
                  // 822 obf: bootstrap._fwe
                  method_1630: () => number;
              }
            | null) = arg4;
        this.field_4079 = arg2.method_3880();
        const var1 = (this.method_1355() as { method_1671: () => number[] }).method_1671();
        const var2 = this.field_4080!.method_518();
        this.method_1642(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (PointLight.call as ((arg0: LightSource, arg1: number, arg2: unknown, arg3: unknown) => void) & typeof PointLight.call)(
            this,
            this.field_4080!.method_518(),
            this.field_4080!.method_519(),
            this.field_4080!.method_3371()
        );
        (
            DynamicPointLightManager.add as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.add>) &
                typeof DynamicPointLightManager.add
        )(this);
    } else {
        throw new Error('1465 ');
    }
} as {
    // 822 obf: bootstrap.ko.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._fwe
            method_1630: () => number;
        }
    ): LightSource;

    // 822 obf: bootstrap.ko.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 822 obf: bootstrap._fwe
            method_1630: () => number;
        }
    ): void;
    // 822 obf: bootstrap.ko.prototype
    prototype: Pick<
        LightSource,
        'method_150' | 'method_2072' | 'method_3876' | 'method_3877' | 'method_1052' | 'method_3878' | 'method_3879' | 'method_3593'
    >;
};
BrowserRuntime.method_15(Entity, LightSourceInitializer);

// 822 obf: bootstrap.ko
class LightSourceMethods {
    // 822 obf: bootstrap.ko._jk
    method_150(this: LightSource): void {
        (
            DynamicPointLightManager.remove as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.remove>) &
                typeof DynamicPointLightManager.remove
        )(this);
    }

    // 822 obf: bootstrap.ko._qgw
    method_2072(this: LightSource): number {
        return this.field_4079;
    }

    // 822 obf: bootstrap.ko._qgx
    method_3876(this: LightSource): unknown {
        return this.field_4080!.method_347();
    }

    // 822 obf: bootstrap.ko._qgy
    method_3877(this: LightSource): void {
        const var1 = this.method_939();
        const var2 = (this.method_1355() as { method_1671: () => unknown }).method_1671();
        const var3 = this.field_4080!.method_518();
        const var4 = (var1 as typeof var1 & { method_619: () => number[] }).method_619();
        const var5 = (var1 as typeof var1 & { method_620: () => number[] }).method_620();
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

    // 822 obf: bootstrap.ko._kd
    method_1052(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_1063) {
            return;
        }
        (this as LightSource & { method_3579: (arg0: number) => void }).method_3579(arg0);
        const var1 = (this.field_4080!.method_3589 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1488,
            arg0,
            arg1
        );
        let var2 = (this as LightSource & { method_519: () => number }).method_519();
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
        (this as LightSource & { method_2816: (arg0: number) => void }).method_2816(var2);
        this.field_1063 = arg0;
    }

    // 822 obf: bootstrap.ko._qgz
    method_3878(this: LightSource, arg0: number[]): number {
        (vec3.method_226 as ((arg0: number[], arg1: number[], arg2: typeof field_6648) => number[]) & typeof vec3.method_226)(
            arg0,
            (this.method_1355() as { method_1671: () => number[] }).method_1671(),
            field_6648
        );
        const var1 = (vec3.method_231 as ((arg0: typeof field_6648, arg1: typeof field_6648) => number) & typeof vec3.method_231)(
            field_6648,
            field_6648
        );
        const var2 = this.field_4080!.method_518() * this.field_4080!.method_518();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 822 obf: bootstrap.ko._qhb
    method_3879(this: LightSource, arg0: number[]): number {
        (vec3.method_226 as ((arg0: number[], arg1: number[], arg2: typeof field_6648) => number[]) & typeof vec3.method_226)(
            arg0,
            (this.method_1355() as { method_1671: () => number[] }).method_1671(),
            field_6648
        );
        return (vec3.method_231 as ((arg0: typeof field_6648, arg1: typeof field_6648) => number) & typeof vec3.method_231)(
            field_6648,
            field_6648
        );
    }

    // 822 obf: bootstrap.ko._ldk
    method_3593(this: LightSource, arg0: unknown): unknown {
        return this.field_4080!.method_3593(arg0);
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

// 822 obf: bootstrap.ko
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 822 obf: bootstrap._fwe
        method_1630: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
