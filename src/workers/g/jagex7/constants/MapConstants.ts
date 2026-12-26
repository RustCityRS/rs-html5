// 858 obf: g.fht._cfc
const ZONES_PER_SQUARE = 8;

// 858 obf: g.fht._cfe
const TILES_PER_ZONE = 8;

// 858 obf: g.fht._cfg
const FINE_PER_TILE = 512;

// 858 obf: g.fht._cfi
const TILE_BITS_SCALE = 2;

// 858 obf: g.fht._cfl
const field_7340 = 200;

// 858 obf: g.fht._cfn
const field_7341 = 200;

// 858 obf: g.fht._cfp
const field_7342 = field_7340 * ZONES_PER_SQUARE;

// 858 obf: g.fht._cfq
const field_7343 = field_7341 * ZONES_PER_SQUARE;

// 858 obf: g.fht._cfu
const field_7344 = field_7342 * TILES_PER_ZONE;

// 858 obf: g.fht._cfw
const field_7345 = field_7343 * TILES_PER_ZONE;

// 858 obf: g.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 858 obf: g.fht.a
// 858 obf: g.fht
export const MapConstants: {
    // 858 obf: g._nq
    LEVELS: number;
    // 858 obf: g._cfc
    ZONES_PER_SQUARE: number;
    // 858 obf: g._cfe
    TILES_PER_ZONE: number;
    // 858 obf: g._cfg
    FINE_PER_TILE: number;
    // 858 obf: g._cfi
    TILE_BITS_SCALE: number;
    // 858 obf: g._cfj
    TILE_BITS: number;
    // 858 obf: g._cfl
    field_7340: number;
    // 858 obf: g._cfn
    field_7341: number;
    // 858 obf: g._cfp
    field_7342: number;
    // 858 obf: g._cfq
    field_7343: number;
    // 858 obf: g._cfu
    field_7344: number;
    // 858 obf: g._cfw
    field_7345: number;
    // 858 obf: g._cfy
    field_7346: number;
    // 858 obf: g._cga
    field_7347: number;
    // 858 obf: g._cgc
    TILES_PER_SQUARE: number;
    // 858 obf: g._cge
    FINE_PER_SQUARE: number;
    // 858 obf: g._cgf
    FINE_PER_ZONE: number;
    // 858 obf: g._cgh
    FINE_TILE_MASK: number;
    // 858 obf: g._cgi
    FINE_HALF_TILE: number;
} = {
    // 858 obf: g.fht._nq
    LEVELS: 4,
    // 858 obf: g.fht._cfc
    ZONES_PER_SQUARE,
    // 858 obf: g.fht._cfe
    TILES_PER_ZONE,
    // 858 obf: g.fht._cfg
    FINE_PER_TILE,
    // 858 obf: g.fht._cfi
    TILE_BITS_SCALE,
    // 858 obf: g.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 858 obf: g.fht._cfl
    field_7340,
    // 858 obf: g.fht._cfn
    field_7341,
    // 858 obf: g.fht._cfp
    field_7342,
    // 858 obf: g.fht._cfq
    field_7343,
    // 858 obf: g.fht._cfu
    field_7344,
    // 858 obf: g.fht._cfw
    field_7345,
    // 858 obf: g.fht._cfy
    field_7346: field_7344 * FINE_PER_TILE,
    // 858 obf: g.fht._cga
    field_7347: field_7345 * FINE_PER_TILE,
    // 858 obf: g.fht._cgc
    TILES_PER_SQUARE,
    // 858 obf: g.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 858 obf: g.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 858 obf: g.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 858 obf: g.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
