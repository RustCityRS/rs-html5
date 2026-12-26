import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 822 obf: bootstrap.bmj
export class StaticPointLight {
    // 822 obf: bootstrap.bmj.level
    level!: number;
    // 822 obf: bootstrap.bmj.position
    position: Float32Array;
    // 822 obf: bootstrap.bmj._lcp
    field_3710!: boolean;
    // 822 obf: bootstrap.bmj._lco
    field_3711!: boolean;
    // 822 obf: bootstrap.bmj._lcr
    field_3712!: Uint32Array;
    // 822 obf: bootstrap.bmj._lct
    field_3713!: number;
    // 822 obf: bootstrap.bmj._lcx
    field_3714!: number;
    // 822 obf: bootstrap.bmj._hie
    field_3200!: number;
    // 822 obf: bootstrap.bmj._gja
    radius!: number;
    // 822 obf: bootstrap.bmj._lby
    private field_3715: number;
    // 822 obf: bootstrap.bmj._lbz
    field_3704: number;
    // 822 obf: bootstrap.bmj.frequency
    frequency: number;
    // 822 obf: bootstrap.bmj._lcb
    private field_3716: number;
    // 822 obf: bootstrap.bmj._dqk
    field_1838: number;
    // 822 obf: bootstrap.bmj.offset
    offset: number;

    // 822 obf: bootstrap.bmj.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ehr
        packet?: Packet;
        // 822 obf: bootstrap._pls
        field_3708?: StaticPointLight;
        // 822 obf: bootstrap._lcu
        field_3709?: Float32Array;
        // 822 obf: bootstrap._gbm
        zoneAngle?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_3715 = -1;
        this.field_3704 = -1;
        this.frequency = 0;
        this.field_3716 = 0;
        this.field_1838 = 0;
        this.offset = 0;
        this.method_1(arg0);
    }

    // 822 obf: bootstrap.bmj._fwe
    method_1630(): number {
        return this.level;
    }

    // 822 obf: bootstrap.bmj._bdn
    method_347(): Float32Array {
        return this.position;
    }

    // 822 obf: bootstrap.bmj._lcc
    method_3580(): boolean {
        return this.field_3710;
    }

    // 822 obf: bootstrap.bmj._lcd
    method_3581(): boolean {
        return this.field_3711;
    }

    // 822 obf: bootstrap.bmj._lce
    method_3582(): Uint32Array {
        return this.field_3712;
    }

    // 822 obf: bootstrap.bmj._lcg
    method_3583(): number {
        return this.field_3713;
    }

    // 822 obf: bootstrap.bmj._lch
    method_3584(): number {
        return this.field_3714;
    }

    // 822 obf: bootstrap.bmj._ewj
    method_519(): number {
        return this.field_3200;
    }

    // 822 obf: bootstrap.bmj._gjg
    method_518(): number {
        return this.radius;
    }

    // 822 obf: bootstrap.bmj._lcj
    method_3585(): number {
        return this.field_3715;
    }

    // 822 obf: bootstrap.bmj._lck
    method_3586(): number {
        return this.field_3716;
    }

    // 822 obf: bootstrap.bmj._lcm
    method_3371(): number {
        return this.field_3704;
    }

    // 822 obf: bootstrap.bmj._bg
    method_1(arg0: {
        // 822 obf: bootstrap._ehr
        packet?: Packet;
        // 822 obf: bootstrap._pls
        field_3708?: StaticPointLight;
        // 822 obf: bootstrap._lcu
        field_3709?: Float32Array;
        // 822 obf: bootstrap._gbm
        zoneAngle?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_3711 = (this.level & 8) != 0;
            this.field_3710 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_116();
            this.position[2] = arg0.packet.method_116();
            this.position[1] = arg0.packet.method_116();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_3712 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_3712.length; var3++) {
                const var4 = arg0.packet.method_116();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_3712[var3] = (var5 << 8) | var6;
            }
            this.radius = var1 * MapConstants.field_1133 + MapConstants.field_1133 / 2;
            this.radius *= 2;
            this.field_3200 = ColourUtils.method_42(arg0.packet.method_116());
            const var7 = arg0.packet.g1();
            this.field_3713 = var7 & 31;
            this.field_3716 = (var7 & 224) << 3;
            this.field_3704 = arg0.packet.method_572();
            if (this.field_3713 !== PointLightAnimation.field_3699) {
                this.method_3587();
            } else {
                this.field_3715 = arg0.packet.method_116();
            }
        } else if (arg0.field_3708 !== undefined && arg0.field_3709 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_3708;
            this.level = var8.method_1630();
            this.field_3711 = var8.method_3581();
            this.field_3710 = var8.method_3580();
            this.position = arg0.field_3709;
            this.field_3712 = var8.method_3582();
            this.radius = var8.method_518();
            this.field_3200 = var8.method_519();
            this.field_3713 = var8.method_3583();
            this.field_3716 = var8.method_3586();
            this.field_3704 = var8.method_3371();
            this.field_3715 = var8.method_3585();
            if (this.field_3715 === -1) {
                this.method_3587();
            }
        } else {
            throw new Error('1161 ');
        }
    }

    // 822 obf: bootstrap.bmj._lcw
    method_3587(): void {
        const selector = this.field_3713;
        if (selector === PointLightAnimation.field_3684) {
            this.field_3714 = PointLightAnimation.field_3678;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3685) {
            this.field_3714 = PointLightAnimation.field_3678;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3686) {
            this.field_3714 = PointLightAnimation.field_3681;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3687) {
            this.field_3714 = PointLightAnimation.field_3681;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3694) {
            this.field_3714 = PointLightAnimation.field_3679;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3695) {
            this.field_3714 = PointLightAnimation.field_3679;
            this.offset = 0;
            this.field_1838 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3692) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1536;
            this.field_1838 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3693) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1536;
            this.field_1838 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3688) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1280;
            this.field_1838 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3689) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1280;
            this.field_1838 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3690) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1024;
            this.field_1838 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3691) {
            this.field_3714 = PointLightAnimation.field_3680;
            this.offset = 1024;
            this.field_1838 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3696) {
            this.field_3714 = PointLightAnimation.field_3678;
            this.offset = 1280;
            this.field_1838 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3697) {
            this.field_3714 = PointLightAnimation.field_3678;
            this.offset = 1536;
            this.field_1838 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3698) {
            this.field_3714 = PointLightAnimation.field_3678;
            this.offset = 1792;
            this.field_1838 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_3714 = PointLightAnimation.field_3677;
            this.field_1838 = 2048;
            this.frequency = 2048;
        }
    }

    // 822 obf: bootstrap.bmj._ldg
    method_3588(arg0: number): void {
        this.position[1] += arg0;
    }

    // 822 obf: bootstrap.bmj._ldi
    method_3589(
        arg0: {
            method_1505: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_3715 !== -1) {
            const var2 = arg0.method_1505(Js5ConfigGroup_.field_635.field_614, this.field_3715);
            if (var2 !== null) {
                this.field_3714 = var2.method_3590();
                this.offset = var2.getOffset();
                this.field_1838 = var2.method_3591();
                this.frequency = var2.method_3592();
                this.field_3715 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_3716 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_3714;
            if (selector2 === PointLightAnimation.field_3678) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_3680) {
                var3 = PointLightAnimation.field_3700[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_3681) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_3679) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_3682) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_1838) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 822 obf: bootstrap.bmj._ldk
    method_3593(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_3711;
        }
        if (arg0 < this.level) {
            return this.field_3710;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
