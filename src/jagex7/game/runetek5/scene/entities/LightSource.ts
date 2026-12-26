import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { class_75 } from '../../../../unidentified/class_75';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 783 obf: bootstrap.bmi
export interface LightSource extends Entity {
    // 783 obf: bootstrap.bmi._it
    method_68(): void;

    // 783 obf: bootstrap.bmi._ppo
    method_2163(): number;

    // 783 obf: bootstrap.bmi._ppq
    method_3082(): unknown;

    // 783 obf: bootstrap.bmi._ppr
    method_3083(): void;

    // 783 obf: bootstrap.bmi._kuo
    method_2011(arg0: number, arg1: unknown): undefined;

    // 783 obf: bootstrap.bmi._pps
    method_3084(arg0: number[]): number;

    // 783 obf: bootstrap.bmi._ppu
    method_3085(arg0: number[]): number;

    // 783 obf: bootstrap.bmi._kup
    method_3086(arg0: unknown): unknown;
    // 783 obf: bootstrap.bmi._ie
    field_2052: unknown;
    // 783 obf: bootstrap.bmi._ppj
    field_3386: number;
    // 783 obf: bootstrap.bmi._ppl
    field_3387: {
        method_1033: () => number;
        method_229: () => number;
        method_745: () => unknown;
        method_2011: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_3086: (arg0: unknown) => unknown;
    } | null;
    // 783 obf: bootstrap.bmi._ppm
    field_3388: number;
}

// 783 obf: bootstrap.bmi

// 783 obf: bootstrap.bmi.b
const field_5914 = new Float32Array(3);

// 783 obf: bootstrap.bmi.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 783 obf: bootstrap._fqj
        method_1628: () => number;
    }
): void {
    this.field_2052 = undefined;
    this.field_3386 = -1;
    this.field_3387 = null;
    this.field_3388 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2300, arg4.method_1628());
        this.field_2052 = arg3;
        (this.field_3387 as
            | {
                  method_1033: () => number;
                  method_229: () => unknown;
                  method_745: () => unknown;
                  method_2011: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_3086: (arg0: unknown) => unknown;
              }
            | {
                  // 783 obf: bootstrap._fqj
                  method_1628: () => number;
              }
            | null) = arg4;
        this.field_3386 = arg2.method_3087();
        const var1 = (this.method_1337() as { method_1432: () => number[] }).method_1432();
        const var2 = this.field_3387!.method_1033();
        this.method_1437(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (class_75.call as ((arg0: LightSource, arg1: number, arg2: unknown) => void) & typeof class_75.call)(
            this,
            this.field_3387!.method_1033(),
            this.field_3387!.method_229()
        );
    } else {
        throw new Error('1607 ');
    }
} as {
    // 783 obf: bootstrap.bmi.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._fqj
            method_1628: () => number;
        }
    ): LightSource;

    // 783 obf: bootstrap.bmi.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 783 obf: bootstrap._fqj
            method_1628: () => number;
        }
    ): void;
    // 783 obf: bootstrap.bmi.prototype
    prototype: Pick<
        LightSource,
        'method_68' | 'method_2163' | 'method_3082' | 'method_3083' | 'method_2011' | 'method_3084' | 'method_3085' | 'method_3086'
    >;
};
BrowserRuntime.method_15(Entity, LightSourceInitializer);

// 783 obf: bootstrap.bmi
class LightSourceMethods {
    // 783 obf: bootstrap.bmi._it
    method_68(): void {}

    // 783 obf: bootstrap.bmi._ppo
    method_2163(this: LightSource): number {
        return this.field_3386;
    }

    // 783 obf: bootstrap.bmi._ppq
    method_3082(this: LightSource): unknown {
        return this.field_3387!.method_745();
    }

    // 783 obf: bootstrap.bmi._ppr
    method_3083(this: LightSource): void {
        const var1 = this.method_1287();
        const var2 = (this.method_1337() as { method_1432: () => unknown }).method_1432();
        const var3 = this.field_3387!.method_1033();
        const var4 = (var1 as typeof var1 & { method_1242: () => number[] }).method_1242();
        const var5 = (var1 as typeof var1 & { method_1243: () => number[] }).method_1243();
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

    // 783 obf: bootstrap.bmi._kuo
    method_2011(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_3388) {
            return;
        }
        const var1 = (this.field_3387!.method_2011 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_2052,
            arg0,
            arg1
        );
        let var2 = this.field_3387!.method_229();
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
        (this as LightSource & { method_230: (arg0: number) => void }).method_230(var2);
        this.field_3388 = arg0;
    }

    // 783 obf: bootstrap.bmi._pps
    method_3084(this: LightSource, arg0: number[]): number {
        (vec3.method_597 as ((arg0: number[], arg1: number[], arg2: typeof field_5914) => number[]) & typeof vec3.method_597)(
            arg0,
            (this.method_1337() as { method_1432: () => number[] }).method_1432(),
            field_5914
        );
        const var1 = (vec3.method_602 as ((arg0: typeof field_5914, arg1: typeof field_5914) => number) & typeof vec3.method_602)(
            field_5914,
            field_5914
        );
        const var2 = this.field_3387!.method_1033() * this.field_3387!.method_1033();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 783 obf: bootstrap.bmi._ppu
    method_3085(this: LightSource, arg0: number[]): number {
        (vec3.method_597 as ((arg0: number[], arg1: number[], arg2: typeof field_5914) => number[]) & typeof vec3.method_597)(
            arg0,
            (this.method_1337() as { method_1432: () => number[] }).method_1432(),
            field_5914
        );
        return (vec3.method_602 as ((arg0: typeof field_5914, arg1: typeof field_5914) => number) & typeof vec3.method_602)(
            field_5914,
            field_5914
        );
    }

    // 783 obf: bootstrap.bmi._kup
    method_3086(this: LightSource, arg0: unknown): unknown {
        return this.field_3387!.method_3086(arg0);
    }
    static {
        const target = LightSourceInitializer.prototype as Record<string, unknown>;
        const mixin = class_75.prototype as Record<string, unknown>;
        for (const key in mixin) {
            if (target[key] === undefined) target[key] = mixin[key];
        }
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(target, key, { ...descriptor, enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bmi
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 783 obf: bootstrap._fqj
        method_1628: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
