// 831 obf: f.fnf
export const GLType = {
    // 831 obf: f.fnf._nge
    MAT3: {
        id: 0,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(9);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 831 obf: f.fnf._ngj
        method_6440(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: f.fnf._ngk
    field_8605: {
        id: 1,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return undefined;
        },

        // 831 obf: f.fnf._ngh
        method_6439() {},

        // 831 obf: f.fnf._ngj
        method_6440() {
            return false;
        }
    },
    // 831 obf: f.fnf._ngm
    MAT4: {
        id: 2,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(16);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 831 obf: f.fnf._ngj
        method_6440(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: f.fnf._ngn
    field_8606: {
        id: 3,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return undefined;
        },

        // 831 obf: f.fnf._ngh
        method_6439() {},

        // 831 obf: f.fnf._ngj
        method_6440() {
            return false;
        }
    },
    // 831 obf: f.fnf._ngo
    FLOAT: {
        id: 10,
        field_8607: new Float32Array(1),

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(1);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 831 obf: f.fnf._ngj
        method_6440(this: { field_8607: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_8607[0] = arg1;
            if (arg0[0] !== this.field_8607[0]) {
                arg0[0] = this.field_8607[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 831 obf: f.fnf._ngq
    VEC2: {
        id: 11,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(2);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 831 obf: f.fnf._ngj
        method_6440(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: f.fnf._ngr
    VEC3: {
        id: 12,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(3);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 831 obf: f.fnf._ngj
        method_6440(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: f.fnf._ngt
    VEC4: {
        id: 13,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Float32Array(4);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 831 obf: f.fnf._ngj
        method_6440(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: f.fnf._ngv
    field_8608: {
        id: 14,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return undefined;
        },

        // 831 obf: f.fnf._ngh
        method_6439() {},

        // 831 obf: f.fnf._ngj
        method_6440() {
            return false;
        }
    },
    // 831 obf: f.fnf._ngx
    field_8609: {
        id: 15,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return undefined;
        },

        // 831 obf: f.fnf._ngh
        method_6439() {},

        // 831 obf: f.fnf._ngj
        method_6440() {
            return false;
        }
    },
    // 831 obf: f.fnf._ngy
    SAMPLER2D: {
        id: 20,
        field_8607: new Int32Array(1),

        // 831 obf: f.fnf._ngf
        method_6438() {
            return new Int32Array(1);
        },

        // 831 obf: f.fnf._ngh
        method_6439(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 831 obf: f.fnf._ngj
        method_6440(this: { field_8607: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_8607[0] = arg1;
            if (arg0[0] !== this.field_8607[0]) {
                arg0[0] = this.field_8607[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 831 obf: f.fnf._ngz
    field_8610: {
        id: 21,

        // 831 obf: f.fnf._ngf
        method_6438() {
            return undefined;
        },

        // 831 obf: f.fnf._ngh
        method_6439() {},

        // 831 obf: f.fnf._ngj
        method_6440() {
            return false;
        }
    }
};
