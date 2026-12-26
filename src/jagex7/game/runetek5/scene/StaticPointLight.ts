import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// Candidate method: _bf = init

// 858 obf: bootstrap.ba
export class StaticPointLight {
    // 858 obf: bootstrap.ba.level
    level!: number;
    // 858 obf: bootstrap.ba.position
    position: Float32Array;
    // 858 obf: bootstrap.ba._lhf
    field_1392!: boolean;
    // 858 obf: bootstrap.ba._lhd
    field_1393!: boolean;
    // 858 obf: bootstrap.ba._lhh
    field_1394!: Uint32Array;
    // 858 obf: bootstrap.ba._lhk
    field_1395!: number;
    // 858 obf: bootstrap.ba._lhq
    field_1396!: number;
    // 858 obf: bootstrap.ba._hhx
    field_1344!: number;
    // 858 obf: bootstrap.ba._ggt
    radius!: number;
    // 858 obf: bootstrap.ba._lgo
    private field_1397: number;
    // 858 obf: bootstrap.ba._lgp
    field_1348: number;
    // 858 obf: bootstrap.ba.frequency
    frequency: number;
    // 858 obf: bootstrap.ba._lgq
    private field_1398: number;
    // 858 obf: bootstrap.ba._doi
    field_1399: number;
    // 858 obf: bootstrap.ba.offset
    offset: number;

    // 858 obf: bootstrap.ba.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._efb
        packet?: Packet;
        // 858 obf: bootstrap._ptx
        field_1389?: StaticPointLight;
        // 858 obf: bootstrap._lhl
        field_1390?: Float32Array;
        // 858 obf: bootstrap._fzg
        zoneAngle?: number;
        // 858 obf: bootstrap._lhm
        field_1391?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_1397 = -1;
        this.field_1348 = -1;
        this.frequency = 0;
        this.field_1398 = 0;
        this.field_1399 = 0;
        this.offset = 0;
        this.method_7(arg0);
    }

    // 858 obf: bootstrap.ba._ftz
    getLevel(): number {
        return this.level;
    }

    // 858 obf: bootstrap.ba._bdo
    getPosition(): Float32Array {
        return this.position;
    }

    // 858 obf: bootstrap.ba._lgs
    method_1368(): boolean {
        return this.field_1392;
    }

    // 858 obf: bootstrap.ba._lgt
    method_1369(): boolean {
        return this.field_1393;
    }

    // 858 obf: bootstrap.ba._lgu
    method_1370(): Uint32Array {
        return this.field_1394;
    }

    // 858 obf: bootstrap.ba._lgw
    method_1371(): number {
        return this.field_1395;
    }

    // 858 obf: bootstrap.ba._lgy
    method_1372(): number {
        return this.field_1396;
    }

    // 858 obf: bootstrap.ba._eti
    getRGB(): number {
        return this.field_1344;
    }

    // 858 obf: bootstrap.ba._ggx
    getRadius(): number {
        return this.radius;
    }

    // 858 obf: bootstrap.ba._lha
    method_1373(): number {
        return this.field_1397;
    }

    // 858 obf: bootstrap.ba._lhb
    method_1374(): number {
        return this.field_1398;
    }

    // 858 obf: bootstrap.ba._lhc
    method_1353(): number {
        return this.field_1348;
    }

    // 858 obf: bootstrap.ba._bf
    method_7(arg0: {
        // 858 obf: bootstrap._efb
        packet?: Packet;
        // 858 obf: bootstrap._ptx
        field_1389?: StaticPointLight;
        // 858 obf: bootstrap._lhl
        field_1390?: Float32Array;
        // 858 obf: bootstrap._fzg
        zoneAngle?: number;
        // 858 obf: bootstrap._lhm
        field_1391?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_1393 = (this.level & 8) != 0;
            this.field_1392 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.g2();
            this.position[2] = arg0.packet.g2();
            this.position[1] = arg0.packet.g2();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_1394 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_1394.length; var3++) {
                const var4 = arg0.packet.g2();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_1394[var3] = (var5 << 8) | var6;
            }
            this.radius = var1 * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
            this.radius *= 2;
            this.field_1344 = ColourUtils.method_241(arg0.packet.g2());
            const var7 = arg0.packet.g1();
            this.field_1395 = var7 & 31;
            this.field_1398 = (var7 & 224) << 3;
            this.field_1348 = arg0.packet.g2s();
            if (this.field_1395 !== PointLightAnimation.field_1387) {
                this.method_1375();
            } else {
                this.field_1397 = arg0.packet.g2();
            }
        } else if (arg0.field_1389 !== undefined && arg0.field_1390 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_1389;
            this.level = var8.getLevel();
            this.field_1393 = var8.method_1369();
            this.field_1392 = var8.method_1368();
            this.position = arg0.field_1390;
            this.field_1394 = var8.method_1370();
            this.radius = var8.getRadius();
            this.field_1344 = var8.getRGB();
            this.field_1395 = var8.method_1371();
            this.field_1398 = var8.method_1374();
            this.field_1348 = var8.method_1353();
            this.field_1397 = var8.method_1373();
            if (this.field_1397 === -1) {
                this.method_1375();
            }
            if (arg0.field_1391 !== undefined) {
                this.level = arg0.field_1391;
            }
        } else {
            throw new Error('1289 ');
        }
    }

    // 858 obf: bootstrap.ba._lho
    method_1375(): void {
        const selector = this.field_1395;
        if (selector === PointLightAnimation.field_1372) {
            this.field_1396 = PointLightAnimation.field_1366;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1373) {
            this.field_1396 = PointLightAnimation.field_1366;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1374) {
            this.field_1396 = PointLightAnimation.field_1369;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1375) {
            this.field_1396 = PointLightAnimation.field_1369;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_1382) {
            this.field_1396 = PointLightAnimation.field_1367;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1383) {
            this.field_1396 = PointLightAnimation.field_1367;
            this.offset = 0;
            this.field_1399 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_1380) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1536;
            this.field_1399 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1381) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1536;
            this.field_1399 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1376) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1280;
            this.field_1399 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1377) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1280;
            this.field_1399 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1378) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1024;
            this.field_1399 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1379) {
            this.field_1396 = PointLightAnimation.field_1368;
            this.offset = 1024;
            this.field_1399 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1384) {
            this.field_1396 = PointLightAnimation.field_1366;
            this.offset = 1280;
            this.field_1399 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1385) {
            this.field_1396 = PointLightAnimation.field_1366;
            this.offset = 1536;
            this.field_1399 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1386) {
            this.field_1396 = PointLightAnimation.field_1366;
            this.offset = 1792;
            this.field_1399 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_1396 = PointLightAnimation.field_1365;
            this.field_1399 = 2048;
            this.frequency = 2048;
        }
    }

    // 858 obf: bootstrap.ba._lhz
    method_1376(arg0: number): void {
        this.position[1] += arg0;
    }

    // 858 obf: bootstrap.ba._lib
    method_1362(
        arg0: {
            getConfigType: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_1397 !== -1) {
            const var2 = arg0.getConfigType(Js5ConfigGroup_.LIGHTTYPE.groupId, this.field_1397);
            if (var2 !== null) {
                this.field_1396 = var2.getFunction();
                this.offset = var2.getOffset();
                this.field_1399 = var2.getAmplitude();
                this.frequency = var2.getFrequency();
                this.field_1397 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_1398 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_1396;
            if (selector2 === PointLightAnimation.field_1366) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_1368) {
                var3 = PointLightAnimation.field_1388[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_1369) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_1367) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_1370) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_1399) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 858 obf: bootstrap.ba._lic
    method_1361(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_1393;
        }
        if (arg0 < this.level) {
            return this.field_1392;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
