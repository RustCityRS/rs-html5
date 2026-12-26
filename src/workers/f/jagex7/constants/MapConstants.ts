// 854 obf: f.eea._cfc
const ZONES_PER_SQUARE = 8;

// 854 obf: f.eea._cfe
const TILES_PER_ZONE = 8;

// 854 obf: f.eea._cfg
const FINE_PER_TILE = 512;

// 854 obf: f.eea._cfi
const TILE_BITS_SCALE = 2;

// 854 obf: f.eea._cfl
const field_7482 = 200;

// 854 obf: f.eea._cfn
const field_7483 = 200;

// 854 obf: f.eea._cfp
const field_7484 = field_7482 * ZONES_PER_SQUARE;

// 854 obf: f.eea._cfq
const field_7485 = field_7483 * ZONES_PER_SQUARE;

// 854 obf: f.eea._cfu
const field_7486 = field_7484 * TILES_PER_ZONE;

// 854 obf: f.eea._cfw
const field_7487 = field_7485 * TILES_PER_ZONE;

// 854 obf: f.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 854 obf: f.eea.a
// 854 obf: f.eea
export const MapConstants: {
    // 854 obf: f._nq
    LEVELS: number;
    // 854 obf: f._cfc
    ZONES_PER_SQUARE: number;
    // 854 obf: f._cfe
    TILES_PER_ZONE: number;
    // 854 obf: f._cfg
    FINE_PER_TILE: number;
    // 854 obf: f._cfi
    TILE_BITS_SCALE: number;
    // 854 obf: f._cfj
    TILE_BITS: number;
    // 854 obf: f._cfl
    field_7482: number;
    // 854 obf: f._cfn
    field_7483: number;
    // 854 obf: f._cfp
    field_7484: number;
    // 854 obf: f._cfq
    field_7485: number;
    // 854 obf: f._cfu
    field_7486: number;
    // 854 obf: f._cfw
    field_7487: number;
    // 854 obf: f._cfy
    field_7488: number;
    // 854 obf: f._cga
    field_7489: number;
    // 854 obf: f._cgc
    TILES_PER_SQUARE: number;
    // 854 obf: f._cge
    FINE_PER_SQUARE: number;
    // 854 obf: f._cgf
    FINE_PER_ZONE: number;
    // 854 obf: f._cgh
    FINE_TILE_MASK: number;
    // 854 obf: f._cgi
    FINE_HALF_TILE: number;
} = {
    // 854 obf: f.eea._nq
    LEVELS: 4,
    // 854 obf: f.eea._cfc
    ZONES_PER_SQUARE,
    // 854 obf: f.eea._cfe
    TILES_PER_ZONE,
    // 854 obf: f.eea._cfg
    FINE_PER_TILE,
    // 854 obf: f.eea._cfi
    TILE_BITS_SCALE,
    // 854 obf: f.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 854 obf: f.eea._cfl
    field_7482,
    // 854 obf: f.eea._cfn
    field_7483,
    // 854 obf: f.eea._cfp
    field_7484,
    // 854 obf: f.eea._cfq
    field_7485,
    // 854 obf: f.eea._cfu
    field_7486,
    // 854 obf: f.eea._cfw
    field_7487,
    // 854 obf: f.eea._cfy
    field_7488: field_7486 * FINE_PER_TILE,
    // 854 obf: f.eea._cga
    field_7489: field_7487 * FINE_PER_TILE,
    // 854 obf: f.eea._cgc
    TILES_PER_SQUARE,
    // 854 obf: f.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 854 obf: f.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 854 obf: f.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 854 obf: f.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
