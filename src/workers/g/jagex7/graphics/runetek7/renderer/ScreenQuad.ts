import { QuadBuffers } from './QuadBuffers';

// 783 obf: g.eon
export class ScreenQuad {
    // 783 obf: g.eon._bi
    field_8390: { gl: WebGLRenderingContext };
    // 783 obf: g.eon.x
    x!: number;
    // 783 obf: g.eon.y
    y!: number;
    // 783 obf: g.eon.width
    width!: number;
    // 783 obf: g.eon.height
    height!: number;
    // 783 obf: g.eon._gbi
    field_8538!: number;
    // 783 obf: g.eon._dhz
    field_8539!: number;
    // 783 obf: g.eon._gbj
    field_8540!: number;
    // 783 obf: g.eon._dib
    field_8541!: number;
    // 783 obf: g.eon._cn
    field_8536: WebGLBuffer | null | undefined;
    // 783 obf: g.eon._cq
    field_8537: WebGLBuffer | null | undefined;

    // 783 obf: g.eon.<init>
    constructor(arg0: {
        // 783 obf: g.gl
        gl: WebGLRenderingContext;
    }) {
        this.field_8390 = arg0;
    }

    // 783 obf: g.eon.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_8538 !== arg4 || this.field_8539 !== arg5 || this.field_8540 !== arg6 || this.field_8541 !== arg7) {
            this.method_6335();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_8538 = arg4;
            this.field_8539 = arg5;
            this.field_8540 = arg6;
            this.field_8541 = arg7;
            const var1 = QuadBuffers.method_6334(this.field_8390, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_8536 = var1.field_8536;
            this.field_8537 = var1.field_8537;
        }
    }

    // 783 obf: g.eon.bind
    bind(): void {
        this.field_8390.gl.bindBuffer(this.field_8390.gl.ARRAY_BUFFER, this.field_8536!);
        this.field_8390.gl.bindBuffer(this.field_8390.gl.ELEMENT_ARRAY_BUFFER, this.field_8537!);
    }

    // 783 obf: g.eon._ljv
    method_6335(): void {
        if (this.field_8536 !== undefined) {
            this.field_8390.gl.deleteBuffer(this.field_8536);
        }
        if (this.field_8537 !== undefined) {
            this.field_8390.gl.deleteBuffer(this.field_8537);
        }
        this.field_8536 = undefined;
        this.field_8537 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
