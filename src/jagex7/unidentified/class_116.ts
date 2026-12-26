// 855 obf: bootstrap.un
export class class_116<THeadbarType> {
    // 855 obf: bootstrap.un._xs
    method_1145: () => THeadbarType;

    // 855 obf: bootstrap.un._klq
    readonly method_2924: () => number;

    // 855 obf: bootstrap.un._klr
    readonly method_2925: () => number;

    // 855 obf: bootstrap.un._kls
    readonly method_2926: () => number;

    // 855 obf: bootstrap.un._esw
    readonly method_2927: () => number;

    // 855 obf: bootstrap.un.replace
    readonly replace: (options: {
        // 855 obf: bootstrap.type
        type?: THeadbarType;
        // 855 obf: bootstrap._jzh
        field_1663: number;
        // 855 obf: bootstrap._klu
        field_3167: number;
        // 855 obf: bootstrap._klw
        field_3168: number;
        // 855 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 855 obf: bootstrap.un.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.type
        type?: THeadbarType;
        // 855 obf: bootstrap._jzh
        field_1663: number;
        // 855 obf: bootstrap._klu
        field_3167: number;
        // 855 obf: bootstrap._klw
        field_3168: number;
        // 855 obf: bootstrap.duration
        duration: number;
    }) {
        // 855 obf: bootstrap.type
        let type: THeadbarType;
        // 855 obf: bootstrap._jzh
        let field_1663: number;
        // 855 obf: bootstrap._klu
        let field_3167: number;
        // 855 obf: bootstrap._klw
        let field_3168: number;
        // 855 obf: bootstrap.duration
        let duration: number;
        const var1: class_116<THeadbarType> = this;
        this.method_1145 = () => {
            return type;
        };
        this.method_2924 = () => {
            return field_1663;
        };
        this.method_2925 = () => {
            return field_3167;
        };
        this.method_2926 = () => {
            return field_3168;
        };
        this.method_2927 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1663 !== undefined && arg0.field_3167 !== undefined && arg0.field_3168 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1663 = arg0.field_1663;
                field_3167 = arg0.field_3167;
                field_3168 = arg0.field_3168;
                duration = arg0.duration;
            } else {
                throw new Error('1144 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
