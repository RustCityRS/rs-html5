// 789 obf: bootstrap.bqf
export interface DrawCommand {
    // 789 obf: bootstrap.bqf._bbn
    execute(): never;
    // 789 obf: bootstrap.bqf._bqh
    shaderTypeID: unknown;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739: boolean;
}

// 789 obf: bootstrap.bqf

// 789 obf: bootstrap.bqf.<init>
// 789 obf: bootstrap.bqf
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_703 = arg1;
    this.drawEyeDepth = 0;
    this.field_737 = false;
    if (arg2 !== undefined) {
        this.field_737 = arg2;
    }
    this.field_738 = -1;
    if (arg3 !== undefined) {
        this.field_738 = arg3;
    }
    this.field_739 = true;
    if (arg4 !== undefined) {
        this.field_739 = arg4;
    }
} as {
    // 789 obf: bootstrap.bqf.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 789 obf: bootstrap.bqf.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 789 obf: bootstrap.bqf.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 789 obf: bootstrap.bqf
class DrawCommandMethods {
    // 789 obf: bootstrap.bqf._bbn
    execute(): never {
        throw new Error('1104 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
