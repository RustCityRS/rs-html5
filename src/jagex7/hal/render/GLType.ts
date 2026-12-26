// 783 obf: bootstrap.cv
export const GLType = {
    // 783 obf: bootstrap.cv._hls
    field_216: {
        id: 0,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(9);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(arg0: Float32Array, arg1: ArrayLike<number>) {
            let var1 = true;
            for (let var2 = 0; var2 < 9; var2++) {
                if (arg0[var2] !== arg1[var2]) {
                    arg0[var2] = arg1[var2];
                    var1 = false;
                }
            }
            return var1;
        }
    },
    // 783 obf: bootstrap.cv._hlw
    field_217: {
        id: 1,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return undefined;
        },

        // 783 obf: bootstrap.cv._hlu
        method_298() {},

        // 783 obf: bootstrap.cv._hlv
        method_299() {
            return false;
        }
    },
    // 783 obf: bootstrap.cv._hlx
    field_218: {
        id: 2,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(16);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(arg0: Float32Array, arg1: ArrayLike<number>) {
            let var1 = true;
            for (let var2 = 0; var2 < 16; var2++) {
                if (arg0[var2] !== arg1[var2]) {
                    arg0[var2] = arg1[var2];
                    var1 = false;
                }
            }
            return var1;
        }
    },
    // 783 obf: bootstrap.cv._hly
    field_219: {
        id: 3,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return undefined;
        },

        // 783 obf: bootstrap.cv._hlu
        method_298() {},

        // 783 obf: bootstrap.cv._hlv
        method_299() {
            return false;
        }
    },
    // 783 obf: bootstrap.cv._hlz
    field_220: {
        id: 10,
        field_221: new Float32Array(1),

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(1);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(this: { field_221: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_221[0] = arg1;
            if (arg0[0] !== this.field_221[0]) {
                arg0[0] = this.field_221[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: bootstrap.cv._hmd
    field_222: {
        id: 11,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(2);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(arg0: Float32Array, arg1: ArrayLike<number>) {
            let var1 = true;
            if (arg0[0] !== arg1[0]) {
                arg0[0] = arg1[0];
                var1 = false;
            }
            if (arg0[1] !== arg1[1]) {
                arg0[1] = arg1[1];
                var1 = false;
            }
            return var1;
        }
    },
    // 783 obf: bootstrap.cv._hme
    field_223: {
        id: 12,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(3);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(arg0: Float32Array, arg1: ArrayLike<number>) {
            let var1 = true;
            if (arg0[0] !== arg1[0]) {
                arg0[0] = arg1[0];
                var1 = false;
            }
            if (arg0[1] !== arg1[1]) {
                arg0[1] = arg1[1];
                var1 = false;
            }
            if (arg0[2] !== arg1[2]) {
                arg0[2] = arg1[2];
                var1 = false;
            }
            return var1;
        }
    },
    // 783 obf: bootstrap.cv._hmf
    field_224: {
        id: 13,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Float32Array(4);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(arg0: Float32Array, arg1: ArrayLike<number>) {
            let var1 = true;
            if (arg0[0] !== arg1[0]) {
                arg0[0] = arg1[0];
                var1 = false;
            }
            if (arg0[1] !== arg1[1]) {
                arg0[1] = arg1[1];
                var1 = false;
            }
            if (arg0[2] !== arg1[2]) {
                arg0[2] = arg1[2];
                var1 = false;
            }
            if (arg0[3] !== arg1[3]) {
                arg0[3] = arg1[3];
                var1 = false;
            }
            return var1;
        }
    },
    // 783 obf: bootstrap.cv._hmg
    field_225: {
        id: 14,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return undefined;
        },

        // 783 obf: bootstrap.cv._hlu
        method_298() {},

        // 783 obf: bootstrap.cv._hlv
        method_299() {
            return false;
        }
    },
    // 783 obf: bootstrap.cv._hmh
    field_226: {
        id: 15,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return undefined;
        },

        // 783 obf: bootstrap.cv._hlu
        method_298() {},

        // 783 obf: bootstrap.cv._hlv
        method_299() {
            return false;
        }
    },
    // 783 obf: bootstrap.cv._hmj
    field_227: {
        id: 20,
        field_221: new Int32Array(1),

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return new Int32Array(1);
        },

        // 783 obf: bootstrap.cv._hlu
        method_298(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: bootstrap.cv._hlv
        method_299(this: { field_221: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_221[0] = arg1;
            if (arg0[0] !== this.field_221[0]) {
                arg0[0] = this.field_221[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: bootstrap.cv._hmk
    field_228: {
        id: 21,

        // 783 obf: bootstrap.cv._hlt
        method_297() {
            return undefined;
        },

        // 783 obf: bootstrap.cv._hlu
        method_298() {},

        // 783 obf: bootstrap.cv._hlv
        method_299() {
            return false;
        }
    }
};
