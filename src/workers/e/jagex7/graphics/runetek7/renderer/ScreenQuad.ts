import { QuadBuffers } from './QuadBuffers';

// 822 obf: e.dyv
export class ScreenQuad {
    // 822 obf: e.dyv._bi
    field_7407: { gl: WebGLRenderingContext };
    // 822 obf: e.dyv.x
    x!: number;
    // 822 obf: e.dyv.y
    y!: number;
    // 822 obf: e.dyv.width
    width!: number;
    // 822 obf: e.dyv.height
    height!: number;
    // 822 obf: e.dyv._gbi
    field_7419!: number;
    // 822 obf: e.dyv._dhz
    field_7420!: number;
    // 822 obf: e.dyv._gbj
    field_7421!: number;
    // 822 obf: e.dyv._dib
    field_7422!: number;
    // 822 obf: e.dyv._cn
    field_7417: WebGLBuffer | null | undefined;
    // 822 obf: e.dyv._cq
    field_7418: WebGLBuffer | null | undefined;

    // 822 obf: e.dyv.<init>
    constructor(arg0: {
        // 822 obf: e.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7407 = arg0;
    }

    // 822 obf: e.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7419 !== arg4 || this.field_7420 !== arg5 || this.field_7421 !== arg6 || this.field_7422 !== arg7) {
            this.method_5515();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7419 = arg4;
            this.field_7420 = arg5;
            this.field_7421 = arg6;
            this.field_7422 = arg7;
            const var1 = QuadBuffers.method_5514(this.field_7407, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7417 = var1.field_7417;
            this.field_7418 = var1.field_7418;
        }
    }

    // 822 obf: e.dyv.bind
    bind(): void {
        this.field_7407.gl.bindBuffer(this.field_7407.gl.ARRAY_BUFFER, this.field_7417!);
        this.field_7407.gl.bindBuffer(this.field_7407.gl.ELEMENT_ARRAY_BUFFER, this.field_7418!);
    }

    // 822 obf: e.dyv._ljv
    method_5515(): void {
        if (this.field_7417 !== undefined) {
            this.field_7407.gl.deleteBuffer(this.field_7417);
        }
        if (this.field_7418 !== undefined) {
            this.field_7407.gl.deleteBuffer(this.field_7418);
        }
        this.field_7417 = undefined;
        this.field_7418 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
