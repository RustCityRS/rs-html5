// 789 obf: bootstrap.bov
export const GLType = {
    // 789 obf: bootstrap.bov._hoh
    field_327: {
        id: 0,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(9);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 789 obf: bootstrap.bov._hok
        method_243(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: bootstrap.bov._hom
    field_328: {
        id: 1,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return undefined;
        },

        // 789 obf: bootstrap.bov._hoj
        method_242() {},

        // 789 obf: bootstrap.bov._hok
        method_243() {
            return false;
        }
    },
    // 789 obf: bootstrap.bov._hon
    field_329: {
        id: 2,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(16);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 789 obf: bootstrap.bov._hok
        method_243(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: bootstrap.bov._hop
    field_330: {
        id: 3,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return undefined;
        },

        // 789 obf: bootstrap.bov._hoj
        method_242() {},

        // 789 obf: bootstrap.bov._hok
        method_243() {
            return false;
        }
    },
    // 789 obf: bootstrap.bov._hor
    field_331: {
        id: 10,
        field_332: new Float32Array(1),

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(1);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 789 obf: bootstrap.bov._hok
        method_243(this: { field_332: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_332[0] = arg1;
            if (arg0[0] !== this.field_332[0]) {
                arg0[0] = this.field_332[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 789 obf: bootstrap.bov._hov
    field_333: {
        id: 11,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(2);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 789 obf: bootstrap.bov._hok
        method_243(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: bootstrap.bov._hox
    field_334: {
        id: 12,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(3);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 789 obf: bootstrap.bov._hok
        method_243(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: bootstrap.bov._hoy
    field_335: {
        id: 13,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Float32Array(4);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 789 obf: bootstrap.bov._hok
        method_243(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: bootstrap.bov._hpa
    field_336: {
        id: 14,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return undefined;
        },

        // 789 obf: bootstrap.bov._hoj
        method_242() {},

        // 789 obf: bootstrap.bov._hok
        method_243() {
            return false;
        }
    },
    // 789 obf: bootstrap.bov._hpb
    field_337: {
        id: 15,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return undefined;
        },

        // 789 obf: bootstrap.bov._hoj
        method_242() {},

        // 789 obf: bootstrap.bov._hok
        method_243() {
            return false;
        }
    },
    // 789 obf: bootstrap.bov._hpc
    field_338: {
        id: 20,
        field_332: new Int32Array(1),

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return new Int32Array(1);
        },

        // 789 obf: bootstrap.bov._hoj
        method_242(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 789 obf: bootstrap.bov._hok
        method_243(this: { field_332: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_332[0] = arg1;
            if (arg0[0] !== this.field_332[0]) {
                arg0[0] = this.field_332[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 789 obf: bootstrap.bov._hpd
    field_339: {
        id: 21,

        // 789 obf: bootstrap.bov._hoi
        method_241() {
            return undefined;
        },

        // 789 obf: bootstrap.bov._hoj
        method_242() {},

        // 789 obf: bootstrap.bov._hok
        method_243() {
            return false;
        }
    }
};
