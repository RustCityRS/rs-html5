import { QuadBuffers } from './QuadBuffers';

// 855 obf: h.eon
export class ScreenQuad {
    // 855 obf: h.eon._bi
    field_8698: { gl: WebGLRenderingContext };
    // 855 obf: h.eon.x
    x!: number;
    // 855 obf: h.eon.y
    y!: number;
    // 855 obf: h.eon.width
    width!: number;
    // 855 obf: h.eon.height
    height!: number;
    // 855 obf: h.eon._gbi
    field_8846!: number;
    // 855 obf: h.eon._dhz
    field_8847!: number;
    // 855 obf: h.eon._gbj
    field_8848!: number;
    // 855 obf: h.eon._dib
    field_8849!: number;
    // 855 obf: h.eon._cn
    field_8844: WebGLBuffer | null | undefined;
    // 855 obf: h.eon._cq
    field_8845: WebGLBuffer | null | undefined;

    // 855 obf: h.eon.<init>
    constructor(arg0: {
        // 855 obf: h.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8698 = arg0;
    }

    // 855 obf: h.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8846 !== arg4 || this.field_8847 !== arg5 || this.field_8848 !== arg6 || this.field_8849 !== arg7) {
            this.method_6563();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8846 = arg4;
            this.field_8847 = arg5;
            this.field_8848 = arg6;
            this.field_8849 = arg7;
            const var1 = QuadBuffers.method_6562(this.field_8698, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8844 = var1.field_8844;
            this.field_8845 = var1.field_8845;
        }
    }

    // 855 obf: h.eon.bind
    bind(): void {
        this.field_8698.gl.bindBuffer(this.field_8698.gl.ARRAY_BUFFER, this.field_8844!);
        this.field_8698.gl.bindBuffer(this.field_8698.gl.ELEMENT_ARRAY_BUFFER, this.field_8845!);
    }

    // 855 obf: h.eon._ljv
    method_6563(): void {
        if (this.field_8844 !== undefined) {
            this.field_8698.gl.deleteBuffer(this.field_8844);
        }
        if (this.field_8845 !== undefined) {
            this.field_8698.gl.deleteBuffer(this.field_8845);
        }
        this.field_8844 = undefined;
        this.field_8845 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
