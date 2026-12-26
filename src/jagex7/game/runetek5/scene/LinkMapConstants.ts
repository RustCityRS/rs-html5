// 858 obf: bootstrap.mc
export class LinkMapConstants {
    private constructor() {}

    // 858 obf: bootstrap.mc._kyr
    static readonly BLOCK_MAP_SQUARE = 1;

    // 858 obf: bootstrap.mc._kys
    static readonly FORCE_HIGH_DETAIL = 2;

    // 858 obf: bootstrap.mc._kyt
    static readonly LINK_BELOW = 2;

    // 858 obf: bootstrap.mc._kyu
    static readonly REMOVE_ROOFS = 4;

    // 858 obf: bootstrap.mc._kyw
    static readonly VISIBLE_BELOW = 8;

    // 858 obf: bootstrap.mc._kyy
    static method_1140(arg0: unknown, arg1: unknown, arg2: unknown) {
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
