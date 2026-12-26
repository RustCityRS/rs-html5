import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// 780 obf: g.fly.b
const field_9274 = new Float32Array(3);

// 780 obf: g.fly
export class Particle {
    // 780 obf: g.fly._gv
    readonly myID: number;
    // 780 obf: g.fly._ovs
    field_8676!: {
        method_6591: () => ParticleEmitterTemplate;
        method_6592: () => Float32Array | number[];
        method_6593: () => ParticleEffectorRaw[];
    };
    // 780 obf: g.fly.lifetime
    private lifetime: number;
    // 780 obf: g.fly._ovf
    private field_8677: number;
    // 780 obf: g.fly.position
    private readonly position: Float32Array;
    // 780 obf: g.fly._eis
    readonly field_8168: Float32Array;
    // 780 obf: g.fly._ovg
    private field_8678: number;
    // 780 obf: g.fly.size
    size: number;
    // 780 obf: g.fly._ovi
    private field_8679: number;
    // 780 obf: g.fly._ovk
    private field_8680: number;
    // 780 obf: g.fly._ovm
    private field_8681: boolean;
    // 780 obf: g.fly._ovn
    private field_8682: boolean;
    // 780 obf: g.fly._npz
    private field_8683: number;
    // 780 obf: g.fly._nqa
    private field_8684: number;
    // 780 obf: g.fly.b
    private b: number;
    // 780 obf: g.fly.a
    private a: number;
    // 780 obf: g.fly._wu
    rgba: number;
    // 780 obf: g.fly._kzx
    readonly field_8685: number;

    // 780 obf: g.fly.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_8677 = 0;
        this.position = new Float32Array(3);
        this.field_8168 = new Float32Array(3);
        this.field_8678 = 0;
        this.size = 0;
        this.field_8679 = 0;
        this.field_8680 = 0;
        this.field_8681 = false;
        this.field_8682 = false;
        this.field_8683 = 0;
        this.field_8684 = 0;
        this.b = 0;
        this.a = 0;
        this.rgba = 0;
        this.field_8685 = 0;
    }

    // 780 obf: g.fly._bjx
    getID(): number {
        return this.myID;
    }

    // 780 obf: g.fly._ovo
    method_6594(): unknown {
        return this.field_8676;
    }

    // 780 obf: g.fly._bix
    getPosition(): Float32Array {
        return this.position;
    }

    // 780 obf: g.fly._ovp
    method_6595(): Float32Array {
        return this.field_8168;
    }

    // 780 obf: g.fly._ovr
    method_6596(): number {
        return this.field_8678;
    }

    // 780 obf: g.fly.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: g.fly._mer
    getRotationQuat(): number {
        return this.field_8680;
    }

    // 780 obf: g.fly._wq
    getRGBA(): number {
        return this.rgba;
    }

    // 780 obf: g.fly.fill
    fill(
        arg0: {
            method_6591: () => ParticleEmitterTemplate;
            method_6592: () => Float32Array | number[];
            method_6593: () => ParticleEffectorRaw[];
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
        this.field_8676 = arg0;
        this.lifetime = arg1;
        this.field_8677 = 0;
        this.field_8678 = arg2;
        this.field_8679 = arg3;
        this.size = arg4;
        this.field_8680 = arg5;
        this.rgba = arg6;
        const var1 = this.field_8676.method_6591();
        if (arg7 && var1.method_6239() !== BufferHeap.FLOAT32_MIN) {
            this.field_8681 = true;
        } else {
            this.field_8681 = false;
        }
        this.field_8683 = (this.rgba >> 24) & 255;
        this.field_8684 = (this.rgba >> 16) & 255;
        this.b = (this.rgba >> 8) & 255;
        if (arg8 && var1.method_6242() !== BufferHeap.FLOAT32_MIN) {
            this.field_8682 = true;
        } else {
            this.field_8682 = false;
        }
        this.a = this.rgba & 255;
    }

    // 780 obf: g.fly._bfc
    mainLogic(arg0: number): boolean {
        this.field_8677 += arg0;
        if (this.field_8677 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_8676.method_6591();
        this.method_6597(arg0, var1);
        this.method_6598(arg0);
        this.method_6599(arg0);
        this.method_6600(arg0, var1);
        this.size += var1.method_6244() * arg0;
        vec3.add(this.position, vec3.scale(this.field_8168, this.field_8678 * arg0, field_9274));
        return true;
    }

    // 780 obf: g.fly._ovt
    method_6597(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_6221() !== BufferHeap.FLOAT32_MIN && this.field_8677 < arg1.method_6222()) {
            this.field_8678 += arg1.method_6243() * arg0;
        }
        const var1 = arg1.method_6223();
        const var2 = arg1.method_6224();
        if (var1 !== ParticleConstants.field_8388 && var2 !== 0) {
            vec3.subtract(this.position, this.field_8676.method_6592(), field_9274);
            let var3 = field_9274[0] * field_9274[0] + field_9274[1] * field_9274[1] + field_9274[2] * field_9274[2];
            if (var1 === ParticleConstants.field_8389) {
                var3 = Math.sqrt(var3);
            }
            this.field_8678 -= this.field_8678 * var3 * arg0 * var2;
        }
    }

    // 780 obf: g.fly._bsv
    method_6598(arg0: number): undefined {
        if (this.field_8679 === 0) {
            return;
        }
        this.field_8680 = (this.field_8680 + (this.field_8679 / 2048) * arg0) % (2 * Math.PI);
    }

    // 780 obf: g.fly._ovv
    method_6600(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_8681) {
            if (this.field_8677 > arg1.method_6232()) {
                this.field_8681 = false;
            } else {
                this.field_8683 += arg1.method_6239() * arg0;
                this.field_8684 += arg1.method_6240() * arg0;
                this.b += arg1.method_6241() * arg0;
                if (this.field_8683 < 0) {
                    this.field_8683 = 0;
                } else if (this.field_8683 > 255) {
                    this.field_8683 = 255;
                }

                if (this.field_8684 < 0) {
                    this.field_8684 = 0;
                } else if (this.field_8684 > 255) {
                    this.field_8684 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.rgba = ((this.field_8683 & 255) << 24) | ((this.field_8684 & 255) << 16) | ((this.b & 255) << 8) | (this.rgba & 255);
            }
        }
        if (this.field_8682) {
            if (this.field_8677 > arg1.method_6233()) {
                this.field_8682 = false;
            } else {
                this.a += arg1.method_6242() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.rgba = (this.rgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 780 obf: g.fly._ovw
    method_6599(arg0: number): undefined {
        const var1 = this.field_8676.method_6593();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_6481();
            if (var3.method_6482() === ParticleConstants.field_8391) {
                this.field_8168[0] += var4[0] * arg0;
                this.field_8168[1] += var4[1] * arg0;
                this.field_8168[2] += var4[2] * arg0;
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
