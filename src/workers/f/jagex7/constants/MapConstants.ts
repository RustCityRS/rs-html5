// 858 obf: f.eea._cfc
const ZONES_PER_SQUARE = 8;

// 858 obf: f.eea._cfe
const TILES_PER_ZONE = 8;

// 858 obf: f.eea._cfg
const FINE_PER_TILE = 512;

// 858 obf: f.eea._cfi
const TILE_BITS_SCALE = 2;

// 858 obf: f.eea._cfl
const field_5755 = 200;

// 858 obf: f.eea._cfn
const field_5756 = 200;

// 858 obf: f.eea._cfp
const field_5757 = field_5755 * ZONES_PER_SQUARE;

// 858 obf: f.eea._cfq
const field_5758 = field_5756 * ZONES_PER_SQUARE;

// 858 obf: f.eea._cfu
const field_5759 = field_5757 * TILES_PER_ZONE;

// 858 obf: f.eea._cfw
const field_5760 = field_5758 * TILES_PER_ZONE;

// 858 obf: f.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 858 obf: f.eea.a
// 858 obf: f.eea
export const MapConstants: {
    // 858 obf: f._nq
    LEVELS: number;
    // 858 obf: f._cfc
    ZONES_PER_SQUARE: number;
    // 858 obf: f._cfe
    TILES_PER_ZONE: number;
    // 858 obf: f._cfg
    FINE_PER_TILE: number;
    // 858 obf: f._cfi
    TILE_BITS_SCALE: number;
    // 858 obf: f._cfj
    TILE_BITS: number;
    // 858 obf: f._cfl
    field_5755: number;
    // 858 obf: f._cfn
    field_5756: number;
    // 858 obf: f._cfp
    field_5757: number;
    // 858 obf: f._cfq
    field_5758: number;
    // 858 obf: f._cfu
    field_5759: number;
    // 858 obf: f._cfw
    field_5760: number;
    // 858 obf: f._cfy
    field_5761: number;
    // 858 obf: f._cga
    field_5762: number;
    // 858 obf: f._cgc
    TILES_PER_SQUARE: number;
    // 858 obf: f._cge
    FINE_PER_SQUARE: number;
    // 858 obf: f._cgf
    FINE_PER_ZONE: number;
    // 858 obf: f._cgh
    FINE_TILE_MASK: number;
    // 858 obf: f._cgi
    FINE_HALF_TILE: number;
} = {
    // 858 obf: f.eea._nq
    LEVELS: 4,
    // 858 obf: f.eea._cfc
    ZONES_PER_SQUARE,
    // 858 obf: f.eea._cfe
    TILES_PER_ZONE,
    // 858 obf: f.eea._cfg
    FINE_PER_TILE,
    // 858 obf: f.eea._cfi
    TILE_BITS_SCALE,
    // 858 obf: f.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 858 obf: f.eea._cfl
    field_5755,
    // 858 obf: f.eea._cfn
    field_5756,
    // 858 obf: f.eea._cfp
    field_5757,
    // 858 obf: f.eea._cfq
    field_5758,
    // 858 obf: f.eea._cfu
    field_5759,
    // 858 obf: f.eea._cfw
    field_5760,
    // 858 obf: f.eea._cfy
    field_5761: field_5759 * FINE_PER_TILE,
    // 858 obf: f.eea._cga
    field_5762: field_5760 * FINE_PER_TILE,
    // 858 obf: f.eea._cgc
    TILES_PER_SQUARE,
    // 858 obf: f.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 858 obf: f.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 858 obf: f.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 858 obf: f.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
