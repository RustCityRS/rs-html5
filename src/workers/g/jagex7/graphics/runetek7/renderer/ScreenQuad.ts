import { QuadBuffers } from './QuadBuffers';

// 854 obf: g.eon
export class ScreenQuad {
    // 854 obf: g.eon._bi
    field_8704: { gl: WebGLRenderingContext };
    // 854 obf: g.eon.x
    x!: number;
    // 854 obf: g.eon.y
    y!: number;
    // 854 obf: g.eon.width
    width!: number;
    // 854 obf: g.eon.height
    height!: number;
    // 854 obf: g.eon._gbi
    field_8852!: number;
    // 854 obf: g.eon._dhz
    field_8853!: number;
    // 854 obf: g.eon._gbj
    field_8854!: number;
    // 854 obf: g.eon._dib
    field_8855!: number;
    // 854 obf: g.eon._cn
    field_8850: WebGLBuffer | null | undefined;
    // 854 obf: g.eon._cq
    field_8851: WebGLBuffer | null | undefined;

    // 854 obf: g.eon.<init>
    constructor(arg0: {
        // 854 obf: g.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8704 = arg0;
    }

    // 854 obf: g.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8852 !== arg4 || this.field_8853 !== arg5 || this.field_8854 !== arg6 || this.field_8855 !== arg7) {
            this.method_6558();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8852 = arg4;
            this.field_8853 = arg5;
            this.field_8854 = arg6;
            this.field_8855 = arg7;
            const var1 = QuadBuffers.method_6557(this.field_8704, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8850 = var1.field_8850;
            this.field_8851 = var1.field_8851;
        }
    }

    // 854 obf: g.eon.bind
    bind(): void {
        this.field_8704.gl.bindBuffer(this.field_8704.gl.ARRAY_BUFFER, this.field_8850!);
        this.field_8704.gl.bindBuffer(this.field_8704.gl.ELEMENT_ARRAY_BUFFER, this.field_8851!);
    }

    // 854 obf: g.eon._ljv
    method_6558(): void {
        if (this.field_8850 !== undefined) {
            this.field_8704.gl.deleteBuffer(this.field_8850);
        }
        if (this.field_8851 !== undefined) {
            this.field_8704.gl.deleteBuffer(this.field_8851);
        }
        this.field_8850 = undefined;
        this.field_8851 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
