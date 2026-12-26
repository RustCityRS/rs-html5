// 822 obf: e.eik
export class LinkMapConstants {
    private constructor() {}

    // 822 obf: e.eik._rkw
    static readonly BLOCK_MAP_SQUARE = 1;

    // 822 obf: e.eik._rkx
    static readonly FORCE_HIGH_DETAIL = 2;

    // 822 obf: e.eik._rky
    static readonly LINK_BELOW = 2;

    // 822 obf: e.eik._rkz
    static readonly REMOVE_ROOFS = 4;

    // 822 obf: e.eik._rla
    static readonly VISIBLE_BELOW = 8;

    // 822 obf: e.eik._rlc
    static method_5710(arg0: number, arg1: unknown, arg2: number) {
        if (arg1 === undefined) {
            return false;
        }
        if ((arg1 as number) >= arg2 && arg0 > arg2) {
            return true;
        } else {
            return false;
        }
    }
}
