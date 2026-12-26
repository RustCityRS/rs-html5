// 854 obf: bootstrap.sx
export class class_109<THeadbarType> {
    // 854 obf: bootstrap.sx._ye
    method_353: () => THeadbarType;

    // 854 obf: bootstrap.sx._kkv
    readonly method_2146: () => number;

    // 854 obf: bootstrap.sx._kkw
    readonly method_2149: () => number;

    // 854 obf: bootstrap.sx._kky
    readonly method_2147: () => number;

    // 854 obf: bootstrap.sx._eub
    readonly method_2125: () => number;

    // 854 obf: bootstrap.sx.replace
    readonly replace: (options: {
        // 854 obf: bootstrap.type
        type?: THeadbarType;
        // 854 obf: bootstrap._jyv
        field_1129: number;
        // 854 obf: bootstrap._kla
        field_3934: number;
        // 854 obf: bootstrap._klc
        field_3935: number;
        // 854 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 854 obf: bootstrap.sx.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.type
        type?: THeadbarType;
        // 854 obf: bootstrap._jyv
        field_1129: number;
        // 854 obf: bootstrap._kla
        field_3934: number;
        // 854 obf: bootstrap._klc
        field_3935: number;
        // 854 obf: bootstrap.duration
        duration: number;
    }) {
        // 854 obf: bootstrap.type
        let type: THeadbarType;
        // 854 obf: bootstrap._jyv
        let field_1129: number;
        // 854 obf: bootstrap._kla
        let field_3934: number;
        // 854 obf: bootstrap._klc
        let field_3935: number;
        // 854 obf: bootstrap.duration
        let duration: number;
        const var1: class_109<THeadbarType> = this;
        this.method_353 = () => {
            return type;
        };
        this.method_2146 = () => {
            return field_1129;
        };
        this.method_2149 = () => {
            return field_3934;
        };
        this.method_2147 = () => {
            return field_3935;
        };
        this.method_2125 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1129 !== undefined && arg0.field_3934 !== undefined && arg0.field_3935 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1129 = arg0.field_1129;
                field_3934 = arg0.field_3934;
                field_3935 = arg0.field_3935;
                duration = arg0.duration;
            } else {
                throw new Error('1353 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
