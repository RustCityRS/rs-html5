// 858 obf: bootstrap.mu
export interface GoSubFrame {
    // 858 obf: bootstrap.mu._ud
    script: null;
    // 858 obf: bootstrap.mu._ub
    commandPointer: number;
    // 858 obf: bootstrap.mu._nss
    intLocals: number[] | null;
    // 858 obf: bootstrap.mu._nst
    stringLocals: null;
    // 858 obf: bootstrap.mu._nsv
    longLocals: null;
}

// 858 obf: bootstrap.mu

// 858 obf: bootstrap.mu.a
const method_3509 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.script = null;
    this.commandPointer = -1;
    this.intLocals = null;
    this.stringLocals = null;
    this.longLocals = null;
} as {
    // 858 obf: bootstrap.mu.<init>
    new (): GoSubFrame;

    // 858 obf: bootstrap.mu.<init>
    (this: GoSubFrame): void;
    // 858 mapped synthetic member
    prototype: object;
};

// 858 obf: bootstrap.mu
export const GoSubFrame = () => {
    return new method_3509();
};
