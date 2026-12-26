import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 789 obf: bootstrap.cag
export class StaticPointLight {
    // 789 obf: bootstrap.cag.level
    level!: number;
    // 789 obf: bootstrap.cag.position
    position: Float32Array;
    // 789 obf: bootstrap.cag._kyc
    field_3637!: boolean;
    // 789 obf: bootstrap.cag._kyb
    field_3638!: boolean;
    // 789 obf: bootstrap.cag._kyd
    field_3639!: Uint32Array;
    // 789 obf: bootstrap.cag._kyg
    field_3640!: number;
    // 789 obf: bootstrap.cag._kyl
    field_3641!: number;
    // 789 obf: bootstrap.cag._hej
    field_3034!: number;
    // 789 obf: bootstrap.cag._gfg
    field_1703!: number;
    // 789 obf: bootstrap.cag._kxp
    private field_3642: number;
    // 789 obf: bootstrap.cag.frequency
    frequency: number;
    // 789 obf: bootstrap.cag._kxq
    private field_3643: number;
    // 789 obf: bootstrap.cag._dou
    field_3341: number;
    // 789 obf: bootstrap.cag.offset
    offset: number;

    // 789 obf: bootstrap.cag.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._efg
        packet?: Packet;
        // 789 obf: bootstrap._pdx
        field_3635?: StaticPointLight;
        // 789 obf: bootstrap._kyh
        field_3636?: Float32Array;
        // 789 obf: bootstrap._fyt
        zoneAngle?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_3642 = -1;
        this.frequency = 0;
        this.field_3643 = 0;
        this.field_3341 = 0;
        this.offset = 0;
        this.method_27(arg0);
    }

    // 789 obf: bootstrap.cag._fsv
    method_1393(): number {
        return this.level;
    }

    // 789 obf: bootstrap.cag._bct
    method_573(): Float32Array {
        return this.position;
    }

    // 789 obf: bootstrap.cag._kxr
    method_3280(): boolean {
        return this.field_3637;
    }

    // 789 obf: bootstrap.cag._kxs
    method_3281(): boolean {
        return this.field_3638;
    }

    // 789 obf: bootstrap.cag._kxt
    method_3282(): Uint32Array {
        return this.field_3639;
    }

    // 789 obf: bootstrap.cag._kxv
    method_3283(): number {
        return this.field_3640;
    }

    // 789 obf: bootstrap.cag._kxw
    method_3284(): number {
        return this.field_3641;
    }

    // 789 obf: bootstrap.cag._etq
    method_628(): number {
        return this.field_3034;
    }

    // 789 obf: bootstrap.cag._gfk
    method_627(): number {
        return this.field_1703;
    }

    // 789 obf: bootstrap.cag._kxy
    method_3285(): number {
        return this.field_3642;
    }

    // 789 obf: bootstrap.cag._kya
    method_3286(): number {
        return this.field_3643;
    }

    // 789 obf: bootstrap.cag._bi
    method_27(arg0: {
        // 789 obf: bootstrap._efg
        packet?: Packet;
        // 789 obf: bootstrap._pdx
        field_3635?: StaticPointLight;
        // 789 obf: bootstrap._kyh
        field_3636?: Float32Array;
        // 789 obf: bootstrap._fyt
        zoneAngle?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_3638 = (this.level & 8) != 0;
            this.field_3637 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_46();
            this.position[2] = arg0.packet.method_46();
            this.position[1] = arg0.packet.method_46();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_3639 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_3639.length; var3++) {
                const var4 = arg0.packet.method_46();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_3639[var3] = (var5 << 8) | var6;
            }
            this.field_1703 = var1 * MapConstants.field_101 + MapConstants.field_101 / 2;
            this.field_1703 *= 2;
            this.field_3034 = ColourUtils.method_109(arg0.packet.method_46());
            const var7 = arg0.packet.g1();
            this.field_3640 = var7 & 31;
            this.field_3643 = (var7 & 224) << 3;
            if (this.field_3640 !== PointLightAnimation.field_3633) {
                this.method_3287();
            } else {
                this.field_3642 = arg0.packet.method_46();
            }
        } else if (arg0.field_3635 !== undefined && arg0.field_3636 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_3635;
            this.level = var8.method_1393();
            this.field_3638 = var8.method_3281();
            this.field_3637 = var8.method_3280();
            this.position = arg0.field_3636;
            this.field_3639 = var8.method_3282();
            this.field_1703 = var8.method_627();
            this.field_3034 = var8.method_628();
            this.field_3640 = var8.method_3283();
            this.field_3643 = var8.method_3286();
            this.field_3642 = var8.method_3285();
            if (this.field_3642 === -1) {
                this.method_3287();
            }
        } else {
            throw new Error('853 ');
        }
    }

    // 789 obf: bootstrap.cag._kyj
    method_3287(): void {
        const selector = this.field_3640;
        if (selector === PointLightAnimation.field_3618) {
            this.field_3641 = PointLightAnimation.field_3612;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3619) {
            this.field_3641 = PointLightAnimation.field_3612;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3620) {
            this.field_3641 = PointLightAnimation.field_3615;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3621) {
            this.field_3641 = PointLightAnimation.field_3615;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3628) {
            this.field_3641 = PointLightAnimation.field_3613;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3629) {
            this.field_3641 = PointLightAnimation.field_3613;
            this.offset = 0;
            this.field_3341 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_3626) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1536;
            this.field_3341 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3627) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1536;
            this.field_3341 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3622) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1280;
            this.field_3341 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3623) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1280;
            this.field_3341 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3624) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1024;
            this.field_3341 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3625) {
            this.field_3641 = PointLightAnimation.field_3614;
            this.offset = 1024;
            this.field_3341 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3630) {
            this.field_3641 = PointLightAnimation.field_3612;
            this.offset = 1280;
            this.field_3341 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_3631) {
            this.field_3641 = PointLightAnimation.field_3612;
            this.offset = 1536;
            this.field_3341 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_3632) {
            this.field_3641 = PointLightAnimation.field_3612;
            this.offset = 1792;
            this.field_3341 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_3641 = PointLightAnimation.field_3611;
            this.field_3341 = 2048;
            this.frequency = 2048;
        }
    }

    // 789 obf: bootstrap.cag._kyv
    method_3288(arg0: number): void {
        this.position[1] += arg0;
    }

    // 789 obf: bootstrap.cag._kyw
    method_1803(
        arg0: {
            method_1493: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_3642 !== -1) {
            const var2 = arg0.method_1493(Js5ConfigGroup_.field_501.field_480, this.field_3642);
            if (var2 !== null) {
                this.field_3641 = var2.method_3289();
                this.offset = var2.getOffset();
                this.field_3341 = var2.method_3290();
                this.frequency = var2.method_3291();
                this.field_3642 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_3643 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_3641;
            if (selector2 === PointLightAnimation.field_3612) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_3614) {
                var3 = PointLightAnimation.field_3634[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_3615) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_3613) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_3616) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_3341) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 789 obf: bootstrap.cag._kyy
    method_3292(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_3638;
        }
        if (arg0 < this.level) {
            return this.field_3637;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
