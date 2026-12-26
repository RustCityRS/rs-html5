// 854 obf: g.fht._cfc
const ZONES_PER_SQUARE = 8;

// 854 obf: g.fht._cfe
const TILES_PER_ZONE = 8;

// 854 obf: g.fht._cfg
const FINE_PER_TILE = 512;

// 854 obf: g.fht._cfi
const TILE_BITS_SCALE = 2;

// 854 obf: g.fht._cfl
const field_9062 = 200;

// 854 obf: g.fht._cfn
const field_9063 = 200;

// 854 obf: g.fht._cfp
const field_9064 = field_9062 * ZONES_PER_SQUARE;

// 854 obf: g.fht._cfq
const field_9065 = field_9063 * ZONES_PER_SQUARE;

// 854 obf: g.fht._cfu
const field_9066 = field_9064 * TILES_PER_ZONE;

// 854 obf: g.fht._cfw
const field_9067 = field_9065 * TILES_PER_ZONE;

// 854 obf: g.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 854 obf: g.fht.a
// 854 obf: g.fht
export const MapConstants: {
    // 854 obf: g._nq
    LEVELS: number;
    // 854 obf: g._cfc
    ZONES_PER_SQUARE: number;
    // 854 obf: g._cfe
    TILES_PER_ZONE: number;
    // 854 obf: g._cfg
    FINE_PER_TILE: number;
    // 854 obf: g._cfi
    TILE_BITS_SCALE: number;
    // 854 obf: g._cfj
    TILE_BITS: number;
    // 854 obf: g._cfl
    field_9062: number;
    // 854 obf: g._cfn
    field_9063: number;
    // 854 obf: g._cfp
    field_9064: number;
    // 854 obf: g._cfq
    field_9065: number;
    // 854 obf: g._cfu
    field_9066: number;
    // 854 obf: g._cfw
    field_9067: number;
    // 854 obf: g._cfy
    field_9068: number;
    // 854 obf: g._cga
    field_9069: number;
    // 854 obf: g._cgc
    TILES_PER_SQUARE: number;
    // 854 obf: g._cge
    FINE_PER_SQUARE: number;
    // 854 obf: g._cgf
    FINE_PER_ZONE: number;
    // 854 obf: g._cgh
    FINE_TILE_MASK: number;
    // 854 obf: g._cgi
    FINE_HALF_TILE: number;
} = {
    // 854 obf: g.fht._nq
    LEVELS: 4,
    // 854 obf: g.fht._cfc
    ZONES_PER_SQUARE,
    // 854 obf: g.fht._cfe
    TILES_PER_ZONE,
    // 854 obf: g.fht._cfg
    FINE_PER_TILE,
    // 854 obf: g.fht._cfi
    TILE_BITS_SCALE,
    // 854 obf: g.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 854 obf: g.fht._cfl
    field_9062,
    // 854 obf: g.fht._cfn
    field_9063,
    // 854 obf: g.fht._cfp
    field_9064,
    // 854 obf: g.fht._cfq
    field_9065,
    // 854 obf: g.fht._cfu
    field_9066,
    // 854 obf: g.fht._cfw
    field_9067,
    // 854 obf: g.fht._cfy
    field_9068: field_9066 * FINE_PER_TILE,
    // 854 obf: g.fht._cga
    field_9069: field_9067 * FINE_PER_TILE,
    // 854 obf: g.fht._cgc
    TILES_PER_SQUARE,
    // 854 obf: g.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 854 obf: g.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 854 obf: g.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 854 obf: g.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
