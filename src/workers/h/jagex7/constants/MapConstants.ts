// 855 obf: h.fht._cfc
const ZONES_PER_SQUARE = 8;

// 855 obf: h.fht._cfe
const TILES_PER_ZONE = 8;

// 855 obf: h.fht._cfg
const FINE_PER_TILE = 512;

// 855 obf: h.fht._cfi
const TILE_BITS_SCALE = 2;

// 855 obf: h.fht._cfl
const field_9056 = 200;

// 855 obf: h.fht._cfn
const field_9057 = 200;

// 855 obf: h.fht._cfp
const field_9058 = field_9056 * ZONES_PER_SQUARE;

// 855 obf: h.fht._cfq
const field_9059 = field_9057 * ZONES_PER_SQUARE;

// 855 obf: h.fht._cfu
const field_9060 = field_9058 * TILES_PER_ZONE;

// 855 obf: h.fht._cfw
const field_9061 = field_9059 * TILES_PER_ZONE;

// 855 obf: h.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 855 obf: h.fht.a
// 855 obf: h.fht
export const MapConstants: {
    // 855 obf: h._nq
    LEVELS: number;
    // 855 obf: h._cfc
    ZONES_PER_SQUARE: number;
    // 855 obf: h._cfe
    TILES_PER_ZONE: number;
    // 855 obf: h._cfg
    FINE_PER_TILE: number;
    // 855 obf: h._cfi
    TILE_BITS_SCALE: number;
    // 855 obf: h._cfj
    TILE_BITS: number;
    // 855 obf: h._cfl
    field_9056: number;
    // 855 obf: h._cfn
    field_9057: number;
    // 855 obf: h._cfp
    field_9058: number;
    // 855 obf: h._cfq
    field_9059: number;
    // 855 obf: h._cfu
    field_9060: number;
    // 855 obf: h._cfw
    field_9061: number;
    // 855 obf: h._cfy
    field_9062: number;
    // 855 obf: h._cga
    field_9063: number;
    // 855 obf: h._cgc
    TILES_PER_SQUARE: number;
    // 855 obf: h._cge
    FINE_PER_SQUARE: number;
    // 855 obf: h._cgf
    FINE_PER_ZONE: number;
    // 855 obf: h._cgh
    FINE_TILE_MASK: number;
    // 855 obf: h._cgi
    FINE_HALF_TILE: number;
} = {
    // 855 obf: h.fht._nq
    LEVELS: 4,
    // 855 obf: h.fht._cfc
    ZONES_PER_SQUARE,
    // 855 obf: h.fht._cfe
    TILES_PER_ZONE,
    // 855 obf: h.fht._cfg
    FINE_PER_TILE,
    // 855 obf: h.fht._cfi
    TILE_BITS_SCALE,
    // 855 obf: h.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 855 obf: h.fht._cfl
    field_9056,
    // 855 obf: h.fht._cfn
    field_9057,
    // 855 obf: h.fht._cfp
    field_9058,
    // 855 obf: h.fht._cfq
    field_9059,
    // 855 obf: h.fht._cfu
    field_9060,
    // 855 obf: h.fht._cfw
    field_9061,
    // 855 obf: h.fht._cfy
    field_9062: field_9060 * FINE_PER_TILE,
    // 855 obf: h.fht._cga
    field_9063: field_9061 * FINE_PER_TILE,
    // 855 obf: h.fht._cgc
    TILES_PER_SQUARE,
    // 855 obf: h.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 855 obf: h.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 855 obf: h.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 855 obf: h.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
