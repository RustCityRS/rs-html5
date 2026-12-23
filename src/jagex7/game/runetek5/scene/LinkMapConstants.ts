// 858 f.eik, bootstrap.mc (module 129)
export const LinkMapConstants = {
    BLOCK_MAP_SQUARE: 1,
    FORCE_HIGH_DETAIL: 2,
    LINK_BELOW: 2,
    REMOVE_ROOFS: 4,
    VISIBLE_BELOW: 8,
    member1178(level: number, b: number, c: number) {
        if (b === undefined) {
            return false;
        }
        if (b >= c && level > c) {
            return true;
        } else {
            return false;
        }
    }
};
