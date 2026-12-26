// 831 obf: bootstrap.bji
export class class_28<THeadbarType> {
    // 831 obf: bootstrap.bji._yn
    method_1163: () => THeadbarType;

    // 831 obf: bootstrap.bji._knl
    readonly method_1601: () => number;

    // 831 obf: bootstrap.bji._knm
    readonly method_1602: () => number;

    // 831 obf: bootstrap.bji._kno
    readonly method_1603: () => number;

    // 831 obf: bootstrap.bji._exc
    readonly method_1604: () => number;

    // 831 obf: bootstrap.bji.replace
    readonly replace: (options: {
        // 831 obf: bootstrap.type
        type?: THeadbarType;
        // 831 obf: bootstrap._kbj
        field_1748: number;
        // 831 obf: bootstrap._knp
        field_2145: number;
        // 831 obf: bootstrap._knq
        field_2146: number;
        // 831 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 831 obf: bootstrap.bji.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.type
        type?: THeadbarType;
        // 831 obf: bootstrap._kbj
        field_1748: number;
        // 831 obf: bootstrap._knp
        field_2145: number;
        // 831 obf: bootstrap._knq
        field_2146: number;
        // 831 obf: bootstrap.duration
        duration: number;
    }) {
        // 831 obf: bootstrap.type
        let type: THeadbarType;
        // 831 obf: bootstrap._kbj
        let field_1748: number;
        // 831 obf: bootstrap._knp
        let field_2145: number;
        // 831 obf: bootstrap._knq
        let field_2146: number;
        // 831 obf: bootstrap.duration
        let duration: number;
        const var1: class_28<THeadbarType> = this;
        this.method_1163 = () => {
            return type;
        };
        this.method_1601 = () => {
            return field_1748;
        };
        this.method_1602 = () => {
            return field_2145;
        };
        this.method_1603 = () => {
            return field_2146;
        };
        this.method_1604 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1748 !== undefined && arg0.field_2145 !== undefined && arg0.field_2146 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1748 = arg0.field_1748;
                field_2145 = arg0.field_2145;
                field_2146 = arg0.field_2146;
                duration = arg0.duration;
            } else {
                throw new Error('352 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
