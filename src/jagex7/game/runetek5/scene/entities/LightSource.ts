import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import type { World } from '../World';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { class_119 } from '../../../../unidentified/class_119';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 780 obf: bootstrap.bhw
export interface LightSource extends Entity {
    // 780 obf: bootstrap.bhw._iq
    method_607(): void;

    // 780 obf: bootstrap.bhw._ppo
    method_3484(): number;

    // 780 obf: bootstrap.bhw._ppq
    method_3675(): unknown;

    // 780 obf: bootstrap.bhw._ppr
    method_3676(): void;

    // 780 obf: bootstrap.bhw._kvc
    method_3054(arg0: number, arg1: unknown): undefined;

    // 780 obf: bootstrap.bhw._ppt
    method_3677(arg0: number[]): number;

    // 780 obf: bootstrap.bhw._ppu
    method_3678(arg0: number[]): number;

    // 780 obf: bootstrap.bhw._kvd
    method_3130(arg0: unknown): unknown;
    // 780 obf: bootstrap.bhw._ib
    field_1427: unknown;
    // 780 obf: bootstrap.bhw._ppk
    field_3908: number;
    // 780 obf: bootstrap.bhw._ppl
    field_3909: {
        method_646: () => number;
        method_647: () => number;
        method_842: () => unknown;
        method_3054: (arg0: undefined, arg1: number, arg2: unknown) => number;
        method_3130: (arg0: unknown) => unknown;
    } | null;
    // 780 obf: bootstrap.bhw._ppm
    field_3910: number;
}

// 780 obf: bootstrap.bhw

// 780 obf: bootstrap.bhw.b
const field_6349 = new Float32Array(3);

// 780 obf: bootstrap.bhw.<init>
const LightSourceInitializer = function LightSourceInitializer(
    this: LightSource,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: World,
    arg3?: unknown,
    arg4?: {
        // 780 obf: bootstrap._fqn
        method_1394: () => number;
    }
): void {
    this.field_1427 = undefined;
    this.field_3908 = -1;
    this.field_3909 = null;
    this.field_3910 = -1;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1447, arg4.method_1394());
        this.field_1427 = arg3;
        (this.field_3909 as
            | {
                  method_646: () => number;
                  method_647: () => unknown;
                  method_842: () => unknown;
                  method_3054: (arg0: undefined, arg1: number, arg2: unknown) => number;
                  method_3130: (arg0: unknown) => unknown;
              }
            | {
                  // 780 obf: bootstrap._fqn
                  method_1394: () => number;
              }
            | null) = arg4;
        this.field_3908 = arg2.method_3679();
        const var1 = (this.method_1100() as { method_1435: () => number[] }).method_1435();
        const var2 = this.field_3909!.method_646();
        this.method_1406(
            AABB(
                new Float32Array([var1[0] - var2, var1[1] - var2, var1[2] - var2]),
                new Float32Array([var1[0] + var2, var1[1] + var2, var1[2] + var2])
            )
        );
        (class_119.call as ((arg0: LightSource, arg1: number, arg2: unknown) => void) & typeof class_119.call)(
            this,
            this.field_3909!.method_646(),
            this.field_3909!.method_647()
        );
    } else {
        throw new Error('1323 ');
    }
} as {
    // 780 obf: bootstrap.bhw.<init>
    new (
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._fqn
            method_1394: () => number;
        }
    ): LightSource;

    // 780 obf: bootstrap.bhw.<init>
    (
        this: LightSource,
        arg0?: unknown,
        arg1?: unknown,
        arg2?: World,
        arg3?: unknown,
        arg4?: {
            // 780 obf: bootstrap._fqn
            method_1394: () => number;
        }
    ): void;
    // 780 obf: bootstrap.bhw.prototype
    prototype: Pick<
        LightSource,
        'method_607' | 'method_3484' | 'method_3675' | 'method_3676' | 'method_3054' | 'method_3677' | 'method_3678' | 'method_3130'
    >;
};
BrowserRuntime.method_15(Entity, LightSourceInitializer);

// 780 obf: bootstrap.bhw
class LightSourceMethods {
    // 780 obf: bootstrap.bhw._iq
    method_607(): void {}

    // 780 obf: bootstrap.bhw._ppo
    method_3484(this: LightSource): number {
        return this.field_3908;
    }

    // 780 obf: bootstrap.bhw._ppq
    method_3675(this: LightSource): unknown {
        return this.field_3909!.method_842();
    }

    // 780 obf: bootstrap.bhw._ppr
    method_3676(this: LightSource): void {
        const var1 = this.method_1058();
        const var2 = (this.method_1100() as { method_1435: () => unknown }).method_1435();
        const var3 = this.field_3909!.method_646();
        const var4 = (var1 as typeof var1 & { method_1019: () => number[] }).method_1019();
        const var5 = (var1 as typeof var1 & { method_1020: () => number[] }).method_1020();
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

    // 780 obf: bootstrap.bhw._kvc
    method_3054(this: LightSource, arg0: number, arg1: unknown): undefined {
        if (arg0 <= this.field_3910) {
            return;
        }
        const var1 = (this.field_3909!.method_3054 as (arg0: unknown, arg1_2: number, arg2: typeof arg1) => number)(
            this.field_1427,
            arg0,
            arg1
        );
        let var2 = this.field_3909!.method_647();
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
        (this as LightSource & { method_1717: (arg0: number) => void }).method_1717(var2);
        this.field_3910 = arg0;
    }

    // 780 obf: bootstrap.bhw._ppt
    method_3677(this: LightSource, arg0: number[]): number {
        (vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof field_6349) => number[]) & typeof vec3.method_23)(
            arg0,
            (this.method_1100() as { method_1435: () => number[] }).method_1435(),
            field_6349
        );
        const var1 = (vec3.method_28 as ((arg0: typeof field_6349, arg1: typeof field_6349) => number) & typeof vec3.method_28)(
            field_6349,
            field_6349
        );
        const var2 = this.field_3909!.method_646() * this.field_3909!.method_646();
        if (var1 < var2) {
            return var1;
        } else {
            return -1;
        }
    }

    // 780 obf: bootstrap.bhw._ppu
    method_3678(this: LightSource, arg0: number[]): number {
        (vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof field_6349) => number[]) & typeof vec3.method_23)(
            arg0,
            (this.method_1100() as { method_1435: () => number[] }).method_1435(),
            field_6349
        );
        return (vec3.method_28 as ((arg0: typeof field_6349, arg1: typeof field_6349) => number) & typeof vec3.method_28)(
            field_6349,
            field_6349
        );
    }

    // 780 obf: bootstrap.bhw._kvd
    method_3130(this: LightSource, arg0: unknown): unknown {
        return this.field_3909!.method_3130(arg0);
    }
    static {
        const target = LightSourceInitializer.prototype as Record<string, unknown>;
        const mixin = class_119.prototype as Record<string, unknown>;
        for (const key in mixin) {
            if (target[key] === undefined) target[key] = mixin[key];
        }
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(target, key, { ...descriptor, enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bhw
export const LightSource = (
    arg0: unknown,
    arg1: unknown,
    arg2: World,
    arg3: unknown,
    arg4: {
        // 780 obf: bootstrap._fqn
        method_1394: () => number;
    }
) => {
    return new LightSourceInitializer(arg0, arg1, arg2, arg3, arg4);
};
