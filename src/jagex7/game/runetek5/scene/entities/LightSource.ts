import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { PointLight } from '../../../../graphics/runetek7/lighting/PointLight';
import { AABB } from '../../../../math/primitives/AABB';
import { DynamicPointLightManager } from '../DynamicPointLightManager';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 855 obf: bootstrap.bs
export interface LightSource extends Entity {
    // 855 obf: bootstrap.bs._jd
    method_93(): void;

    // 855 obf: bootstrap.bs._qpu
    method_2599(): number;

    // 855 obf: bootstrap.bs._qpv
    method_2692(): unknown;

    // 855 obf: bootstrap.bs._qpx
    method_2693(): void;

    // 855 obf: bootstrap.bs._jz
    method_356(arg0: number, arg1: unknown): undefined;

    // 855 obf: bootstrap.bs._qpy
    method_2694(arg0: number[]): number;

    // 855 obf: bootstrap.bs._qqa
    method_2695(arg0: number[]): number;

    // 855 obf: bootstrap.bs._lin
    method_2550(arg0: unknown): unknown;
    // 855 obf: bootstrap.bs._il
    field_1634: unknown;
    // 855 obf: bootstrap.bs._qpr
    field_2969: number;
    // 855 obf: bootstrap.bs._qpt
    field_2970: {
        method_596: () => number;
        method_597: () => unknown;
        method_2532: () => unknown;
        method_229: () => unknown;
        method_2546: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_2550: (arg0: unknown) => unknown;
    } | null;
    // 855 obf: bootstrap.bs._bkg
    field_1812: number;
}

// 855 obf: bootstrap.bs

// Candidate method: _jz = update

// 855 obf: bootstrap.bs.b
const field_5920 = new Float32Array(3);

// 855 obf: bootstrap.bs.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 855 obf: bootstrap._ful
        method_1151: () => number;
    }
): void {
    this.field_1634 = undefined;
    this.field_2969 = -1;
    this.field_2970 = null;
    this.field_1812 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1627, arg4.method_1151());
        this.field_1634 = arg3;
        (this.field_2970 as
            | {
                  method_596: () => number;
                  method_597: () => unknown;
                  method_2532: () => unknown;
                  method_229: () => unknown;
                  method_2546: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_2550: (arg0: unknown) => unknown;
              }
            | {
                  // 855 obf: bootstrap._ful
                  method_1151: () => number;
              }
            | null) = arg4;
        this.field_2969 = arg2.method_2696();
        const var1 = (this.method_1336() as { method_1335: () => number[] }).method_1335();
        const var2 = this.field_2970!.method_596();
        this.method_1822(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (PointLight.call as ((arg0: LightSource, arg1: number, arg2: unknown, arg3: unknown) => void) & typeof PointLight.call)(
            this,
            this.field_2970!.method_596(),
            this.field_2970!.method_597(),
            this.field_2970!.method_2532()
        );
        (
            DynamicPointLightManager.add as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.add>) &
                typeof DynamicPointLightManager.add
        )(this);
    } else {
        throw new Error('1523 ');
    }
} as {
    // 855 obf: bootstrap.bs.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._ful
            method_1151: () => number;
        }
    ): LightSource;

    // 855 obf: bootstrap.bs.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 855 obf: bootstrap._ful
            method_1151: () => number;
        }
    ): void;
    // 855 obf: bootstrap.bs.prototype
    prototype: Pick<
        LightSource,
        'method_93' | 'method_2599' | 'method_2692' | 'method_2693' | 'method_356' | 'method_2694' | 'method_2695' | 'method_2550'
    >;
};
BrowserRuntime.method_15(Entity, LightSourceInitializer);

// 855 obf: bootstrap.bs
class LightSourceMethods {
    // 855 obf: bootstrap.bs._jd
    method_93(this: LightSource): void {
        (
            DynamicPointLightManager.remove as ((arg0: LightSource) => ReturnType<typeof DynamicPointLightManager.remove>) &
                typeof DynamicPointLightManager.remove
        )(this);
    }

    // 855 obf: bootstrap.bs._qpu
    method_2599(this: LightSource): number {
        return this.field_2969;
    }

    // 855 obf: bootstrap.bs._qpv
    method_2692(this: LightSource): unknown {
        return this.field_2970!.method_229();
    }

    // 855 obf: bootstrap.bs._qpx
    method_2693(this: LightSource): void {
        const var1 = this.method_976();
        const var2 = (this.method_1336() as { method_1335: () => unknown }).method_1335();
        const var3 = this.field_2970!.method_596();
        const var4 = (var1 as typeof var1 & { method_923: () => number[] }).method_923();
        const var5 = (var1 as typeof var1 & { method_924: () => number[] }).method_924();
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

    // 855 obf: bootstrap.bs._jz
    method_356(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_1812) {
            return;
        }
        (this as LightSource & { method_2534: (arg0: number) => void }).method_2534(arg0);
        const var1 = (this.field_2970!.method_2546 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1634,
            arg0,
            arg1
        );
        let var2 = (this as LightSource & { method_597: () => number }).method_597();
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
        (this as LightSource & { method_2137: (arg0: number) => void }).method_2137(var2);
        this.field_1812 = arg0;
    }

    // 855 obf: bootstrap.bs._qpy
    method_2694(this: LightSource, arg0: number[]): number {
        (vec3.method_325 as ((arg0: number[], arg1: number[], arg2: typeof field_5920) => number[]) & typeof vec3.method_325)(
            arg0,
            (this.method_1336() as { method_1335: () => number[] }).method_1335(),
            field_5920
        );
        const var1 = (vec3.method_330 as ((arg0: typeof field_5920, arg1: typeof field_5920) => number) & typeof vec3.method_330)(
            field_5920,
            field_5920
        );
        const var2 = this.field_2970!.method_596() * this.field_2970!.method_596();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 855 obf: bootstrap.bs._qqa
    method_2695(this: LightSource, arg0: number[]): number {
        (vec3.method_325 as ((arg0: number[], arg1: number[], arg2: typeof field_5920) => number[]) & typeof vec3.method_325)(
            arg0,
            (this.method_1336() as { method_1335: () => number[] }).method_1335(),
            field_5920
        );
        return (vec3.method_330 as ((arg0: typeof field_5920, arg1: typeof field_5920) => number) & typeof vec3.method_330)(
            field_5920,
            field_5920
        );
    }

    // 855 obf: bootstrap.bs._lin
    method_2550(this: LightSource, arg0: unknown): unknown {
        return this.field_2970!.method_2550(arg0);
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

// 855 obf: bootstrap.bs
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 855 obf: bootstrap._ful
        method_1151: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
