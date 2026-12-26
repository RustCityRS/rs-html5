import { ColourUtils } from '../../../math/colour/ColourUtils';

// 854 obf: bootstrap.bak
export interface PointLight {
    // 854 obf: bootstrap.bak.getWorldPosition
    getWorldPosition(): never;

    // 854 obf: bootstrap.bak._gig
    method_593(): unknown;

    // 854 obf: bootstrap.bak._etz
    method_594(): number;

    // 854 obf: bootstrap.bak._lhd
    method_1508(): unknown;

    // 854 obf: bootstrap.bak._hmb
    method_1509(arg0: number): void;

    // 854 obf: bootstrap.bak._xjz
    method_1510(arg0: number, arg1: number, arg2: number): void;

    // 854 obf: bootstrap.bak._xkb
    method_1511(arg0: number): undefined;
    // 854 obf: bootstrap.bak._gic
    radius: unknown;
    // 854 obf: bootstrap.bak._him
    field_1551: number;
    // 854 obf: bootstrap.bak._xjq
    field_1552: number;
    // 854 obf: bootstrap.bak._xjs
    field_1553: number;
    // 854 obf: bootstrap.bak._xju
    field_1554: number;
    // 854 obf: bootstrap.bak._lgr
    field_1555: unknown;
    // 854 obf: bootstrap.bak._xjw
    field_1556: number;
    // 854 obf: bootstrap.bak._xjx
    field_1557: number;
    // 854 obf: bootstrap.bak._xjy
    field_1558: number;
}

// 854 obf: bootstrap.bak

// 854 obf: bootstrap.bak.<init>
// 854 obf: bootstrap.bak
export const PointLight = function PointLightInitializer(this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void {
    this.radius = arg0;
    this.field_1551 = arg1;
    this.field_1552 = arg1;
    this.field_1553 = arg1;
    this.field_1554 = arg1;
    this.field_1555 = arg2;
    this.field_1556 = 0;
    this.field_1557 = 0;
    this.field_1558 = 0;
} as {
    // 854 obf: bootstrap.bak.<init>
    new (arg0: unknown, arg1: number, arg2: unknown): PointLight;

    // 854 obf: bootstrap.bak.<init>
    (this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void;
    // 854 obf: bootstrap.bak.prototype
    prototype: Pick<
        PointLight,
        'getWorldPosition' | 'method_593' | 'method_594' | 'method_1508' | 'method_1509' | 'method_1510' | 'method_1511'
    >;
};
// 854 obf: bootstrap.bak
class PointLightMethods {
    // 854 obf: bootstrap.bak.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1927 ');
    }

    // 854 obf: bootstrap.bak._gig
    method_593(this: PointLight): unknown {
        return this.radius;
    }

    // 854 obf: bootstrap.bak._etz
    method_594(this: PointLight): number {
        return this.field_1552;
    }

    // 854 obf: bootstrap.bak._lhd
    method_1508(this: PointLight): unknown {
        return this.field_1555;
    }

    // 854 obf: bootstrap.bak._hmb
    method_1509(this: PointLight, arg0: number): void {
        this.field_1551 = arg0;
    }

    // 854 obf: bootstrap.bak._xjz
    method_1510(this: PointLight, arg0: number, arg1: number, arg2: number): void {
        this.field_1553 = arg0 !== -1 ? arg0 : this.field_1551;
        this.field_1554 = this.field_1552;
        this.field_1557 = arg1;
        this.field_1556 = arg2;
        this.field_1558 = arg1;
    }

    // 854 obf: bootstrap.bak._xkb
    method_1511(this: PointLight, arg0: number): undefined {
        if (this.field_1552 === this.field_1553 || this.field_1557 === arg0) {
            return;
        }
        if (arg0 >= this.field_1556) {
            this.field_1552 = this.field_1553;
        } else {
            const var1 = this.field_1556 - this.field_1558;
            const var2 = arg0 - this.field_1558;
            this.field_1552 = ColourUtils.method_411(this.field_1554, this.field_1553, var2 / var1);
        }
        this.field_1557 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PointLight.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
