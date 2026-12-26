// 858 obf: bootstrap.gx
export const GLType = {
    // 858 obf: bootstrap.gx._hwg
    MAT3: {
        id: 0,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(9);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 858 obf: bootstrap.gx._hwm
    field_94: {
        id: 1,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return undefined;
        },

        // 858 obf: bootstrap.gx._hwj
        method_84() {},

        // 858 obf: bootstrap.gx._hwl
        method_85() {
            return false;
        }
    },
    // 858 obf: bootstrap.gx._hwn
    MAT4: {
        id: 2,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(16);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 858 obf: bootstrap.gx._hwp
    field_95: {
        id: 3,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return undefined;
        },

        // 858 obf: bootstrap.gx._hwj
        method_84() {},

        // 858 obf: bootstrap.gx._hwl
        method_85() {
            return false;
        }
    },
    // 858 obf: bootstrap.gx._hwr
    FLOAT: {
        id: 10,
        field_96: new Float32Array(1),

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(1);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(this: { field_96: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_96[0] = arg1;
            if (arg0[0] !== this.field_96[0]) {
                arg0[0] = this.field_96[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 858 obf: bootstrap.gx._hwt
    VEC2: {
        id: 11,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(2);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 858 obf: bootstrap.gx._hwv
    VEC3: {
        id: 12,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(3);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 858 obf: bootstrap.gx._hww
    VEC4: {
        id: 13,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Float32Array(4);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 858 obf: bootstrap.gx._hwy
    field_97: {
        id: 14,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return undefined;
        },

        // 858 obf: bootstrap.gx._hwj
        method_84() {},

        // 858 obf: bootstrap.gx._hwl
        method_85() {
            return false;
        }
    },
    // 858 obf: bootstrap.gx._hwz
    field_98: {
        id: 15,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return undefined;
        },

        // 858 obf: bootstrap.gx._hwj
        method_84() {},

        // 858 obf: bootstrap.gx._hwl
        method_85() {
            return false;
        }
    },
    // 858 obf: bootstrap.gx._hxb
    SAMPLER2D: {
        id: 20,
        field_96: new Int32Array(1),

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return new Int32Array(1);
        },

        // 858 obf: bootstrap.gx._hwj
        method_84(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 858 obf: bootstrap.gx._hwl
        method_85(this: { field_96: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_96[0] = arg1;
            if (arg0[0] !== this.field_96[0]) {
                arg0[0] = this.field_96[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 858 obf: bootstrap.gx._hxc
    field_99: {
        id: 21,

        // 858 obf: bootstrap.gx._hwh
        method_83() {
            return undefined;
        },

        // 858 obf: bootstrap.gx._hwj
        method_84() {},

        // 858 obf: bootstrap.gx._hwl
        method_85() {
            return false;
        }
    }
};
