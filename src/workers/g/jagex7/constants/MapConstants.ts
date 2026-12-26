// 780 obf: g.fht._cfc
const ZONES_PER_SQUARE = 8;

// 780 obf: g.fht._cfe
const TILES_PER_ZONE = 8;

// 780 obf: g.fht._cfg
const FINE_PER_TILE = 512;

// 780 obf: g.fht._cfi
const TILE_BITS_SCALE = 2;

// 780 obf: g.fht._cfl
const field_8715 = 200;

// 780 obf: g.fht._cfn
const field_8716 = 200;

// 780 obf: g.fht._cfp
const field_8717 = field_8715 * ZONES_PER_SQUARE;

// 780 obf: g.fht._cfq
const field_8718 = field_8716 * ZONES_PER_SQUARE;

// 780 obf: g.fht._cfu
const field_8719 = field_8717 * TILES_PER_ZONE;

// 780 obf: g.fht._cfw
const field_8720 = field_8718 * TILES_PER_ZONE;

// 780 obf: g.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 780 obf: g.fht.a
// 780 obf: g.fht
export const MapConstants: {
    // 780 obf: g._nq
    LEVELS: number;
    // 780 obf: g._cfc
    ZONES_PER_SQUARE: number;
    // 780 obf: g._cfe
    TILES_PER_ZONE: number;
    // 780 obf: g._cfg
    FINE_PER_TILE: number;
    // 780 obf: g._cfi
    TILE_BITS_SCALE: number;
    // 780 obf: g._cfj
    TILE_BITS: number;
    // 780 obf: g._cfl
    field_8715: number;
    // 780 obf: g._cfn
    field_8716: number;
    // 780 obf: g._cfp
    field_8717: number;
    // 780 obf: g._cfq
    field_8718: number;
    // 780 obf: g._cfu
    field_8719: number;
    // 780 obf: g._cfw
    field_8720: number;
    // 780 obf: g._cfy
    field_8721: number;
    // 780 obf: g._cga
    field_8722: number;
    // 780 obf: g._cgc
    TILES_PER_SQUARE: number;
    // 780 obf: g._cge
    FINE_PER_SQUARE: number;
    // 780 obf: g._cgf
    FINE_PER_ZONE: number;
    // 780 obf: g._cgh
    FINE_TILE_MASK: number;
    // 780 obf: g._cgi
    FINE_HALF_TILE: number;
} = {
    // 780 obf: g.fht._nq
    LEVELS: 4,
    // 780 obf: g.fht._cfc
    ZONES_PER_SQUARE,
    // 780 obf: g.fht._cfe
    TILES_PER_ZONE,
    // 780 obf: g.fht._cfg
    FINE_PER_TILE,
    // 780 obf: g.fht._cfi
    TILE_BITS_SCALE,
    // 780 obf: g.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 780 obf: g.fht._cfl
    field_8715,
    // 780 obf: g.fht._cfn
    field_8716,
    // 780 obf: g.fht._cfp
    field_8717,
    // 780 obf: g.fht._cfq
    field_8718,
    // 780 obf: g.fht._cfu
    field_8719,
    // 780 obf: g.fht._cfw
    field_8720,
    // 780 obf: g.fht._cfy
    field_8721: field_8719 * FINE_PER_TILE,
    // 780 obf: g.fht._cga
    field_8722: field_8720 * FINE_PER_TILE,
    // 780 obf: g.fht._cgc
    TILES_PER_SQUARE,
    // 780 obf: g.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 780 obf: g.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 780 obf: g.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 780 obf: g.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
