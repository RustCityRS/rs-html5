import type { class_134 } from '../../../unidentified/class_134';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.it.b
const field_4942 = new Float32Array(3);

// 831 obf: bootstrap.it
export class Particle {
    // 831 obf: bootstrap.it._he
    readonly myID: number;
    // 831 obf: bootstrap.it._jde
    field_1439!: {
        method_938: () => ParticleEmitterTemplate;
        method_939: () => Float32Array<ArrayBufferLike>;
        method_940: () => class_134[];
    };
    // 831 obf: bootstrap.it.lifetime
    lifetime: number;
    // 831 obf: bootstrap.it._jcr
    private field_1440: number;
    // 831 obf: bootstrap.it.position
    readonly position: Float32Array;
    // 831 obf: bootstrap.it._jct
    readonly method_190: Float32Array;
    // 831 obf: bootstrap.it._cbz
    field_1441: number;
    // 831 obf: bootstrap.it.size
    size: number;
    // 831 obf: bootstrap.it._jcu
    private field_1442: number;
    // 831 obf: bootstrap.it._jcv
    field_1443: number;
    // 831 obf: bootstrap.it._jcx
    private field_1444: boolean;
    // 831 obf: bootstrap.it._jcy
    private field_1445: boolean;
    // 831 obf: bootstrap.it._ihs
    field_1446: number;
    // 831 obf: bootstrap.it._ihu
    field_1447: number;
    // 831 obf: bootstrap.it.b
    b: number;
    // 831 obf: bootstrap.it.a
    a: number;
    // 831 obf: bootstrap.it._bqn
    materialRgba: number;
    // 831 obf: bootstrap.it._jcz
    field_1448: number;

    // 831 obf: bootstrap.it.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_1440 = 0;
        this.position = new Float32Array(3);
        this.method_190 = new Float32Array(3);
        this.field_1441 = 0;
        this.size = 0;
        this.field_1442 = 0;
        this.field_1443 = 0;
        this.field_1444 = false;
        this.field_1445 = false;
        this.field_1446 = 0;
        this.field_1447 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_1448 = 0;
    }

    // 831 obf: bootstrap.it._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.it._jdb
    method_941(): unknown {
        return this.field_1439;
    }

    // 831 obf: bootstrap.it._bdx
    method_942(): Float32Array {
        return this.position;
    }

    // 831 obf: bootstrap.it._jdc
    method_943(): Float32Array {
        return this.method_190;
    }

    // 831 obf: bootstrap.it._jdd
    method_944(): number {
        return this.field_1441;
    }

    // 831 obf: bootstrap.it.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: bootstrap.it._hay
    method_945(): number {
        return this.field_1443;
    }

    // 831 obf: bootstrap.it._bdb
    getRGBA(): number {
        return this.materialRgba;
    }

    // 831 obf: bootstrap.it.fill
    fill(
        arg0: { method_938: () => ParticleEmitterTemplate; method_939: () => Float32Array<ArrayBufferLike>; method_940: () => class_134[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_1439 = arg0;
        this.lifetime = arg1;
        this.field_1440 = 0;
        this.field_1441 = arg2;
        this.field_1442 = arg3;
        this.size = arg4;
        this.field_1443 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_1439.method_938();
        if (arg7 && var1.method_946() !== BufferHeap.field_65) {
            this.field_1444 = true;
        } else {
            this.field_1444 = false;
        }
        this.field_1446 = (this.materialRgba >> 24) & 255;
        this.field_1447 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_947() !== BufferHeap.field_65) {
            this.field_1445 = true;
        } else {
            this.field_1445 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 831 obf: bootstrap.it._sg
    method_434(arg0: number): boolean {
        this.field_1440 += arg0;
        if (this.field_1440 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_1439.method_938();
        this.method_948(arg0, var1);
        this.method_949(arg0);
        this.method_950(arg0);
        this.method_951(arg0, var1);
        this.size += var1.method_952() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4942) => number[]) & typeof vec3.scale)(
                this.method_190,
                this.field_1441 * arg0,
                field_4942
            )
        );
        return true;
    }

    // 831 obf: bootstrap.it._jdf
    method_948(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_875() !== BufferHeap.field_65 && this.field_1440 < arg1.method_876()) {
            this.field_1441 += arg1.method_953() * arg0;
        }
        const var1 = arg1.method_954();
        const var2 = arg1.method_955();
        if (var1 !== ParticleConstants.field_1404 && var2 !== 0) {
            (
                vec3.method_184 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4942) => number[]) &
                    typeof vec3.method_184
            )(this.position, this.field_1439.method_939(), field_4942);
            let var3 = field_4942[0] * field_4942[0] + field_4942[1] * field_4942[1] + field_4942[2] * field_4942[2];
            if (var1 === ParticleConstants.field_1405) {
                var3 = Math.sqrt(var3);
            }
            this.field_1441 -= this.field_1441 * var3 * arg0 * var2;
        }
    }

    // 831 obf: bootstrap.it._jdh
    method_949(arg0: number): undefined {
        if (this.field_1442 === 0) {
            return;
        }
        this.field_1443 = (this.field_1443 + (this.field_1442 / 2048) * arg0) % (2 * Math.PI);
    }

    // 831 obf: bootstrap.it._jdj
    method_951(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_1444) {
            if (this.field_1440 > arg1.method_956()) {
                this.field_1444 = false;
            } else {
                this.field_1446 += arg1.method_946() * arg0;
                this.field_1447 += arg1.method_957() * arg0;
                this.b += arg1.method_958() * arg0;
                if (this.field_1446 < 0) {
                    this.field_1446 = 0;
                } else if (this.field_1446 > 255) {
                    this.field_1446 = 255;
                }

                if (this.field_1447 < 0) {
                    this.field_1447 = 0;
                } else if (this.field_1447 > 255) {
                    this.field_1447 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_1446 & 255) << 24) | ((this.field_1447 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_1445) {
            if (this.field_1440 > arg1.method_886()) {
                this.field_1445 = false;
            } else {
                this.a += arg1.method_947() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 831 obf: bootstrap.it._jdl
    method_950(arg0: number): undefined {
        const var1 = this.field_1439.method_940();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_676();
            if (var3.method_677() === ParticleConstants.field_1407) {
                this.method_190[0] += var4[0] * arg0;
                this.method_190[1] += var4[1] * arg0;
                this.method_190[2] += var4[2] * arg0;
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
