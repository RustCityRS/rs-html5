// 780 obf: bootstrap.bjj
export const GLType = {
    // 780 obf: bootstrap.bjj._hmd
    field_50: {
        id: 0,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(9);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 780 obf: bootstrap.bjj._hmk
    field_51: {
        id: 1,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return undefined;
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63() {},

        // 780 obf: bootstrap.bjj._hmi
        method_64() {
            return false;
        }
    },
    // 780 obf: bootstrap.bjj._hmm
    field_52: {
        id: 2,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(16);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 780 obf: bootstrap.bjj._hmo
    field_53: {
        id: 3,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return undefined;
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63() {},

        // 780 obf: bootstrap.bjj._hmi
        method_64() {
            return false;
        }
    },
    // 780 obf: bootstrap.bjj._hmq
    field_54: {
        id: 10,
        field_55: new Float32Array(1),

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(1);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(this: { field_55: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_55[0] = arg1;
            if (arg0[0] !== this.field_55[0]) {
                arg0[0] = this.field_55[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 780 obf: bootstrap.bjj._hmt
    field_56: {
        id: 11,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(2);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 780 obf: bootstrap.bjj._hmu
    field_57: {
        id: 12,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(3);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 780 obf: bootstrap.bjj._hmw
    field_58: {
        id: 13,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Float32Array(4);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 780 obf: bootstrap.bjj._hmx
    field_59: {
        id: 14,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return undefined;
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63() {},

        // 780 obf: bootstrap.bjj._hmi
        method_64() {
            return false;
        }
    },
    // 780 obf: bootstrap.bjj._hmz
    field_60: {
        id: 15,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return undefined;
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63() {},

        // 780 obf: bootstrap.bjj._hmi
        method_64() {
            return false;
        }
    },
    // 780 obf: bootstrap.bjj._hna
    field_61: {
        id: 20,
        field_55: new Int32Array(1),

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return new Int32Array(1);
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 780 obf: bootstrap.bjj._hmi
        method_64(this: { field_55: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_55[0] = arg1;
            if (arg0[0] !== this.field_55[0]) {
                arg0[0] = this.field_55[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 780 obf: bootstrap.bjj._hnc
    field_62: {
        id: 21,

        // 780 obf: bootstrap.bjj._hme
        method_62() {
            return undefined;
        },

        // 780 obf: bootstrap.bjj._hmg
        method_63() {},

        // 780 obf: bootstrap.bjj._hmi
        method_64() {
            return false;
        }
    }
};
