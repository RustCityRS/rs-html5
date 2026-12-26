import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 783 obf: g.fly.b
const field_9303 = new Float32Array(3);

// 783 obf: g.fly
export class Particle {
    // 783 obf: g.fly._ha
    readonly myID: number;
    // 783 obf: g.fly._ovs
    field_8705!: {
        method_6618: () => ParticleEmitterTemplate;
        method_6619: () => Float32Array | number[];
        method_6620: () => ParticleEffectorRaw[];
    };
    // 783 obf: g.fly.lifetime
    private lifetime: number;
    // 783 obf: g.fly._ovf
    private field_8706: number;
    // 783 obf: g.fly.position
    private readonly position: Float32Array;
    // 783 obf: g.fly._eis
    readonly field_8196: Float32Array;
    // 783 obf: g.fly._ovg
    private field_8707: number;
    // 783 obf: g.fly.size
    size: number;
    // 783 obf: g.fly._ovi
    private field_8708: number;
    // 783 obf: g.fly._ovk
    private field_8709: number;
    // 783 obf: g.fly._ovm
    private field_8710: boolean;
    // 783 obf: g.fly._ovn
    private field_8711: boolean;
    // 783 obf: g.fly._npz
    private field_8712: number;
    // 783 obf: g.fly._nqa
    private field_8713: number;
    // 783 obf: g.fly.b
    private b: number;
    // 783 obf: g.fly.a
    private a: number;
    // 783 obf: g.fly._wu
    rgba: number;
    // 783 obf: g.fly._kzx
    readonly field_8714: number;

    // 783 obf: g.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_8706 = 0;
        this.position = new Float32Array(3);
        this.field_8196 = new Float32Array(3);
        this.field_8707 = 0;
        this.size = 0;
        this.field_8708 = 0;
        this.field_8709 = 0;
        this.field_8710 = false;
        this.field_8711 = false;
        this.field_8712 = 0;
        this.field_8713 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_8714 = 0;
    }

    // 783 obf: g.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 783 obf: g.fly._ovo
    method_6621(): unknown {
        return this.field_8705;
    }

    // 783 obf: g.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 783 obf: g.fly._ovp
    method_6622(): Float32Array {
        return this.field_8196;
    }

    // 783 obf: g.fly._ovr
    method_6623(): number {
        return this.field_8707;
    }

    // 783 obf: g.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: g.fly._mer
    getRotationQuat(): number {
        return this.field_8709;
    }

    // 783 obf: g.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 783 obf: g.fly.fill
    fill(
        arg0: {
            method_6618: () => ParticleEmitterTemplate;
            method_6619: () => Float32Array | number[];
            method_6620: () => ParticleEffectorRaw[];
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
        this.field_8705 = arg0;
        this.lifetime = arg1;
        this.field_8706 = 0;
        this.field_8707 = arg2;
        this.field_8708 = arg3;
        this.size = arg4;
        this.field_8709 = arg5;
        this.rgba = arg6;
        const var1 = this.field_8705.method_6618();
        if (arg7 && var1.method_6266() !== BufferHeap.FLOAT32_MIN) {
            this.field_8710 = true;
        } else {
            this.field_8710 = false;
        }
        this.field_8712 = (this.rgba >> 24) & 255;
        this.field_8713 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6269() !== BufferHeap.FLOAT32_MIN) {
            this.field_8711 = true;
        } else {
            this.field_8711 = false;
        }
        this.a = this.rgba & 255;
    }

    // 783 obf: g.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_8706 += arg0;
        if (this.field_8706 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_8705.method_6618();
        this.method_6624(arg0, var1);
        this.method_6625(arg0);
        this.method_6626(arg0);
        this.method_6627(arg0, var1);
        this.size += var1.method_6271() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8196, this.field_8707 * arg0, field_9303));
        return true;
    }

    // 783 obf: g.fly._ovt
    method_6624(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6248() !== BufferHeap.FLOAT32_MIN && this.field_8706 < arg1.method_6249()) {
            this.field_8707 += arg1.method_6270() * arg0;
        }
        const var1 = arg1.method_6250();
        const var2 = arg1.method_6251();
        if (var1 !== ParticleConstants.field_8416 && var2 !== 0) {
            vec3.subtract(this.position, this.field_8705.method_6619(), field_9303);
            let var3 = field_9303[0] * field_9303[0] + field_9303[1] * field_9303[1] + field_9303[2] * field_9303[2];
            if (var1 === ParticleConstants.field_8417) {
                var3 = Math.sqrt(var3);
            }
            this.field_8707 -= this.field_8707 * var3 * arg0 * var2;
        }
    }

    // 783 obf: g.fly._bsv
    method_6625(arg0: number): undefined {
        if (this.field_8708 === 0) {
            return;
        }
        this.field_8709 = (this.field_8709 + (this.field_8708 / 2048) * arg0) % (2 * Math.PI);
    }

    // 783 obf: g.fly._ovv
    method_6627(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_8710) {
            if (this.field_8706 > arg1.method_6259()) {
                this.field_8710 = false;
            } else {
                this.field_8712 += arg1.method_6266() * arg0;
                this.field_8713 += arg1.method_6267() * arg0;
                this.b += arg1.method_6268() * arg0;
                if (this.field_8712 < 0) {
                    this.field_8712 = 0;
                } else if (this.field_8712 > 255) {
                    this.field_8712 = 255;
                }

                if (this.field_8713 < 0) {
                    this.field_8713 = 0;
                } else if (this.field_8713 > 255) {
                    this.field_8713 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_8712 & 255) << 24) | ((this.field_8713 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_8711) {
            if (this.field_8706 > arg1.method_6260()) {
                this.field_8711 = false;
            } else {
                this.a += arg1.method_6269() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 783 obf: g.fly._ovw
    method_6626(arg0: number): undefined {
        const var1 = this.field_8705.method_6620();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6508();
            if (var3.method_6509() === ParticleConstants.field_8419) {
                this.field_8196[0] += var4[0] * arg0;
                this.field_8196[1] += var4[1] * arg0;
                this.field_8196[2] += var4[2] * arg0;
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
