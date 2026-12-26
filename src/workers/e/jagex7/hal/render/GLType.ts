// 789 obf: e.dom
export const GLType = {
    // 789 obf: e.dom._nge
    MAT3: {
        id: 0,

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(9);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 789 obf: e.dom._ngj
        method_5316(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: e.dom._ngk
    field_7009: {
        id: 1,

        // 789 obf: e.dom._ngf
        method_5314() {
            return undefined;
        },

        // 789 obf: e.dom._ngh
        method_5315() {},

        // 789 obf: e.dom._ngj
        method_5316() {
            return false;
        }
    },
    // 789 obf: e.dom._ngm
    MAT4: {
        id: 2,

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(16);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 789 obf: e.dom._ngj
        method_5316(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: e.dom._ngn
    field_7010: {
        id: 3,

        // 789 obf: e.dom._ngf
        method_5314() {
            return undefined;
        },

        // 789 obf: e.dom._ngh
        method_5315() {},

        // 789 obf: e.dom._ngj
        method_5316() {
            return false;
        }
    },
    // 789 obf: e.dom._ngo
    FLOAT: {
        id: 10,
        field_7011: new Float32Array(1),

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(1);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 789 obf: e.dom._ngj
        method_5316(this: { field_7011: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_7011[0] = arg1;
            if (arg0[0] !== this.field_7011[0]) {
                arg0[0] = this.field_7011[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 789 obf: e.dom._ngq
    VEC2: {
        id: 11,

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(2);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 789 obf: e.dom._ngj
        method_5316(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: e.dom._ngr
    VEC3: {
        id: 12,

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(3);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 789 obf: e.dom._ngj
        method_5316(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: e.dom._ngt
    VEC4: {
        id: 13,

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Float32Array(4);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 789 obf: e.dom._ngj
        method_5316(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 789 obf: e.dom._ngv
    field_7012: {
        id: 14,

        // 789 obf: e.dom._ngf
        method_5314() {
            return undefined;
        },

        // 789 obf: e.dom._ngh
        method_5315() {},

        // 789 obf: e.dom._ngj
        method_5316() {
            return false;
        }
    },
    // 789 obf: e.dom._ngx
    field_7013: {
        id: 15,

        // 789 obf: e.dom._ngf
        method_5314() {
            return undefined;
        },

        // 789 obf: e.dom._ngh
        method_5315() {},

        // 789 obf: e.dom._ngj
        method_5316() {
            return false;
        }
    },
    // 789 obf: e.dom._ngy
    SAMPLER2D: {
        id: 20,
        field_7011: new Int32Array(1),

        // 789 obf: e.dom._ngf
        method_5314() {
            return new Int32Array(1);
        },

        // 789 obf: e.dom._ngh
        method_5315(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 789 obf: e.dom._ngj
        method_5316(this: { field_7011: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_7011[0] = arg1;
            if (arg0[0] !== this.field_7011[0]) {
                arg0[0] = this.field_7011[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 789 obf: e.dom._ngz
    field_7014: {
        id: 21,

        // 789 obf: e.dom._ngf
        method_5314() {
            return undefined;
        },

        // 789 obf: e.dom._ngh
        method_5315() {},

        // 789 obf: e.dom._ngj
        method_5316() {
            return false;
        }
    }
};
