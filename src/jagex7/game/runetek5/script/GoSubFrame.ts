// 855 obf: bootstrap.iq
export interface GoSubFrame {
    // 855 obf: bootstrap.iq._ty
    field_3001: null;
    // 855 obf: bootstrap.iq._tw
    commandPointer: number;
    // 855 obf: bootstrap.iq._nsv
    field_3002: null;
    // 855 obf: bootstrap.iq._nsx
    field_3003: null;
    // 855 obf: bootstrap.iq._nsy
    field_3004: null;
}

// 855 obf: bootstrap.iq

// 855 obf: bootstrap.iq.a
const method_4952 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3001 = null;
    this.commandPointer = -1;
    this.field_3002 = null;
    this.field_3003 = null;
    this.field_3004 = null;
} as {
    // 855 obf: bootstrap.iq.<init>
    new (): GoSubFrame;

    // 855 obf: bootstrap.iq.<init>
    (this: GoSubFrame): void;
    // 855 mapped synthetic member
    prototype: object;
};

// 855 obf: bootstrap.iq
export const GoSubFrame = () => {
    return new method_4952();
};
