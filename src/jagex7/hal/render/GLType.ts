// 822 obf: bootstrap.kw
export const GLType = {
    // 822 obf: bootstrap.kw._hsa
    field_193: {
        id: 0,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(9);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 822 obf: bootstrap.kw._hse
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
    // 822 obf: bootstrap.kw._hsf
    field_194: {
        id: 1,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return undefined;
        },

        // 822 obf: bootstrap.kw._hsd
        method_140() {},

        // 822 obf: bootstrap.kw._hse
        method_141() {
            return false;
        }
    },
    // 822 obf: bootstrap.kw._hsh
    field_195: {
        id: 2,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(16);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 822 obf: bootstrap.kw._hse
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
    // 822 obf: bootstrap.kw._hsj
    field_196: {
        id: 3,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return undefined;
        },

        // 822 obf: bootstrap.kw._hsd
        method_140() {},

        // 822 obf: bootstrap.kw._hse
        method_141() {
            return false;
        }
    },
    // 822 obf: bootstrap.kw._hsm
    field_197: {
        id: 10,
        field_198: new Float32Array(1),

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(1);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 822 obf: bootstrap.kw._hse
        method_141(this: { field_198: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_198[0] = arg1;
            if (arg0[0] !== this.field_198[0]) {
                arg0[0] = this.field_198[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 822 obf: bootstrap.kw._hsp
    field_199: {
        id: 11,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(2);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 822 obf: bootstrap.kw._hse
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
    // 822 obf: bootstrap.kw._hsr
    field_200: {
        id: 12,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(3);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 822 obf: bootstrap.kw._hse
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
    // 822 obf: bootstrap.kw._hst
    field_201: {
        id: 13,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Float32Array(4);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 822 obf: bootstrap.kw._hse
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
    // 822 obf: bootstrap.kw._hsx
    field_202: {
        id: 14,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return undefined;
        },

        // 822 obf: bootstrap.kw._hsd
        method_140() {},

        // 822 obf: bootstrap.kw._hse
        method_141() {
            return false;
        }
    },
    // 822 obf: bootstrap.kw._hsy
    field_203: {
        id: 15,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return undefined;
        },

        // 822 obf: bootstrap.kw._hsd
        method_140() {},

        // 822 obf: bootstrap.kw._hse
        method_141() {
            return false;
        }
    },
    // 822 obf: bootstrap.kw._hta
    field_204: {
        id: 20,
        field_198: new Int32Array(1),

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return new Int32Array(1);
        },

        // 822 obf: bootstrap.kw._hsd
        method_140(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 822 obf: bootstrap.kw._hse
        method_141(this: { field_198: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_198[0] = arg1;
            if (arg0[0] !== this.field_198[0]) {
                arg0[0] = this.field_198[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 822 obf: bootstrap.kw._htc
    field_205: {
        id: 21,

        // 822 obf: bootstrap.kw._hsc
        method_139() {
            return undefined;
        },

        // 822 obf: bootstrap.kw._hsd
        method_140() {},

        // 822 obf: bootstrap.kw._hse
        method_141() {
            return false;
        }
    }
};
