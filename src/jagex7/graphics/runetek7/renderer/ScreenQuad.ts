import { QuadBuffers } from './QuadBuffers';

// 831 obf: bootstrap.bee
export class ScreenQuad {
    // 831 obf: bootstrap.bee._bh
    field_936: { gl: WebGLRenderingContext | null };
    // 831 obf: bootstrap.bee.x
    x: unknown;
    // 831 obf: bootstrap.bee.y
    y: unknown;
    // 831 obf: bootstrap.bee.width
    width!: number;
    // 831 obf: bootstrap.bee.height
    height!: number;
    // 831 obf: bootstrap.bee._gko
    field_1094: unknown;
    // 831 obf: bootstrap.bee._gkp
    field_1095: unknown;
    // 831 obf: bootstrap.bee._gkq
    field_1096: unknown;
    // 831 obf: bootstrap.bee._gkr
    field_1097: unknown;
    // 831 obf: bootstrap.bee._gkt
    field_1092: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.bee._gkv
    field_1093: WebGLBuffer | null | undefined;

    // 831 obf: bootstrap.bee.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_936 = arg0;
    }

    // 831 obf: bootstrap.bee.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_1094 !== arg4 || this.field_1095 !== arg5 || this.field_1096 !== arg6 || this.field_1097 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_1094 = arg4;
            this.field_1095 = arg5;
            this.field_1096 = arg6;
            this.field_1097 = arg7;
            const var1 = QuadBuffers.method_476(this.field_936, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_1092 = var1.field_1092;
            this.field_1093 = var1.field_1093;
        }
    }

    // 831 obf: bootstrap.bee.bind
    bind(): void {
        const gl = this.field_936.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_1092!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_1093!);
    }

    // 831 obf: bootstrap.bee._gkw
    releaseResources(): void {
        if (this.field_1092 !== undefined) {
            const gl = this.field_936.gl!;
            gl.deleteBuffer(this.field_1092);
        }
        if (this.field_1093 !== undefined) {
            const gl = this.field_936.gl!;
            gl.deleteBuffer(this.field_1093);
        }
        this.field_1092 = undefined;
        this.field_1093 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
