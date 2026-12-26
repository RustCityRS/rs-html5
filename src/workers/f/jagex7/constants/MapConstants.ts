// 855 obf: f.eea._cfc
const ZONES_PER_SQUARE = 8;

// 855 obf: f.eea._cfe
const TILES_PER_ZONE = 8;

// 855 obf: f.eea._cfg
const FINE_PER_TILE = 512;

// 855 obf: f.eea._cfi
const TILE_BITS_SCALE = 2;

// 855 obf: f.eea._cfl
const field_7473 = 200;

// 855 obf: f.eea._cfn
const field_7474 = 200;

// 855 obf: f.eea._cfp
const field_7475 = field_7473 * ZONES_PER_SQUARE;

// 855 obf: f.eea._cfq
const field_7476 = field_7474 * ZONES_PER_SQUARE;

// 855 obf: f.eea._cfu
const field_7477 = field_7475 * TILES_PER_ZONE;

// 855 obf: f.eea._cfw
const field_7478 = field_7476 * TILES_PER_ZONE;

// 855 obf: f.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 855 obf: f.eea.a
// 855 obf: f.eea
export const MapConstants: {
    // 855 obf: f._nq
    LEVELS: number;
    // 855 obf: f._cfc
    ZONES_PER_SQUARE: number;
    // 855 obf: f._cfe
    TILES_PER_ZONE: number;
    // 855 obf: f._cfg
    FINE_PER_TILE: number;
    // 855 obf: f._cfi
    TILE_BITS_SCALE: number;
    // 855 obf: f._cfj
    TILE_BITS: number;
    // 855 obf: f._cfl
    field_7473: number;
    // 855 obf: f._cfn
    field_7474: number;
    // 855 obf: f._cfp
    field_7475: number;
    // 855 obf: f._cfq
    field_7476: number;
    // 855 obf: f._cfu
    field_7477: number;
    // 855 obf: f._cfw
    field_7478: number;
    // 855 obf: f._cfy
    field_7479: number;
    // 855 obf: f._cga
    field_7480: number;
    // 855 obf: f._cgc
    TILES_PER_SQUARE: number;
    // 855 obf: f._cge
    FINE_PER_SQUARE: number;
    // 855 obf: f._cgf
    FINE_PER_ZONE: number;
    // 855 obf: f._cgh
    FINE_TILE_MASK: number;
    // 855 obf: f._cgi
    FINE_HALF_TILE: number;
} = {
    // 855 obf: f.eea._nq
    LEVELS: 4,
    // 855 obf: f.eea._cfc
    ZONES_PER_SQUARE,
    // 855 obf: f.eea._cfe
    TILES_PER_ZONE,
    // 855 obf: f.eea._cfg
    FINE_PER_TILE,
    // 855 obf: f.eea._cfi
    TILE_BITS_SCALE,
    // 855 obf: f.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 855 obf: f.eea._cfl
    field_7473,
    // 855 obf: f.eea._cfn
    field_7474,
    // 855 obf: f.eea._cfp
    field_7475,
    // 855 obf: f.eea._cfq
    field_7476,
    // 855 obf: f.eea._cfu
    field_7477,
    // 855 obf: f.eea._cfw
    field_7478,
    // 855 obf: f.eea._cfy
    field_7479: field_7477 * FINE_PER_TILE,
    // 855 obf: f.eea._cga
    field_7480: field_7478 * FINE_PER_TILE,
    // 855 obf: f.eea._cgc
    TILES_PER_SQUARE,
    // 855 obf: f.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 855 obf: f.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 855 obf: f.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 855 obf: f.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
