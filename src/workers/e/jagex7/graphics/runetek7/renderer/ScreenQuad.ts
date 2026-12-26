import { QuadBuffers } from './QuadBuffers';

// 780 obf: e.dyv
export class ScreenQuad {
    // 780 obf: e.dyv._bi
    field_7040: { gl: WebGLRenderingContext };
    // 780 obf: e.dyv.x
    x!: number;
    // 780 obf: e.dyv.y
    y!: number;
    // 780 obf: e.dyv.width
    width!: number;
    // 780 obf: e.dyv.height
    height!: number;
    // 780 obf: e.dyv._gbi
    field_7052!: number;
    // 780 obf: e.dyv._dhz
    field_7053!: number;
    // 780 obf: e.dyv._gbj
    field_7054!: number;
    // 780 obf: e.dyv._dib
    field_7055!: number;
    // 780 obf: e.dyv._cn
    field_7050: WebGLBuffer | null | undefined;
    // 780 obf: e.dyv._cq
    field_7051: WebGLBuffer | null | undefined;

    // 780 obf: e.dyv.<init>
    constructor(arg0: {
        // 780 obf: e.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7040 = arg0;
    }

    // 780 obf: e.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7052 !== arg4 || this.field_7053 !== arg5 || this.field_7054 !== arg6 || this.field_7055 !== arg7) {
            this.method_5250();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7052 = arg4;
            this.field_7053 = arg5;
            this.field_7054 = arg6;
            this.field_7055 = arg7;
            const var1 = QuadBuffers.method_5249(this.field_7040, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7050 = var1.field_7050;
            this.field_7051 = var1.field_7051;
        }
    }

    // 780 obf: e.dyv.bind
    bind(): void {
        this.field_7040.gl.bindBuffer(this.field_7040.gl.ARRAY_BUFFER, this.field_7050!);
        this.field_7040.gl.bindBuffer(this.field_7040.gl.ELEMENT_ARRAY_BUFFER, this.field_7051!);
    }

    // 780 obf: e.dyv._ljv
    method_5250(): void {
        if (this.field_7050 !== undefined) {
            this.field_7040.gl.deleteBuffer(this.field_7050);
        }
        if (this.field_7051 !== undefined) {
            this.field_7040.gl.deleteBuffer(this.field_7051);
        }
        this.field_7050 = undefined;
        this.field_7051 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
