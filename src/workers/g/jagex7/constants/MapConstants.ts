// 783 obf: g.fht._cfc
const ZONES_PER_SQUARE = 8;

// 783 obf: g.fht._cfe
const TILES_PER_ZONE = 8;

// 783 obf: g.fht._cfg
const FINE_PER_TILE = 512;

// 783 obf: g.fht._cfi
const TILE_BITS_SCALE = 2;

// 783 obf: g.fht._cfl
const field_8744 = 200;

// 783 obf: g.fht._cfn
const field_8745 = 200;

// 783 obf: g.fht._cfp
const field_8746 = field_8744 * ZONES_PER_SQUARE;

// 783 obf: g.fht._cfq
const field_8747 = field_8745 * ZONES_PER_SQUARE;

// 783 obf: g.fht._cfu
const field_8748 = field_8746 * TILES_PER_ZONE;

// 783 obf: g.fht._cfw
const field_8749 = field_8747 * TILES_PER_ZONE;

// 783 obf: g.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 783 obf: g.fht.a
// 783 obf: g.fht
export const MapConstants: {
    // 783 obf: g._nq
    LEVELS: number;
    // 783 obf: g._cfc
    ZONES_PER_SQUARE: number;
    // 783 obf: g._cfe
    TILES_PER_ZONE: number;
    // 783 obf: g._cfg
    FINE_PER_TILE: number;
    // 783 obf: g._cfi
    TILE_BITS_SCALE: number;
    // 783 obf: g._cfj
    TILE_BITS: number;
    // 783 obf: g._cfl
    field_8744: number;
    // 783 obf: g._cfn
    field_8745: number;
    // 783 obf: g._cfp
    field_8746: number;
    // 783 obf: g._cfq
    field_8747: number;
    // 783 obf: g._cfu
    field_8748: number;
    // 783 obf: g._cfw
    field_8749: number;
    // 783 obf: g._cfy
    field_8750: number;
    // 783 obf: g._cga
    field_8751: number;
    // 783 obf: g._cgc
    TILES_PER_SQUARE: number;
    // 783 obf: g._cge
    FINE_PER_SQUARE: number;
    // 783 obf: g._cgf
    FINE_PER_ZONE: number;
    // 783 obf: g._cgh
    FINE_TILE_MASK: number;
    // 783 obf: g._cgi
    FINE_HALF_TILE: number;
} = {
    // 783 obf: g.fht._nq
    LEVELS: 4,
    // 783 obf: g.fht._cfc
    ZONES_PER_SQUARE,
    // 783 obf: g.fht._cfe
    TILES_PER_ZONE,
    // 783 obf: g.fht._cfg
    FINE_PER_TILE,
    // 783 obf: g.fht._cfi
    TILE_BITS_SCALE,
    // 783 obf: g.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 783 obf: g.fht._cfl
    field_8744,
    // 783 obf: g.fht._cfn
    field_8745,
    // 783 obf: g.fht._cfp
    field_8746,
    // 783 obf: g.fht._cfq
    field_8747,
    // 783 obf: g.fht._cfu
    field_8748,
    // 783 obf: g.fht._cfw
    field_8749,
    // 783 obf: g.fht._cfy
    field_8750: field_8748 * FINE_PER_TILE,
    // 783 obf: g.fht._cga
    field_8751: field_8749 * FINE_PER_TILE,
    // 783 obf: g.fht._cgc
    TILES_PER_SQUARE,
    // 783 obf: g.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 783 obf: g.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 783 obf: g.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 783 obf: g.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
