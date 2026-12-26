// 822 obf: g.fht._cfc
const ZONES_PER_SQUARE = 8;

// 822 obf: g.fht._cfe
const TILES_PER_ZONE = 8;

// 822 obf: g.fht._cfg
const FINE_PER_TILE = 512;

// 822 obf: g.fht._cfi
const TILE_BITS_SCALE = 2;

// 822 obf: g.fht._cfl
const field_9083 = 200;

// 822 obf: g.fht._cfn
const field_9084 = 200;

// 822 obf: g.fht._cfp
const field_9085 = field_9083 * ZONES_PER_SQUARE;

// 822 obf: g.fht._cfq
const field_9086 = field_9084 * ZONES_PER_SQUARE;

// 822 obf: g.fht._cfu
const field_9087 = field_9085 * TILES_PER_ZONE;

// 822 obf: g.fht._cfw
const field_9088 = field_9086 * TILES_PER_ZONE;

// 822 obf: g.fht._cgc
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 822 obf: g.fht.a
// 822 obf: g.fht
export const MapConstants: {
    // 822 obf: g._nq
    LEVELS: number;
    // 822 obf: g._cfc
    ZONES_PER_SQUARE: number;
    // 822 obf: g._cfe
    TILES_PER_ZONE: number;
    // 822 obf: g._cfg
    FINE_PER_TILE: number;
    // 822 obf: g._cfi
    TILE_BITS_SCALE: number;
    // 822 obf: g._cfj
    TILE_BITS: number;
    // 822 obf: g._cfl
    field_9083: number;
    // 822 obf: g._cfn
    field_9084: number;
    // 822 obf: g._cfp
    field_9085: number;
    // 822 obf: g._cfq
    field_9086: number;
    // 822 obf: g._cfu
    field_9087: number;
    // 822 obf: g._cfw
    field_9088: number;
    // 822 obf: g._cfy
    field_9089: number;
    // 822 obf: g._cga
    field_9090: number;
    // 822 obf: g._cgc
    TILES_PER_SQUARE: number;
    // 822 obf: g._cge
    FINE_PER_SQUARE: number;
    // 822 obf: g._cgf
    FINE_PER_ZONE: number;
    // 822 obf: g._cgh
    FINE_TILE_MASK: number;
    // 822 obf: g._cgi
    FINE_HALF_TILE: number;
} = {
    // 822 obf: g.fht._nq
    LEVELS: 4,
    // 822 obf: g.fht._cfc
    ZONES_PER_SQUARE,
    // 822 obf: g.fht._cfe
    TILES_PER_ZONE,
    // 822 obf: g.fht._cfg
    FINE_PER_TILE,
    // 822 obf: g.fht._cfi
    TILE_BITS_SCALE,
    // 822 obf: g.fht._cfj
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 822 obf: g.fht._cfl
    field_9083,
    // 822 obf: g.fht._cfn
    field_9084,
    // 822 obf: g.fht._cfp
    field_9085,
    // 822 obf: g.fht._cfq
    field_9086,
    // 822 obf: g.fht._cfu
    field_9087,
    // 822 obf: g.fht._cfw
    field_9088,
    // 822 obf: g.fht._cfy
    field_9089: field_9087 * FINE_PER_TILE,
    // 822 obf: g.fht._cga
    field_9090: field_9088 * FINE_PER_TILE,
    // 822 obf: g.fht._cgc
    TILES_PER_SQUARE,
    // 822 obf: g.fht._cge
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 822 obf: g.fht._cgf
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 822 obf: g.fht._cgh
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 822 obf: g.fht._cgi
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
