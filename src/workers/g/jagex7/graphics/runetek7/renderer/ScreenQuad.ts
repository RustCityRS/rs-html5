import { QuadBuffers } from './QuadBuffers';

// 822 obf: g.eon
export class ScreenQuad {
    // 822 obf: g.eon._bi
    field_8725: { gl: WebGLRenderingContext };
    // 822 obf: g.eon.x
    x!: number;
    // 822 obf: g.eon.y
    y!: number;
    // 822 obf: g.eon.width
    width!: number;
    // 822 obf: g.eon.height
    height!: number;
    // 822 obf: g.eon._gbi
    field_8873!: number;
    // 822 obf: g.eon._dhz
    field_8874!: number;
    // 822 obf: g.eon._gbj
    field_8875!: number;
    // 822 obf: g.eon._dib
    field_8876!: number;
    // 822 obf: g.eon._cn
    field_8871: WebGLBuffer | null | undefined;
    // 822 obf: g.eon._cq
    field_8872: WebGLBuffer | null | undefined;

    // 822 obf: g.eon.<init>
    constructor(arg0: {
        // 822 obf: g.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8725 = arg0;
    }

    // 822 obf: g.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8873 !== arg4 || this.field_8874 !== arg5 || this.field_8875 !== arg6 || this.field_8876 !== arg7) {
            this.method_6574();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8873 = arg4;
            this.field_8874 = arg5;
            this.field_8875 = arg6;
            this.field_8876 = arg7;
            const var1 = QuadBuffers.method_6573(this.field_8725, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8871 = var1.field_8871;
            this.field_8872 = var1.field_8872;
        }
    }

    // 822 obf: g.eon.bind
    bind(): void {
        this.field_8725.gl.bindBuffer(this.field_8725.gl.ARRAY_BUFFER, this.field_8871!);
        this.field_8725.gl.bindBuffer(this.field_8725.gl.ELEMENT_ARRAY_BUFFER, this.field_8872!);
    }

    // 822 obf: g.eon._ljv
    method_6574(): void {
        if (this.field_8871 !== undefined) {
            this.field_8725.gl.deleteBuffer(this.field_8871);
        }
        if (this.field_8872 !== undefined) {
            this.field_8725.gl.deleteBuffer(this.field_8872);
        }
        this.field_8871 = undefined;
        this.field_8872 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
