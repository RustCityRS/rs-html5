// 858 f.ehn, g.fly, bootstrap.brr (module 181)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';
const b = new Float32Array(3);
export class Particle {
    declare myID: any;
    declare lifetime: number;
    declare member2016: number;
    declare position: Float32Array;
    declare member328: Float32Array;
    declare member2017: number;
    declare size: number;
    declare member2018: number;
    declare member2019: number;
    declare member2020: boolean;
    declare member2021: boolean;
    declare member2022: number;
    declare member2023: number;
    declare b: number;
    declare a: number;
    declare rgba: number;
    declare member2024: number;
    declare member2015: any;
    constructor(myID) {
        this.myID = myID;
        this.lifetime = 0;
        this.member2016 = 0;
        this.position = new Float32Array(3);
        this.member328 = new Float32Array(3);
        this.member2017 = 0;
        this.size = 0;
        this.member2018 = 0;
        this.member2019 = 0;
        this.member2020 = false;
        this.member2021 = false;
        this.member2022 = 0;
        this.member2023 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.member2024 = 0;
    }
    getID() {
        return this.myID;
    }
    member2025() {
        return this.member2015;
    }
    getPosition() {
        return this.position;
    }
    member2027() {
        return this.member328;
    }
    member2028() {
        return this.member2017;
    }
    getSize() {
        return this.size;
    }
    getRotationQuat() {
        return this.member2019;
    }
    getRGBA() {
        return this.rgba;
    }
    fill(n, lifetime, h, c, k, m, rgba, j, e) {
        this.member2015 = n;
        this.lifetime = lifetime;
        this.member2016 = 0;
        this.member2017 = h;
        this.member2018 = c;
        this.size = k;
        this.member2019 = m;
        this.rgba = rgba;
        const g = this.member2015.member2030();
        if (j && g.member710() !== BufferHeap.FLOAT32_MIN) {
            this.member2020 = true;
        } else {
            this.member2020 = false;
        }
        this.member2022 = (this.rgba >> 24) & 255;
        this.member2023 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (e && g.member713() !== BufferHeap.FLOAT32_MIN) {
            this.member2021 = true;
        } else {
            this.member2021 = false;
        }
        this.a = this.rgba & 255;
    }
    mainLogic(c) {
        this.member2016 += c;
        if (this.member2016 >= this.lifetime) {
            return false;
        }
        const d = this.member2015.member2030();
        this.member2031(c, d);
        this.member2032(c);
        this.member2033(c);
        this.member2034(c, d);
        this.size += d.member715() * c;
        vec3.add(this.position, vec3.scale(this.member328, this.member2017 * c, b));
        return true;
    }
    member2031(e, g) {
        if (g.member691() !== BufferHeap.FLOAT32_MIN && this.member2016 < g.member692()) {
            this.member2017 += g.member714() * e;
        }
        const c = g.member693();
        const d = g.member694();
        if (c !== ParticleConstants.member620 && d !== 0) {
            vec3.subtract(this.position, this.member2015.member2035(), b);
            let h = b[0] * b[0] + b[1] * b[1] + b[2] * b[2];
            if (c === ParticleConstants.member621) {
                h = Math.sqrt(h);
            }
            this.member2017 -= this.member2017 * h * e * d;
        }
    }
    member2032(c) {
        if (this.member2018 === 0) {
            return;
        }
        this.member2019 = (this.member2019 + (this.member2018 / 2048) * c) % (2 * Math.PI);
    }
    member2034(c, d) {
        if (this.member2020) {
            if (this.member2016 > d.member703()) {
                this.member2020 = false;
            } else {
                this.member2022 += d.member710() * c;
                this.member2023 += d.member711() * c;
                this.b += d.member712() * c;
                if (this.member2022 < 0) {
                    this.member2022 = 0;
                } else if (this.member2022 > 255) {
                    this.member2022 = 255;
                }
                if (this.member2023 < 0) {
                    this.member2023 = 0;
                } else if (this.member2023 > 255) {
                    this.member2023 = 255;
                }
                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }
                this.rgba = ((this.member2022 & 255) << 24) | ((this.member2023 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.member2021) {
            if (this.member2016 > d.member704()) {
                this.member2021 = false;
            } else {
                this.a += d.member713() * c;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }
                this.rgba = (this.rgba & 4294967040) | (this.a & 255);
            }
        }
    }
    member2033(h) {
        const g = this.member2015.member2036();
        if (g === null) {
            return;
        }
        for (let c = 0; c < g.length; c++) {
            const e = g[c];
            const d = e.member1953();
            if (e.member1954() === ParticleConstants.member623) {
                this.member328[0] += d[0] * h;
                this.member328[1] += d[1] * h;
                this.member328[2] += d[2] * h;
            } else {
                this.position[0] += d[0] * h;
                this.position[1] += d[1] * h;
                this.position[2] += d[2] * h;
            }
        }
    }
}
