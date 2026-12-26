// 822 obf: bootstrap.bqr
export interface GoSubFrame {
    // 822 obf: bootstrap.bqr._tq
    field_3734: null;
    // 822 obf: bootstrap.bqr._tn
    commandPointer: number;
    // 822 obf: bootstrap.bqr._nnu
    field_3735: null;
    // 822 obf: bootstrap.bqr._nnv
    field_3736: null;
    // 822 obf: bootstrap.bqr._nnw
    field_3737: null;
}

// 822 obf: bootstrap.bqr

// 822 obf: bootstrap.bqr.a
const method_4957 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3734 = null;
    this.commandPointer = -1;
    this.field_3735 = null;
    this.field_3736 = null;
    this.field_3737 = null;
} as {
    // 822 obf: bootstrap.bqr.<init>
    new (): GoSubFrame;

    // 822 obf: bootstrap.bqr.<init>
    (this: GoSubFrame): void;
    // 822 mapped synthetic member
    prototype: object;
};

// 822 obf: bootstrap.bqr
export const GoSubFrame = () => {
    return new method_4957();
};
