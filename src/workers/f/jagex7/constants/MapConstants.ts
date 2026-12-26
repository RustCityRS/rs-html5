// 789 obf: f.fht._cfc
const ZONES_PER_SQUARE = 8;

// 789 obf: f.fht._cfe
const TILES_PER_ZONE = 8;

// 789 obf: f.fht._cfg
const FINE_PER_TILE = 512;

// 789 obf: f.fht._cfi
const TILE_BITS_SCALE = 2;

// 789 obf: f.fht._cfl
const field_8854 = 200;

// 789 obf: f.fht._cfn
const field_8855 = 200;

// 789 obf: f.fht._cfp
const field_8856 = field_8854 * ZONES_PER_SQUARE;

// 789 obf: f.fht._cfq
const field_8857 = field_8855 * ZONES_PER_SQUARE;

// 789 obf: f.fht._cfu
const field_8858 = field_8856 * TILES_PER_ZONE;

// 789 obf: f.fht._cfw
const field_8859 = field_8857 * TILES_PER_ZONE;

// 789 obf: f.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 789 obf: f.fht.a
// 789 obf: f.fht
export const MapConstants: {
    // 789 obf: f._nq
    LEVELS: number;
    // 789 obf: f._cfc
    ZONES_PER_SQUARE: number;
    // 789 obf: f._cfe
    TILES_PER_ZONE: number;
    // 789 obf: f._cfg
    FINE_PER_TILE: number;
    // 789 obf: f._cfi
    TILE_BITS_SCALE: number;
    // 789 obf: f._cfj
    TILE_BITS: number;
    // 789 obf: f._cfl
    field_8854: number;
    // 789 obf: f._cfn
    field_8855: number;
    // 789 obf: f._cfp
    field_8856: number;
    // 789 obf: f._cfq
    field_8857: number;
    // 789 obf: f._cfu
    field_8858: number;
    // 789 obf: f._cfw
    field_8859: number;
    // 789 obf: f._cfy
    field_8860: number;
    // 789 obf: f._cga
    field_8861: number;
    // 789 obf: f._cgc
    TILES_PER_SQUARE: number;
    // 789 obf: f._cge
    FINE_PER_SQUARE: number;
    // 789 obf: f._cgf
    FINE_PER_ZONE: number;
    // 789 obf: f._cgh
    FINE_TILE_MASK: number;
    // 789 obf: f._cgi
    FINE_HALF_TILE: number;
} = {
    // 789 obf: f.fht._nq
    LEVELS: 4,
    // 789 obf: f.fht._cfc
    ZONES_PER_SQUARE,
    // 789 obf: f.fht._cfe
    TILES_PER_ZONE,
    // 789 obf: f.fht._cfg
    FINE_PER_TILE,
    // 789 obf: f.fht._cfi
    TILE_BITS_SCALE,
    // 789 obf: f.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 789 obf: f.fht._cfl
    field_8854,
    // 789 obf: f.fht._cfn
    field_8855,
    // 789 obf: f.fht._cfp
    field_8856,
    // 789 obf: f.fht._cfq
    field_8857,
    // 789 obf: f.fht._cfu
    field_8858,
    // 789 obf: f.fht._cfw
    field_8859,
    // 789 obf: f.fht._cfy
    field_8860: field_8858 * FINE_PER_TILE,
    // 789 obf: f.fht._cga
    field_8861: field_8859 * FINE_PER_TILE,
    // 789 obf: f.fht._cgc
    TILES_PER_SQUARE,
    // 789 obf: f.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 789 obf: f.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 789 obf: f.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 789 obf: f.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
