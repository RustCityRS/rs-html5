import { QuadBuffers } from './QuadBuffers';

// 780 obf: bootstrap.bef
export class ScreenQuad {
    // 780 obf: bootstrap.bef._bk
    field_266: { gl: WebGLRenderingContext | null };
    // 780 obf: bootstrap.bef.x
    x!: number;
    // 780 obf: bootstrap.bef.y
    y!: number;
    // 780 obf: bootstrap.bef.width
    width!: number;
    // 780 obf: bootstrap.bef.height
    height!: number;
    // 780 obf: bootstrap.bef._gco
    field_461: number | undefined;
    // 780 obf: bootstrap.bef._gcp
    field_462: number | undefined;
    // 780 obf: bootstrap.bef._gcq
    field_463: number | undefined;
    // 780 obf: bootstrap.bef._gcr
    field_464: number | undefined;
    // 780 obf: bootstrap.bef._gcs
    field_794: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.bef._gct
    field_795: WebGLBuffer | null | undefined;

    // 780 obf: bootstrap.bef.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_266 = arg0;
    }

    // 780 obf: bootstrap.bef.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_461 !== arg4 || this.field_462 !== arg5 || this.field_463 !== arg6 || this.field_464 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_461 = arg4;
            this.field_462 = arg5;
            this.field_463 = arg6;
            this.field_464 = arg7;
            const var1 = QuadBuffers.method_554(this.field_266, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_794 = var1.field_794;
            this.field_795 = var1.field_795;
        }
    }

    // 780 obf: bootstrap.bef.bind
    bind(): void {
        const gl = this.field_266.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_794!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_795!);
    }

    // 780 obf: bootstrap.bef._gcu
    releaseResources(): void {
        if (this.field_794 !== undefined) {
            const gl = this.field_266.gl!;
            gl.deleteBuffer(this.field_794);
        }
        if (this.field_795 !== undefined) {
            const gl = this.field_266.gl!;
            gl.deleteBuffer(this.field_795);
        }
        this.field_794 = undefined;
        this.field_795 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
