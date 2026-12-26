// 855 obf: h.fnf
export const GLType = {
    // 855 obf: h.fnf._nge
    MAT3: {
        id: 0,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(9);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 855 obf: h.fnf._ngj
        method_6452(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: h.fnf._ngk
    field_8533: {
        id: 1,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return undefined;
        },

        // 855 obf: h.fnf._ngh
        method_6451() {},

        // 855 obf: h.fnf._ngj
        method_6452() {
            return false;
        }
    },
    // 855 obf: h.fnf._ngm
    MAT4: {
        id: 2,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(16);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 855 obf: h.fnf._ngj
        method_6452(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: h.fnf._ngn
    field_8534: {
        id: 3,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return undefined;
        },

        // 855 obf: h.fnf._ngh
        method_6451() {},

        // 855 obf: h.fnf._ngj
        method_6452() {
            return false;
        }
    },
    // 855 obf: h.fnf._ngo
    FLOAT: {
        id: 10,
        field_8535: new Float32Array(1),

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(1);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 855 obf: h.fnf._ngj
        method_6452(this: { field_8535: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_8535[0] = arg1;
            if (arg0[0] !== this.field_8535[0]) {
                arg0[0] = this.field_8535[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 855 obf: h.fnf._ngq
    VEC2: {
        id: 11,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(2);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 855 obf: h.fnf._ngj
        method_6452(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: h.fnf._ngr
    VEC3: {
        id: 12,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(3);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 855 obf: h.fnf._ngj
        method_6452(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: h.fnf._ngt
    VEC4: {
        id: 13,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Float32Array(4);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 855 obf: h.fnf._ngj
        method_6452(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 855 obf: h.fnf._ngv
    field_8536: {
        id: 14,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return undefined;
        },

        // 855 obf: h.fnf._ngh
        method_6451() {},

        // 855 obf: h.fnf._ngj
        method_6452() {
            return false;
        }
    },
    // 855 obf: h.fnf._ngx
    field_8537: {
        id: 15,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return undefined;
        },

        // 855 obf: h.fnf._ngh
        method_6451() {},

        // 855 obf: h.fnf._ngj
        method_6452() {
            return false;
        }
    },
    // 855 obf: h.fnf._ngy
    SAMPLER2D: {
        id: 20,
        field_8535: new Int32Array(1),

        // 855 obf: h.fnf._ngf
        method_6450() {
            return new Int32Array(1);
        },

        // 855 obf: h.fnf._ngh
        method_6451(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 855 obf: h.fnf._ngj
        method_6452(this: { field_8535: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_8535[0] = arg1;
            if (arg0[0] !== this.field_8535[0]) {
                arg0[0] = this.field_8535[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 855 obf: h.fnf._ngz
    field_8538: {
        id: 21,

        // 855 obf: h.fnf._ngf
        method_6450() {
            return undefined;
        },

        // 855 obf: h.fnf._ngh
        method_6451() {},

        // 855 obf: h.fnf._ngj
        method_6452() {
            return false;
        }
    }
};
