import { ColourUtils } from '../../../math/colour/ColourUtils';

// 858 obf: bootstrap.ccg
export interface PointLight {
    // 858 obf: bootstrap.ccg.getWorldPosition
    getWorldPosition(): never;

    // 858 obf: bootstrap.ccg._ggx
    getRadius(): unknown;

    // 858 obf: bootstrap.ccg._eti
    getRGB(): number;

    // 858 obf: bootstrap.ccg._lhc
    method_1353(): unknown;

    // 858 obf: bootstrap.ccg._hlq
    method_1354(arg0: number): void;

    // 858 obf: bootstrap.ccg._xjc
    method_1355(arg0: number, arg1: number, arg2: number): void;

    // 858 obf: bootstrap.ccg._xje
    method_1356(arg0: number): undefined;
    // 858 obf: bootstrap.ccg._ggt
    radius: unknown;
    // 858 obf: bootstrap.ccg._hhx
    field_1344: number;
    // 858 obf: bootstrap.ccg._xiw
    field_1345: number;
    // 858 obf: bootstrap.ccg._xix
    field_1346: number;
    // 858 obf: bootstrap.ccg._xiy
    field_1347: number;
    // 858 obf: bootstrap.ccg._lgp
    field_1348: unknown;
    // 858 obf: bootstrap.ccg._xiz
    field_1349: number;
    // 858 obf: bootstrap.ccg._xja
    field_1350: number;
    // 858 obf: bootstrap.ccg._xjb
    field_1351: number;
}

// 858 obf: bootstrap.ccg

// 858 obf: bootstrap.ccg.<init>
// 858 obf: bootstrap.ccg
export const PointLight = function PointLightInitializer(this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void {
    this.radius = arg0;
    this.field_1344 = arg1;
    this.field_1345 = arg1;
    this.field_1346 = arg1;
    this.field_1347 = arg1;
    this.field_1348 = arg2;
    this.field_1349 = 0;
    this.field_1350 = 0;
    this.field_1351 = 0;
} as {
    // 858 obf: bootstrap.ccg.<init>
    new (arg0: unknown, arg1: number, arg2: unknown): PointLight;

    // 858 obf: bootstrap.ccg.<init>
    (this: PointLight, arg0: unknown, arg1: number, arg2: unknown): void;
    // 858 obf: bootstrap.ccg.prototype
    prototype: Pick<
        PointLight,
        'getWorldPosition' | 'getRadius' | 'getRGB' | 'method_1353' | 'method_1354' | 'method_1355' | 'method_1356'
    >;
};
// 858 obf: bootstrap.ccg
class PointLightMethods {
    // 858 obf: bootstrap.ccg.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1793 ');
    }

    // 858 obf: bootstrap.ccg._ggx
    getRadius(this: PointLight): unknown {
        return this.radius;
    }

    // 858 obf: bootstrap.ccg._eti
    getRGB(this: PointLight): number {
        return this.field_1345;
    }

    // 858 obf: bootstrap.ccg._lhc
    method_1353(this: PointLight): unknown {
        return this.field_1348;
    }

    // 858 obf: bootstrap.ccg._hlq
    method_1354(this: PointLight, arg0: number): void {
        this.field_1344 = arg0;
    }

    // 858 obf: bootstrap.ccg._xjc
    method_1355(this: PointLight, arg0: number, arg1: number, arg2: number): void {
        this.field_1346 = arg0 !== -1 ? arg0 : this.field_1344;
        this.field_1347 = this.field_1345;
        this.field_1350 = arg1;
        this.field_1349 = arg2;
        this.field_1351 = arg1;
    }

    // 858 obf: bootstrap.ccg._xje
    method_1356(this: PointLight, arg0: number): undefined {
        if (this.field_1345 === this.field_1346 || this.field_1350 === arg0) {
            return;
        }
        if (arg0 >= this.field_1349) {
            this.field_1345 = this.field_1346;
        } else {
            const var1 = this.field_1349 - this.field_1351;
            const var2 = arg0 - this.field_1351;
            this.field_1345 = ColourUtils.method_245(this.field_1347, this.field_1346, var2 / var1);
        }
        this.field_1350 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PointLight.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
