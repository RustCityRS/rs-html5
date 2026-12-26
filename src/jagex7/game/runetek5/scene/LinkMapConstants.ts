// 783 obf: bootstrap.bsu
export class LinkMapConstants {
    private constructor() {}

    // 783 obf: bootstrap.bsu._kme
    static readonly field_2253 = 1;

    // 783 obf: bootstrap.bsu._kmg
    static readonly field_2254 = 2;

    // 783 obf: bootstrap.bsu._kmh
    static readonly field_2255 = 2;

    // 783 obf: bootstrap.bsu._kmj
    static readonly field_2256 = 4;

    // 783 obf: bootstrap.bsu._kml
    static readonly field_2257 = 8;

    // 783 obf: bootstrap.bsu._kmm
    static method_1943(arg0: unknown, arg1: unknown, arg2: unknown) {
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
