// 854 obf: g.fnf
export const GLType = {
    // 854 obf: g.fnf._nge
    MAT3: {
        id: 0,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(9);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: g.fnf._ngj
        method_6447(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: g.fnf._ngk
    field_8541: {
        id: 1,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return undefined;
        },

        // 854 obf: g.fnf._ngh
        method_6446() {},

        // 854 obf: g.fnf._ngj
        method_6447() {
            return false;
        }
    },
    // 854 obf: g.fnf._ngm
    MAT4: {
        id: 2,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(16);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: g.fnf._ngj
        method_6447(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: g.fnf._ngn
    field_8542: {
        id: 3,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return undefined;
        },

        // 854 obf: g.fnf._ngh
        method_6446() {},

        // 854 obf: g.fnf._ngj
        method_6447() {
            return false;
        }
    },
    // 854 obf: g.fnf._ngo
    FLOAT: {
        id: 10,
        field_8543: new Float32Array(1),

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(1);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: g.fnf._ngj
        method_6447(this: { field_8543: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_8543[0] = arg1;
            if (arg0[0] !== this.field_8543[0]) {
                arg0[0] = this.field_8543[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: g.fnf._ngq
    VEC2: {
        id: 11,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(2);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 854 obf: g.fnf._ngj
        method_6447(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: g.fnf._ngr
    VEC3: {
        id: 12,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(3);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 854 obf: g.fnf._ngj
        method_6447(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: g.fnf._ngt
    VEC4: {
        id: 13,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Float32Array(4);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 854 obf: g.fnf._ngj
        method_6447(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: g.fnf._ngv
    field_8544: {
        id: 14,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return undefined;
        },

        // 854 obf: g.fnf._ngh
        method_6446() {},

        // 854 obf: g.fnf._ngj
        method_6447() {
            return false;
        }
    },
    // 854 obf: g.fnf._ngx
    field_8545: {
        id: 15,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return undefined;
        },

        // 854 obf: g.fnf._ngh
        method_6446() {},

        // 854 obf: g.fnf._ngj
        method_6447() {
            return false;
        }
    },
    // 854 obf: g.fnf._ngy
    SAMPLER2D: {
        id: 20,
        field_8543: new Int32Array(1),

        // 854 obf: g.fnf._ngf
        method_6445() {
            return new Int32Array(1);
        },

        // 854 obf: g.fnf._ngh
        method_6446(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: g.fnf._ngj
        method_6447(this: { field_8543: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_8543[0] = arg1;
            if (arg0[0] !== this.field_8543[0]) {
                arg0[0] = this.field_8543[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: g.fnf._ngz
    field_8546: {
        id: 21,

        // 854 obf: g.fnf._ngf
        method_6445() {
            return undefined;
        },

        // 854 obf: g.fnf._ngh
        method_6446() {},

        // 854 obf: g.fnf._ngj
        method_6447() {
            return false;
        }
    }
};
