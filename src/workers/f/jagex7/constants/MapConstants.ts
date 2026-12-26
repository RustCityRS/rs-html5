// 831 obf: f.fht._cfc
const ZONES_PER_SQUARE = 8;

// 831 obf: f.fht._cfe
const TILES_PER_ZONE = 8;

// 831 obf: f.fht._cfg
const FINE_PER_TILE = 512;

// 831 obf: f.fht._cfi
const TILE_BITS_SCALE = 2;

// 831 obf: f.fht._cfl
const field_9126 = 200;

// 831 obf: f.fht._cfn
const field_9127 = 200;

// 831 obf: f.fht._cfp
const field_9128 = field_9126 * ZONES_PER_SQUARE;

// 831 obf: f.fht._cfq
const field_9129 = field_9127 * ZONES_PER_SQUARE;

// 831 obf: f.fht._cfu
const field_9130 = field_9128 * TILES_PER_ZONE;

// 831 obf: f.fht._cfw
const field_9131 = field_9129 * TILES_PER_ZONE;

// 831 obf: f.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 831 obf: f.fht.a
// 831 obf: f.fht
export const MapConstants: {
    // 831 obf: f._nq
    LEVELS: number;
    // 831 obf: f._cfc
    ZONES_PER_SQUARE: number;
    // 831 obf: f._cfe
    TILES_PER_ZONE: number;
    // 831 obf: f._cfg
    FINE_PER_TILE: number;
    // 831 obf: f._cfi
    TILE_BITS_SCALE: number;
    // 831 obf: f._cfj
    TILE_BITS: number;
    // 831 obf: f._cfl
    field_9126: number;
    // 831 obf: f._cfn
    field_9127: number;
    // 831 obf: f._cfp
    field_9128: number;
    // 831 obf: f._cfq
    field_9129: number;
    // 831 obf: f._cfu
    field_9130: number;
    // 831 obf: f._cfw
    field_9131: number;
    // 831 obf: f._cfy
    field_9132: number;
    // 831 obf: f._cga
    field_9133: number;
    // 831 obf: f._cgc
    TILES_PER_SQUARE: number;
    // 831 obf: f._cge
    FINE_PER_SQUARE: number;
    // 831 obf: f._cgf
    FINE_PER_ZONE: number;
    // 831 obf: f._cgh
    FINE_TILE_MASK: number;
    // 831 obf: f._cgi
    FINE_HALF_TILE: number;
} = {
    // 831 obf: f.fht._nq
    LEVELS: 4,
    // 831 obf: f.fht._cfc
    ZONES_PER_SQUARE,
    // 831 obf: f.fht._cfe
    TILES_PER_ZONE,
    // 831 obf: f.fht._cfg
    FINE_PER_TILE,
    // 831 obf: f.fht._cfi
    TILE_BITS_SCALE,
    // 831 obf: f.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 831 obf: f.fht._cfl
    field_9126,
    // 831 obf: f.fht._cfn
    field_9127,
    // 831 obf: f.fht._cfp
    field_9128,
    // 831 obf: f.fht._cfq
    field_9129,
    // 831 obf: f.fht._cfu
    field_9130,
    // 831 obf: f.fht._cfw
    field_9131,
    // 831 obf: f.fht._cfy
    field_9132: field_9130 * FINE_PER_TILE,
    // 831 obf: f.fht._cga
    field_9133: field_9131 * FINE_PER_TILE,
    // 831 obf: f.fht._cgc
    TILES_PER_SQUARE,
    // 831 obf: f.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 831 obf: f.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 831 obf: f.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 831 obf: f.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
