import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 831 obf: bootstrap.il
export interface LightSource extends Entity {
    // 831 obf: bootstrap.il._je
    method_420(): void;

    // 831 obf: bootstrap.il._qoj
    method_3391(): number;

    // 831 obf: bootstrap.il._qok
    method_3446(): unknown;

    // 831 obf: bootstrap.il._qom
    method_3447(): void;

    // 831 obf: bootstrap.il._kc
    method_1367(arg0: number, arg1: unknown): undefined;

    // 831 obf: bootstrap.il._qon
    method_3448(arg0: number[]): number;

    // 831 obf: bootstrap.il._qop
    method_3449(arg0: number[]): number;

    // 831 obf: bootstrap.il._ljq
    method_3370(arg0: unknown): unknown;
    // 831 obf: bootstrap.il._il
    field_1946: unknown;
    // 831 obf: bootstrap.il._qog
    field_3822: number;
    // 831 obf: bootstrap.il._qoh
    field_3823: {
        method_501: () => number;
        method_502: () => unknown;
        method_2124: () => unknown;
        method_942: () => unknown;
        method_3366: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_3370: (arg0: unknown) => unknown;
    } | null;
    // 831 obf: bootstrap.il._blg
    field_1816: number;
}

// 831 obf: bootstrap.il

// Candidate method: _kc = update

// 831 obf: bootstrap.il.b
const field_6325 = new Float32Array(3);

// 831 obf: bootstrap.il.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 831 obf: bootstrap._fxc
        method_1637: () => number;
    }
): void {
    this.field_1946 = undefined;
    this.field_3822 = -1;
    this.field_3823 = null;
    this.field_1816 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2086, arg4.method_1637());
        this.field_1946 = arg3;
        (this.field_3823 as
            | {
                  method_501: () => number;
                  method_502: () => unknown;
                  method_2124: () => unknown;
                  method_942: () => unknown;
                  method_3366: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_3370: (arg0: unknown) => unknown;
              }
            | {
                  // 831 obf: bootstrap._fxc
                  method_1637: () => number;
              }
            | null) = arg4;
        this.field_3822 = arg2.method_3450();
        const var1 = (this.method_1290() as { method_1678: () => number[] }).method_1678();
        const var2 = this.field_3823!.method_501();
        this.method_1649(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (PointLight.call as ((arg0: LightSource, arg1: number, arg2: unknown, arg3: unknown) => void) & typeof PointLight.call)(
            this,
            this.field_3823!.method_501(),
            this.field_3823!.method_502(),
            this.field_3823!.method_2124()
        );
        (
            DynamicPointLightManager.add as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.add>) &
                typeof DynamicPointLightManager.add
        )(this);
    } else {
        throw new Error('727 ');
    }
} as {
    // 831 obf: bootstrap.il.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._fxc
            method_1637: () => number;
        }
    ): LightSource;

    // 831 obf: bootstrap.il.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 831 obf: bootstrap._fxc
            method_1637: () => number;
        }
    ): void;
    // 831 obf: bootstrap.il.prototype
    prototype: Pick<
        LightSource,
        'method_420' | 'method_3391' | 'method_3446' | 'method_3447' | 'method_1367' | 'method_3448' | 'method_3449' | 'method_3370'
    >;
};
BrowserRuntime.method_35(Entity, LightSourceInitializer);

// 831 obf: bootstrap.il
class LightSourceMethods {
    // 831 obf: bootstrap.il._je
    method_420(this: LightSource): void {
        (
            DynamicPointLightManager.remove as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.remove>) &
                typeof DynamicPointLightManager.remove
        )(this);
    }

    // 831 obf: bootstrap.il._qoj
    method_3391(this: LightSource): number {
        return this.field_3822;
    }

    // 831 obf: bootstrap.il._qok
    method_3446(this: LightSource): unknown {
        return this.field_3823!.method_942();
    }

    // 831 obf: bootstrap.il._qom
    method_3447(this: LightSource): void {
        const var1 = this.method_1024();
        const var2 = (this.method_1290() as { method_1678: () => unknown }).method_1678();
        const var3 = this.field_3823!.method_501();
        const var4 = (var1 as typeof var1 & { method_989: () => number[] }).method_989();
        const var5 = (var1 as typeof var1 & { method_990: () => number[] }).method_990();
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

    // 831 obf: bootstrap.il._kc
    method_1367(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_1816) {
            return;
        }
        (this as LightSource & { method_3356: (arg0: number) => void }).method_3356(arg0);
        const var1 = (this.field_3823!.method_3366 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1946,
            arg0,
            arg1
        );
        let var2 = (this as LightSource & { method_502: () => number }).method_502();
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
        (this as LightSource & { method_2262: (arg0: number) => void }).method_2262(var2);
        this.field_1816 = arg0;
    }

    // 831 obf: bootstrap.il._qon
    method_3448(this: LightSource, arg0: number[]): number {
        (vec3.method_184 as ((arg0: number[], arg1: number[], arg2: typeof field_6325) => number[]) & typeof vec3.method_184)(
            arg0,
            (this.method_1290() as { method_1678: () => number[] }).method_1678(),
            field_6325
        );
        const var1 = (vec3.method_189 as ((arg0: typeof field_6325, arg1: typeof field_6325) => number) & typeof vec3.method_189)(
            field_6325,
            field_6325
        );
        const var2 = this.field_3823!.method_501() * this.field_3823!.method_501();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 831 obf: bootstrap.il._qop
    method_3449(this: LightSource, arg0: number[]): number {
        (vec3.method_184 as ((arg0: number[], arg1: number[], arg2: typeof field_6325) => number[]) & typeof vec3.method_184)(
            arg0,
            (this.method_1290() as { method_1678: () => number[] }).method_1678(),
            field_6325
        );
        return (vec3.method_189 as ((arg0: typeof field_6325, arg1: typeof field_6325) => number) & typeof vec3.method_189)(
            field_6325,
            field_6325
        );
    }

    // 831 obf: bootstrap.il._ljq
    method_3370(this: LightSource, arg0: unknown): unknown {
        return this.field_3823!.method_3370(arg0);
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

// 831 obf: bootstrap.il
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 831 obf: bootstrap._fxc
        method_1637: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
