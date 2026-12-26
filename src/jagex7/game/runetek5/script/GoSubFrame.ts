// 780 obf: bootstrap.bwt
export interface GoSubFrame {
    // 780 obf: bootstrap.bwt._tn
    field_3832: null;
    // 780 obf: bootstrap.bwt._tj
    commandPointer: number;
    // 780 obf: bootstrap.bwt._mzj
    field_3833: null;
    // 780 obf: bootstrap.bwt._mzk
    field_3834: null;
    // 780 obf: bootstrap.bwt._mzl
    field_3835: null;
}

// 780 obf: bootstrap.bwt

// 780 obf: bootstrap.bwt.a
const method_4793 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3832 = null;
    this.commandPointer = -1;
    this.field_3833 = null;
    this.field_3834 = null;
    this.field_3835 = null;
} as {
    // 780 obf: bootstrap.bwt.<init>
    new (): GoSubFrame;

    // 780 obf: bootstrap.bwt.<init>
    (this: GoSubFrame): void;
    // 780 mapped synthetic member
    prototype: object;
};

// 780 obf: bootstrap.bwt
export const GoSubFrame = () => {
    return new method_4793();
};
