import { QuadBuffers } from './QuadBuffers';

// 854 obf: f.dyv
export class ScreenQuad {
    // 854 obf: f.dyv._bi
    field_7384: { gl: WebGLRenderingContext };
    // 854 obf: f.dyv.x
    x!: number;
    // 854 obf: f.dyv.y
    y!: number;
    // 854 obf: f.dyv.width
    width!: number;
    // 854 obf: f.dyv.height
    height!: number;
    // 854 obf: f.dyv._gbi
    field_7396!: number;
    // 854 obf: f.dyv._dhz
    field_7397!: number;
    // 854 obf: f.dyv._gbj
    field_7398!: number;
    // 854 obf: f.dyv._dib
    field_7399!: number;
    // 854 obf: f.dyv._cn
    field_7394: WebGLBuffer | null | undefined;
    // 854 obf: f.dyv._cq
    field_7395: WebGLBuffer | null | undefined;

    // 854 obf: f.dyv.<init>
    constructor(arg0: {
        // 854 obf: f.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7384 = arg0;
    }

    // 854 obf: f.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7396 !== arg4 || this.field_7397 !== arg5 || this.field_7398 !== arg6 || this.field_7399 !== arg7) {
            this.method_5502();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7396 = arg4;
            this.field_7397 = arg5;
            this.field_7398 = arg6;
            this.field_7399 = arg7;
            const var1 = QuadBuffers.method_5501(this.field_7384, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7394 = var1.field_7394;
            this.field_7395 = var1.field_7395;
        }
    }

    // 854 obf: f.dyv.bind
    bind(): void {
        this.field_7384.gl.bindBuffer(this.field_7384.gl.ARRAY_BUFFER, this.field_7394!);
        this.field_7384.gl.bindBuffer(this.field_7384.gl.ELEMENT_ARRAY_BUFFER, this.field_7395!);
    }

    // 854 obf: f.dyv._ljv
    method_5502(): void {
        if (this.field_7394 !== undefined) {
            this.field_7384.gl.deleteBuffer(this.field_7394);
        }
        if (this.field_7395 !== undefined) {
            this.field_7384.gl.deleteBuffer(this.field_7395);
        }
        this.field_7394 = undefined;
        this.field_7395 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
