// 783 obf: bootstrap.bzu
export interface GoSubFrame {
    // 783 obf: bootstrap.bzu._tq
    field_3039: null;
    // 783 obf: bootstrap.bzu._tp
    commandPointer: number;
    // 783 obf: bootstrap.bzu._myl
    field_3040: null;
    // 783 obf: bootstrap.bzu._myn
    field_3041: null;
    // 783 obf: bootstrap.bzu._myo
    field_3042: null;
}

// 783 obf: bootstrap.bzu

// 783 obf: bootstrap.bzu.a
const method_4539 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3039 = null;
    this.commandPointer = -1;
    this.field_3040 = null;
    this.field_3041 = null;
    this.field_3042 = null;
} as {
    // 783 obf: bootstrap.bzu.<init>
    new (): GoSubFrame;

    // 783 obf: bootstrap.bzu.<init>
    (this: GoSubFrame): void;
    // 783 mapped synthetic member
    prototype: object;
};

// 783 obf: bootstrap.bzu
export const GoSubFrame = () => {
    return new method_4539();
};
