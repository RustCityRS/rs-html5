import { QuadBuffers } from './QuadBuffers';

// 831 obf: d.dyv
export class ScreenQuad {
    // 831 obf: d.dyv._bi
    field_7452: { gl: WebGLRenderingContext };
    // 831 obf: d.dyv.x
    x!: number;
    // 831 obf: d.dyv.y
    y!: number;
    // 831 obf: d.dyv.width
    width!: number;
    // 831 obf: d.dyv.height
    height!: number;
    // 831 obf: d.dyv._internal_gbi
    _internal_gbi!: number;
    // 831 obf: d.dyv._dhz
    field_7464!: number;
    // 831 obf: d.dyv._gbj
    field_7465!: number;
    // 831 obf: d.dyv._dib
    field_7466!: number;
    // 831 obf: d.dyv._cn
    field_7462: WebGLBuffer | null | undefined;
    // 831 obf: d.dyv._cq
    field_7463: WebGLBuffer | null | undefined;

    // 831 obf: d.dyv.<init>
    constructor(arg0: {
        // 831 obf: d.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7452 = arg0;
    }

    // 831 obf: d.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this._internal_gbi !== arg4 || this.field_7464 !== arg5 || this.field_7465 !== arg6 || this.field_7466 !== arg7) {
            this.method_5492();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this._internal_gbi = arg4;
            this.field_7464 = arg5;
            this.field_7465 = arg6;
            this.field_7466 = arg7;
            const var1 = QuadBuffers.method_5491(this.field_7452, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7462 = var1.field_7462;
            this.field_7463 = var1.field_7463;
        }
    }

    // 831 obf: d.dyv.bind
    bind(): void {
        this.field_7452.gl.bindBuffer(this.field_7452.gl.ARRAY_BUFFER, this.field_7462!);
        this.field_7452.gl.bindBuffer(this.field_7452.gl.ELEMENT_ARRAY_BUFFER, this.field_7463!);
    }

    // 831 obf: d.dyv._ljv
    method_5492(): void {
        if (this.field_7462 !== undefined) {
            this.field_7452.gl.deleteBuffer(this.field_7462);
        }
        if (this.field_7463 !== undefined) {
            this.field_7452.gl.deleteBuffer(this.field_7463);
        }
        this.field_7462 = undefined;
        this.field_7463 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
