import { QuadBuffers } from './QuadBuffers';

// 858 obf: bootstrap.blm
export class ScreenQuad {
    // 858 obf: bootstrap.blm._bg
    field_33: { gl: WebGLRenderingContext | null };
    // 858 obf: bootstrap.blm.x
    x: unknown;
    // 858 obf: bootstrap.blm.y
    y: unknown;
    // 858 obf: bootstrap.blm.width
    width!: number;
    // 858 obf: bootstrap.blm.height
    height!: number;
    // 858 obf: bootstrap.blm._ghh
    field_314: unknown;
    // 858 obf: bootstrap.blm._ghi
    field_315: unknown;
    // 858 obf: bootstrap.blm._ghj
    field_316: unknown;
    // 858 obf: bootstrap.blm._ghl
    field_317: unknown;
    // 858 obf: bootstrap.blm._ghm
    field_261: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.blm._ghn
    field_262: WebGLBuffer | null | undefined;

    // 858 obf: bootstrap.blm.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_33 = arg0;
    }

    // 858 obf: bootstrap.blm.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_314 !== arg4 || this.field_315 !== arg5 || this.field_316 !== arg6 || this.field_317 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_314 = arg4;
            this.field_315 = arg5;
            this.field_316 = arg6;
            this.field_317 = arg7;
            const var1 = QuadBuffers.method_138(this.field_33, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_261 = var1.field_261;
            this.field_262 = var1.field_262;
        }
    }

    // 858 obf: bootstrap.blm.bind
    bind(): void {
        const gl = this.field_33.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_261!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_262!);
    }

    // 858 obf: bootstrap.blm._gho
    releaseResources(): void {
        if (this.field_261 !== undefined) {
            const gl = this.field_33.gl!;
            gl.deleteBuffer(this.field_261);
        }
        if (this.field_262 !== undefined) {
            const gl = this.field_33.gl!;
            gl.deleteBuffer(this.field_262);
        }
        this.field_261 = undefined;
        this.field_262 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
