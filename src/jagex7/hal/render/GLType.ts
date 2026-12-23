// 858 f.dom, g.fnf, bootstrap.gx (module 6)
export const GLType = {
    MAT3: {
        id: 0,
        member127() {
            return new Float32Array(9);
        },
        member128(c: Float32Array, b: ArrayLike<number>) {
            for (let a = 0; a < 9; a++) {
                c[a] = b[a];
            }
        },
        member129(c: Float32Array, b: ArrayLike<number>) {
            let d = true;
            for (let a = 0; a < 9; a++) {
                if (c[a] !== b[a]) {
                    c[a] = b[a];
                    d = false;
                }
            }
            return d;
        }
    },
    member130: {
        id: 1,
        member127(): undefined {
            return undefined;
        },
        member128() {},
        member129() {
            return false;
        }
    },
    MAT4: {
        id: 2,
        member127() {
            return new Float32Array(16);
        },
        member128(c: Float32Array, b: ArrayLike<number>) {
            for (let a = 0; a < 16; a++) {
                c[a] = b[a];
            }
        },
        member129(c: Float32Array, b: ArrayLike<number>) {
            let d = true;
            for (let a = 0; a < 16; a++) {
                if (c[a] !== b[a]) {
                    c[a] = b[a];
                    d = false;
                }
            }
            return d;
        }
    },
    member132: {
        id: 3,
        member127(): undefined {
            return undefined;
        },
        member128() {},
        member129() {
            return false;
        }
    },
    FLOAT: {
        id: 10,
        member134: new Float32Array(1),
        member127() {
            return new Float32Array(1);
        },
        member128(b: Float32Array, a: number) {
            b[0] = a;
        },
        member129(b: Float32Array, a: number) {
            this.member134[0] = a;
            if (b[0] !== this.member134[0]) {
                b[0] = this.member134[0];
                return false;
            } else {
                return true;
            }
        }
    },
    VEC2: {
        id: 11,
        member127() {
            return new Float32Array(2);
        },
        member128(b: Float32Array, a: ArrayLike<number>) {
            b[0] = a[0];
            b[1] = a[1];
        },
        member129(b: Float32Array, a: ArrayLike<number>) {
            let c = true;
            if (b[0] !== a[0]) {
                b[0] = a[0];
                c = false;
            }
            if (b[1] !== a[1]) {
                b[1] = a[1];
                c = false;
            }
            return c;
        }
    },
    VEC3: {
        id: 12,
        member127() {
            return new Float32Array(3);
        },
        member128(b: Float32Array, a: ArrayLike<number>) {
            b[0] = a[0];
            b[1] = a[1];
            b[2] = a[2];
        },
        member129(b: Float32Array, a: ArrayLike<number>) {
            let c = true;
            if (b[0] !== a[0]) {
                b[0] = a[0];
                c = false;
            }
            if (b[1] !== a[1]) {
                b[1] = a[1];
                c = false;
            }
            if (b[2] !== a[2]) {
                b[2] = a[2];
                c = false;
            }
            return c;
        }
    },
    VEC4: {
        id: 13,
        member127() {
            return new Float32Array(4);
        },
        member128(b: Float32Array, a: ArrayLike<number>) {
            b[0] = a[0];
            b[1] = a[1];
            b[2] = a[2];
            b[3] = a[3];
        },
        member129(b: Float32Array, a: ArrayLike<number>) {
            let c = true;
            if (b[0] !== a[0]) {
                b[0] = a[0];
                c = false;
            }
            if (b[1] !== a[1]) {
                b[1] = a[1];
                c = false;
            }
            if (b[2] !== a[2]) {
                b[2] = a[2];
                c = false;
            }
            if (b[3] !== a[3]) {
                b[3] = a[3];
                c = false;
            }
            return c;
        }
    },
    member138: {
        id: 14,
        member127(): undefined {
            return undefined;
        },
        member128() {},
        member129() {
            return false;
        }
    },
    member139: {
        id: 15,
        member127(): undefined {
            return undefined;
        },
        member128() {},
        member129() {
            return false;
        }
    },
    SAMPLER2D: {
        id: 20,
        member134: new Int32Array(1),
        member127() {
            return new Int32Array(1);
        },
        member128(b: Int32Array, a: number) {
            b[0] = a;
        },
        member129(b: Int32Array, a: number) {
            this.member134[0] = a;
            if (b[0] !== this.member134[0]) {
                b[0] = this.member134[0];
                return false;
            } else {
                return true;
            }
        }
    },
    member141: {
        id: 21,
        member127(): undefined {
            return undefined;
        },
        member128() {},
        member129() {
            return false;
        }
    }
};
