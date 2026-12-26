// 855 obf: bootstrap.bvo
export const GLType = {
    // 855 obf: bootstrap.bvo._hwr
    field_158: {
        id: 0,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(9);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: bootstrap.bvo._hwx
    field_159: {
        id: 1,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return undefined;
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140() {},

        // 855 obf: bootstrap.bvo._hwv
        method_141() {
            return false;
        }
    },
    // 855 obf: bootstrap.bvo._hwz
    field_160: {
        id: 2,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(16);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: bootstrap.bvo._hxa
    field_161: {
        id: 3,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return undefined;
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140() {},

        // 855 obf: bootstrap.bvo._hwv
        method_141() {
            return false;
        }
    },
    // 855 obf: bootstrap.bvo._hxb
    field_162: {
        id: 10,
        field_163: new Float32Array(1),

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(1);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(this: { field_163: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_163[0] = arg1;
            if (arg0[0] !== this.field_163[0]) {
                arg0[0] = this.field_163[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 855 obf: bootstrap.bvo._hxe
    field_164: {
        id: 11,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(2);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: bootstrap.bvo._hxf
    field_165: {
        id: 12,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(3);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: bootstrap.bvo._hxh
    field_166: {
        id: 13,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Float32Array(4);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: bootstrap.bvo._hxi
    field_167: {
        id: 14,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return undefined;
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140() {},

        // 855 obf: bootstrap.bvo._hwv
        method_141() {
            return false;
        }
    },
    // 855 obf: bootstrap.bvo._hxj
    field_168: {
        id: 15,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return undefined;
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140() {},

        // 855 obf: bootstrap.bvo._hwv
        method_141() {
            return false;
        }
    },
    // 855 obf: bootstrap.bvo._hxk
    field_169: {
        id: 20,
        field_163: new Int32Array(1),

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return new Int32Array(1);
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 855 obf: bootstrap.bvo._hwv
        method_141(this: { field_163: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_163[0] = arg1;
            if (arg0[0] !== this.field_163[0]) {
                arg0[0] = this.field_163[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 855 obf: bootstrap.bvo._hxl
    field_170: {
        id: 21,

        // 855 obf: bootstrap.bvo._hws
        method_139() {
            return undefined;
        },

        // 855 obf: bootstrap.bvo._hwt
        method_140() {},

        // 855 obf: bootstrap.bvo._hwv
        method_141() {
            return false;
        }
    }
};
