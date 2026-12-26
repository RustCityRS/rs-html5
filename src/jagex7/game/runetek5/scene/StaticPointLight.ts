import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 783 obf: bootstrap.gr
export class StaticPointLight {
    // 783 obf: bootstrap.gr.level
    level!: number;
    // 783 obf: bootstrap.gr.position
    position: Float32Array;
    // 783 obf: bootstrap.gr._ktv
    field_3448!: boolean;
    // 783 obf: bootstrap.gr._ktu
    field_3449!: boolean;
    // 783 obf: bootstrap.gr._ktx
    field_3450!: Uint32Array;
    // 783 obf: bootstrap.gr._kua
    field_3451!: number;
    // 783 obf: bootstrap.gr._kue
    field_3452!: number;
    // 783 obf: bootstrap.gr._hbz
    field_191!: number;
    // 783 obf: bootstrap.gr._gcb
    field_2291!: number;
    // 783 obf: bootstrap.gr._kti
    private field_3453: number;
    // 783 obf: bootstrap.gr.frequency
    frequency: number;
    // 783 obf: bootstrap.gr._ktk
    private field_3454: number;
    // 783 obf: bootstrap.gr._dnq
    field_1516: number;
    // 783 obf: bootstrap.gr.offset
    offset: number;

    // 783 obf: bootstrap.gr.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._eci
        packet?: Packet;
        // 783 obf: bootstrap._owk
        field_3446?: StaticPointLight;
        // 783 obf: bootstrap._kub
        field_3447?: Float32Array;
        // 783 obf: bootstrap._fvr
        zoneAngle?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_3453 = -1;
        this.frequency = 0;
        this.field_3454 = 0;
        this.field_1516 = 0;
        this.offset = 0;
        this.method_1(arg0);
    }

    // 783 obf: bootstrap.gr._fqj
    method_1628(): number {
        return this.level;
    }

    // 783 obf: bootstrap.gr._bda
    method_745(): Float32Array {
        return this.position;
    }

    // 783 obf: bootstrap.gr._ktl
    method_3117(): boolean {
        return this.field_3448;
    }

    // 783 obf: bootstrap.gr._ktm
    method_3118(): boolean {
        return this.field_3449;
    }

    // 783 obf: bootstrap.gr._ktn
    method_3119(): Uint32Array {
        return this.field_3450;
    }

    // 783 obf: bootstrap.gr._kto
    method_3120(): number {
        return this.field_3451;
    }

    // 783 obf: bootstrap.gr._ktp
    method_3121(): number {
        return this.field_3452;
    }

    // 783 obf: bootstrap.gr._erc
    method_229(): number {
        return this.field_191;
    }

    // 783 obf: bootstrap.gr._gcf
    method_1033(): number {
        return this.field_2291;
    }

    // 783 obf: bootstrap.gr._ktq
    method_3122(): number {
        return this.field_3453;
    }

    // 783 obf: bootstrap.gr._kts
    method_3123(): number {
        return this.field_3454;
    }

    // 783 obf: bootstrap.gr._bg
    method_1(arg0: {
        // 783 obf: bootstrap._eci
        packet?: Packet;
        // 783 obf: bootstrap._owk
        field_3446?: StaticPointLight;
        // 783 obf: bootstrap._kub
        field_3447?: Float32Array;
        // 783 obf: bootstrap._fvr
        zoneAngle?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_3449 = (this.level & 8) != 0;
            this.field_3448 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_171();
            this.position[2] = arg0.packet.method_171();
            this.position[1] = arg0.packet.method_171();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_3450 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_3450.length; var3++) {
                const var4 = arg0.packet.method_171();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_3450[var3] = (var5 << 8) | var6;
            }
            this.field_2291 = var1 * MapConstants.field_1586 + MapConstants.field_1586 / 2;
            this.field_2291 *= 2;
            this.field_191 = ColourUtils.method_30(arg0.packet.method_171());
            const var7 = arg0.packet.g1();
            this.field_3451 = var7 & 31;
            this.field_3454 = (var7 & 224) << 3;
            if (this.field_3451 !== PointLightAnimation.field_3411) {
                this.method_3124();
            } else {
                this.field_3453 = arg0.packet.method_171();
            }
        } else if (arg0.field_3446 !== undefined && arg0.field_3447 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_3446;
            this.level = var8.method_1628();
            this.field_3449 = var8.method_3118();
            this.field_3448 = var8.method_3117();
            this.position = arg0.field_3447;
            this.field_3450 = var8.method_3119();
            this.field_2291 = var8.method_1033();
            this.field_191 = var8.method_229();
            this.field_3451 = var8.method_3120();
            this.field_3454 = var8.method_3123();
            this.field_3453 = var8.method_3122();
            if (this.field_3453 === -1) {
                this.method_3124();
            }
        } else {
            throw new Error('1315 ');
        }
    }

    // 783 obf: bootstrap.gr._kuc
    method_3124(): void {
        const selector = this.field_3451;
        if (selector === PointLightAnimation.field_3396) {
            this.field_3452 = PointLightAnimation.field_3390;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3397) {
            this.field_3452 = PointLightAnimation.field_3390;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3398) {
            this.field_3452 = PointLightAnimation.field_3393;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3399) {
            this.field_3452 = PointLightAnimation.field_3393;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3406) {
            this.field_3452 = PointLightAnimation.field_3391;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3407) {
            this.field_3452 = PointLightAnimation.field_3391;
            this.offset = 0;
            this.field_1516 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3404) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1536;
            this.field_1516 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3405) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1536;
            this.field_1516 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3400) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1280;
            this.field_1516 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3401) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1280;
            this.field_1516 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3402) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1024;
            this.field_1516 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3403) {
            this.field_3452 = PointLightAnimation.field_3392;
            this.offset = 1024;
            this.field_1516 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3408) {
            this.field_3452 = PointLightAnimation.field_3390;
            this.offset = 1280;
            this.field_1516 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3409) {
            this.field_3452 = PointLightAnimation.field_3390;
            this.offset = 1536;
            this.field_1516 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3410) {
            this.field_3452 = PointLightAnimation.field_3390;
            this.offset = 1792;
            this.field_1516 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_3452 = PointLightAnimation.field_3389;
            this.field_1516 = 2048;
            this.frequency = 2048;
        }
    }

    // 783 obf: bootstrap.gr._kun
    method_3125(arg0: number): void {
        this.position[1] += arg0;
    }

    // 783 obf: bootstrap.gr._kuo
    method_2011(
        arg0: {
            method_2019: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_3453 !== -1) {
            const var2 = arg0.method_2019(Js5ConfigGroup_.field_1137.field_634, this.field_3453);
            if (var2 !== null) {
                this.field_3452 = var2.method_3126();
                this.offset = var2.getOffset();
                this.field_1516 = var2.method_3127();
                this.frequency = var2.method_3128();
                this.field_3453 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_3454 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_3452;
            if (selector2 === PointLightAnimation.field_3390) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_3392) {
                var3 = PointLightAnimation.field_3412[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_3393) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_3391) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_3394) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_1516) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 783 obf: bootstrap.gr._kup
    method_3086(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_3449;
        }
        if (arg0 < this.level) {
            return this.field_3448;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
