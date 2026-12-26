import { QuadBuffers } from './QuadBuffers';

// 855 obf: f.dyv
export class ScreenQuad {
    // 855 obf: f.dyv._bi
    field_7374: { gl: WebGLRenderingContext };
    // 855 obf: f.dyv.x
    x!: number;
    // 855 obf: f.dyv.y
    y!: number;
    // 855 obf: f.dyv.width
    width!: number;
    // 855 obf: f.dyv.height
    height!: number;
    // 855 obf: f.dyv._gbi
    field_7386!: number;
    // 855 obf: f.dyv._dhz
    field_7387!: number;
    // 855 obf: f.dyv._gbj
    field_7388!: number;
    // 855 obf: f.dyv._dib
    field_7389!: number;
    // 855 obf: f.dyv._cn
    field_7384: WebGLBuffer | null | undefined;
    // 855 obf: f.dyv._cq
    field_7385: WebGLBuffer | null | undefined;

    // 855 obf: f.dyv.<init>
    constructor(arg0: {
        // 855 obf: f.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7374 = arg0;
    }

    // 855 obf: f.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7386 !== arg4 || this.field_7387 !== arg5 || this.field_7388 !== arg6 || this.field_7389 !== arg7) {
            this.method_5511();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7386 = arg4;
            this.field_7387 = arg5;
            this.field_7388 = arg6;
            this.field_7389 = arg7;
            const var1 = QuadBuffers.method_5510(this.field_7374, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7384 = var1.field_7384;
            this.field_7385 = var1.field_7385;
        }
    }

    // 855 obf: f.dyv.bind
    bind(): void {
        this.field_7374.gl.bindBuffer(this.field_7374.gl.ARRAY_BUFFER, this.field_7384!);
        this.field_7374.gl.bindBuffer(this.field_7374.gl.ELEMENT_ARRAY_BUFFER, this.field_7385!);
    }

    // 855 obf: f.dyv._ljv
    method_5511(): void {
        if (this.field_7384 !== undefined) {
            this.field_7374.gl.deleteBuffer(this.field_7384);
        }
        if (this.field_7385 !== undefined) {
            this.field_7374.gl.deleteBuffer(this.field_7385);
        }
        this.field_7384 = undefined;
        this.field_7385 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
