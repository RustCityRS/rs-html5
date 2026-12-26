import type { class_125 } from '../../../unidentified/class_125';
import type { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { vec3 } from '../../../glMatrix/vec3';
import { ParticleConstants } from './ParticleConstants';

// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.zu.b
const field_4522 = new Float32Array(3);

// 822 obf: bootstrap.zu
export class Particle {
    // 822 obf: bootstrap.zu._he
    readonly myID: number;
    // 822 obf: bootstrap.zu._ixh
    field_516!: {
        method_343: () => ParticleEmitterTemplate;
        method_344: () => Float32Array<ArrayBufferLike>;
        method_345: () => class_125[];
    };
    // 822 obf: bootstrap.zu.lifetime
    lifetime: number;
    // 822 obf: bootstrap.zu._iws
    private field_517: number;
    // 822 obf: bootstrap.zu.position
    readonly position: Float32Array;
    // 822 obf: bootstrap.zu._iwu
    readonly method_232: Float32Array;
    // 822 obf: bootstrap.zu._caz
    field_518: number;
    // 822 obf: bootstrap.zu.size
    size: number;
    // 822 obf: bootstrap.zu._iwv
    private field_519: number;
    // 822 obf: bootstrap.zu._iww
    field_520: number;
    // 822 obf: bootstrap.zu._iwx
    private field_521: boolean;
    // 822 obf: bootstrap.zu._iwz
    private field_522: boolean;
    // 822 obf: bootstrap.zu._ich
    field_523: number;
    // 822 obf: bootstrap.zu._ici
    field_524: number;
    // 822 obf: bootstrap.zu.b
    b: number;
    // 822 obf: bootstrap.zu.a
    a: number;
    // 822 obf: bootstrap.zu._bpl
    materialRgba: number;
    // 822 obf: bootstrap.zu._ixb
    field_525: number;

    // 822 obf: bootstrap.zu.<init>
    constructor(arg0: number) {
        this.myID = arg0;

        this.lifetime = 0;
        this.field_517 = 0;
        this.position = new Float32Array(3);
        this.method_232 = new Float32Array(3);
        this.field_518 = 0;
        this.size = 0;
        this.field_519 = 0;
        this.field_520 = 0;
        this.field_521 = false;
        this.field_522 = false;
        this.field_523 = 0;
        this.field_524 = 0;
        this.b = 0;
        this.a = 0;
        this.materialRgba = 0;
        this.field_525 = 0;
    }

    // 822 obf: bootstrap.zu._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.zu._ixc
    method_346(): unknown {
        return this.field_516;
    }

    // 822 obf: bootstrap.zu._bdn
    method_347(): Float32Array {
        return this.position;
    }

    // 822 obf: bootstrap.zu._ixd
    method_348(): Float32Array {
        return this.method_232;
    }

    // 822 obf: bootstrap.zu._ixf
    method_349(): number {
        return this.field_518;
    }

    // 822 obf: bootstrap.zu.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: bootstrap.zu._gyu
    method_350(): number {
        return this.field_520;
    }

    // 822 obf: bootstrap.zu._bcs
    getRGBA(): number {
        return this.materialRgba;
    }

    // 822 obf: bootstrap.zu.fill
    fill(
        arg0: { method_343: () => ParticleEmitterTemplate; method_344: () => Float32Array<ArrayBufferLike>; method_345: () => class_125[] },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean
    ): void {
        this.field_516 = arg0;
        this.lifetime = arg1;
        this.field_517 = 0;
        this.field_518 = arg2;
        this.field_519 = arg3;
        this.size = arg4;
        this.field_520 = arg5;
        this.materialRgba = arg6;
        const var1 = this.field_516.method_343();
        if (arg7 && var1.method_351() !== BufferHeap.field_8) {
            this.field_521 = true;
        } else {
            this.field_521 = false;
        }
        this.field_523 = (this.materialRgba >> 24) & 255;
        this.field_524 = (this.materialRgba >> 16) & 255;
        this.b = (this.materialRgba >> 8) & 255;
        if (arg8 && var1.method_352() !== BufferHeap.field_8) {
            this.field_522 = true;
        } else {
            this.field_522 = false;
        }
        this.a = this.materialRgba & 255;
    }

    // 822 obf: bootstrap.zu._rt
    method_196(arg0: number): boolean {
        this.field_517 += arg0;
        if (this.field_517 >= this.lifetime) {
            return false;
        }
        const var1 = this.field_516.method_343();
        this.method_353(arg0, var1);
        this.method_354(arg0);
        this.method_355(arg0);
        this.method_356(arg0, var1);
        this.size += var1.method_357() * arg0;
        (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: number[]) => unknown[]) & typeof vec3.add)(
            this.position,
            (vec3.scale as ((arg0: Float32Array<ArrayBufferLike>, arg1: number, arg2: typeof field_4522) => number[]) & typeof vec3.scale)(
                this.method_232,
                this.field_518 * arg0,
                field_4522
            )
        );
        return true;
    }

    // 822 obf: bootstrap.zu._ixj
    method_353(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (arg1.method_358() !== BufferHeap.field_8 && this.field_517 < arg1.method_359()) {
            this.field_518 += arg1.method_360() * arg0;
        }
        const var1 = arg1.method_361();
        const var2 = arg1.method_362();
        if (var1 !== ParticleConstants.field_511 && var2 !== 0) {
            (
                vec3.method_226 as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown, arg2: typeof field_4522) => number[]) &
                    typeof vec3.method_226
            )(this.position, this.field_516.method_344(), field_4522);
            let var3 = field_4522[0] * field_4522[0] + field_4522[1] * field_4522[1] + field_4522[2] * field_4522[2];
            if (var1 === ParticleConstants.field_512) {
                var3 = Math.sqrt(var3);
            }
            this.field_518 -= this.field_518 * var3 * arg0 * var2;
        }
    }

    // 822 obf: bootstrap.zu._ixk
    method_354(arg0: number): undefined {
        if (this.field_519 === 0) {
            return;
        }
        this.field_520 = (this.field_520 + (this.field_519 / 2048) * arg0) % (2 * Math.PI);
    }

    // 822 obf: bootstrap.zu._ixm
    method_356(arg0: number, arg1: ParticleEmitterTemplate): void {
        if (this.field_521) {
            if (this.field_517 > arg1.method_363()) {
                this.field_521 = false;
            } else {
                this.field_523 += arg1.method_351() * arg0;
                this.field_524 += arg1.method_364() * arg0;
                this.b += arg1.method_365() * arg0;
                if (this.field_523 < 0) {
                    this.field_523 = 0;
                } else if (this.field_523 > 255) {
                    this.field_523 = 255;
                }

                if (this.field_524 < 0) {
                    this.field_524 = 0;
                } else if (this.field_524 > 255) {
                    this.field_524 = 255;
                }

                if (this.b < 0) {
                    this.b = 0;
                } else if (this.b > 255) {
                    this.b = 255;
                }

                this.materialRgba =
                    ((this.field_523 & 255) << 24) | ((this.field_524 & 255) << 16) | ((this.b & 255) << 8) | (this.materialRgba & 255);
            }
        }
        if (this.field_522) {
            if (this.field_517 > arg1.method_366()) {
                this.field_522 = false;
            } else {
                this.a += arg1.method_352() * arg0;
                if (this.a < 0) {
                    this.a = 0;
                } else if (this.a > 255) {
                    this.a = 255;
                }

                this.materialRgba = (this.materialRgba & 0xffffff00) | (this.a & 255);
            }
        }
    }

    // 822 obf: bootstrap.zu._ixn
    method_355(arg0: number): undefined {
        const var1 = this.field_516.method_345();
        if (var1 === null) {
            return;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3.method_367();
            if (var3.method_368() === ParticleConstants.field_514) {
                this.method_232[0] += var4[0] * arg0;
                this.method_232[1] += var4[1] * arg0;
                this.method_232[2] += var4[2] * arg0;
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
