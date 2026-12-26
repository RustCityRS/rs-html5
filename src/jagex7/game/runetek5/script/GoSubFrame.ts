// 831 obf: bootstrap.lc
export interface GoSubFrame {
    // 831 obf: bootstrap.lc._uk
    field_2723: null;
    // 831 obf: bootstrap.lc._uj
    commandPointer: number;
    // 831 obf: bootstrap.lc._ntv
    field_2724: null;
    // 831 obf: bootstrap.lc._ntw
    field_2725: null;
    // 831 obf: bootstrap.lc._nty
    field_2726: null;
}

// 831 obf: bootstrap.lc

// 831 obf: bootstrap.lc.a
const method_4698 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_2723 = null;
    this.commandPointer = -1;
    this.field_2724 = null;
    this.field_2725 = null;
    this.field_2726 = null;
} as {
    // 831 obf: bootstrap.lc.<init>
    new (): GoSubFrame;

    // 831 obf: bootstrap.lc.<init>
    (this: GoSubFrame): void;
    // 831 mapped synthetic member
    prototype: object;
};

// 831 obf: bootstrap.lc
export const GoSubFrame = () => {
    return new method_4698();
};
