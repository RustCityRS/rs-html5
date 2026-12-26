import { ColourUtils } from '../../../math/colour/ColourUtils';

// 855 obf: bootstrap.ty
export interface PointLight {
    // 855 obf: bootstrap.ty.getWorldPosition
    getWorldPosition(): never;

    // 855 obf: bootstrap.ty._ghy
    method_596(): unknown;

    // 855 obf: bootstrap.ty._esu
    method_597(): number;

    // 855 obf: bootstrap.ty._lho
    method_2532(): unknown;

    // 855 obf: bootstrap.ty._hmn
    method_2137(arg0: number): void;

    // 855 obf: bootstrap.ty._xka
    method_2533(arg0: number, arg1: number, arg2: number): void;

    // 855 obf: bootstrap.ty._xkc
    method_2534(arg0: number): undefined;
    // 855 obf: bootstrap.ty._ghu
    radius: unknown;
    // 855 obf: bootstrap.ty._hiy
    field_2390: number;
    // 855 obf: bootstrap.ty._xjq
    field_2808: number;
    // 855 obf: bootstrap.ty._xjs
    field_2809: number;
    // 855 obf: bootstrap.ty._xju
    field_2810: number;
    // 855 obf: bootstrap.ty._lhb
    field_2811: unknown;
    // 855 obf: bootstrap.ty._xjw
    field_2812: number;
    // 855 obf: bootstrap.ty._xjy
    field_2813: number;
    // 855 obf: bootstrap.ty._xjz
    field_2814: number;
}

// 855 obf: bootstrap.ty

// 855 obf: bootstrap.ty.<init>
// 855 obf: bootstrap.ty
export const PointLight = function PointLightInitializer(this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void {
    this.radius = arg0;
    this.field_2390 = arg1;
    this.field_2808 = arg1;
    this.field_2809 = arg1;
    this.field_2810 = arg1;
    this.field_2811 = arg2;
    this.field_2812 = 0;
    this.field_2813 = 0;
    this.field_2814 = 0;
} as {
    // 855 obf: bootstrap.ty.<init>
    new (arg0: unknown, arg1: number, arg2: unknown): PointLight;

    // 855 obf: bootstrap.ty.<init>
    (this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void;
    // 855 obf: bootstrap.ty.prototype
    prototype: Pick<
        PointLight,
        'getWorldPosition' | 'method_596' | 'method_597' | 'method_2532' | 'method_2137' | 'method_2533' | 'method_2534'
    >;
};
// 855 obf: bootstrap.ty
class PointLightMethods {
    // 855 obf: bootstrap.ty.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1718 ');
    }

    // 855 obf: bootstrap.ty._ghy
    method_596(this: PointLight): unknown {
        return this.radius;
    }

    // 855 obf: bootstrap.ty._esu
    method_597(this: PointLight): number {
        return this.field_2808;
    }

    // 855 obf: bootstrap.ty._lho
    method_2532(this: PointLight): unknown {
        return this.field_2811;
    }

    // 855 obf: bootstrap.ty._hmn
    method_2137(this: PointLight, arg0: number): void {
        this.field_2390 = arg0;
    }

    // 855 obf: bootstrap.ty._xka
    method_2533(this: PointLight, arg0: number, arg1: number, arg2: number): void {
        this.field_2809 = arg0 !== -1 ? arg0 : this.field_2390;
        this.field_2810 = this.field_2808;
        this.field_2813 = arg1;
        this.field_2812 = arg2;
        this.field_2814 = arg1;
    }

    // 855 obf: bootstrap.ty._xkc
    method_2534(this: PointLight, arg0: number): undefined {
        if (this.field_2808 === this.field_2809 || this.field_2813 === arg0) {
            return;
        }
        if (arg0 >= this.field_2812) {
            this.field_2808 = this.field_2809;
        } else {
            const var1 = this.field_2812 - this.field_2814;
            const var2 = arg0 - this.field_2814;
            this.field_2808 = ColourUtils.method_25(this.field_2810, this.field_2809, var2 / var1);
        }
        this.field_2813 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PointLight.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
