// 780 obf: bootstrap.hg
export class class_123<THeadbarType> {
    // 780 obf: bootstrap.hg._bfv
    method_1099: () => THeadbarType;

    // 780 obf: bootstrap.hg._jzj
    readonly method_2970: () => number;

    // 780 obf: bootstrap.hg._jzl
    readonly method_2971: () => number;

    // 780 obf: bootstrap.hg._jzn
    readonly method_2972: () => number;

    // 780 obf: bootstrap.hg._erv
    readonly method_2138: () => number;

    // 780 obf: bootstrap.hg.replace
    readonly replace: (options: {
        // 780 obf: bootstrap.type
        type?: THeadbarType;
        // 780 obf: bootstrap._jzp
        field_3305: number;
        // 780 obf: bootstrap._jzq
        field_3306: number;
        // 780 obf: bootstrap._jzr
        field_3307: number;
        // 780 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 780 obf: bootstrap.hg.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.type
        type?: THeadbarType;
        // 780 obf: bootstrap._jzp
        field_3305: number;
        // 780 obf: bootstrap._jzq
        field_3306: number;
        // 780 obf: bootstrap._jzr
        field_3307: number;
        // 780 obf: bootstrap.duration
        duration: number;
    }) {
        // 780 obf: bootstrap.type
        let type: THeadbarType;
        // 780 obf: bootstrap._jzp
        let field_3305: number;
        // 780 obf: bootstrap._jzq
        let field_3306: number;
        // 780 obf: bootstrap._jzr
        let field_3307: number;
        // 780 obf: bootstrap.duration
        let duration: number;
        const var1: class_123<THeadbarType> = this;
        this.method_1099 = () => {
            return type;
        };
        this.method_2970 = () => {
            return field_3305;
        };
        this.method_2971 = () => {
            return field_3306;
        };
        this.method_2972 = () => {
            return field_3307;
        };
        this.method_2138 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_3305 !== undefined && arg0.field_3306 !== undefined && arg0.field_3307 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_3305 = arg0.field_3305;
                field_3306 = arg0.field_3306;
                field_3307 = arg0.field_3307;
                duration = arg0.duration;
            } else {
                throw new Error('966 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
