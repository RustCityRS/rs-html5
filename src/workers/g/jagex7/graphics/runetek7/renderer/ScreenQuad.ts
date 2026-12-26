import { QuadBuffers } from './QuadBuffers';

// 780 obf: g.eon
export class ScreenQuad {
    // 780 obf: g.eon._bi
    field_8362: { gl: WebGLRenderingContext };
    // 780 obf: g.eon.x
    x!: number;
    // 780 obf: g.eon.y
    y!: number;
    // 780 obf: g.eon.width
    width!: number;
    // 780 obf: g.eon.height
    height!: number;
    // 780 obf: g.eon._gbi
    field_8510!: number;
    // 780 obf: g.eon._dhz
    field_8511!: number;
    // 780 obf: g.eon._gbj
    field_8512!: number;
    // 780 obf: g.eon._dib
    field_8513!: number;
    // 780 obf: g.eon._cn
    field_8508: WebGLBuffer | null | undefined;
    // 780 obf: g.eon._cq
    field_8509: WebGLBuffer | null | undefined;

    // 780 obf: g.eon.<init>
    constructor(arg0: {
        // 780 obf: g.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8362 = arg0;
    }

    // 780 obf: g.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8510 !== arg4 || this.field_8511 !== arg5 || this.field_8512 !== arg6 || this.field_8513 !== arg7) {
            this.method_6308();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8510 = arg4;
            this.field_8511 = arg5;
            this.field_8512 = arg6;
            this.field_8513 = arg7;
            const var1 = QuadBuffers.method_6307(this.field_8362, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8508 = var1.field_8508;
            this.field_8509 = var1.field_8509;
        }
    }

    // 780 obf: g.eon.bind
    bind(): void {
        this.field_8362.gl.bindBuffer(this.field_8362.gl.ARRAY_BUFFER, this.field_8508!);
        this.field_8362.gl.bindBuffer(this.field_8362.gl.ELEMENT_ARRAY_BUFFER, this.field_8509!);
    }

    // 780 obf: g.eon._ljv
    method_6308(): void {
        if (this.field_8508 !== undefined) {
            this.field_8362.gl.deleteBuffer(this.field_8508);
        }
        if (this.field_8509 !== undefined) {
            this.field_8362.gl.deleteBuffer(this.field_8509);
        }
        this.field_8508 = undefined;
        this.field_8509 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
