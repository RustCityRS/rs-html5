import { QuadBuffers } from './QuadBuffers';

// 789 obf: bootstrap.bva
export class ScreenQuad {
    // 789 obf: bootstrap.bva._bj
    field_259: { gl: WebGLRenderingContext | null };
    // 789 obf: bootstrap.bva.x
    x: unknown;
    // 789 obf: bootstrap.bva.y
    y: unknown;
    // 789 obf: bootstrap.bva.width
    width!: number;
    // 789 obf: bootstrap.bva.height
    height!: number;
    // 789 obf: bootstrap.bva._gfr
    field_319: unknown;
    // 789 obf: bootstrap.bva._gft
    field_321: unknown;
    // 789 obf: bootstrap.bva._gfv
    field_320: unknown;
    // 789 obf: bootstrap.bva._gfw
    field_322: unknown;
    // 789 obf: bootstrap.bva._gfy
    field_704: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.bva._gfz
    field_705: WebGLBuffer | null | undefined;

    // 789 obf: bootstrap.bva.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_259 = arg0;
    }

    // 789 obf: bootstrap.bva.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_319 !== arg4 || this.field_321 !== arg5 || this.field_320 !== arg6 || this.field_322 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_319 = arg4;
            this.field_321 = arg5;
            this.field_320 = arg6;
            this.field_322 = arg7;
            const var1 = QuadBuffers.method_499(this.field_259, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_704 = var1.field_704;
            this.field_705 = var1.field_705;
        }
    }

    // 789 obf: bootstrap.bva.bind
    bind(): void {
        const gl = this.field_259.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_704!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_705!);
    }

    // 789 obf: bootstrap.bva._gga
    releaseResources(): void {
        if (this.field_704 !== undefined) {
            const gl = this.field_259.gl!;
            gl.deleteBuffer(this.field_704);
        }
        if (this.field_705 !== undefined) {
            const gl = this.field_259.gl!;
            gl.deleteBuffer(this.field_705);
        }
        this.field_704 = undefined;
        this.field_705 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
