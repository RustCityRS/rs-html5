import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 854 obf: g.fly.b
const field_9622 = new Float32Array(3);

// 854 obf: g.fly
export class Particle {
    // 854 obf: g.fly._hh
    readonly myID: number;
    // 854 obf: g.fly._ovs
    field_9019!: {
        method_6841: () => ParticleEmitterTemplate;
        method_6842: () => Float32Array | number[];
        method_6843: () => ParticleEffectorRaw[];
    };
    // 854 obf: g.fly.lifetime
    private lifetime: number;
    // 854 obf: g.fly._ovf
    private field_9020: number;
    // 854 obf: g.fly.position
    private readonly position: Float32Array;
    // 854 obf: g.fly._eis
    readonly field_8512: Float32Array;
    // 854 obf: g.fly._ovg
    private field_9021: number;
    // 854 obf: g.fly.size
    size: number;
    // 854 obf: g.fly._ovi
    private field_9022: number;
    // 854 obf: g.fly._ovk
    private field_9023: number;
    // 854 obf: g.fly._ovm
    private field_9024: boolean;
    // 854 obf: g.fly._ovn
    private field_9025: boolean;
    // 854 obf: g.fly._npz
    private field_9026: number;
    // 854 obf: g.fly._nqa
    private field_9027: number;
    // 854 obf: g.fly.b
    private b: number;
    // 854 obf: g.fly.a
    private a: number;
    // 854 obf: g.fly._wu
    rgba: number;
    // 854 obf: g.fly._kzx
    readonly field_9028: number;

    // 854 obf: g.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_9020 = 0;
        this.position = new Float32Array(3);
        this.field_8512 = new Float32Array(3);
        this.field_9021 = 0;
        this.size = 0;
        this.field_9022 = 0;
        this.field_9023 = 0;
        this.field_9024 = false;
        this.field_9025 = false;
        this.field_9026 = 0;
        this.field_9027 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_9028 = 0;
    }

    // 854 obf: g.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 854 obf: g.fly._ovo
    method_6844(): unknown {
        return this.field_9019;
    }

    // 854 obf: g.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 854 obf: g.fly._ovp
    method_6845(): Float32Array {
        return this.field_8512;
    }

    // 854 obf: g.fly._ovr
    method_6846(): number {
        return this.field_9021;
    }

    // 854 obf: g.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: g.fly._mer
    getRotationQuat(): number {
        return this.field_9023;
    }

    // 854 obf: g.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 854 obf: g.fly.fill
    fill(
        arg0: {
            method_6841: () => ParticleEmitterTemplate;
            method_6842: () => Float32Array | number[];
            method_6843: () => ParticleEffectorRaw[];
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_9019 = arg0;
        this.lifetime = arg1;
        this.field_9020 = 0;
        this.field_9021 = arg2;
        this.field_9022 = arg3;
        this.size = arg4;
        this.field_9023 = arg5;
        this.rgba = arg6;
        const var1 = this.field_9019.method_6841();
        if (arg7 && var1.method_6489() !== BufferHeap.FLOAT32_MIN) {
            this.field_9024 = true;
        } else {
            this.field_9024 = false;
        }
        this.field_9026 = (this.rgba >> 24) & 255;
        this.field_9027 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6492() !== BufferHeap.FLOAT32_MIN) {
            this.field_9025 = true;
        } else {
            this.field_9025 = false;
        }
        this.a = this.rgba & 255;
    }

    // 854 obf: g.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_9020 += arg0;
        if (this.field_9020 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_9019.method_6841();
        this.method_6847(arg0, var1);
        this.method_6848(arg0);
        this.method_6849(arg0);
        this.method_6850(arg0, var1);
        this.size += var1.method_6494() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8512, this.field_9021 * arg0, field_9622));
        return true;
    }

    // 854 obf: g.fly._ovt
    method_6847(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6471() !== BufferHeap.FLOAT32_MIN && this.field_9020 < arg1.method_6472()) {
            this.field_9021 += arg1.method_6493() * arg0;
        }
        const var1 = arg1.method_6473();
        const var2 = arg1.method_6474();
        if (var1 !== ParticleConstants.field_8730 && var2 !== 0) {
            vec3.subtract(this.position, this.field_9019.method_6842(), field_9622);
            let var3 = field_9622[0] * field_9622[0] + field_9622[1] * field_9622[1] + field_9622[2] * field_9622[2];
            if (var1 === ParticleConstants.field_8731) {
                var3 = Math.sqrt(var3);
            }
            this.field_9021 -= this.field_9021 * var3 * arg0 * var2;
        }
    }

    // 854 obf: g.fly._bsv
    method_6848(arg0: number): undefined {
        if (this.field_9022 === 0) {
            return;
        }
        this.field_9023 = (this.field_9023 + (this.field_9022 / 2048) * arg0) % (2 * Math.PI);
    }

    // 854 obf: g.fly._ovv
    method_6850(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_9024) {
            if (this.field_9020 > arg1.method_6482()) {
                this.field_9024 = false;
            } else {
                this.field_9026 += arg1.method_6489() * arg0;
                this.field_9027 += arg1.method_6490() * arg0;
                this.b += arg1.method_6491() * arg0;
                if (this.field_9026 < 0) {
                    this.field_9026 = 0;
                } else if (this.field_9026 > 255) {
                    this.field_9026 = 255;
                }

                if (this.field_9027 < 0) {
                    this.field_9027 = 0;
                } else if (this.field_9027 > 255) {
                    this.field_9027 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_9026 & 255) << 24) | ((this.field_9027 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_9025) {
            if (this.field_9020 > arg1.method_6483()) {
                this.field_9025 = false;
            } else {
                this.a += arg1.method_6492() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 854 obf: g.fly._ovw
    method_6849(arg0: number): undefined {
        const var1 = this.field_9019.method_6843();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6731();
            if (var3.method_6732() === ParticleConstants.field_8733) {
                this.field_8512[0] += var4[0] * arg0;
                this.field_8512[1] += var4[1] * arg0;
                this.field_8512[2] += var4[2] * arg0;
            } else {
                this.position[0] += var4[0] * arg0;
                this.position[1] += var4[1] * arg0;
                this.position[2] += var4[2] * arg0;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
