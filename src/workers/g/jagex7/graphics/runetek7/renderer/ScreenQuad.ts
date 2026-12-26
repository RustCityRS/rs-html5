import { QuadBuffers } from './QuadBuffers';

// 858 obf: g.eon
export class ScreenQuad {
    // 858 obf: g.eon._bi
    field_6982: { gl: WebGLRenderingContext };
    // 858 obf: g.eon.x
    x!: number;
    // 858 obf: g.eon.y
    y!: number;
    // 858 obf: g.eon.width
    width!: number;
    // 858 obf: g.eon.height
    height!: number;
    // 858 obf: g.eon._gbi
    field_7130!: number;
    // 858 obf: g.eon._dhz
    field_7131!: number;
    // 858 obf: g.eon._gbj
    field_7132!: number;
    // 858 obf: g.eon._dib
    field_7133!: number;
    // 858 obf: g.eon._cn
    field_7128: WebGLBuffer | null | undefined;
    // 858 obf: g.eon._cq
    field_7129: WebGLBuffer | null | undefined;

    // 858 obf: g.eon.<init>
    constructor(arg0: {
        // 858 obf: g.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_6982 = arg0;
    }

    // 858 obf: g.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7130 !== arg4 || this.field_7131 !== arg5 || this.field_7132 !== arg6 || this.field_7133 !== arg7) {
            this.method_5375();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7130 = arg4;
            this.field_7131 = arg5;
            this.field_7132 = arg6;
            this.field_7133 = arg7;
            const var1 = QuadBuffers.method_5374(this.field_6982, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7128 = var1.field_7128;
            this.field_7129 = var1.field_7129;
        }
    }

    // 858 obf: g.eon.bind
    bind(): void {
        this.field_6982.gl.bindBuffer(this.field_6982.gl.ARRAY_BUFFER, this.field_7128!);
        this.field_6982.gl.bindBuffer(this.field_6982.gl.ELEMENT_ARRAY_BUFFER, this.field_7129!);
    }

    // 858 obf: g.eon._ljv
    method_5375(): void {
        if (this.field_7128 !== undefined) {
            this.field_6982.gl.deleteBuffer(this.field_7128);
        }
        if (this.field_7129 !== undefined) {
            this.field_6982.gl.deleteBuffer(this.field_7129);
        }
        this.field_7128 = undefined;
        this.field_7129 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
