// 783 obf: e.dom
export const GLType = {
    // 783 obf: e.dom._nge
    MAT3: {
        id: 0,

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(9);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: e.dom._ngj
        method_5233(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: e.dom._ngk
    field_6894: {
        id: 1,

        // 783 obf: e.dom._ngf
        method_5231() {
            return undefined;
        },

        // 783 obf: e.dom._ngh
        method_5232() {},

        // 783 obf: e.dom._ngj
        method_5233() {
            return false;
        }
    },
    // 783 obf: e.dom._ngm
    MAT4: {
        id: 2,

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(16);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 783 obf: e.dom._ngj
        method_5233(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: e.dom._ngn
    field_6895: {
        id: 3,

        // 783 obf: e.dom._ngf
        method_5231() {
            return undefined;
        },

        // 783 obf: e.dom._ngh
        method_5232() {},

        // 783 obf: e.dom._ngj
        method_5233() {
            return false;
        }
    },
    // 783 obf: e.dom._ngo
    FLOAT: {
        id: 10,
        field_6896: new Float32Array(1),

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(1);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: e.dom._ngj
        method_5233(this: { field_6896: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_6896[0] = arg1;
            if (arg0[0] !== this.field_6896[0]) {
                arg0[0] = this.field_6896[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: e.dom._ngq
    VEC2: {
        id: 11,

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(2);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 783 obf: e.dom._ngj
        method_5233(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: e.dom._ngr
    VEC3: {
        id: 12,

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(3);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 783 obf: e.dom._ngj
        method_5233(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: e.dom._ngt
    VEC4: {
        id: 13,

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Float32Array(4);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 783 obf: e.dom._ngj
        method_5233(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 783 obf: e.dom._ngv
    field_6897: {
        id: 14,

        // 783 obf: e.dom._ngf
        method_5231() {
            return undefined;
        },

        // 783 obf: e.dom._ngh
        method_5232() {},

        // 783 obf: e.dom._ngj
        method_5233() {
            return false;
        }
    },
    // 783 obf: e.dom._ngx
    field_6898: {
        id: 15,

        // 783 obf: e.dom._ngf
        method_5231() {
            return undefined;
        },

        // 783 obf: e.dom._ngh
        method_5232() {},

        // 783 obf: e.dom._ngj
        method_5233() {
            return false;
        }
    },
    // 783 obf: e.dom._ngy
    SAMPLER2D: {
        id: 20,
        field_6896: new Int32Array(1),

        // 783 obf: e.dom._ngf
        method_5231() {
            return new Int32Array(1);
        },

        // 783 obf: e.dom._ngh
        method_5232(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 783 obf: e.dom._ngj
        method_5233(this: { field_6896: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_6896[0] = arg1;
            if (arg0[0] !== this.field_6896[0]) {
                arg0[0] = this.field_6896[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 783 obf: e.dom._ngz
    field_6899: {
        id: 21,

        // 783 obf: e.dom._ngf
        method_5231() {
            return undefined;
        },

        // 783 obf: e.dom._ngh
        method_5232() {},

        // 783 obf: e.dom._ngj
        method_5233() {
            return false;
        }
    }
};
