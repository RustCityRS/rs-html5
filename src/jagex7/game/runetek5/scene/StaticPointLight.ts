// 858 bootstrap.ba (module 396)
import { MapConstants } from '../../../constants/MapConstants';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { PointLightAnimation } from './PointLightAnimation';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
export class StaticPointLight {
    position: Float32Array = new Float32Array(3);
    member4618: number = -1;
    member4527: number = -1;
    frequency: number = 0;
    member4619: number = 0;
    member4620: number = 0;
    offset: number = 0;
    declare level: any;
    declare member4614: any;
    declare member4613: any;
    declare member4615: Uint32Array;
    declare radius: number;
    declare colour$1: any;
    declare member4616: any;
    declare member4617: any;
    constructor(b) {
        this.init(b);
    }
    getLevel() {
        return this.level;
    }
    getPosition() {
        return this.position;
    }
    member4621() {
        return this.member4613;
    }
    member4622() {
        return this.member4614;
    }
    member4623() {
        return this.member4615;
    }
    member4624() {
        return this.member4616;
    }
    member4625() {
        return this.member4617;
    }
    getRGB() {
        return this.colour$1;
    }
    getRadius() {
        return this.radius;
    }
    member4626() {
        return this.member4618;
    }
    member4627() {
        return this.member4619;
    }
    member4531() {
        return this.member4527;
    }
    init(h) {
        if (h.packet !== undefined) {
            this.level = h.packet.g1();
            this.member4614 = (this.level & 8) != 0;
            this.member4613 = (this.level & 16) != 0;
            this.level = this.level & 7;
            this.position[0] = h.packet.g2();
            this.position[2] = h.packet.g2();
            this.position[1] = h.packet.g2();
            const d = h.packet.g1();
            const g = d * 2 + 1;
            this.member4615 = new Uint32Array(g);
            for (let j = 0; j < this.member4615.length; j++) {
                const k = h.packet.g2();
                let i = k >>> 8;
                let e = k & 255;
                if (i >= g) {
                    i = g - 1;
                }
                if (e > g - i) {
                    e = g - i;
                }
                this.member4615[j] = (i << 8) | e;
            }
            this.radius = d * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
            this.radius *= 2;
            this.colour$1 = ColourUtils.member1441(h.packet.g2());
            const b = h.packet.g1();
            this.member4616 = b & 31;
            this.member4619 = (b & 224) << 3;
            this.member4527 = h.packet.g2s();
            if (this.member4616 !== PointLightAnimation.member4611) {
                this.member4628();
            } else {
                this.member4618 = h.packet.g2();
            }
        } else if (h.member4629 !== undefined && h.member4630 !== undefined && h.zoneAngle !== undefined) {
            const c = h.member4629;
            this.level = c.getLevel();
            this.member4614 = c.member4622();
            this.member4613 = c.member4621();
            this.position = h.member4630;
            this.member4615 = c.member4623();
            this.radius = c.getRadius();
            this.colour$1 = c.getRGB();
            this.member4616 = c.member4624();
            this.member4619 = c.member4627();
            this.member4527 = c.member4531();
            this.member4618 = c.member4626();
            if (this.member4618 === -1) {
                this.member4628();
            }
            if (h.member4631 !== undefined) {
                this.level = h.member4631;
            }
        } else {
            throw new Error('1289 ');
        }
    }
    member4628() {
        switch (this.member4616) {
            case PointLightAnimation.member4596:
                this.member4617 = PointLightAnimation.member4590;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4597:
                this.member4617 = PointLightAnimation.member4590;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 4096;
                break;
            case PointLightAnimation.member4598:
                this.member4617 = PointLightAnimation.member4593;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4599:
                this.member4617 = PointLightAnimation.member4593;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 8192;
                break;
            case PointLightAnimation.member4606:
                this.member4617 = PointLightAnimation.member4591;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4607:
                this.member4617 = PointLightAnimation.member4591;
                this.offset = 0;
                this.member4620 = 2048;
                this.frequency = 8192;
                break;
            case PointLightAnimation.member4604:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1536;
                this.member4620 = 512;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4605:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1536;
                this.member4620 = 512;
                this.frequency = 4096;
                break;
            case PointLightAnimation.member4600:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1280;
                this.member4620 = 768;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4601:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1280;
                this.member4620 = 768;
                this.frequency = 4096;
                break;
            case PointLightAnimation.member4602:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1024;
                this.member4620 = 1024;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4603:
                this.member4617 = PointLightAnimation.member4592;
                this.offset = 1024;
                this.member4620 = 1024;
                this.frequency = 4096;
                break;
            case PointLightAnimation.member4608:
                this.member4617 = PointLightAnimation.member4590;
                this.offset = 1280;
                this.member4620 = 768;
                this.frequency = 2048;
                break;
            case PointLightAnimation.member4609:
                this.member4617 = PointLightAnimation.member4590;
                this.offset = 1536;
                this.member4620 = 512;
                this.frequency = 4096;
                break;
            case PointLightAnimation.member4610:
                this.member4617 = PointLightAnimation.member4590;
                this.offset = 1792;
                this.member4620 = 256;
                this.frequency = 8192;
                break;
            default:
                this.offset = 0;
                this.member4617 = PointLightAnimation.member4589;
                this.member4620 = 2048;
                this.frequency = 2048;
                break;
        }
    }
    member4632(b) {
        this.position[1] += b;
    }
    member4540(h, j, e) {
        let i = true;
        if (this.member4618 !== -1) {
            const configType = h.getConfigType(Js5ConfigGroup.LIGHTTYPE.groupId, this.member4618);
            if (configType !== null) {
                this.member4617 = configType.getFunction();
                this.offset = configType.getOffset();
                this.member4620 = configType.getAmplitude();
                this.frequency = configType.getFrequency();
                this.member4618 = -1;
            } else {
                i = false;
            }
        }
        let c = 2048;
        if (i && !e) {
            const d = (this.member4619 + (j * this.frequency) / 50) & 2047;
            switch (this.member4617) {
                case PointLightAnimation.member4590:
                    c = 1024 + Math.sin((d / 2048) * (Math.PI * 2)) * 1024;
                    break;
                case PointLightAnimation.member4592:
                    c = PointLightAnimation.member4612[d] * 2048;
                    break;
                case PointLightAnimation.member4593:
                    c = (d >> 10) << 11;
                    break;
                case PointLightAnimation.member4591:
                    c = d;
                    break;
                case PointLightAnimation.member4594:
                    c = (d < 1024 ? d : 2048 - d) << 1;
                    break;
                default:
                    c = 2048;
                    break;
            }
        }
        let b = (this.offset + ((c * this.member4620) >> 11)) / 2048;
        b *= 2;
        return b;
    }
    member4543(b) {
        if (b === this.level) {
            return true;
        }
        if (b > this.level) {
            return this.member4614;
        }
        if (b < this.level) {
            return this.member4613;
        }
        return false;
    }
}
