// 854 obf: f.dom
export const GLType = {
    // 854 obf: f.dom._nge
    MAT3: {
        id: 0,

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(9);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: f.dom._ngj
        method_5456(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: f.dom._ngk
    field_7210: {
        id: 1,

        // 854 obf: f.dom._ngf
        method_5454() {
            return undefined;
        },

        // 854 obf: f.dom._ngh
        method_5455() {},

        // 854 obf: f.dom._ngj
        method_5456() {
            return false;
        }
    },
    // 854 obf: f.dom._ngm
    MAT4: {
        id: 2,

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(16);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 854 obf: f.dom._ngj
        method_5456(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: f.dom._ngn
    field_7211: {
        id: 3,

        // 854 obf: f.dom._ngf
        method_5454() {
            return undefined;
        },

        // 854 obf: f.dom._ngh
        method_5455() {},

        // 854 obf: f.dom._ngj
        method_5456() {
            return false;
        }
    },
    // 854 obf: f.dom._ngo
    FLOAT: {
        id: 10,
        field_7212: new Float32Array(1),

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(1);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: f.dom._ngj
        method_5456(this: { field_7212: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_7212[0] = arg1;
            if (arg0[0] !== this.field_7212[0]) {
                arg0[0] = this.field_7212[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: f.dom._ngq
    VEC2: {
        id: 11,

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(2);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 854 obf: f.dom._ngj
        method_5456(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: f.dom._ngr
    VEC3: {
        id: 12,

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(3);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 854 obf: f.dom._ngj
        method_5456(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: f.dom._ngt
    VEC4: {
        id: 13,

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Float32Array(4);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 854 obf: f.dom._ngj
        method_5456(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 854 obf: f.dom._ngv
    field_7213: {
        id: 14,

        // 854 obf: f.dom._ngf
        method_5454() {
            return undefined;
        },

        // 854 obf: f.dom._ngh
        method_5455() {},

        // 854 obf: f.dom._ngj
        method_5456() {
            return false;
        }
    },
    // 854 obf: f.dom._ngx
    field_7214: {
        id: 15,

        // 854 obf: f.dom._ngf
        method_5454() {
            return undefined;
        },

        // 854 obf: f.dom._ngh
        method_5455() {},

        // 854 obf: f.dom._ngj
        method_5456() {
            return false;
        }
    },
    // 854 obf: f.dom._ngy
    SAMPLER2D: {
        id: 20,
        field_7212: new Int32Array(1),

        // 854 obf: f.dom._ngf
        method_5454() {
            return new Int32Array(1);
        },

        // 854 obf: f.dom._ngh
        method_5455(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 854 obf: f.dom._ngj
        method_5456(this: { field_7212: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_7212[0] = arg1;
            if (arg0[0] !== this.field_7212[0]) {
                arg0[0] = this.field_7212[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 854 obf: f.dom._ngz
    field_7215: {
        id: 21,

        // 854 obf: f.dom._ngf
        method_5454() {
            return undefined;
        },

        // 854 obf: f.dom._ngh
        method_5455() {},

        // 854 obf: f.dom._ngj
        method_5456() {
            return false;
        }
    }
};
