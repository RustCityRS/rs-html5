// 789 obf: e.eea._cfc
const ZONES_PER_SQUARE = 8;

// 789 obf: e.eea._cfe
const TILES_PER_ZONE = 8;

// 789 obf: e.eea._cfg
const FINE_PER_TILE = 512;

// 789 obf: e.eea._cfi
const TILE_BITS_SCALE = 2;

// 789 obf: e.eea._cfl
const field_7283 = 200;

// 789 obf: e.eea._cfn
const field_7284 = 200;

// 789 obf: e.eea._cfp
const field_7285 = field_7283 * ZONES_PER_SQUARE;

// 789 obf: e.eea._cfq
const field_7286 = field_7284 * ZONES_PER_SQUARE;

// 789 obf: e.eea._cfu
const field_7287 = field_7285 * TILES_PER_ZONE;

// 789 obf: e.eea._cfw
const field_7288 = field_7286 * TILES_PER_ZONE;

// 789 obf: e.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 789 obf: e.eea.a
// 789 obf: e.eea
export const MapConstants: {
    // 789 obf: e._nq
    LEVELS: number;
    // 789 obf: e._cfc
    ZONES_PER_SQUARE: number;
    // 789 obf: e._cfe
    TILES_PER_ZONE: number;
    // 789 obf: e._cfg
    FINE_PER_TILE: number;
    // 789 obf: e._cfi
    TILE_BITS_SCALE: number;
    // 789 obf: e._cfj
    TILE_BITS: number;
    // 789 obf: e._cfl
    field_7283: number;
    // 789 obf: e._cfn
    field_7284: number;
    // 789 obf: e._cfp
    field_7285: number;
    // 789 obf: e._cfq
    field_7286: number;
    // 789 obf: e._cfu
    field_7287: number;
    // 789 obf: e._cfw
    field_7288: number;
    // 789 obf: e._cfy
    field_7289: number;
    // 789 obf: e._cga
    field_7290: number;
    // 789 obf: e._cgc
    TILES_PER_SQUARE: number;
    // 789 obf: e._cge
    FINE_PER_SQUARE: number;
    // 789 obf: e._cgf
    FINE_PER_ZONE: number;
    // 789 obf: e._cgh
    FINE_TILE_MASK: number;
    // 789 obf: e._cgi
    FINE_HALF_TILE: number;
} = {
    // 789 obf: e.eea._nq
    LEVELS: 4,
    // 789 obf: e.eea._cfc
    ZONES_PER_SQUARE,
    // 789 obf: e.eea._cfe
    TILES_PER_ZONE,
    // 789 obf: e.eea._cfg
    FINE_PER_TILE,
    // 789 obf: e.eea._cfi
    TILE_BITS_SCALE,
    // 789 obf: e.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 789 obf: e.eea._cfl
    field_7283,
    // 789 obf: e.eea._cfn
    field_7284,
    // 789 obf: e.eea._cfp
    field_7285,
    // 789 obf: e.eea._cfq
    field_7286,
    // 789 obf: e.eea._cfu
    field_7287,
    // 789 obf: e.eea._cfw
    field_7288,
    // 789 obf: e.eea._cfy
    field_7289: field_7287 * FINE_PER_TILE,
    // 789 obf: e.eea._cga
    field_7290: field_7288 * FINE_PER_TILE,
    // 789 obf: e.eea._cgc
    TILES_PER_SQUARE,
    // 789 obf: e.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 789 obf: e.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 789 obf: e.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 789 obf: e.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
