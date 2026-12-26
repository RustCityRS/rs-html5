import type { class_35 } from '../../../unidentified/class_35';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.blq.b
const field_4835 = new Float32Array(3);

// 783 obf: bootstrap.blq
export class Particle {
    // 783 obf: bootstrap.blq._ha
    readonly myID: number;
    // 783 obf: bootstrap.blq._ipy
    field_1375!: {
        method_1231: () => ParticleEmitterTemplate;
        method_1232: () => Float32Array<ArrayBufferLike>;
        method_1233: () => class_35[];
    };
    // 783 obf: bootstrap.blq.lifetime
    lifetime: number;
    // 783 obf: bootstrap.blq._ipk
    private field_1376: number;
    // 783 obf: bootstrap.blq.position
    readonly position: Float32Array;
    // 783 obf: bootstrap.blq._ipl
    readonly method_603: Float32Array;
    // 783 obf: bootstrap.blq._cam
    field_1377: number;
    // 783 obf: bootstrap.blq.size
    size: number;
    // 783 obf: bootstrap.blq._ipm
    private field_1378: number;
    // 783 obf: bootstrap.blq._ipn
    field_1379: number;
    // 783 obf: bootstrap.blq._ipo
    private field_1380: boolean;
    // 783 obf: bootstrap.blq._ipq
    private field_1381: boolean;
    // 783 obf: bootstrap.blq._hvb
    field_1382: number;
    // 783 obf: bootstrap.blq._hvc
    field_1383: number;
    // 783 obf: bootstrap.blq.b
    b: number;
    // 783 obf: bootstrap.blq.a
    a: number;
    // 783 obf: bootstrap.blq._bpf
    materialRgba: number;
    // 783 obf: bootstrap.blq._ips
    field_1384: number;

    // 783 obf: bootstrap.blq.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_1376 = 0;
        this.position = new Float32Array(3);
        this.method_603 = new Float32Array(3);
        this.field_1377 = 0;
        this.size = 0;
        this.field_1378 = 0;
        this.field_1379 = 0;
        this.field_1380 = false;
        this.field_1381 = false;
        this.field_1382 = 0;
        this.field_1383 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_1384 = 0;
    }

    // 783 obf: bootstrap.blq._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.blq._ipu
    method_1234(): unknown {
        return this.field_1375;
    }

    // 783 obf: bootstrap.blq._bda
    method_745(): Float32Array {
        return this.position;
    }

    // 783 obf: bootstrap.blq._ipv
    method_1235(): Float32Array {
        return this.method_603;
    }

    // 783 obf: bootstrap.blq._ipx
    method_1236(): number {
        return this.field_1377;
    }

    // 783 obf: bootstrap.blq.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: bootstrap.blq._gsc
    method_1237(): number {
        return this.field_1379;
    }

    // 783 obf: bootstrap.blq._bcc
    getRGBA(): number {
        return this.materialRgba;
    }

    // 783 obf: bootstrap.blq.fill
    fill(
        arg0: {
            method_1231: () => ParticleEmitterTemplate;
            method_1232: () => Float32Array<ArrayBufferLike>;
            method_1233: () => class_35[];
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
        this.field_1375 = arg0;
        this.lifetime = arg1;
        this.field_1376 = 0;
        this.field_1377 = arg2;
        this.field_1378 = arg3;
        this.size = arg4;
        this.field_1379 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_1375.method_1231();
        if (arg7 && var1.method_1214() !== BufferHeap.field_8) {
            this.field_1380 = true;
        } else {
            this.field_1380 = false;
        }
        this.field_1382 = (this.materialRgba >> 24) & 255;
        this.field_1383 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_1217() !== BufferHeap.field_8) {
            this.field_1381 = true;
        } else {
            this.field_1381 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 783 obf: bootstrap.blq._rq
    method_698(arg0: number): boolean {
        this.field_1376 += arg0;
        if (this.field_1376 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_1375.method_1231();
        this.method_1238(arg0, var1);
        this.method_1239(arg0);
        this.method_1240(arg0);
        this.method_1241(arg0, var1);
        this.size += var1.method_1219() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4835) => number[]) & typeof vec3.scale)(
                this.method_603,
                this.field_1377 * arg0,
                field_4835
            )
        );
        return true;
    }

    // 783 obf: bootstrap.blq._iqa
    method_1238(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_1166() !== BufferHeap.field_8 && this.field_1376 < arg1.method_1167()) {
            this.field_1377 += arg1.method_1218() * arg0;
        }
        const var1 = arg1.method_1204();
        const var2 = arg1.method_1205();
        if (var1 !== ParticleConstants.field_1318 && var2 !== 0) {
            (
                vec3.method_597 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4835) => number[]) &
                    typeof vec3.method_597
            )(this.position, this.field_1375.method_1232(), field_4835);
            let var3 = field_4835[0] * field_4835[0] + field_4835[1] * field_4835[1] + field_4835[2] * field_4835[2];
            if (var1 === ParticleConstants.field_1319) {
                var3 = Math.sqrt(var3);
            }
            this.field_1377 -= this.field_1377 * var3 * arg0 * var2;
        }
    }

    // 783 obf: bootstrap.blq._iqb
    method_1239(arg0: number): undefined {
        if (this.field_1378 === 0) {
            return;
        }
        this.field_1379 = (this.field_1379 + (this.field_1378 / 2048) * arg0) % (2 * Math.PI);
    }

    // 783 obf: bootstrap.blq._iqd
    method_1241(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_1380) {
            if (this.field_1376 > arg1.method_1208()) {
                this.field_1380 = false;
            } else {
                this.field_1382 += arg1.method_1214() * arg0;
                this.field_1383 += arg1.method_1215() * arg0;
                this.b += arg1.method_1216() * arg0;
                if (this.field_1382 < 0) {
                    this.field_1382 = 0;
                } else if (this.field_1382 > 255) {
                    this.field_1382 = 255;
                }

                if (this.field_1383 < 0) {
                    this.field_1383 = 0;
                } else if (this.field_1383 > 255) {
                    this.field_1383 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_1382 & 255) << 24) | ((this.field_1383 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_1381) {
            if (this.field_1376 > arg1.method_1177()) {
                this.field_1381 = false;
            } else {
                this.a += arg1.method_1217() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 783 obf: bootstrap.blq._iqe
    method_1240(arg0: number): undefined {
        const var1 = this.field_1375.method_1233();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_794();
            if (var3.method_795() === ParticleConstants.field_1321) {
                this.method_603[0] += var4[0] * arg0;
                this.method_603[1] += var4[1] * arg0;
                this.method_603[2] += var4[2] * arg0;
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
