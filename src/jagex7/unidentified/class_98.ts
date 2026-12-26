// 789 obf: bootstrap.but
export class class_98<THeadbarType> {
    // 789 obf: bootstrap.but._bfh
    method_1072: () => THeadbarType;

    // 789 obf: bootstrap.but._kda
    readonly method_1486: () => number;

    // 789 obf: bootstrap.but._kdb
    readonly method_1487: () => number;

    // 789 obf: bootstrap.but._kdd
    readonly method_1488: () => number;

    // 789 obf: bootstrap.but._ets
    readonly method_1489: () => number;

    // 789 obf: bootstrap.but.replace
    readonly replace: (options: {
        // 789 obf: bootstrap.type
        type?: THeadbarType;
        // 789 obf: bootstrap._jrc
        field_1318: number;
        // 789 obf: bootstrap._kde
        field_1521: number;
        // 789 obf: bootstrap._kdg
        field_1522: number;
        // 789 obf: bootstrap.duration
        duration: number;
    }) => void;

    // 789 obf: bootstrap.but.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.type
        type?: THeadbarType;
        // 789 obf: bootstrap._jrc
        field_1318: number;
        // 789 obf: bootstrap._kde
        field_1521: number;
        // 789 obf: bootstrap._kdg
        field_1522: number;
        // 789 obf: bootstrap.duration
        duration: number;
    }) {
        // 789 obf: bootstrap.type
        let type: THeadbarType;
        // 789 obf: bootstrap._jrc
        let field_1318: number;
        // 789 obf: bootstrap._kde
        let field_1521: number;
        // 789 obf: bootstrap._kdg
        let field_1522: number;
        // 789 obf: bootstrap.duration
        let duration: number;
        const var1: class_98<THeadbarType> = this;
        this.method_1072 = () => {
            return type;
        };
        this.method_1486 = () => {
            return field_1318;
        };
        this.method_1487 = () => {
            return field_1521;
        };
        this.method_1488 = () => {
            return field_1522;
        };
        this.method_1489 = () => {
            return duration;
        };
        this.replace = (arg0) => {
            if (arg0.type !== undefined && arg0.field_1318 !== undefined && arg0.field_1521 !== undefined && arg0.field_1522 !== undefined && arg0.duration !== undefined) {
                type = arg0.type;
                field_1318 = arg0.field_1318;
                field_1521 = arg0.field_1521;
                field_1522 = arg0.field_1522;
                duration = arg0.duration;
            } else {
                throw new Error('781 ');
            }
        };
        const var2 = var1.replace;
        var2(arg0);
    }
}
