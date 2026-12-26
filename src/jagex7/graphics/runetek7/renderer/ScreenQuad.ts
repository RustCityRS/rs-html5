import { QuadBuffers } from './QuadBuffers';

// 854 obf: bootstrap.byl
export class ScreenQuad {
    // 854 obf: bootstrap.byl._bi
    field_261: { gl: WebGLRenderingContext | null };
    // 854 obf: bootstrap.byl.x
    x!: number;
    // 854 obf: bootstrap.byl.y
    y!: number;
    // 854 obf: bootstrap.byl.width
    width!: number;
    // 854 obf: bootstrap.byl.height
    height!: number;
    // 854 obf: bootstrap.byl._gin
    field_570: number | undefined;
    // 854 obf: bootstrap.byl._gip
    field_571: number | undefined;
    // 854 obf: bootstrap.byl._gir
    field_572: number | undefined;
    // 854 obf: bootstrap.byl._gis
    field_573: number | undefined;
    // 854 obf: bootstrap.byl._git
    field_441: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.byl._giu
    field_442: WebGLBuffer | null | undefined;

    // 854 obf: bootstrap.byl.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_261 = arg0;
    }

    // 854 obf: bootstrap.byl.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_570 !== arg4 || this.field_571 !== arg5 || this.field_572 !== arg6 || this.field_573 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_570 = arg4;
            this.field_571 = arg5;
            this.field_572 = arg6;
            this.field_573 = arg7;
            const var1 = QuadBuffers.method_319(this.field_261, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_441 = var1.field_441;
            this.field_442 = var1.field_442;
        }
    }

    // 854 obf: bootstrap.byl.bind
    bind(): void {
        const gl = this.field_261.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_441!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_442!);
    }

    // 854 obf: bootstrap.byl._giw
    releaseResources(): void {
        if (this.field_441 !== undefined) {
            const gl = this.field_261.gl!;
            gl.deleteBuffer(this.field_441);
        }
        if (this.field_442 !== undefined) {
            const gl = this.field_261.gl!;
            gl.deleteBuffer(this.field_442);
        }
        this.field_441 = undefined;
        this.field_442 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
