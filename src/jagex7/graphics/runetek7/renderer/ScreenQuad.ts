import { QuadBuffers } from './QuadBuffers';

// 855 obf: bootstrap.uk
export class ScreenQuad {
    // 855 obf: bootstrap.uk._bi
    field_129: { gl: WebGLRenderingContext | null };
    // 855 obf: bootstrap.uk.x
    x: unknown;
    // 855 obf: bootstrap.uk.y
    y: unknown;
    // 855 obf: bootstrap.uk.width
    width!: number;
    // 855 obf: bootstrap.uk.height
    height!: number;
    // 855 obf: bootstrap.uk._gih
    field_144: unknown;
    // 855 obf: bootstrap.uk._gij
    field_146: unknown;
    // 855 obf: bootstrap.uk._gil
    field_145: unknown;
    // 855 obf: bootstrap.uk._gin
    field_147: unknown;
    // 855 obf: bootstrap.uk._gip
    field_664: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.uk._giq
    field_665: WebGLBuffer | null | undefined;

    // 855 obf: bootstrap.uk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_129 = arg0;
    }

    // 855 obf: bootstrap.uk.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_144 !== arg4 || this.field_146 !== arg5 || this.field_145 !== arg6 || this.field_147 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_144 = arg4;
            this.field_146 = arg5;
            this.field_145 = arg6;
            this.field_147 = arg7;
            const var1 = QuadBuffers.method_382(this.field_129, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_664 = var1.field_664;
            this.field_665 = var1.field_665;
        }
    }

    // 855 obf: bootstrap.uk.bind
    bind(): void {
        const gl = this.field_129.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_664!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_665!);
    }

    // 855 obf: bootstrap.uk._gis
    releaseResources(): void {
        if (this.field_664 !== undefined) {
            const gl = this.field_129.gl!;
            gl.deleteBuffer(this.field_664);
        }
        if (this.field_665 !== undefined) {
            const gl = this.field_129.gl!;
            gl.deleteBuffer(this.field_665);
        }
        this.field_664 = undefined;
        this.field_665 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
