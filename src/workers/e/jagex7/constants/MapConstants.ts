// 783 obf: e.eea._cfc
const ZONES_PER_SQUARE = 8;

// 783 obf: e.eea._cfe
const TILES_PER_ZONE = 8;

// 783 obf: e.eea._cfg
const FINE_PER_TILE = 512;

// 783 obf: e.eea._cfi
const TILE_BITS_SCALE = 2;

// 783 obf: e.eea._cfl
const field_7168 = 200;

// 783 obf: e.eea._cfn
const field_7169 = 200;

// 783 obf: e.eea._cfp
const field_7170 = field_7168 * ZONES_PER_SQUARE;

// 783 obf: e.eea._cfq
const field_7171 = field_7169 * ZONES_PER_SQUARE;

// 783 obf: e.eea._cfu
const field_7172 = field_7170 * TILES_PER_ZONE;

// 783 obf: e.eea._cfw
const field_7173 = field_7171 * TILES_PER_ZONE;

// 783 obf: e.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 783 obf: e.eea.a
// 783 obf: e.eea
export const MapConstants: {
    // 783 obf: e._nq
    LEVELS: number;
    // 783 obf: e._cfc
    ZONES_PER_SQUARE: number;
    // 783 obf: e._cfe
    TILES_PER_ZONE: number;
    // 783 obf: e._cfg
    FINE_PER_TILE: number;
    // 783 obf: e._cfi
    TILE_BITS_SCALE: number;
    // 783 obf: e._cfj
    TILE_BITS: number;
    // 783 obf: e._cfl
    field_7168: number;
    // 783 obf: e._cfn
    field_7169: number;
    // 783 obf: e._cfp
    field_7170: number;
    // 783 obf: e._cfq
    field_7171: number;
    // 783 obf: e._cfu
    field_7172: number;
    // 783 obf: e._cfw
    field_7173: number;
    // 783 obf: e._cfy
    field_7174: number;
    // 783 obf: e._cga
    field_7175: number;
    // 783 obf: e._cgc
    TILES_PER_SQUARE: number;
    // 783 obf: e._cge
    FINE_PER_SQUARE: number;
    // 783 obf: e._cgf
    FINE_PER_ZONE: number;
    // 783 obf: e._cgh
    FINE_TILE_MASK: number;
    // 783 obf: e._cgi
    FINE_HALF_TILE: number;
} = {
    // 783 obf: e.eea._nq
    LEVELS: 4,
    // 783 obf: e.eea._cfc
    ZONES_PER_SQUARE,
    // 783 obf: e.eea._cfe
    TILES_PER_ZONE,
    // 783 obf: e.eea._cfg
    FINE_PER_TILE,
    // 783 obf: e.eea._cfi
    TILE_BITS_SCALE,
    // 783 obf: e.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 783 obf: e.eea._cfl
    field_7168,
    // 783 obf: e.eea._cfn
    field_7169,
    // 783 obf: e.eea._cfp
    field_7170,
    // 783 obf: e.eea._cfq
    field_7171,
    // 783 obf: e.eea._cfu
    field_7172,
    // 783 obf: e.eea._cfw
    field_7173,
    // 783 obf: e.eea._cfy
    field_7174: field_7172 * FINE_PER_TILE,
    // 783 obf: e.eea._cga
    field_7175: field_7173 * FINE_PER_TILE,
    // 783 obf: e.eea._cgc
    TILES_PER_SQUARE,
    // 783 obf: e.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 783 obf: e.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 783 obf: e.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 783 obf: e.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
