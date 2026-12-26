import { QuadBuffers } from './QuadBuffers';

// 783 obf: bootstrap.bsb
export class ScreenQuad {
    // 783 obf: bootstrap.bsb._bh
    field_159: { gl: WebGLRenderingContext | null };
    // 783 obf: bootstrap.bsb.x
    x: unknown;
    // 783 obf: bootstrap.bsb.y
    y: unknown;
    // 783 obf: bootstrap.bsb.width
    width!: number;
    // 783 obf: bootstrap.bsb.height
    height!: number;
    // 783 obf: bootstrap.bsb._gcm
    field_907: unknown;
    // 783 obf: bootstrap.bsb._gcn
    field_908: unknown;
    // 783 obf: bootstrap.bsb._gco
    field_909: unknown;
    // 783 obf: bootstrap.bsb._gcq
    field_910: unknown;
    // 783 obf: bootstrap.bsb._gcs
    field_903: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bsb._gct
    field_904: WebGLBuffer | null | undefined;

    // 783 obf: bootstrap.bsb.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_159 = arg0;
    }

    // 783 obf: bootstrap.bsb.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_907 !== arg4 || this.field_908 !== arg5 || this.field_909 !== arg6 || this.field_910 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_907 = arg4;
            this.field_908 = arg5;
            this.field_909 = arg6;
            this.field_910 = arg7;
            const var1 = QuadBuffers.method_681(this.field_159, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_903 = var1.field_903;
            this.field_904 = var1.field_904;
        }
    }

    // 783 obf: bootstrap.bsb.bind
    bind(): void {
        const gl = this.field_159.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_903!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_904!);
    }

    // 783 obf: bootstrap.bsb._gcv
    releaseResources(): void {
        if (this.field_903 !== undefined) {
            const gl = this.field_159.gl!;
            gl.deleteBuffer(this.field_903);
        }
        if (this.field_904 !== undefined) {
            const gl = this.field_159.gl!;
            gl.deleteBuffer(this.field_904);
        }
        this.field_903 = undefined;
        this.field_904 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
