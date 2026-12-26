// 822 obf: bootstrap.btk
export class class_62<THeadbarType> {
    // 822 obf: bootstrap.btk._xr
    method_24: () => THeadbarType;

    // 822 obf: bootstrap.btk._khd
    readonly method_1618: () => number;

    // 822 obf: bootstrap.btk._khe
    readonly method_1619: () => number;

    // 822 obf: bootstrap.btk._khf
    readonly method_1620: () => number;

    // 822 obf: bootstrap.btk._ewl
    readonly method_1621: () => number;

    // 822 obf: bootstrap.btk.replace
    readonly replace: (options: {
        // 822 obf: bootstrap.type
        type?: THeadbarType;
        // 822 obf: bootstrap._jvq
        field_1345: number;
        // 822 obf: bootstrap._khg
        field_1593: number;
        // 822 obf: bootstrap._khh
        field_1594: number;
        // 822 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 822 obf: bootstrap.btk.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.type
        type?: THeadbarType;
        // 822 obf: bootstrap._jvq
        field_1345: number;
        // 822 obf: bootstrap._khg
        field_1593: number;
        // 822 obf: bootstrap._khh
        field_1594: number;
        // 822 obf: bootstrap.duration
        duration: number;
    }) {
        // 822 obf: bootstrap.type
        let type: THeadbarType;
        // 822 obf: bootstrap._jvq
        let field_1345: number;
        // 822 obf: bootstrap._khg
        let field_1593: number;
        // 822 obf: bootstrap._khh
        let field_1594: number;
        // 822 obf: bootstrap.duration
        let duration: number;
        const var1: class_62<THeadbarType> = this;
        this.method_24 = () => {
            return type;
        };
        this.method_1618 = () => {
            return field_1345;
        };
        this.method_1619 = () => {
            return field_1593;
        };
        this.method_1620 = () => {
            return field_1594;
        };
        this.method_1621 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1345 !== undefined && arg0.field_1593 !== undefined && arg0.field_1594 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1345 = arg0.field_1345;
                field_1593 = arg0.field_1593;
                field_1594 = arg0.field_1594;
                duration = arg0.duration;
            } else {
                throw new Error('1089 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
