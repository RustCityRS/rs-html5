// 822 obf: e.eea._cfc
const ZONES_PER_SQUARE = 8;

// 822 obf: e.eea._cfe
const TILES_PER_ZONE = 8;

// 822 obf: e.eea._cfg
const FINE_PER_TILE = 512;

// 822 obf: e.eea._cfi
const TILE_BITS_SCALE = 2;

// 822 obf: e.eea._cfl
const field_7502 = 200;

// 822 obf: e.eea._cfn
const field_7503 = 200;

// 822 obf: e.eea._cfp
const field_7504 = field_7502 * ZONES_PER_SQUARE;

// 822 obf: e.eea._cfq
const field_7505 = field_7503 * ZONES_PER_SQUARE;

// 822 obf: e.eea._cfu
const field_7506 = field_7504 * TILES_PER_ZONE;

// 822 obf: e.eea._cfw
const field_7507 = field_7505 * TILES_PER_ZONE;

// 822 obf: e.eea._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 822 obf: e.eea.a
// 822 obf: e.eea
export const MapConstants: {
    // 822 obf: e._nq
    LEVELS: number;
    // 822 obf: e._cfc
    ZONES_PER_SQUARE: number;
    // 822 obf: e._cfe
    TILES_PER_ZONE: number;
    // 822 obf: e._cfg
    FINE_PER_TILE: number;
    // 822 obf: e._cfi
    TILE_BITS_SCALE: number;
    // 822 obf: e._cfj
    TILE_BITS: number;
    // 822 obf: e._cfl
    field_7502: number;
    // 822 obf: e._cfn
    field_7503: number;
    // 822 obf: e._cfp
    field_7504: number;
    // 822 obf: e._cfq
    field_7505: number;
    // 822 obf: e._cfu
    field_7506: number;
    // 822 obf: e._cfw
    field_7507: number;
    // 822 obf: e._cfy
    field_7508: number;
    // 822 obf: e._cga
    field_7509: number;
    // 822 obf: e._cgc
    TILES_PER_SQUARE: number;
    // 822 obf: e._cge
    FINE_PER_SQUARE: number;
    // 822 obf: e._cgf
    FINE_PER_ZONE: number;
    // 822 obf: e._cgh
    FINE_TILE_MASK: number;
    // 822 obf: e._cgi
    FINE_HALF_TILE: number;
} = {
    // 822 obf: e.eea._nq
    LEVELS: 4,
    // 822 obf: e.eea._cfc
    ZONES_PER_SQUARE,
    // 822 obf: e.eea._cfe
    TILES_PER_ZONE,
    // 822 obf: e.eea._cfg
    FINE_PER_TILE,
    // 822 obf: e.eea._cfi
    TILE_BITS_SCALE,
    // 822 obf: e.eea._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 822 obf: e.eea._cfl
    field_7502,
    // 822 obf: e.eea._cfn
    field_7503,
    // 822 obf: e.eea._cfp
    field_7504,
    // 822 obf: e.eea._cfq
    field_7505,
    // 822 obf: e.eea._cfu
    field_7506,
    // 822 obf: e.eea._cfw
    field_7507,
    // 822 obf: e.eea._cfy
    field_7508: field_7506 * FINE_PER_TILE,
    // 822 obf: e.eea._cga
    field_7509: field_7507 * FINE_PER_TILE,
    // 822 obf: e.eea._cgc
    TILES_PER_SQUARE,
    // 822 obf: e.eea._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 822 obf: e.eea._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 822 obf: e.eea._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 822 obf: e.eea._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
