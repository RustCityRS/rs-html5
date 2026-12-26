import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 831 obf: bootstrap.bzy
export class StaticPointLight {
    // 831 obf: bootstrap.bzy.level
    level!: number;
    // 831 obf: bootstrap.bzy.position
    position: Float32Array;
    // 831 obf: bootstrap.bzy._liu
    field_3728!: boolean;
    // 831 obf: bootstrap.bzy._lit
    field_3729!: boolean;
    // 831 obf: bootstrap.bzy._liv
    field_3730!: Uint32Array;
    // 831 obf: bootstrap.bzy._liy
    field_3731!: number;
    // 831 obf: bootstrap.bzy._ljd
    field_3732!: number;
    // 831 obf: bootstrap.bzy._hki
    field_2784!: number;
    // 831 obf: bootstrap.bzy._gkb
    radius!: number;
    // 831 obf: bootstrap.bzy._lia
    private field_3733: number;
    // 831 obf: bootstrap.bzy._lic
    field_3721: number;
    // 831 obf: bootstrap.bzy.frequency
    frequency: number;
    // 831 obf: bootstrap.bzy._lie
    private field_3734: number;
    // 831 obf: bootstrap.bzy._dqh
    field_3024: number;
    // 831 obf: bootstrap.bzy.offset
    offset: number;

    // 831 obf: bootstrap.bzy.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._eib
        packet?: Packet;
        // 831 obf: bootstrap._psz
        field_3725?: StaticPointLight;
        // 831 obf: bootstrap._liz
        field_3726?: Float32Array;
        // 831 obf: bootstrap._gci
        zoneAngle?: number;
        // 831 obf: bootstrap._lja
        field_3727?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_3733 = -1;
        this.field_3721 = -1;
        this.frequency = 0;
        this.field_3734 = 0;
        this.field_3024 = 0;
        this.offset = 0;
        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bzy._fxc
    method_1637(): number {
        return this.level;
    }

    // 831 obf: bootstrap.bzy._bdx
    method_942(): Float32Array {
        return this.position;
    }

    // 831 obf: bootstrap.bzy._lig
    method_3357(): boolean {
        return this.field_3728;
    }

    // 831 obf: bootstrap.bzy._lih
    method_3358(): boolean {
        return this.field_3729;
    }

    // 831 obf: bootstrap.bzy._lij
    method_3359(): Uint32Array {
        return this.field_3730;
    }

    // 831 obf: bootstrap.bzy._lik
    method_3360(): number {
        return this.field_3731;
    }

    // 831 obf: bootstrap.bzy._lim
    method_3361(): number {
        return this.field_3732;
    }

    // 831 obf: bootstrap.bzy._exa
    method_502(): number {
        return this.field_2784;
    }

    // 831 obf: bootstrap.bzy._gkh
    method_501(): number {
        return this.radius;
    }

    // 831 obf: bootstrap.bzy._lio
    method_3362(): number {
        return this.field_3733;
    }

    // 831 obf: bootstrap.bzy._lir
    method_3363(): number {
        return this.field_3734;
    }

    // 831 obf: bootstrap.bzy._lis
    method_2124(): number {
        return this.field_3721;
    }

    // 831 obf: bootstrap.bzy._bg
    method_21(arg0: {
        // 831 obf: bootstrap._eib
        packet?: Packet;
        // 831 obf: bootstrap._psz
        field_3725?: StaticPointLight;
        // 831 obf: bootstrap._liz
        field_3726?: Float32Array;
        // 831 obf: bootstrap._gci
        zoneAngle?: number;
        // 831 obf: bootstrap._lja
        field_3727?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_3729 = (this.level & 8) != 0;
            this.field_3728 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_226();
            this.position[2] = arg0.packet.method_226();
            this.position[1] = arg0.packet.method_226();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_3730 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_3730.length; var3++) {
                const var4 = arg0.packet.method_226();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_3730[var3] = (var5 << 8) | var6;
            }
            this.radius = var1 * MapConstants.field_912 + MapConstants.field_912 / 2;
            this.radius *= 2;
            this.field_2784 = ColourUtils.method_89(arg0.packet.method_226());
            const var7 = arg0.packet.g1();
            this.field_3731 = var7 & 31;
            this.field_3734 = (var7 & 224) << 3;
            this.field_3721 = arg0.packet.method_227();
            if (this.field_3731 !== PointLightAnimation.field_3716) {
                this.method_3364();
            } else {
                this.field_3733 = arg0.packet.method_226();
            }
        } else if (arg0.field_3725 !== undefined && arg0.field_3726 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_3725;
            this.level = var8.method_1637();
            this.field_3729 = var8.method_3358();
            this.field_3728 = var8.method_3357();
            this.position = arg0.field_3726;
            this.field_3730 = var8.method_3359();
            this.radius = var8.method_501();
            this.field_2784 = var8.method_502();
            this.field_3731 = var8.method_3360();
            this.field_3734 = var8.method_3363();
            this.field_3721 = var8.method_2124();
            this.field_3733 = var8.method_3362();
            if (this.field_3733 === -1) {
                this.method_3364();
            }
            if (arg0.field_3727 !== undefined) {
                this.level = arg0.field_3727;
            }
        } else {
            throw new Error('424 ');
        }
    }

    // 831 obf: bootstrap.bzy._ljc
    method_3364(): void {
        const selector = this.field_3731;
        if (selector === PointLightAnimation.field_3701) {
            this.field_3732 = PointLightAnimation.field_3695;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3702) {
            this.field_3732 = PointLightAnimation.field_3695;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3703) {
            this.field_3732 = PointLightAnimation.field_3698;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3704) {
            this.field_3732 = PointLightAnimation.field_3698;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3711) {
            this.field_3732 = PointLightAnimation.field_3696;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3712) {
            this.field_3732 = PointLightAnimation.field_3696;
            this.offset = 0;
            this.field_3024 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3709) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1536;
            this.field_3024 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3710) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1536;
            this.field_3024 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3705) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1280;
            this.field_3024 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3706) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1280;
            this.field_3024 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3707) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1024;
            this.field_3024 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3708) {
            this.field_3732 = PointLightAnimation.field_3697;
            this.offset = 1024;
            this.field_3024 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3713) {
            this.field_3732 = PointLightAnimation.field_3695;
            this.offset = 1280;
            this.field_3024 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3714) {
            this.field_3732 = PointLightAnimation.field_3695;
            this.offset = 1536;
            this.field_3024 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3715) {
            this.field_3732 = PointLightAnimation.field_3695;
            this.offset = 1792;
            this.field_3024 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_3732 = PointLightAnimation.field_3694;
            this.field_3024 = 2048;
            this.frequency = 2048;
        }
    }

    // 831 obf: bootstrap.bzy._ljn
    method_3365(arg0: number): void {
        this.position[1] += arg0;
    }

    // 831 obf: bootstrap.bzy._ljp
    method_3366(
        arg0: {
            method_1483: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_3733 !== -1) {
            const var2 = arg0.method_1483(Js5ConfigGroup_.field_1288.field_1267, this.field_3733);
            if (var2 !== null) {
                this.field_3732 = var2.method_3367();
                this.offset = var2.getOffset();
                this.field_3024 = var2.method_3368();
                this.frequency = var2.method_3369();
                this.field_3733 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_3734 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_3732;
            if (selector2 === PointLightAnimation.field_3695) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_3697) {
                var3 = PointLightAnimation.field_3717[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_3698) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_3696) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_3699) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_3024) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 831 obf: bootstrap.bzy._ljq
    method_3370(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_3729;
        }
        if (arg0 < this.level) {
            return this.field_3728;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
