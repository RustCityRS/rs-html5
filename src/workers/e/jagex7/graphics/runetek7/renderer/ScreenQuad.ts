import { QuadBuffers } from './QuadBuffers';

// 783 obf: e.dyv
export class ScreenQuad {
    // 783 obf: e.dyv._bi
    field_7069: { gl: WebGLRenderingContext };
    // 783 obf: e.dyv.x
    x!: number;
    // 783 obf: e.dyv.y
    y!: number;
    // 783 obf: e.dyv.width
    width!: number;
    // 783 obf: e.dyv.height
    height!: number;
    // 783 obf: e.dyv._gbi
    field_7081!: number;
    // 783 obf: e.dyv._dhz
    field_7082!: number;
    // 783 obf: e.dyv._gbj
    field_7083!: number;
    // 783 obf: e.dyv._dib
    field_7084!: number;
    // 783 obf: e.dyv._cn
    field_7079: WebGLBuffer | null | undefined;
    // 783 obf: e.dyv._cq
    field_7080: WebGLBuffer | null | undefined;

    // 783 obf: e.dyv.<init>
    constructor(arg0: {
        // 783 obf: e.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7069 = arg0;
    }

    // 783 obf: e.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7081 !== arg4 || this.field_7082 !== arg5 || this.field_7083 !== arg6 || this.field_7084 !== arg7) {
            this.method_5280();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7081 = arg4;
            this.field_7082 = arg5;
            this.field_7083 = arg6;
            this.field_7084 = arg7;
            const var1 = QuadBuffers.method_5279(this.field_7069, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7079 = var1.field_7079;
            this.field_7080 = var1.field_7080;
        }
    }

    // 783 obf: e.dyv.bind
    bind(): void {
        this.field_7069.gl.bindBuffer(this.field_7069.gl.ARRAY_BUFFER, this.field_7079!);
        this.field_7069.gl.bindBuffer(this.field_7069.gl.ELEMENT_ARRAY_BUFFER, this.field_7080!);
    }

    // 783 obf: e.dyv._ljv
    method_5280(): void {
        if (this.field_7079 !== undefined) {
            this.field_7069.gl.deleteBuffer(this.field_7079);
        }
        if (this.field_7080 !== undefined) {
            this.field_7069.gl.deleteBuffer(this.field_7080);
        }
        this.field_7079 = undefined;
        this.field_7080 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
