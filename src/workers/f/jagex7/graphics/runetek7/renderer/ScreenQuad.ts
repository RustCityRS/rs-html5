import { QuadBuffers } from './QuadBuffers';

// 789 obf: f.eon
export class ScreenQuad {
    // 789 obf: f.eon._bi
    field_8498: { gl: WebGLRenderingContext };
    // 789 obf: f.eon.x
    x!: number;
    // 789 obf: f.eon.y
    y!: number;
    // 789 obf: f.eon.width
    width!: number;
    // 789 obf: f.eon.height
    height!: number;
    // 789 obf: f.eon._gbi
    field_8646!: number;
    // 789 obf: f.eon._dhz
    field_8647!: number;
    // 789 obf: f.eon._gbj
    field_8648!: number;
    // 789 obf: f.eon._dib
    field_8649!: number;
    // 789 obf: f.eon._cn
    field_8644: WebGLBuffer | null | undefined;
    // 789 obf: f.eon._cq
    field_8645: WebGLBuffer | null | undefined;

    // 789 obf: f.eon.<init>
    constructor(arg0: {
        // 789 obf: f.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8498 = arg0;
    }

    // 789 obf: f.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8646 !== arg4 || this.field_8647 !== arg5 || this.field_8648 !== arg6 || this.field_8649 !== arg7) {
            this.method_6419();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8646 = arg4;
            this.field_8647 = arg5;
            this.field_8648 = arg6;
            this.field_8649 = arg7;
            const var1 = QuadBuffers.method_6418(this.field_8498, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8644 = var1.field_8644;
            this.field_8645 = var1.field_8645;
        }
    }

    // 789 obf: f.eon.bind
    bind(): void {
        this.field_8498.gl.bindBuffer(this.field_8498.gl.ARRAY_BUFFER, this.field_8644!);
        this.field_8498.gl.bindBuffer(this.field_8498.gl.ELEMENT_ARRAY_BUFFER, this.field_8645!);
    }

    // 789 obf: f.eon._ljv
    method_6419(): void {
        if (this.field_8644 !== undefined) {
            this.field_8498.gl.deleteBuffer(this.field_8644);
        }
        if (this.field_8645 !== undefined) {
            this.field_8498.gl.deleteBuffer(this.field_8645);
        }
        this.field_8644 = undefined;
        this.field_8645 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
