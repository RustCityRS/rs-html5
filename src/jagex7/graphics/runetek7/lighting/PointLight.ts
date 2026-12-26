import { ColourUtils } from '../../../math/colour/ColourUtils';

// 831 obf: bootstrap.pg
export interface PointLight {
    // 831 obf: bootstrap.pg.getWorldPosition
    getWorldPosition(): never;

    // 831 obf: bootstrap.pg._gkh
    method_501(): unknown;

    // 831 obf: bootstrap.pg._exa
    method_502(): number;

    // 831 obf: bootstrap.pg._lis
    method_2124(): unknown;

    // 831 obf: bootstrap.pg._hny
    method_2262(arg0: number): void;

    // 831 obf: bootstrap.pg._xfv
    method_2126(arg0: number, arg1: number, arg2: number): void;

    // 831 obf: bootstrap.pg._xfx
    method_3356(arg0: number): undefined;
    // 831 obf: bootstrap.pg._gkb
    radius: unknown;
    // 831 obf: bootstrap.pg._hki
    field_2784: number;
    // 831 obf: bootstrap.pg._xfm
    field_3718: number;
    // 831 obf: bootstrap.pg._xfo
    field_3719: number;
    // 831 obf: bootstrap.pg._xfp
    field_3720: number;
    // 831 obf: bootstrap.pg._lic
    field_3721: unknown;
    // 831 obf: bootstrap.pg._xfr
    field_3722: number;
    // 831 obf: bootstrap.pg._xfs
    field_3723: number;
    // 831 obf: bootstrap.pg._xfu
    field_3724: number;
}

// 831 obf: bootstrap.pg

// 831 obf: bootstrap.pg.<init>
// 831 obf: bootstrap.pg
export const PointLight = function PointLightInitializer(this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void {
    this.radius = arg0;
    this.field_2784 = arg1;
    this.field_3718 = arg1;
    this.field_3719 = arg1;
    this.field_3720 = arg1;
    this.field_3721 = arg2;
    this.field_3722 = 0;
    this.field_3723 = 0;
    this.field_3724 = 0;
} as {
    // 831 obf: bootstrap.pg.<init>
    new (arg0: unknown, arg1: number, arg2: unknown): PointLight;

    // 831 obf: bootstrap.pg.<init>
    (this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void;
    // 831 obf: bootstrap.pg.prototype
    prototype: Pick<
        PointLight,
        'getWorldPosition' | 'method_501' | 'method_502' | 'method_2124' | 'method_2262' | 'method_2126' | 'method_3356'
    >;
};
// 831 obf: bootstrap.pg
class PointLightMethods {
    // 831 obf: bootstrap.pg.getWorldPosition
    getWorldPosition(): never {
        throw new Error('910 ');
    }

    // 831 obf: bootstrap.pg._gkh
    method_501(this: PointLight): unknown {
        return this.radius;
    }

    // 831 obf: bootstrap.pg._exa
    method_502(this: PointLight): number {
        return this.field_3718;
    }

    // 831 obf: bootstrap.pg._lis
    method_2124(this: PointLight): unknown {
        return this.field_3721;
    }

    // 831 obf: bootstrap.pg._hny
    method_2262(this: PointLight, arg0: number): void {
        this.field_2784 = arg0;
    }

    // 831 obf: bootstrap.pg._xfv
    method_2126(this: PointLight, arg0: number, arg1: number, arg2: number): void {
        this.field_3719 = arg0 !== -1 ? arg0 : this.field_2784;
        this.field_3720 = this.field_3718;
        this.field_3723 = arg1;
        this.field_3722 = arg2;
        this.field_3724 = arg1;
    }

    // 831 obf: bootstrap.pg._xfx
    method_3356(this: PointLight, arg0: number): undefined {
        if (this.field_3718 === this.field_3719 || this.field_3723 === arg0) {
            return;
        }
        if (arg0 >= this.field_3722) {
            this.field_3718 = this.field_3719;
        } else {
            const var1 = this.field_3722 - this.field_3724;
            const var2 = arg0 - this.field_3724;
            this.field_3718 = ColourUtils.method_94(this.field_3720, this.field_3719, var2 / var1);
        }
        this.field_3723 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PointLight.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
