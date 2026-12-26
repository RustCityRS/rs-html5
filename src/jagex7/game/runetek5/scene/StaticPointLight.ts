import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 780 obf: bootstrap.ey
export class StaticPointLight {
    // 780 obf: bootstrap.ey.level
    level!: number;
    // 780 obf: bootstrap.ey.position
    position: Float32Array;
    // 780 obf: bootstrap.ey._kuh
    field_3451!: boolean;
    // 780 obf: bootstrap.ey._kuf
    field_3452!: boolean;
    // 780 obf: bootstrap.ey._kui
    field_3453!: Uint32Array;
    // 780 obf: bootstrap.ey._kul
    field_3454!: number;
    // 780 obf: bootstrap.ey._kuq
    field_3455!: number;
    // 780 obf: bootstrap.ey._hce
    field_2148!: number;
    // 780 obf: bootstrap.ey._gcg
    field_918!: number;
    // 780 obf: bootstrap.ey._ktt
    private field_3456: number;
    // 780 obf: bootstrap.ey.frequency
    frequency: number;
    // 780 obf: bootstrap.ey._ktu
    private field_3457: number;
    // 780 obf: bootstrap.ey._dop
    field_2918: number;
    // 780 obf: bootstrap.ey.offset
    offset: number;

    // 780 obf: bootstrap.ey.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._ecy
        packet?: Packet;
        // 780 obf: bootstrap._oxa
        field_3449?: StaticPointLight;
        // 780 obf: bootstrap._kun
        field_3450?: Float32Array;
        // 780 obf: bootstrap._hsz
        zoneAngle?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_3456 = -1;
        this.frequency = 0;
        this.field_3457 = 0;
        this.field_2918 = 0;
        this.offset = 0;
        this.method_7(arg0);
    }

    // 780 obf: bootstrap.ey._fqn
    method_1394(): number {
        return this.level;
    }

    // 780 obf: bootstrap.ey._bdj
    method_842(): Float32Array {
        return this.position;
    }

    // 780 obf: bootstrap.ey._ktw
    method_3121(): boolean {
        return this.field_3451;
    }

    // 780 obf: bootstrap.ey._kty
    method_3122(): boolean {
        return this.field_3452;
    }

    // 780 obf: bootstrap.ey._ktz
    method_3123(): Uint32Array {
        return this.field_3453;
    }

    // 780 obf: bootstrap.ey._kua
    method_3124(): number {
        return this.field_3454;
    }

    // 780 obf: bootstrap.ey._kub
    method_3125(): number {
        return this.field_3455;
    }

    // 780 obf: bootstrap.ey._eru
    method_647(): number {
        return this.field_2148;
    }

    // 780 obf: bootstrap.ey._gcj
    method_646(): number {
        return this.field_918;
    }

    // 780 obf: bootstrap.ey._kuc
    method_3126(): number {
        return this.field_3456;
    }

    // 780 obf: bootstrap.ey._kue
    method_3127(): number {
        return this.field_3457;
    }

    // 780 obf: bootstrap.ey._bi
    method_7(arg0: {
        // 780 obf: bootstrap._ecy
        packet?: Packet;
        // 780 obf: bootstrap._oxa
        field_3449?: StaticPointLight;
        // 780 obf: bootstrap._kun
        field_3450?: Float32Array;
        // 780 obf: bootstrap._hsz
        zoneAngle?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_3452 = (this.level & 8) != 0;
            this.field_3451 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_69();
            this.position[2] = arg0.packet.method_69();
            this.position[1] = arg0.packet.method_69();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_3453 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_3453.length; var3++) {
                const var4 = arg0.packet.method_69();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_3453[var3] = (var5 << 8) | var6;
            }
            this.field_918 = var1 * MapConstants.field_937 + MapConstants.field_937 / 2;
            this.field_918 *= 2;
            this.field_2148 = ColourUtils.method_214(arg0.packet.method_69());
            const var7 = arg0.packet.g1();
            this.field_3454 = var7 & 31;
            this.field_3457 = (var7 & 224) << 3;
            if (this.field_3454 !== PointLightAnimation.field_2686) {
                this.method_3128();
            } else {
                this.field_3456 = arg0.packet.method_69();
            }
        } else if (arg0.field_3449 !== undefined && arg0.field_3450 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_3449;
            this.level = var8.method_1394();
            this.field_3452 = var8.method_3122();
            this.field_3451 = var8.method_3121();
            this.position = arg0.field_3450;
            this.field_3453 = var8.method_3123();
            this.field_918 = var8.method_646();
            this.field_2148 = var8.method_647();
            this.field_3454 = var8.method_3124();
            this.field_3457 = var8.method_3127();
            this.field_3456 = var8.method_3126();
            if (this.field_3456 === -1) {
                this.method_3128();
            }
        } else {
            throw new Error('1038 ');
        }
    }

    // 780 obf: bootstrap.ey._kup
    method_3128(): void {
        const selector = this.field_3454;
        if (selector === PointLightAnimation.field_2671) {
            this.field_3455 = PointLightAnimation.field_2665;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2672) {
            this.field_3455 = PointLightAnimation.field_2665;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2673) {
            this.field_3455 = PointLightAnimation.field_2668;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2674) {
            this.field_3455 = PointLightAnimation.field_2668;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_2681) {
            this.field_3455 = PointLightAnimation.field_2666;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2682) {
            this.field_3455 = PointLightAnimation.field_2666;
            this.offset = 0;
            this.field_2918 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_2679) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1536;
            this.field_2918 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2680) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1536;
            this.field_2918 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2675) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1280;
            this.field_2918 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2676) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1280;
            this.field_2918 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2677) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1024;
            this.field_2918 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2678) {
            this.field_3455 = PointLightAnimation.field_2667;
            this.offset = 1024;
            this.field_2918 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2683) {
            this.field_3455 = PointLightAnimation.field_2665;
            this.offset = 1280;
            this.field_2918 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_2684) {
            this.field_3455 = PointLightAnimation.field_2665;
            this.offset = 1536;
            this.field_2918 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_2685) {
            this.field_3455 = PointLightAnimation.field_2665;
            this.offset = 1792;
            this.field_2918 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_3455 = PointLightAnimation.field_2664;
            this.field_2918 = 2048;
            this.frequency = 2048;
        }
    }

    // 780 obf: bootstrap.ey._kva
    method_3129(arg0: number): void {
        this.position[1] += arg0;
    }

    // 780 obf: bootstrap.ey._kvc
    method_3054(
        arg0: {
            method_1446: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_3456 !== -1) {
            const var2 = arg0.method_1446(Js5ConfigGroup_.field_348.field_327, this.field_3456);
            if (var2 !== null) {
                this.field_3455 = var2.method_1992();
                this.offset = var2.getOffset();
                this.field_2918 = var2.method_1993();
                this.frequency = var2.method_1994();
                this.field_3456 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_3457 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_3455;
            if (selector2 === PointLightAnimation.field_2665) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_2667) {
                var3 = PointLightAnimation.field_2687[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_2668) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_2666) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_2669) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_2918) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 780 obf: bootstrap.ey._kvd
    method_3130(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_3452;
        }
        if (arg0 < this.level) {
            return this.field_3451;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
