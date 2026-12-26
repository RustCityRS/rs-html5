import type { Packet } from '../bytepacking/Packet';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';

// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.tk._fiq
    field_2181: {
        field_1902: 115,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fis
    field_2182: {
        field_1902: 122,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fit
    field_2183: {
        field_1902: 152,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fiu
    field_2184: {
        field_1902: 62,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fiv
    field_2185: {
        field_1902: 26,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fix
    field_2186: {
        field_1902: 41,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fiy
    field_2187: {
        field_1902: 65,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fja
    field_2188: {
        field_1902: 161,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fjb
    field_2189: {
        field_1902: 146,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fjc
    field_2190: {
        field_1902: 13,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fje
    field_2191: {
        field_1902: 16,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fjg
    field_2192: {
        field_1902: 9,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fjh
    field_2193: {
        field_1902: 68,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fjj
    field_2194: {
        field_1902: 40,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fjk
    field_2195: {
        field_1902: 73,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fjm
    field_2196: {
        field_1902: 79,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fjo
    field_2197: {
        field_1902: 113,
        field_1903: 11
    },
    // 822 obf: bootstrap.tk._fjq
    field_2198: {
        field_1902: 70,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fjs
    field_2199: {
        field_1902: 118,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fju
    field_1986: {
        field_1902: 174,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fjv
    field_2200: {
        field_1902: 11,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fjw
    field_2201: {
        field_1902: 66,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fjx
    field_2202: {
        field_1902: 51,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fjy
    field_2203: {
        field_1902: 107,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fka
    field_2204: {
        field_1902: 33,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fkc
    field_2205: {
        field_1902: 46,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fke
    field_2206: {
        field_1902: 106,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fkf
    field_2207: {
        field_1902: 53,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fkh
    field_2208: {
        field_1902: 78,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fki
    field_2209: {
        field_1902: 0,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fkk
    field_444: {
        field_1902: 141,
        field_1903: 14
    },
    // 822 obf: bootstrap.tk._fkm
    field_2210: {
        field_1902: 15,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fko
    field_2211: {
        field_1902: 72,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fkq
    field_2212: {
        field_1902: 18,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fkr
    field_2213: {
        field_1902: 99,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fkt
    field_2214: {
        field_1902: 6,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fkv
    field_2215: {
        field_1902: 86,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fkw
    field_2216: {
        field_1902: 30,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fkx
    field_2217: {
        field_1902: 23,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fkz
    field_2218: {
        field_1902: 167,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._flb
    field_2219: {
        field_1902: 59,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._flc
    field_2220: {
        field_1902: 168,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fld
    field_2221: {
        field_1902: 37,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fle
    field_2222: {
        field_1902: 151,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._flf
    field_2223: {
        field_1902: 150,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fli
    field_2224: {
        field_1902: 89,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._flj
    field_2225: {
        field_1902: 84,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._flk
    field_2226: {
        field_1902: 88,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fll
    field_2227: {
        field_1902: 153,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._flm
    field_2228: {
        field_1902: 47,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fln
    field_2229: {
        field_1902: 162,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._flp
    field_2230: {
        field_1902: 28,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._flq
    field_2231: {
        field_1902: 94,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fls
    field_2232: {
        field_1902: 104,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._flu
    field_2233: {
        field_1902: 139,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._flv
    field_1970: {
        field_1902: 143,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._flx
    field_2234: {
        field_1902: 81,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fly
    field_2235: {
        field_1902: 116,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fma
    field_2236: {
        field_1902: 138,
        field_1903: 20
    },
    // 822 obf: bootstrap.tk._fmc
    field_2237: {
        field_1902: 91,
        field_1903: 28
    },
    // 822 obf: bootstrap.tk._fmd
    field_2238: {
        field_1902: 14,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fmf
    field_2239: {
        field_1902: 67,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fmh
    field_2240: {
        field_1902: 36,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fmj
    field_2241: {
        field_1902: 140,
        field_1903: 3 + MoveSpeed.field_1649 * 4
    },
    // 822 obf: bootstrap.tk._fml
    field_2242: {
        field_1902: 21,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fmn
    field_2243: {
        field_1902: 97,
        field_1903: 12
    },
    // 822 obf: bootstrap.tk._fmp
    field_2244: {
        field_1902: 126,
        field_1903: 22
    },
    // 822 obf: bootstrap.tk._fmq
    field_2245: {
        field_1902: 98,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fmr
    field_2246: {
        field_1902: 34,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fms
    field_2247: {
        field_1902: 160,
        field_1903: 5
    },
    // 822 obf: bootstrap.tk._fmt
    field_2248: {
        field_1902: 101,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fmv
    field_2249: {
        field_1902: 136,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fmw
    field_2250: {
        field_1902: 159,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fmx
    field_2251: {
        field_1902: 19,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fmy
    field_2252: {
        field_1902: 179,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fmz
    field_2253: {
        field_1902: 131,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fna
    field_2254: {
        field_1902: 42,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fnc
    field_2255: {
        field_1902: 111,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fne
    field_2256: {
        field_1902: 109,
        field_1903: 5
    },
    // 822 obf: bootstrap.tk._fnf
    field_2257: {
        field_1902: 110,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fnh
    field_2258: {
        field_1902: 155,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fni
    field_2259: {
        field_1902: 112,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fnk
    field_2260: {
        field_1902: 157,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fnm
    field_2261: {
        field_1902: 60,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fnn
    field_2262: {
        field_1902: 12,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fno
    field_2263: {
        field_1902: 121,
        field_1903: 12
    },
    // 822 obf: bootstrap.tk._fnq
    field_2264: {
        field_1902: 29,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fnr
    field_2265: {
        field_1902: 123,
        field_1903: 19
    },
    // 822 obf: bootstrap.tk._fnt
    field_2266: {
        field_1902: 43,
        field_1903: 23
    },
    // 822 obf: bootstrap.tk._fnv
    field_2267: {
        field_1902: 177,
        field_1903: 25
    },
    // 822 obf: bootstrap.tk._fny
    field_2268: {
        field_1902: 117,
        field_1903: 25
    },
    // 822 obf: bootstrap.tk._foa
    field_2269: {
        field_1902: 49,
        field_1903: 32
    },
    // 822 obf: bootstrap.tk._foc
    field_2270: {
        field_1902: 48,
        field_1903: 29
    },
    // 822 obf: bootstrap.tk._fod
    field_2271: {
        field_1902: 130,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fof
    field_2272: {
        field_1902: 45,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._foh
    field_2273: {
        field_1902: 1,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._foi
    field_2274: {
        field_1902: 169,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._foj
    field_2275: {
        field_1902: 10,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fol
    field_2276: {
        field_1902: 80,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fon
    field_2277: {
        field_1902: 120,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fop
    field_2278: {
        field_1902: 8,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._foq
    field_2279: {
        field_1902: 148,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fos
    field_2280: {
        field_1902: 128,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fou
    field_2281: {
        field_1902: 102,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fow
    field_2282: {
        field_1902: 125,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fox
    field_2283: {
        field_1902: 32,
        field_1903: 7
    },
    // 822 obf: bootstrap.tk._foz
    field_2284: {
        field_1902: 63,
        field_1903: 5
    },
    // 822 obf: bootstrap.tk._fpa
    field_2285: {
        field_1902: 103,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fpb
    field_2286: {
        field_1902: 124,
        field_1903: 18
    },
    // 822 obf: bootstrap.tk._fpc
    field_2287: {
        field_1902: 173,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fpd
    field_2288: {
        field_1902: 44,
        field_1903: 7
    },
    // 822 obf: bootstrap.tk._fpf
    field_2289: {
        field_1902: 25,
        field_1903: 7
    },
    // 822 obf: bootstrap.tk._fpg
    field_2290: {
        field_1902: 176,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fph
    field_2291: {
        field_1902: 129,
        field_1903: 21
    },
    // 822 obf: bootstrap.tk._fpi
    field_2292: {
        field_1902: 24,
        field_1903: 5
    },
    // 822 obf: bootstrap.tk._fpj
    field_2293: {
        field_1902: 144,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fpk
    field_2294: {
        field_1902: 147,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fpl
    field_2295: {
        field_1902: 137,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fpn
    field_2296: {
        field_1902: 52,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fpp
    field_2297: {
        field_1902: 149,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fpq
    field_2298: {
        field_1902: 58,
        field_1903: 3
    },
    // 822 obf: bootstrap.tk._fpr
    field_2299: {
        field_1902: 55,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fpu
    field_2300: {
        field_1902: 7,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fpw
    field_2301: {
        field_1902: 69,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fpx
    field_2302: {
        field_1902: 20,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fpz
    field_2303: {
        field_1902: 92,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fqa
    field_2304: {
        field_1902: 17,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fqb
    field_2305: {
        field_1902: 134,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fqc
    field_2306: {
        field_1902: 85,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fqe
    field_2307: {
        field_1902: 95,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fqg
    field_2308: {
        field_1902: 75,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fqh
    field_2309: {
        field_1902: 64,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fqi
    field_2310: {
        field_1902: 133,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fqj
    field_1990: {
        field_1902: 5,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fqk
    field_2311: {
        field_1902: 39,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fqm
    field_2312: {
        field_1902: 135,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fqo
    field_2176: {
        field_1902: 93,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fqq
    field_2313: {
        field_1902: 90,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fqs
    field_2314: {
        field_1902: 154,
        field_1903: 9
    },
    // 822 obf: bootstrap.tk._fqu
    field_2315: {
        field_1902: 77,
        field_1903: 9
    },
    // 822 obf: bootstrap.tk._fqv
    field_2316: {
        field_1902: 57,
        field_1903: 5
    },
    // 822 obf: bootstrap.tk._fqx
    field_2317: {
        field_1902: 87,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fqy
    method_2078: {
        field_1902: 142,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fqz
    field_2318: {
        field_1902: 163,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fra
    field_2319: {
        field_1902: 56,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._frc
    field_2320: {
        field_1902: 145,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fre
    field_2321: {
        field_1902: 178,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._frg
    field_2322: {
        field_1902: 50,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fri
    field_2323: {
        field_1902: 22,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._frk
    field_2324: {
        field_1902: 76,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._frl
    field_2325: {
        field_1902: 27,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._frn
    field_2326: {
        field_1902: 82,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fro
    field_1901: {
        field_1902: 156,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._frp
    field_2327: {
        field_1902: 54,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._frq
    field_2328: {
        field_1902: 71,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._frs
    field_2329: {
        field_1902: 164,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fru
    field_2330: {
        field_1902: 127,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._frv
    field_2331: {
        field_1902: 96,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._frw
    field_2332: {
        field_1902: 158,
        field_1903: 0
    },
    // 822 obf: bootstrap.tk._fry
    field_2333: {
        field_1902: 38,
        field_1903: 10
    },
    // 822 obf: bootstrap.tk._fsa
    field_2334: {
        field_1902: 114,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fsc
    field_2335: {
        field_1902: 2,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fsd
    field_2336: {
        field_1902: 105,
        field_1903: 6
    },
    // 822 obf: bootstrap.tk._fse
    field_2337: {
        field_1902: 100,
        field_1903: 4
    },
    // 822 obf: bootstrap.tk._fsg
    field_2338: {
        field_1902: 61,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fsh
    field_2339: {
        field_1902: 165,
        field_1903: 1
    },
    // 822 obf: bootstrap.tk._fsj
    field_2340: {
        field_1902: 4,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fsk
    field_2341: {
        field_1902: 119,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fsm
    field_2342: {
        field_1902: 166,
        field_1903: 2
    },
    // 822 obf: bootstrap.tk._fsn
    field_2343: {
        field_1902: 35,
        field_1903: 9
    },
    // 822 obf: bootstrap.tk._fso
    field_2344: {
        field_1902: 170,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fsq
    field_2345: {
        field_1902: 171,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fsr
    field_2346: {
        field_1902: 172,
        field_1903: 8
    },
    // 822 obf: bootstrap.tk._fst
    field_2347: {
        field_1902: 108,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fsu
    field_2348: {
        field_1902: 132,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fsv
    field_2349: {
        field_1902: 175,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fsw
    field_2350: {
        field_1902: 83,
        field_1903: -1
    },
    // 822 obf: bootstrap.tk._fsx
    field_2351: {
        field_1902: 3,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fsz
    field_2352: {
        field_1902: 74,
        field_1903: -2
    },
    // 822 obf: bootstrap.tk._fta
    field_2353: {
        field_1902: 31,
        field_1903: 4
    }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_2159?: (arg0: Packet, arg1: number) => unknown };
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 822 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_1902] = entry;
    namesById[entry.field_1902] = key;
}

// 822 obf: bootstrap.tk.d
// 822 obf: bootstrap.tk
export const class_137 = records as Record<keyof typeof records, Entry> & {
    field_2023: (Entry | undefined)[];
    field_2354: (string | undefined)[];
};
// 822 obf: bootstrap.tk._eaj
class_137.field_2023 = byId;
// 822 obf: bootstrap.tk._eal
class_137.field_2354 = namesById;
