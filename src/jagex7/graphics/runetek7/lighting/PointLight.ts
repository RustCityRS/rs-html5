import { ColourUtils } from '../../../math/colour/ColourUtils';

// 822 obf: bootstrap.vh
export interface PointLight {
    // 822 obf: bootstrap.vh.getWorldPosition
    getWorldPosition(): never;

    // 822 obf: bootstrap.vh._gjg
    method_518(): unknown;

    // 822 obf: bootstrap.vh._ewj
    method_519(): number;

    // 822 obf: bootstrap.vh._lcm
    method_3371(): unknown;

    // 822 obf: bootstrap.vh._hlu
    method_2816(arg0: number): void;

    // 822 obf: bootstrap.vh._wuz
    method_3385(arg0: number, arg1: number, arg2: number): void;

    // 822 obf: bootstrap.vh._wvb
    method_3579(arg0: number): undefined;
    // 822 obf: bootstrap.vh._gja
    radius: unknown;
    // 822 obf: bootstrap.vh._hie
    field_3200: number;
    // 822 obf: bootstrap.vh._wuq
    field_3701: number;
    // 822 obf: bootstrap.vh._wur
    field_3702: number;
    // 822 obf: bootstrap.vh._wut
    field_3703: number;
    // 822 obf: bootstrap.vh._lbz
    field_3704: unknown;
    // 822 obf: bootstrap.vh._wuv
    field_3705: number;
    // 822 obf: bootstrap.vh._wuw
    field_3706: number;
    // 822 obf: bootstrap.vh._wuy
    field_3707: number;
}

// 822 obf: bootstrap.vh

// 822 obf: bootstrap.vh.<init>
// 822 obf: bootstrap.vh
export const PointLight = function PointLightInitializer(this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void {
    this.radius = arg0;
    this.field_3200 = arg1;
    this.field_3701 = arg1;
    this.field_3702 = arg1;
    this.field_3703 = arg1;
    this.field_3704 = arg2;
    this.field_3705 = 0;
    this.field_3706 = 0;
    this.field_3707 = 0;
} as {
    // 822 obf: bootstrap.vh.<init>
    new (arg0: unknown, arg1: number, arg2: unknown): PointLight;

    // 822 obf: bootstrap.vh.<init>
    (this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void;
    // 822 obf: bootstrap.vh.prototype
    prototype: Pick<
        PointLight,
        'getWorldPosition' | 'method_518' | 'method_519' | 'method_3371' | 'method_2816' | 'method_3385' | 'method_3579'
    >;
};
// 822 obf: bootstrap.vh
class PointLightMethods {
    // 822 obf: bootstrap.vh.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1648 ');
    }

    // 822 obf: bootstrap.vh._gjg
    method_518(this: PointLight): unknown {
        return this.radius;
    }

    // 822 obf: bootstrap.vh._ewj
    method_519(this: PointLight): number {
        return this.field_3701;
    }

    // 822 obf: bootstrap.vh._lcm
    method_3371(this: PointLight): unknown {
        return this.field_3704;
    }

    // 822 obf: bootstrap.vh._hlu
    method_2816(this: PointLight, arg0: number): void {
        this.field_3200 = arg0;
    }

    // 822 obf: bootstrap.vh._wuz
    method_3385(this: PointLight, arg0: number, arg1: number, arg2: number): void {
        this.field_3702 = arg0 !== -1 ? arg0 : this.field_3200;
        this.field_3703 = this.field_3701;
        this.field_3706 = arg1;
        this.field_3705 = arg2;
        this.field_3707 = arg1;
    }

    // 822 obf: bootstrap.vh._wvb
    method_3579(this: PointLight, arg0: number): undefined {
        if (this.field_3701 === this.field_3702 || this.field_3706 === arg0) {
            return;
        }
        if (arg0 >= this.field_3705) {
            this.field_3701 = this.field_3702;
        } else {
            const var1 = this.field_3705 - this.field_3707;
            const var2 = arg0 - this.field_3707;
            this.field_3701 = ColourUtils.method_47(this.field_3703, this.field_3702, var2 / var1);
        }
        this.field_3706 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PointLight.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
