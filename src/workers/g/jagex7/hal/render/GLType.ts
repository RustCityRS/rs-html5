// 783 obf: g.fnf
export const GLType = {
    // 783 obf: g.fnf._nge
    MAT3: {
        id: 0,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(9);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: g.fnf._ngj
        method_6224(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: g.fnf._ngk
    field_8225: {
        id: 1,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return undefined;
        },

        // 783 obf: g.fnf._ngh
        method_6223() {},

        // 783 obf: g.fnf._ngj
        method_6224() {
            return false;
        }
    },
    // 783 obf: g.fnf._ngm
    MAT4: {
        id: 2,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(16);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: g.fnf._ngj
        method_6224(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: g.fnf._ngn
    field_8226: {
        id: 3,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return undefined;
        },

        // 783 obf: g.fnf._ngh
        method_6223() {},

        // 783 obf: g.fnf._ngj
        method_6224() {
            return false;
        }
    },
    // 783 obf: g.fnf._ngo
    FLOAT: {
        id: 10,
        field_8227: new Float32Array(1),

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(1);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: g.fnf._ngj
        method_6224(this: { field_8227: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_8227[0] = arg1;
            if (arg0[0] !== this.field_8227[0]) {
                arg0[0] = this.field_8227[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: g.fnf._ngq
    VEC2: {
        id: 11,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(2);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 783 obf: g.fnf._ngj
        method_6224(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: g.fnf._ngr
    VEC3: {
        id: 12,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(3);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 783 obf: g.fnf._ngj
        method_6224(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: g.fnf._ngt
    VEC4: {
        id: 13,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Float32Array(4);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 783 obf: g.fnf._ngj
        method_6224(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: g.fnf._ngv
    field_8228: {
        id: 14,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return undefined;
        },

        // 783 obf: g.fnf._ngh
        method_6223() {},

        // 783 obf: g.fnf._ngj
        method_6224() {
            return false;
        }
    },
    // 783 obf: g.fnf._ngx
    field_8229: {
        id: 15,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return undefined;
        },

        // 783 obf: g.fnf._ngh
        method_6223() {},

        // 783 obf: g.fnf._ngj
        method_6224() {
            return false;
        }
    },
    // 783 obf: g.fnf._ngy
    SAMPLER2D: {
        id: 20,
        field_8227: new Int32Array(1),

        // 783 obf: g.fnf._ngf
        method_6222() {
            return new Int32Array(1);
        },

        // 783 obf: g.fnf._ngh
        method_6223(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: g.fnf._ngj
        method_6224(this: { field_8227: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_8227[0] = arg1;
            if (arg0[0] !== this.field_8227[0]) {
                arg0[0] = this.field_8227[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: g.fnf._ngz
    field_8230: {
        id: 21,

        // 783 obf: g.fnf._ngf
        method_6222() {
            return undefined;
        },

        // 783 obf: g.fnf._ngh
        method_6223() {},

        // 783 obf: g.fnf._ngj
        method_6224() {
            return false;
        }
    }
};
