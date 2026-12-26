// 858 obf: bootstrap.cbo
export class Headbar<THeadbarType> {
    // 858 obf: bootstrap.cbo._xu
    method_33: () => THeadbarType;

    // 858 obf: bootstrap.cbo._kli
    readonly method_1815: () => number;

    // 858 obf: bootstrap.cbo._klk
    readonly method_1816: () => number;

    // 858 obf: bootstrap.cbo._kll
    readonly method_1817: () => number;

    // 858 obf: bootstrap.cbo._etj
    readonly getStickTime$0: () => number;

    // 858 obf: bootstrap.cbo.replace
    readonly replace: (options: {
        // 858 obf: bootstrap.type
        type?: THeadbarType;
        // 858 obf: bootstrap._jzl
        field_811: number;
        // 858 obf: bootstrap._kln
        field_1674: number;
        // 858 obf: bootstrap._klo
        field_1675: number;
        // 858 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 858 obf: bootstrap.cbo.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.type
        type?: THeadbarType;
        // 858 obf: bootstrap._jzl
        field_811: number;
        // 858 obf: bootstrap._kln
        field_1674: number;
        // 858 obf: bootstrap._klo
        field_1675: number;
        // 858 obf: bootstrap.duration
        duration: number;
    }) {
        // 858 obf: bootstrap.type
        let type: THeadbarType;
        // 858 obf: bootstrap._jzl
        let field_811: number;
        // 858 obf: bootstrap._kln
        let field_1674: number;
        // 858 obf: bootstrap._klo
        let field_1675: number;
        // 858 obf: bootstrap.duration
        let duration: number;
        const var1: Headbar<THeadbarType> = this;
        this.method_33 = () => {
            return type;
        };
        this.method_1815 = () => {
            return field_811;
        };
        this.method_1816 = () => {
            return field_1674;
        };
        this.method_1817 = () => {
            return field_1675;
        };
        this.getStickTime$0 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_811 !== undefined && arg0.field_1674 !== undefined && arg0.field_1675 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_811 = arg0.field_811;
                field_1674 = arg0.field_1674;
                field_1675 = arg0.field_1675;
                duration = arg0.duration;
            } else {
                throw new Error('1217 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
