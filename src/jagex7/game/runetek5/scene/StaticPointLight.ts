import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 855 obf: bootstrap.cv
export class StaticPointLight {
    // 855 obf: bootstrap.cv.level
    level!: number;
    // 855 obf: bootstrap.cv.position
    position: Float32Array;
    // 855 obf: bootstrap.cv._lhq
    field_2842!: boolean;
    // 855 obf: bootstrap.cv._lhp
    field_2843!: boolean;
    // 855 obf: bootstrap.cv._lhr
    field_2844!: Uint32Array;
    // 855 obf: bootstrap.cv._lhv
    field_2845!: number;
    // 855 obf: bootstrap.cv._lib
    field_2846!: number;
    // 855 obf: bootstrap.cv._hiy
    field_2390!: number;
    // 855 obf: bootstrap.cv._ghu
    radius!: number;
    // 855 obf: bootstrap.cv._lgz
    private field_2847: number;
    // 855 obf: bootstrap.cv._lhb
    field_2811: number;
    // 855 obf: bootstrap.cv.frequency
    frequency: number;
    // 855 obf: bootstrap.cv._lhd
    private field_2848: number;
    // 855 obf: bootstrap.cv._dni
    field_599: number;
    // 855 obf: bootstrap.cv.offset
    offset: number;

    // 855 obf: bootstrap.cv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._eem
        packet?: Packet;
        // 855 obf: bootstrap._puy
        field_2839?: StaticPointLight;
        // 855 obf: bootstrap._lhx
        field_2840?: Float32Array;
        // 855 obf: bootstrap._gaa
        zoneAngle?: number;
        // 855 obf: bootstrap._lhy
        field_2841?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_2847 = -1;
        this.field_2811 = -1;
        this.frequency = 0;
        this.field_2848 = 0;
        this.field_599 = 0;
        this.offset = 0;
        this.method_1(arg0);
    }

    // 855 obf: bootstrap.cv._ful
    method_1151(): number {
        return this.level;
    }

    // 855 obf: bootstrap.cv._bda
    method_229(): Float32Array {
        return this.position;
    }

    // 855 obf: bootstrap.cv._lhe
    method_2537(): boolean {
        return this.field_2842;
    }

    // 855 obf: bootstrap.cv._lhg
    method_2538(): boolean {
        return this.field_2843;
    }

    // 855 obf: bootstrap.cv._lhi
    method_2539(): Uint32Array {
        return this.field_2844;
    }

    // 855 obf: bootstrap.cv._lhj
    method_2540(): number {
        return this.field_2845;
    }

    // 855 obf: bootstrap.cv._lhl
    method_2541(): number {
        return this.field_2846;
    }

    // 855 obf: bootstrap.cv._esu
    method_597(): number {
        return this.field_2390;
    }

    // 855 obf: bootstrap.cv._ghy
    method_596(): number {
        return this.radius;
    }

    // 855 obf: bootstrap.cv._lhm
    method_2542(): number {
        return this.field_2847;
    }

    // 855 obf: bootstrap.cv._lhn
    method_2543(): number {
        return this.field_2848;
    }

    // 855 obf: bootstrap.cv._lho
    method_2532(): number {
        return this.field_2811;
    }

    // 855 obf: bootstrap.cv._bg
    method_1(arg0: {
        // 855 obf: bootstrap._eem
        packet?: Packet;
        // 855 obf: bootstrap._puy
        field_2839?: StaticPointLight;
        // 855 obf: bootstrap._lhx
        field_2840?: Float32Array;
        // 855 obf: bootstrap._gaa
        zoneAngle?: number;
        // 855 obf: bootstrap._lhy
        field_2841?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_2843 = (this.level & 8) != 0;
            this.field_2842 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_142();
            this.position[2] = arg0.packet.method_142();
            this.position[1] = arg0.packet.method_142();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_2844 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_2844.length; var3++) {
                const var4 = arg0.packet.method_142();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_2844[var3] = (var5 << 8) | var6;
            }
            this.radius = var1 * MapConstants.field_1418 + MapConstants.field_1418 / 2;
            this.radius *= 2;
            this.field_2390 = ColourUtils.method_20(arg0.packet.method_142());
            const var7 = arg0.packet.g1();
            this.field_2845 = var7 & 31;
            this.field_2848 = (var7 & 224) << 3;
            this.field_2811 = arg0.packet.method_647();
            if (this.field_2845 !== PointLightAnimation.field_2837) {
                this.method_2544();
            } else {
                this.field_2847 = arg0.packet.method_142();
            }
        } else if (arg0.field_2839 !== undefined && arg0.field_2840 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_2839;
            this.level = var8.method_1151();
            this.field_2843 = var8.method_2538();
            this.field_2842 = var8.method_2537();
            this.position = arg0.field_2840;
            this.field_2844 = var8.method_2539();
            this.radius = var8.method_596();
            this.field_2390 = var8.method_597();
            this.field_2845 = var8.method_2540();
            this.field_2848 = var8.method_2543();
            this.field_2811 = var8.method_2532();
            this.field_2847 = var8.method_2542();
            if (this.field_2847 === -1) {
                this.method_2544();
            }
            if (arg0.field_2841 !== undefined) {
                this.level = arg0.field_2841;
            }
        } else {
            throw new Error('1216 ');
        }
    }

    // 855 obf: bootstrap.cv._lhz
    method_2544(): void {
        const selector = this.field_2845;
        if (selector === PointLightAnimation.field_2822) {
            this.field_2846 = PointLightAnimation.field_2816;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2823) {
            this.field_2846 = PointLightAnimation.field_2816;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2824) {
            this.field_2846 = PointLightAnimation.field_2819;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2825) {
            this.field_2846 = PointLightAnimation.field_2819;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_2832) {
            this.field_2846 = PointLightAnimation.field_2817;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2833) {
            this.field_2846 = PointLightAnimation.field_2817;
            this.offset = 0;
            this.field_599 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_2830) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1536;
            this.field_599 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2831) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1536;
            this.field_599 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2826) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1280;
            this.field_599 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2827) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1280;
            this.field_599 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2828) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1024;
            this.field_599 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2829) {
            this.field_2846 = PointLightAnimation.field_2818;
            this.offset = 1024;
            this.field_599 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2834) {
            this.field_2846 = PointLightAnimation.field_2816;
            this.offset = 1280;
            this.field_599 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2835) {
            this.field_2846 = PointLightAnimation.field_2816;
            this.offset = 1536;
            this.field_599 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2836) {
            this.field_2846 = PointLightAnimation.field_2816;
            this.offset = 1792;
            this.field_599 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_2846 = PointLightAnimation.field_2815;
            this.field_599 = 2048;
            this.frequency = 2048;
        }
    }

    // 855 obf: bootstrap.cv._lik
    method_2545(arg0: number): void {
        this.position[1] += arg0;
    }

    // 855 obf: bootstrap.cv._lim
    method_2546(
        arg0: {
            method_1317: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_2847 !== -1) {
            const var2 = arg0.method_1317(Js5ConfigGroup_.field_351.field_330, this.field_2847);
            if (var2 !== null) {
                this.field_2846 = var2.method_2547();
                this.offset = var2.getOffset();
                this.field_599 = var2.method_2548();
                this.frequency = var2.method_2549();
                this.field_2847 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_2848 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_2846;
            if (selector2 === PointLightAnimation.field_2816) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_2818) {
                var3 = PointLightAnimation.field_2838[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_2819) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_2817) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_2820) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_599) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 855 obf: bootstrap.cv._lin
    method_2550(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_2843;
        }
        if (arg0 < this.level) {
            return this.field_2842;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
