import { QuadBuffers } from './QuadBuffers';

// 858 obf: f.dyv
export class ScreenQuad {
    // 858 obf: f.dyv._bi
    field_5656: { gl: WebGLRenderingContext };
    // 858 obf: f.dyv.x
    x!: number;
    // 858 obf: f.dyv.y
    y!: number;
    // 858 obf: f.dyv.width
    width!: number;
    // 858 obf: f.dyv.height
    height!: number;
    // 858 obf: f.dyv._gbi
    field_5668!: number;
    // 858 obf: f.dyv._dhz
    field_5669!: number;
    // 858 obf: f.dyv._gbj
    field_5670!: number;
    // 858 obf: f.dyv._dib
    field_5671!: number;
    // 858 obf: f.dyv._cn
    field_5666: WebGLBuffer | null | undefined;
    // 858 obf: f.dyv._cq
    field_5667: WebGLBuffer | null | undefined;

    // 858 obf: f.dyv.<init>
    constructor(arg0: {
        // 858 obf: f.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_5656 = arg0;
    }

    // 858 obf: f.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_5668 !== arg4 || this.field_5669 !== arg5 || this.field_5670 !== arg6 || this.field_5671 !== arg7) {
            this.method_4310();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_5668 = arg4;
            this.field_5669 = arg5;
            this.field_5670 = arg6;
            this.field_5671 = arg7;
            const var1 = QuadBuffers.method_4309(this.field_5656, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_5666 = var1.field_5666;
            this.field_5667 = var1.field_5667;
        }
    }

    // 858 obf: f.dyv.bind
    bind(): void {
        this.field_5656.gl.bindBuffer(this.field_5656.gl.ARRAY_BUFFER, this.field_5666!);
        this.field_5656.gl.bindBuffer(this.field_5656.gl.ELEMENT_ARRAY_BUFFER, this.field_5667!);
    }

    // 858 obf: f.dyv._ljv
    method_4310(): void {
        if (this.field_5666 !== undefined) {
            this.field_5656.gl.deleteBuffer(this.field_5666);
        }
        if (this.field_5667 !== undefined) {
            this.field_5656.gl.deleteBuffer(this.field_5667);
        }
        this.field_5666 = undefined;
        this.field_5667 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
