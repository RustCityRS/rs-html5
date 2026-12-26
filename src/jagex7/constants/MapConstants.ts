// 858 obf: bootstrap.bso._btx
const ZONES_PER_SQUARE = 8;

// 858 obf: bootstrap.bso._bty
const TILES_PER_ZONE = 8;

// 858 obf: bootstrap.bso._bua
const FINE_PER_TILE = 512;

// 858 obf: bootstrap.bso._bub
const TILE_BITS_SCALE = 2;

// 858 obf: bootstrap.bso._buf
const field_784 = 200;

// 858 obf: bootstrap.bso._buh
const field_785 = 200;

// 858 obf: bootstrap.bso._buj
const field_786 = field_784 * ZONES_PER_SQUARE;

// 858 obf: bootstrap.bso._bul
const field_787 = field_785 * ZONES_PER_SQUARE;

// 858 obf: bootstrap.bso._bun
const field_788 = field_786 * TILES_PER_ZONE;

// 858 obf: bootstrap.bso._buo
const field_789 = field_787 * TILES_PER_ZONE;

// 858 obf: bootstrap.bso._bur
const TILES_PER_SQUARE = ZONES_PER_SQUARE * TILES_PER_ZONE;

// 858 obf: bootstrap.bso.a
// 858 obf: bootstrap.bso
export const MapConstants: {
    // 858 obf: bootstrap._ml
    LEVELS: number;
    // 858 obf: bootstrap._btx
    ZONES_PER_SQUARE: number;
    // 858 obf: bootstrap._bty
    TILES_PER_ZONE: number;
    // 858 obf: bootstrap._bua
    FINE_PER_TILE: number;
    // 858 obf: bootstrap._bub
    TILE_BITS_SCALE: number;
    // 858 obf: bootstrap._bud
    TILE_BITS: number;
    // 858 obf: bootstrap._buf
    field_784: number;
    // 858 obf: bootstrap._buh
    field_785: number;
    // 858 obf: bootstrap._buj
    field_786: number;
    // 858 obf: bootstrap._bul
    field_787: number;
    // 858 obf: bootstrap._bun
    field_788: number;
    // 858 obf: bootstrap._buo
    field_789: number;
    // 858 obf: bootstrap._bup
    field_790: number;
    // 858 obf: bootstrap._buq
    field_791: number;
    // 858 obf: bootstrap._bur
    TILES_PER_SQUARE: number;
    // 858 obf: bootstrap._bus
    FINE_PER_SQUARE: number;
    // 858 obf: bootstrap._but
    FINE_PER_ZONE: number;
    // 858 obf: bootstrap._buu
    FINE_TILE_MASK: number;
    // 858 obf: bootstrap._buv
    FINE_HALF_TILE: number;
} = {
    // 858 obf: bootstrap.bso._ml
    LEVELS: 4,
    // 858 obf: bootstrap.bso._btx
    ZONES_PER_SQUARE,
    // 858 obf: bootstrap.bso._bty
    TILES_PER_ZONE,
    // 858 obf: bootstrap.bso._bua
    FINE_PER_TILE,
    // 858 obf: bootstrap.bso._bub
    TILE_BITS_SCALE,
    // 858 obf: bootstrap.bso._bud
    TILE_BITS: 7 + TILE_BITS_SCALE,
    // 858 obf: bootstrap.bso._buf
    field_784,
    // 858 obf: bootstrap.bso._buh
    field_785,
    // 858 obf: bootstrap.bso._buj
    field_786,
    // 858 obf: bootstrap.bso._bul
    field_787,
    // 858 obf: bootstrap.bso._bun
    field_788,
    // 858 obf: bootstrap.bso._buo
    field_789,
    // 858 obf: bootstrap.bso._bup
    field_790: field_788 * FINE_PER_TILE,
    // 858 obf: bootstrap.bso._buq
    field_791: field_789 * FINE_PER_TILE,
    // 858 obf: bootstrap.bso._bur
    TILES_PER_SQUARE,
    // 858 obf: bootstrap.bso._bus
    FINE_PER_SQUARE: TILES_PER_SQUARE * FINE_PER_TILE,
    // 858 obf: bootstrap.bso._but
    FINE_PER_ZONE: TILES_PER_ZONE * FINE_PER_TILE,
    // 858 obf: bootstrap.bso._buu
    FINE_TILE_MASK: FINE_PER_TILE - 1,
    // 858 obf: bootstrap.bso._buv
    FINE_HALF_TILE: FINE_PER_TILE / 2
};
