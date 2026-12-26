import { QuadBuffers } from './QuadBuffers';

// 831 obf: f.eon
export class ScreenQuad {
    // 831 obf: f.eon._bi
    field_8768: { gl: WebGLRenderingContext };
    // 831 obf: f.eon.x
    x!: number;
    // 831 obf: f.eon.y
    y!: number;
    // 831 obf: f.eon.width
    width!: number;
    // 831 obf: f.eon.height
    height!: number;
    // 831 obf: f.eon._gbi
    field_8916!: number;
    // 831 obf: f.eon._dhz
    field_8917!: number;
    // 831 obf: f.eon._gbj
    field_8918!: number;
    // 831 obf: f.eon._dib
    field_8919!: number;
    // 831 obf: f.eon._cn
    field_8914: WebGLBuffer | null | undefined;
    // 831 obf: f.eon._cq
    field_8915: WebGLBuffer | null | undefined;

    // 831 obf: f.eon.<init>
    constructor(arg0: {
        // 831 obf: f.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8768 = arg0;
    }

    // 831 obf: f.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8916 !== arg4 || this.field_8917 !== arg5 || this.field_8918 !== arg6 || this.field_8919 !== arg7) {
            this.method_6551();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8916 = arg4;
            this.field_8917 = arg5;
            this.field_8918 = arg6;
            this.field_8919 = arg7;
            const var1 = QuadBuffers.method_6550(this.field_8768, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8914 = var1.field_8914;
            this.field_8915 = var1.field_8915;
        }
    }

    // 831 obf: f.eon.bind
    bind(): void {
        this.field_8768.gl.bindBuffer(this.field_8768.gl.ARRAY_BUFFER, this.field_8914!);
        this.field_8768.gl.bindBuffer(this.field_8768.gl.ELEMENT_ARRAY_BUFFER, this.field_8915!);
    }

    // 831 obf: f.eon._ljv
    method_6551(): void {
        if (this.field_8914 !== undefined) {
            this.field_8768.gl.deleteBuffer(this.field_8914);
        }
        if (this.field_8915 !== undefined) {
            this.field_8768.gl.deleteBuffer(this.field_8915);
        }
        this.field_8914 = undefined;
        this.field_8915 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
