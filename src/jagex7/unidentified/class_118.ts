// 783 obf: bootstrap.hr
export class class_118<THeadbarType> {
    // 783 obf: bootstrap.hr._bfk
    method_199: () => THeadbarType;

    // 783 obf: bootstrap.hr._jzu
    readonly method_2301: () => number;

    // 783 obf: bootstrap.hr._jzv
    readonly method_2304: () => number;

    // 783 obf: bootstrap.hr._jzx
    readonly method_2302: () => number;

    // 783 obf: bootstrap.hr._erd
    readonly method_1933: () => number;

    // 783 obf: bootstrap.hr.replace
    readonly replace: (options: {
        // 783 obf: bootstrap.type
        type?: THeadbarType;
        // 783 obf: bootstrap._joj
        field_1439: number;
        // 783 obf: bootstrap._jzy
        field_2816: number;
        // 783 obf: bootstrap._jzz
        field_2817: number;
        // 783 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 783 obf: bootstrap.hr.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.type
        type?: THeadbarType;
        // 783 obf: bootstrap._joj
        field_1439: number;
        // 783 obf: bootstrap._jzy
        field_2816: number;
        // 783 obf: bootstrap._jzz
        field_2817: number;
        // 783 obf: bootstrap.duration
        duration: number;
    }) {
        // 783 obf: bootstrap.type
        let type: THeadbarType;
        // 783 obf: bootstrap._joj
        let field_1439: number;
        // 783 obf: bootstrap._jzy
        let field_2816: number;
        // 783 obf: bootstrap._jzz
        let field_2817: number;
        // 783 obf: bootstrap.duration
        let duration: number;
        const var1: class_118<THeadbarType> = this;
        this.method_199 = () => {
            return type;
        };
        this.method_2301 = () => {
            return field_1439;
        };
        this.method_2304 = () => {
            return field_2816;
        };
        this.method_2302 = () => {
            return field_2817;
        };
        this.method_1933 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1439 !== undefined && arg0.field_2816 !== undefined && arg0.field_2817 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1439 = arg0.field_1439;
                field_2816 = arg0.field_2816;
                field_2817 = arg0.field_2817;
                duration = arg0.duration;
            } else {
                throw new Error('1243 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
