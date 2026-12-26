// 854 obf: bootstrap.yl
export interface DrawCommand {
    // 854 obf: bootstrap.yl._bcb
    execute(): never;
    // 854 obf: bootstrap.yl._bqp
    shaderTypeID: unknown;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth: number;
    // 854 obf: bootstrap.yl._gaj
    field_711: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712: number;
    // 854 obf: bootstrap.yl._gak
    field_713: boolean;
}

// 854 obf: bootstrap.yl

// 854 obf: bootstrap.yl.<init>
// 854 obf: bootstrap.yl
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_399 = arg1;
    this.drawEyeDepth = 0;
    this.field_711 = false;
    if (arg2 !== undefined) {
        this.field_711 = arg2;
    }
    this.field_712 = -1;
    if (arg3 !== undefined) {
        this.field_712 = arg3;
    }
    this.field_713 = true;
    if (arg4 !== undefined) {
        this.field_713 = arg4;
    }
} as {
    // 854 obf: bootstrap.yl.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 854 obf: bootstrap.yl.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 854 obf: bootstrap.yl.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 854 obf: bootstrap.yl
class DrawCommandMethods {
    // 854 obf: bootstrap.yl._bcb
    execute(): never {
        throw new Error('1682 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
