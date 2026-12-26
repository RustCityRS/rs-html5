// 789 obf: bootstrap.bur.a
// 789 obf: bootstrap.bur
export class QuadBuffers {
    private constructor() {}

    // 789 obf: bootstrap.bur._mbp
    static method_499(
        arg0: {
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext | null;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5?: number,
        arg6?: number,
        arg7?: number,
        arg8?: number
    ): { field_704: WebGLBuffer | null; field_705: WebGLBuffer | null } {
        if (arg5 === undefined) {
            arg5 = 0;
        }
        if (arg6 === undefined) {
            arg6 = 0;
        }
        if (arg7 === undefined) {
            arg7 = 1;
        }
        if (arg8 === undefined) {
            arg8 = 1;
        }
        const gl = arg0.gl!;
        const var1 = gl.createBuffer();
        const var2 = new ArrayBuffer(64);
        const var3 = new Float32Array(var2);
        let var4 = 0;
        var3[var4++] = arg1;
        var3[var4++] = arg2;
        var3[var4++] = arg5;
        var3[var4++] = arg6;
        var3[var4++] = arg1 + arg3;
        var3[var4++] = arg2;
        var3[var4++] = arg7;
        var3[var4++] = arg6;
        var3[var4++] = arg1 + arg3;
        var3[var4++] = arg2 + arg4;
        var3[var4++] = arg7;
        var3[var4++] = arg8;
        var3[var4++] = arg1;
        var3[var4++] = arg2 + arg4;
        var3[var4++] = arg5;
        var3[var4++] = arg8;
        gl.bindBuffer(gl.ARRAY_BUFFER, var1);
        gl.bufferData(gl.ARRAY_BUFFER, var2, gl.STATIC_DRAW);
        const var5 = gl.createBuffer();
        const var6 = new ArrayBuffer(12);
        const var7 = new Uint16Array(var6);
        var7[0] = 0;
        var7[1] = 1;
        var7[2] = 3;
        var7[3] = 1;
        var7[4] = 2;
        var7[5] = 3;
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, var5);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, var6, gl.STATIC_DRAW);
        return {
            field_704: var1,
            field_705: var5
        };
    }
}
