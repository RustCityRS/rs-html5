import type { Packet } from '../bytepacking/Packet';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';

// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.gn._fdk
    field_2065: {
        field_2066: 135,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fdm
    field_2068: {
        field_2066: 125,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fdo
    field_2069: {
        field_2066: 2,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fdp
    field_2070: {
        field_2066: 49,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fdt
    field_2071: {
        field_2066: 144,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fdv
    field_2072: {
        field_2066: 22,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fdx
    field_2073: {
        field_2066: 38,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fdy
    field_2074: {
        field_2066: 161,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fea
    field_2075: {
        field_2066: 3,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._feb
    field_2076: {
        field_2066: 88,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fec
    field_2077: {
        field_2066: 80,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fed
    field_2078: {
        field_2066: 35,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fee
    field_2079: {
        field_2066: 4,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fef
    field_2080: {
        field_2066: 69,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._feh
    field_2081: {
        field_2066: 46,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fej
    field_2082: {
        field_2066: 71,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fek
    field_2083: {
        field_2066: 0,
        field_2067: 11
    },
    // 783 obf: bootstrap.gn._fem
    field_2084: {
        field_2066: 143,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._feo
    field_2085: {
        field_2066: 10,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fep
    field_2086: {
        field_2066: 110,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fer
    field_2087: {
        field_2066: 20,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fet
    field_2088: {
        field_2066: 150,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._feu
    field_2089: {
        field_2066: 70,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fev
    field_2090: {
        field_2066: 59,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._few
    field_2091: {
        field_2066: 87,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fey
    field_2092: {
        field_2066: 15,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fez
    field_2093: {
        field_2066: 8,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._ffb
    field_2094: {
        field_2066: 42,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._ffc
    field_2095: {
        field_2066: 6,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._ffd
    field_2096: {
        field_2066: 16,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._ffe
    field_1194: {
        field_2066: 171,
        field_2067: 14
    },
    // 783 obf: bootstrap.gn._ffg
    field_2097: {
        field_2066: 84,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._ffh
    field_2098: {
        field_2066: 52,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._ffj
    field_2099: {
        field_2066: 18,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._ffk
    field_2100: {
        field_2066: 13,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._ffl
    field_2101: {
        field_2066: 81,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._ffm
    field_2102: {
        field_2066: 45,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._ffn
    field_2103: {
        field_2066: 75,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._ffo
    field_2104: {
        field_2066: 51,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._ffq
    field_2105: {
        field_2066: 92,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._ffs
    field_2106: {
        field_2066: 83,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fft
    field_2107: {
        field_2066: 137,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._ffu
    field_2108: {
        field_2066: 107,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._ffv
    field_2109: {
        field_2066: 74,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._ffx
    field_2110: {
        field_2066: 136,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._ffz
    field_2111: {
        field_2066: 93,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fgb
    field_2112: {
        field_2066: 155,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fgd
    field_2113: {
        field_2066: 138,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fge
    field_2114: {
        field_2066: 43,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fgg
    field_2115: {
        field_2066: 103,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fgh
    field_2116: {
        field_2066: 53,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fgj
    field_2117: {
        field_2066: 129,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fgl
    field_2118: {
        field_2066: 159,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fgn
    field_2119: {
        field_2066: 140,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fgo
    field_2120: {
        field_2066: 50,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fgp
    field_2121: {
        field_2066: 11,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fgr
    field_2122: {
        field_2066: 32,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fgt
    field_2123: {
        field_2066: 168,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fgv
    field_2124: {
        field_2066: 55,
        field_2067: 20
    },
    // 783 obf: bootstrap.gn._fgw
    field_2125: {
        field_2066: 31,
        field_2067: 28
    },
    // 783 obf: bootstrap.gn._fgx
    field_2126: {
        field_2066: 166,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fgy
    field_2127: {
        field_2066: 85,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fgz
    field_2128: {
        field_2066: 94,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fhb
    field_2129: {
        field_2066: 95,
        field_2067: 3 + MoveSpeed.field_1743 * 4
    },
    // 783 obf: bootstrap.gn._fhc
    field_2130: {
        field_2066: 152,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fhe
    field_2131: {
        field_2066: 7,
        field_2067: 12
    },
    // 783 obf: bootstrap.gn._fhf
    field_2132: {
        field_2066: 145,
        field_2067: 22
    },
    // 783 obf: bootstrap.gn._fhh
    field_2133: {
        field_2066: 105,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fhi
    field_2134: {
        field_2066: 34,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fhk
    field_2135: {
        field_2066: 91,
        field_2067: 5
    },
    // 783 obf: bootstrap.gn._fhm
    field_2136: {
        field_2066: 19,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fhn
    field_2137: {
        field_2066: 142,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fho
    field_2138: {
        field_2066: 1,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fhq
    field_2139: {
        field_2066: 54,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fhs
    field_2140: {
        field_2066: 78,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fhu
    field_2141: {
        field_2066: 101,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fhv
    field_2142: {
        field_2066: 96,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fhw
    field_2143: {
        field_2066: 29,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fhy
    field_2144: {
        field_2066: 39,
        field_2067: 5
    },
    // 783 obf: bootstrap.gn._fia
    field_2145: {
        field_2066: 127,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fib
    field_2146: {
        field_2066: 111,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fic
    field_2147: {
        field_2066: 112,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fid
    field_2148: {
        field_2066: 76,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fie
    field_2149: {
        field_2066: 66,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fif
    field_2150: {
        field_2066: 115,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fig
    field_2151: {
        field_2066: 153,
        field_2067: 12
    },
    // 783 obf: bootstrap.gn._fih
    field_2152: {
        field_2066: 72,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fii
    field_2153: {
        field_2066: 62,
        field_2067: 19
    },
    // 783 obf: bootstrap.gn._fij
    field_2154: {
        field_2066: 48,
        field_2067: 23
    },
    // 783 obf: bootstrap.gn._fil
    field_2155: {
        field_2066: 58,
        field_2067: 25
    },
    // 783 obf: bootstrap.gn._fin
    field_2156: {
        field_2066: 117,
        field_2067: 25
    },
    // 783 obf: bootstrap.gn._fio
    field_2157: {
        field_2066: 118,
        field_2067: 32
    },
    // 783 obf: bootstrap.gn._fiq
    field_2158: {
        field_2066: 9,
        field_2067: 29
    },
    // 783 obf: bootstrap.gn._fir
    field_2159: {
        field_2066: 33,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fit
    field_2160: {
        field_2066: 40,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fiu
    field_2161: {
        field_2066: 106,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fiw
    field_2162: {
        field_2066: 165,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fix
    field_2163: {
        field_2066: 82,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._fiy
    field_2164: {
        field_2066: 90,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fiz
    field_2165: {
        field_2066: 41,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fjb
    field_2166: {
        field_2066: 89,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fjc
    field_2167: {
        field_2066: 104,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fjd
    field_2168: {
        field_2066: 141,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fje
    field_2169: {
        field_2066: 44,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fjg
    field_2170: {
        field_2066: 170,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fjh
    field_2171: {
        field_2066: 100,
        field_2067: 7
    },
    // 783 obf: bootstrap.gn._fji
    field_2172: {
        field_2066: 164,
        field_2067: 5
    },
    // 783 obf: bootstrap.gn._fjj
    field_2173: {
        field_2066: 56,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fjl
    field_2174: {
        field_2066: 124,
        field_2067: 18
    },
    // 783 obf: bootstrap.gn._fjm
    field_2175: {
        field_2066: 131,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fjn
    field_2176: {
        field_2066: 24,
        field_2067: 7
    },
    // 783 obf: bootstrap.gn._fjo
    field_2177: {
        field_2066: 169,
        field_2067: 7
    },
    // 783 obf: bootstrap.gn._fjp
    field_2178: {
        field_2066: 139,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fjr
    field_2179: {
        field_2066: 126,
        field_2067: 21
    },
    // 783 obf: bootstrap.gn._fjs
    field_2180: {
        field_2066: 119,
        field_2067: 5
    },
    // 783 obf: bootstrap.gn._fjt
    field_2181: {
        field_2066: 5,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fju
    field_2182: {
        field_2066: 64,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fjw
    field_2183: {
        field_2066: 130,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fjx
    field_2184: {
        field_2066: 36,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fjz
    field_2185: {
        field_2066: 28,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fka
    field_2186: {
        field_2066: 120,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fkc
    field_2187: {
        field_2066: 30,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fkd
    field_2188: {
        field_2066: 163,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fke
    field_2189: {
        field_2066: 67,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fkg
    field_2190: {
        field_2066: 160,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fki
    field_2191: {
        field_2066: 63,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fkj
    field_2192: {
        field_2066: 148,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fkk
    field_2193: {
        field_2066: 98,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fkl
    field_2194: {
        field_2066: 61,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fkm
    field_2195: {
        field_2066: 108,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fko
    field_2196: {
        field_2066: 77,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fkp
    field_2197: {
        field_2066: 154,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fkr
    field_2198: {
        field_2066: 133,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fks
    field_2199: {
        field_2066: 113,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fkt
    field_2200: {
        field_2066: 134,
        field_2067: 3
    },
    // 783 obf: bootstrap.gn._fkv
    field_2201: {
        field_2066: 86,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fkw
    field_2202: {
        field_2066: 128,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fky
    field_2203: {
        field_2066: 37,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fkz
    field_2204: {
        field_2066: 27,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fla
    field_2205: {
        field_2066: 147,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._flb
    field_2206: {
        field_2066: 157,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fld
    field_2207: {
        field_2066: 167,
        field_2067: 9
    },
    // 783 obf: bootstrap.gn._fle
    field_2208: {
        field_2066: 102,
        field_2067: 9
    },
    // 783 obf: bootstrap.gn._flf
    field_2209: {
        field_2066: 156,
        field_2067: 5
    },
    // 783 obf: bootstrap.gn._fli
    field_2210: {
        field_2066: 60,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._flj
    method_1903: {
        field_2066: 149,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fll
    field_2211: {
        field_2066: 146,
        field_2067: 8
    },
    // 783 obf: bootstrap.gn._flm
    field_2212: {
        field_2066: 97,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fln
    field_2213: {
        field_2066: 122,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._flo
    field_2214: {
        field_2066: 162,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._flq
    field_1724: {
        field_2066: 116,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fls
    field_2215: {
        field_2066: 151,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._flu
    field_2216: {
        field_2066: 23,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._flv
    field_2217: {
        field_2066: 158,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._flx
    field_2218: {
        field_2066: 14,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fly
    field_2219: {
        field_2066: 65,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._flz
    field_2220: {
        field_2066: 47,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fma
    field_2221: {
        field_2066: 79,
        field_2067: -2
    },
    // 783 obf: bootstrap.gn._fmb
    field_2222: {
        field_2066: 21,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fmc
    field_2223: {
        field_2066: 12,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fme
    field_2224: {
        field_2066: 25,
        field_2067: 0
    },
    // 783 obf: bootstrap.gn._fmf
    field_2225: {
        field_2066: 17,
        field_2067: 10
    },
    // 783 obf: bootstrap.gn._fmh
    field_2226: {
        field_2066: 73,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fmj
    field_2227: {
        field_2066: 26,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fmk
    field_2228: {
        field_2066: 57,
        field_2067: 6
    },
    // 783 obf: bootstrap.gn._fml
    field_2229: {
        field_2066: 121,
        field_2067: 4
    },
    // 783 obf: bootstrap.gn._fmm
    field_2230: {
        field_2066: 114,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fmo
    field_2231: {
        field_2066: 109,
        field_2067: 1
    },
    // 783 obf: bootstrap.gn._fmp
    field_2232: {
        field_2066: 132,
        field_2067: -1
    },
    // 783 obf: bootstrap.gn._fmq
    field_2233: {
        field_2066: 99,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fms
    field_2234: {
        field_2066: 68,
        field_2067: 2
    },
    // 783 obf: bootstrap.gn._fmt
    field_2235: {
        field_2066: 123,
        field_2067: -1
    }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_1925?: (arg0: Packet, arg1: number) => unknown };
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 783 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2066] = entry;
    namesById[entry.field_2066] = key;
}

// 783 obf: bootstrap.gn.b
// 783 obf: bootstrap.gn
export const class_110 = records as Record<keyof typeof records, Entry> & {
    field_820: (Entry | undefined)[];
    field_821: (string | undefined)[];
};
// 783 obf: bootstrap.gn._fmu
class_110.field_820 = byId;
// 783 obf: bootstrap.gn._fmw
class_110.field_821 = namesById;
