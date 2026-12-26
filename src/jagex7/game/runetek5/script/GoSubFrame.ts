// 789 obf: bootstrap.bkp
export interface GoSubFrame {
    // 789 obf: bootstrap.bkp._th
    field_3865: null;
    // 789 obf: bootstrap.bkp._tg
    commandPointer: number;
    // 789 obf: bootstrap.bkp._ngk
    field_3866: null;
    // 789 obf: bootstrap.bkp._ngl
    field_3867: null;
    // 789 obf: bootstrap.bkp._ngm
    field_3868: null;
}

// 789 obf: bootstrap.bkp

// 789 obf: bootstrap.bkp.a
const method_4856 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3865 = null;
    this.commandPointer = -1;
    this.field_3866 = null;
    this.field_3867 = null;
    this.field_3868 = null;
} as {
    // 789 obf: bootstrap.bkp.<init>
    new (): GoSubFrame;

    // 789 obf: bootstrap.bkp.<init>
    (this: GoSubFrame): void;
    // 789 mapped synthetic member
    prototype: object;
};

// 789 obf: bootstrap.bkp
export const GoSubFrame = () => {
    return new method_4856();
};
