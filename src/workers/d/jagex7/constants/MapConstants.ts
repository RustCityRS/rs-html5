// 831 obf: d.eea._cfc
const ZONES_PER_SQUARE = 8;

// 831 obf: d.eea._cfe
const TILES_PER_ZONE = 8;

// 831 obf: d.eea._cfg
const FINE_PER_TILE = 512;

// 831 obf: d.eea._cfi
const TILE_BITS_SCALE = 2;

// 831 obf: d.eea._cfl
const field_7548 = 200;

// 831 obf: d.eea._cfn
const field_7549 = 200;

// 831 obf: d.eea._cfp
const field_7550 = field_7548 * ZONES_PER_SQUARE;

// 831 obf: d.eea._cfq
const field_7551 = field_7549 * ZONES_PER_SQUARE;

// 831 obf: d.eea._cfu
const field_7552 = field_7550 * TILES_PER_ZONE;

// 831 obf: d.eea._cfw
const field_7553 = field_7551 * TILES_PER_ZONE;

// 831 obf: d.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 831 obf: d.eea.a
// 831 obf: d.eea
export const MapConstants: {
    // 831 obf: d._nq
    LEVELS: number;
    // 831 obf: d._cfc
    ZONES_PER_SQUARE: number;
    // 831 obf: d._cfe
    TILES_PER_ZONE: number;
    // 831 obf: d._cfg
    FINE_PER_TILE: number;
    // 831 obf: d._cfi
    TILE_BITS_SCALE: number;
    // 831 obf: d._cfj
    TILE_BITS: number;
    // 831 obf: d._cfl
    field_7548: number;
    // 831 obf: d._cfn
    field_7549: number;
    // 831 obf: d._cfp
    field_7550: number;
    // 831 obf: d._cfq
    field_7551: number;
    // 831 obf: d._cfu
    field_7552: number;
    // 831 obf: d._cfw
    field_7553: number;
    // 831 obf: d._cfy
    field_7554: number;
    // 831 obf: d._cga
    field_7555: number;
    // 831 obf: d._cgc
    TILES_PER_SQUARE: number;
    // 831 obf: d._cge
    FINE_PER_SQUARE: number;
    // 831 obf: d._cgf
    FINE_PER_ZONE: number;
    // 831 obf: d._cgh
    FINE_TILE_MASK: number;
    // 831 obf: d._cgi
    FINE_HALF_TILE: number;
} = {
    // 831 obf: d.eea._nq
    LEVELS: 4,
    // 831 obf: d.eea._cfc
    ZONES_PER_SQUARE,
    // 831 obf: d.eea._cfe
    TILES_PER_ZONE,
    // 831 obf: d.eea._cfg
    FINE_PER_TILE,
    // 831 obf: d.eea._cfi
    TILE_BITS_SCALE,
    // 831 obf: d.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 831 obf: d.eea._cfl
    field_7548,
    // 831 obf: d.eea._cfn
    field_7549,
    // 831 obf: d.eea._cfp
    field_7550,
    // 831 obf: d.eea._cfq
    field_7551,
    // 831 obf: d.eea._cfu
    field_7552,
    // 831 obf: d.eea._cfw
    field_7553,
    // 831 obf: d.eea._cfy
    field_7554: field_7552 * FINE_PER_TILE,
    // 831 obf: d.eea._cga
    field_7555: field_7553 * FINE_PER_TILE,
    // 831 obf: d.eea._cgc
    TILES_PER_SQUARE,
    // 831 obf: d.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 831 obf: d.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 831 obf: d.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 831 obf: d.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
