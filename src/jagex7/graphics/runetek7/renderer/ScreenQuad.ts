import { QuadBuffers } from './QuadBuffers';

// 822 obf: bootstrap.bao
export class ScreenQuad {
    // 822 obf: bootstrap.bao._bi
    field_236: { gl: WebGLRenderingContext | null };
    // 822 obf: bootstrap.bao.x
    x: unknown;
    // 822 obf: bootstrap.bao.y
    y: unknown;
    // 822 obf: bootstrap.bao.width
    width!: number;
    // 822 obf: bootstrap.bao.height
    height!: number;
    // 822 obf: bootstrap.bao._gjn
    field_534: unknown;
    // 822 obf: bootstrap.bao._gjp
    field_535: unknown;
    // 822 obf: bootstrap.bao._gjr
    field_536: unknown;
    // 822 obf: bootstrap.bao._gjt
    field_537: unknown;
    // 822 obf: bootstrap.bao._gjv
    field_532: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.bao._gjw
    field_533: WebGLBuffer | null | undefined;

    // 822 obf: bootstrap.bao.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext | null;
    }) {
        this.field_236 = arg0;
    }

    // 822 obf: bootstrap.bao.set
    set(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: number, arg6?: number, arg7?: number): void {
        if (this.x !== arg0 || this.y !== arg1 || this.width !== arg2 || this.height !== arg3 || this.field_534 !== arg4 || this.field_535 !== arg5 || this.field_536 !== arg6 || this.field_537 !== arg7) {
            this.releaseResources();
            this.x = arg0;
            this.y = arg1;
            this.width = arg2;
            this.height = arg3;
            this.field_534 = arg4;
            this.field_535 = arg5;
            this.field_536 = arg6;
            this.field_537 = arg7;
            const var1 = QuadBuffers.method_378(this.field_236, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
            this.field_532 = var1.field_532;
            this.field_533 = var1.field_533;
        }
    }

    // 822 obf: bootstrap.bao.bind
    bind(): void {
        const gl = this.field_236.gl!;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.field_532!);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.field_533!);
    }

    // 822 obf: bootstrap.bao._gjy
    releaseResources(): void {
        if (this.field_532 !== undefined) {
            const gl = this.field_236.gl!;
            gl.deleteBuffer(this.field_532);
        }
        if (this.field_533 !== undefined) {
            const gl = this.field_236.gl!;
            gl.deleteBuffer(this.field_533);
        }
        this.field_532 = undefined;
        this.field_533 = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
