// 780 obf: e.eea._cfc
const ZONES_PER_SQUARE = 8;

// 780 obf: e.eea._cfe
const TILES_PER_ZONE = 8;

// 780 obf: e.eea._cfg
const FINE_PER_TILE = 512;

// 780 obf: e.eea._cfi
const TILE_BITS_SCALE = 2;

// 780 obf: e.eea._cfl
const field_7139 = 200;

// 780 obf: e.eea._cfn
const field_7140 = 200;

// 780 obf: e.eea._cfp
const field_7141 = field_7139 * ZONES_PER_SQUARE;

// 780 obf: e.eea._cfq
const field_7142 = field_7140 * ZONES_PER_SQUARE;

// 780 obf: e.eea._cfu
const field_7143 = field_7141 * TILES_PER_ZONE;

// 780 obf: e.eea._cfw
const field_7144 = field_7142 * TILES_PER_ZONE;

// 780 obf: e.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 780 obf: e.eea.a
// 780 obf: e.eea
export const MapConstants: {
    // 780 obf: e._nq
    LEVELS: number;
    // 780 obf: e._cfc
    ZONES_PER_SQUARE: number;
    // 780 obf: e._cfe
    TILES_PER_ZONE: number;
    // 780 obf: e._cfg
    FINE_PER_TILE: number;
    // 780 obf: e._cfi
    TILE_BITS_SCALE: number;
    // 780 obf: e._cfj
    TILE_BITS: number;
    // 780 obf: e._cfl
    field_7139: number;
    // 780 obf: e._cfn
    field_7140: number;
    // 780 obf: e._cfp
    field_7141: number;
    // 780 obf: e._cfq
    field_7142: number;
    // 780 obf: e._cfu
    field_7143: number;
    // 780 obf: e._cfw
    field_7144: number;
    // 780 obf: e._cfy
    field_7145: number;
    // 780 obf: e._cga
    field_7146: number;
    // 780 obf: e._cgc
    TILES_PER_SQUARE: number;
    // 780 obf: e._cge
    FINE_PER_SQUARE: number;
    // 780 obf: e._cgf
    FINE_PER_ZONE: number;
    // 780 obf: e._cgh
    FINE_TILE_MASK: number;
    // 780 obf: e._cgi
    FINE_HALF_TILE: number;
} = {
    // 780 obf: e.eea._nq
    LEVELS: 4,
    // 780 obf: e.eea._cfc
    ZONES_PER_SQUARE,
    // 780 obf: e.eea._cfe
    TILES_PER_ZONE,
    // 780 obf: e.eea._cfg
    FINE_PER_TILE,
    // 780 obf: e.eea._cfi
    TILE_BITS_SCALE,
    // 780 obf: e.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 780 obf: e.eea._cfl
    field_7139,
    // 780 obf: e.eea._cfn
    field_7140,
    // 780 obf: e.eea._cfp
    field_7141,
    // 780 obf: e.eea._cfq
    field_7142,
    // 780 obf: e.eea._cfu
    field_7143,
    // 780 obf: e.eea._cfw
    field_7144,
    // 780 obf: e.eea._cfy
    field_7145: field_7143 * FINE_PER_TILE,
    // 780 obf: e.eea._cga
    field_7146: field_7144 * FINE_PER_TILE,
    // 780 obf: e.eea._cgc
    TILES_PER_SQUARE,
    // 780 obf: e.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 780 obf: e.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 780 obf: e.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 780 obf: e.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
