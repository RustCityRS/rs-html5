import type { Packet } from '../../../bytepacking/Packet';
import type { LightType } from '../config/lighttype/LightType';
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PointLightAnimation } from './PointLightAnimation';

// 854 obf: bootstrap.ban
export class StaticPointLight {
    // 854 obf: bootstrap.ban.level
    level!: number;
    // 854 obf: bootstrap.ban.position
    position: Float32Array;
    // 854 obf: bootstrap.ban._lhh
    field_1562!: boolean;
    // 854 obf: bootstrap.ban._lhf
    field_1563!: boolean;
    // 854 obf: bootstrap.ban._lhi
    field_1564!: Uint32Array;
    // 854 obf: bootstrap.ban._lhk
    field_1565!: number;
    // 854 obf: bootstrap.ban._lhr
    field_1566!: number;
    // 854 obf: bootstrap.ban._him
    field_1551!: number;
    // 854 obf: bootstrap.ban._gic
    radius!: number;
    // 854 obf: bootstrap.ban._lgq
    private field_1567: number;
    // 854 obf: bootstrap.ban._lgr
    field_1555: number;
    // 854 obf: bootstrap.ban.frequency
    frequency: number;
    // 854 obf: bootstrap.ban._lgt
    private field_1568: number;
    // 854 obf: bootstrap.ban._dob
    field_1569: number;
    // 854 obf: bootstrap.ban.offset
    offset: number;

    // 854 obf: bootstrap.ban.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._efe
        packet?: Packet;
        // 854 obf: bootstrap._pun
        field_1559?: StaticPointLight;
        // 854 obf: bootstrap._lhm
        field_1560?: Float32Array;
        // 854 obf: bootstrap._fzz
        zoneAngle?: number;
        // 854 obf: bootstrap._lhn
        field_1561?: number;
    }) {
        this.position = new Float32Array(3);

        this.field_1567 = -1;
        this.field_1555 = -1;
        this.frequency = 0;
        this.field_1568 = 0;
        this.field_1569 = 0;
        this.offset = 0;
        this.method_1(arg0);
    }

    // 854 obf: bootstrap.ban._fuk
    method_1446(): number {
        return this.level;
    }

    // 854 obf: bootstrap.ban._bdg
    method_828(): Float32Array {
        return this.position;
    }

    // 854 obf: bootstrap.ban._lgu
    method_1512(): boolean {
        return this.field_1562;
    }

    // 854 obf: bootstrap.ban._lgv
    method_1513(): boolean {
        return this.field_1563;
    }

    // 854 obf: bootstrap.ban._lgw
    method_1514(): Uint32Array {
        return this.field_1564;
    }

    // 854 obf: bootstrap.ban._lgy
    method_1515(): number {
        return this.field_1565;
    }

    // 854 obf: bootstrap.ban._lgz
    method_1516(): number {
        return this.field_1566;
    }

    // 854 obf: bootstrap.ban._etz
    method_594(): number {
        return this.field_1551;
    }

    // 854 obf: bootstrap.ban._gig
    method_593(): number {
        return this.radius;
    }

    // 854 obf: bootstrap.ban._lhb
    method_1517(): number {
        return this.field_1567;
    }

    // 854 obf: bootstrap.ban._lhc
    method_1518(): number {
        return this.field_1568;
    }

    // 854 obf: bootstrap.ban._lhd
    method_1508(): number {
        return this.field_1555;
    }

    // 854 obf: bootstrap.ban._bg
    method_1(arg0: {
        // 854 obf: bootstrap._efe
        packet?: Packet;
        // 854 obf: bootstrap._pun
        field_1559?: StaticPointLight;
        // 854 obf: bootstrap._lhm
        field_1560?: Float32Array;
        // 854 obf: bootstrap._fzz
        zoneAngle?: number;
        // 854 obf: bootstrap._lhn
        field_1561?: number;
    }): void {
        if (arg0.packet !== undefined) {
            this.level = arg0.packet.g1();
            this.field_1563 = (this.level & 8) != 0;
            this.field_1562 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = arg0.packet.method_112();
            this.position[2] = arg0.packet.method_112();
            this.position[1] = arg0.packet.method_112();
            const var1 = arg0.packet.g1();
            const var2 = var1 * 2 + 1;
            this.field_1564 = new Uint32Array(var2);
            for (let var3 = 0; var3 < this.field_1564.length; var3++) {
                const var4 = arg0.packet.method_112();
                let var5 = var4 >>> 8;
                let var6 = var4 & 255;
                if (var5 >= var2) {
                    var5 = var2 - 1;
                }
                if (var6 > var2 - var5) {
                    var6 = var2 - var5;
                }
                this.field_1564[var3] = (var5 << 8) | var6;
            }
            this.radius = var1 * MapConstants.field_982 + MapConstants.field_982 / 2;
            this.radius *= 2;
            this.field_1551 = ColourUtils.method_406(arg0.packet.method_112());
            const var7 = arg0.packet.g1();
            this.field_1565 = var7 & 31;
            this.field_1568 = (var7 & 224) << 3;
            this.field_1555 = arg0.packet.method_163();
            if (this.field_1565 !== PointLightAnimation.field_1549) {
                this.method_1519();
            } else {
                this.field_1567 = arg0.packet.method_112();
            }
        } else if (arg0.field_1559 !== undefined && arg0.field_1560 !== undefined && arg0.zoneAngle !== undefined) {
            const var8 = arg0.field_1559;
            this.level = var8.method_1446();
            this.field_1563 = var8.method_1513();
            this.field_1562 = var8.method_1512();
            this.position = arg0.field_1560;
            this.field_1564 = var8.method_1514();
            this.radius = var8.method_593();
            this.field_1551 = var8.method_594();
            this.field_1565 = var8.method_1515();
            this.field_1568 = var8.method_1518();
            this.field_1555 = var8.method_1508();
            this.field_1567 = var8.method_1517();
            if (this.field_1567 === -1) {
                this.method_1519();
            }
            if (arg0.field_1561 !== undefined) {
                this.level = arg0.field_1561;
            }
        } else {
            throw new Error('1425 ');
        }
    }

    // 854 obf: bootstrap.ban._lhp
    method_1519(): void {
        const selector = this.field_1565;
        if (selector === PointLightAnimation.field_1534) {
            this.field_1566 = PointLightAnimation.field_1528;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1535) {
            this.field_1566 = PointLightAnimation.field_1528;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1536) {
            this.field_1566 = PointLightAnimation.field_1531;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1537) {
            this.field_1566 = PointLightAnimation.field_1531;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_1544) {
            this.field_1566 = PointLightAnimation.field_1529;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1545) {
            this.field_1566 = PointLightAnimation.field_1529;
            this.offset = 0;
            this.field_1569 = 2048;
            this.frequency = 8192;
        } else if (selector === PointLightAnimation.field_1542) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1536;
            this.field_1569 = 512;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1543) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1536;
            this.field_1569 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1538) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1280;
            this.field_1569 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1539) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1280;
            this.field_1569 = 768;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1540) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1024;
            this.field_1569 = 1024;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1541) {
            this.field_1566 = PointLightAnimation.field_1530;
            this.offset = 1024;
            this.field_1569 = 1024;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1546) {
            this.field_1566 = PointLightAnimation.field_1528;
            this.offset = 1280;
            this.field_1569 = 768;
            this.frequency = 2048;
        } else if (selector === PointLightAnimation.field_1547) {
            this.field_1566 = PointLightAnimation.field_1528;
            this.offset = 1536;
            this.field_1569 = 512;
            this.frequency = 4096;
        } else if (selector === PointLightAnimation.field_1548) {
            this.field_1566 = PointLightAnimation.field_1528;
            this.offset = 1792;
            this.field_1569 = 256;
            this.frequency = 8192;
        } else {
            this.offset = 0;
            this.field_1566 = PointLightAnimation.field_1527;
            this.field_1569 = 2048;
            this.frequency = 2048;
        }
    }

    // 854 obf: bootstrap.ban._lib
    method_1520(arg0: number): void {
        this.position[1] += arg0;
    }

    // 854 obf: bootstrap.ban._lid
    method_1521(
        arg0: {
            method_1522: (arg0: number, arg1: number) => LightType;
        },
        arg1: number,
        arg2: unknown
    ): number {
        let var1 = true;
        if (this.field_1567 !== -1) {
            const var2 = arg0.method_1522(Js5ConfigGroup_.field_608.field_587, this.field_1567);
            if (var2 !== null) {
                this.field_1566 = var2.method_1523();
                this.offset = var2.getOffset();
                this.field_1569 = var2.method_1524();
                this.frequency = var2.method_1525();
                this.field_1567 = -1;
            } else {
                var1 = false;
            }
        }
        let var3 = 2048;
        if (var1 && !arg2) {
            const var4 = (this.field_1568 + (arg1 * this.frequency) / 50) & 2047;
            const selector2 = this.field_1566;
            if (selector2 === PointLightAnimation.field_1528) {
                var3 = 1024 + Math.sin((var4 / 2048) * (Math.PI * 2)) * 1024;
            } else if (selector2 === PointLightAnimation.field_1530) {
                var3 = PointLightAnimation.field_1550[var4] * 2048;
            } else if (selector2 === PointLightAnimation.field_1531) {
                var3 = (var4 >> 10) << 11;
            } else if (selector2 === PointLightAnimation.field_1529) {
                var3 = var4;
            } else if (selector2 === PointLightAnimation.field_1532) {
                var3 = (var4 < 1024 ? var4 : 2048 - var4) << 1;
            } else {
                var3 = 2048;
            }
        }
        let var5 = (this.offset + ((var3 * this.field_1569) >> 11)) / 2048;
        var5 *= 2;
        return var5;
    }

    // 854 obf: bootstrap.ban._lie
    method_1526(arg0: number): boolean {
        if (arg0 === this.level) {
            return true;
        }
        if (arg0 > this.level) {
            return this.field_1563;
        }
        if (arg0 < this.level) {
            return this.field_1562;
        }
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
