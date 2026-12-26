import { QuadBuffers } from './QuadBuffers';

// 789 obf: e.dyv
export class ScreenQuad {
    // 789 obf: e.dyv._bi
    field_7184: { gl: WebGLRenderingContext };
    // 789 obf: e.dyv.x
    x!: number;
    // 789 obf: e.dyv.y
    y!: number;
    // 789 obf: e.dyv.width
    width!: number;
    // 789 obf: e.dyv.height
    height!: number;
    // 789 obf: e.dyv._gbi
    field_7196!: number;
    // 789 obf: e.dyv._dhz
    field_7197!: number;
    // 789 obf: e.dyv._gbj
    field_7198!: number;
    // 789 obf: e.dyv._dib
    field_7199!: number;
    // 789 obf: e.dyv._cn
    field_7194: WebGLBuffer | null | undefined;
    // 789 obf: e.dyv._cq
    field_7195: WebGLBuffer | null | undefined;

    // 789 obf: e.dyv.<init>
    constructor(arg0: {
        // 789 obf: e.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_7184 = arg0;
    }

    // 789 obf: e.dyv.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_7196 !== arg4 || this.field_7197 !== arg5 || this.field_7198 !== arg6 || this.field_7199 !== arg7) {
            this.method_5363();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_7196 = arg4;
            this.field_7197 = arg5;
            this.field_7198 = arg6;
            this.field_7199 = arg7;
            const var1 = QuadBuffers.method_5362(this.field_7184, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_7194 = var1.field_7194;
            this.field_7195 = var1.field_7195;
        }
    }

    // 789 obf: e.dyv.bind
    bind(): void {
        this.field_7184.gl.bindBuffer(this.field_7184.gl.ARRAY_BUFFER, this.field_7194!);
        this.field_7184.gl.bindBuffer(this.field_7184.gl.ELEMENT_ARRAY_BUFFER, this.field_7195!);
    }

    // 789 obf: e.dyv._ljv
    method_5363(): void {
        if (this.field_7194 !== undefined) {
            this.field_7184.gl.deleteBuffer(this.field_7194);
        }
        if (this.field_7195 !== undefined) {
            this.field_7184.gl.deleteBuffer(this.field_7195);
        }
        this.field_7194 = undefined;
        this.field_7195 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
