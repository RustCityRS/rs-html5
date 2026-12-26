// 822 obf: bootstrap.bi
export class LinkMapConstants {
    private constructor() {}

    // 822 obf: bootstrap.bi._kue
    static readonly field_1575 = 1;

    // 822 obf: bootstrap.bi._kug
    static readonly field_1576 = 2;

    // 822 obf: bootstrap.bi._kuh
    static readonly field_1577 = 2;

    // 822 obf: bootstrap.bi._kui
    static readonly field_1578 = 4;

    // 822 obf: bootstrap.bi._kuk
    static readonly field_1579 = 8;

    // 822 obf: bootstrap.bi._kum
    static method_1600(arg0: unknown, arg1: unknown, arg2: unknown) {
        if (arg1 === undefined) {
            return false;
        }
        if ((arg1 as number) >= (arg2 as number) && (arg0 as number) > (arg2 as number)) {
            return true;
        } else {
            return false;
        }
    }
}
