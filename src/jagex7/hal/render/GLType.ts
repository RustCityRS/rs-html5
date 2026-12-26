// 831 obf: bootstrap.bey
export const GLType = {
    // 831 obf: bootstrap.bey._hyb
    field_695: {
        id: 0,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(9);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 9; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: bootstrap.bey._hyh
    field_696: {
        id: 1,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return undefined;
        },

        // 831 obf: bootstrap.bey._hye
        method_147() {},

        // 831 obf: bootstrap.bey._hyg
        method_148() {
            return false;
        }
    },
    // 831 obf: bootstrap.bey._hyj
    field_697: {
        id: 2,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(16);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: ArrayLike<number>) {
            for (let var1 = 0; var1 < 16; var1++) {
                arg0[var1] = arg1[var1];
            }
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: bootstrap.bey._hyk
    field_698: {
        id: 3,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return undefined;
        },

        // 831 obf: bootstrap.bey._hye
        method_147() {},

        // 831 obf: bootstrap.bey._hyg
        method_148() {
            return false;
        }
    },
    // 831 obf: bootstrap.bey._hym
    field_699: {
        id: 10,
        field_700: new Float32Array(1),

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(1);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(this: { field_700: Float32Array }, arg0: Float32Array, arg1: number) {
            this.field_700[0] = arg1;
            if (arg0[0] !== this.field_700[0]) {
                arg0[0] = this.field_700[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 831 obf: bootstrap.bey._hyq
    field_701: {
        id: 11,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(2);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: bootstrap.bey._hyr
    field_702: {
        id: 12,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(3);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: bootstrap.bey._hyt
    field_703: {
        id: 13,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Float32Array(4);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Float32Array, arg1: ArrayLike<number>) {
            arg0[0] = arg1[0];
            arg0[1] = arg1[1];
            arg0[2] = arg1[2];
            arg0[3] = arg1[3];
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(arg0: Float32Array, arg1: ArrayLike<number>) {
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
    // 831 obf: bootstrap.bey._hyu
    field_704: {
        id: 14,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return undefined;
        },

        // 831 obf: bootstrap.bey._hye
        method_147() {},

        // 831 obf: bootstrap.bey._hyg
        method_148() {
            return false;
        }
    },
    // 831 obf: bootstrap.bey._hyw
    field_705: {
        id: 15,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return undefined;
        },

        // 831 obf: bootstrap.bey._hye
        method_147() {},

        // 831 obf: bootstrap.bey._hyg
        method_148() {
            return false;
        }
    },
    // 831 obf: bootstrap.bey._hyx
    field_706: {
        id: 20,
        field_700: new Int32Array(1),

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return new Int32Array(1);
        },

        // 831 obf: bootstrap.bey._hye
        method_147(arg0: Int32Array, arg1: number) {
            arg0[0] = arg1;
        },

        // 831 obf: bootstrap.bey._hyg
        method_148(this: { field_700: Int32Array }, arg0: Int32Array, arg1: number) {
            this.field_700[0] = arg1;
            if (arg0[0] !== this.field_700[0]) {
                arg0[0] = this.field_700[0];
                return false;
            } else {
                return true;
            }
        }
    },
    // 831 obf: bootstrap.bey._hyy
    field_707: {
        id: 21,

        // 831 obf: bootstrap.bey._hyd
        method_146() {
            return undefined;
        },

        // 831 obf: bootstrap.bey._hye
        method_147() {},

        // 831 obf: bootstrap.bey._hyg
        method_148() {
            return false;
        }
    }
};
