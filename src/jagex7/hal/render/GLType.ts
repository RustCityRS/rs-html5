// 854 obf: bootstrap.vj
export const GLType = {
    // 854 obf: bootstrap.vj._hwl
    field_70: {
        id: 0,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(9);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: bootstrap.vj._hws
    field_71: {
        id: 1,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return undefined;
        },

        // 854 obf: bootstrap.vj._hwo
        method_116() {},

        // 854 obf: bootstrap.vj._hwq
        method_117() {
            return false;
        }
    },
    // 854 obf: bootstrap.vj._hwt
    field_72: {
        id: 2,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(16);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: bootstrap.vj._hwv
    field_73: {
        id: 3,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return undefined;
        },

        // 854 obf: bootstrap.vj._hwo
        method_116() {},

        // 854 obf: bootstrap.vj._hwq
        method_117() {
            return false;
        }
    },
    // 854 obf: bootstrap.vj._hww
    field_74: {
        id: 10,
        field_75: new Float32Array(1),

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(1);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(this: { field_75: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_75[0] = arg1;
            if (arg0[0] !== this.field_75[0]) {
                arg0[0] = this.field_75[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: bootstrap.vj._hwz
    field_76: {
        id: 11,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(2);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: bootstrap.vj._hxa
    field_77: {
        id: 12,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(3);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: bootstrap.vj._hxc
    field_78: {
        id: 13,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Float32Array(4);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: bootstrap.vj._hxd
    field_79: {
        id: 14,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return undefined;
        },

        // 854 obf: bootstrap.vj._hwo
        method_116() {},

        // 854 obf: bootstrap.vj._hwq
        method_117() {
            return false;
        }
    },
    // 854 obf: bootstrap.vj._hxf
    field_80: {
        id: 15,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return undefined;
        },

        // 854 obf: bootstrap.vj._hwo
        method_116() {},

        // 854 obf: bootstrap.vj._hwq
        method_117() {
            return false;
        }
    },
    // 854 obf: bootstrap.vj._hxg
    field_81: {
        id: 20,
        field_75: new Int32Array(1),

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return new Int32Array(1);
        },

        // 854 obf: bootstrap.vj._hwo
        method_116(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: bootstrap.vj._hwq
        method_117(this: { field_75: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_75[0] = arg1;
            if (arg0[0] !== this.field_75[0]) {
                arg0[0] = this.field_75[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: bootstrap.vj._hxh
    field_82: {
        id: 21,

        // 854 obf: bootstrap.vj._hwm
        method_115() {
            return undefined;
        },

        // 854 obf: bootstrap.vj._hwo
        method_116() {},

        // 854 obf: bootstrap.vj._hwq
        method_117() {
            return false;
        }
    }
};
