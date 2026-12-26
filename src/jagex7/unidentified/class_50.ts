import type { Packet } from '../bytepacking/Packet';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';

// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.blh._fdi
    field_1534: {
        field_1535: 45,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdj
    field_1536: {
        field_1535: 163,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fdk
    field_1537: {
        field_1535: 43,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdl
    field_1538: {
        field_1535: 106,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fdm
    field_1539: {
        field_1535: 66,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdo
    field_1540: {
        field_1535: 80,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fdq
    field_1541: {
        field_1535: 5,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fds
    field_1542: {
        field_1535: 114,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdu
    field_1543: {
        field_1535: 16,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdw
    field_1544: {
        field_1535: 168,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fdy
    field_1545: {
        field_1535: 153,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fdz
    field_1546: {
        field_1535: 9,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fea
    field_1547: {
        field_1535: 1,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fec
    field_1548: {
        field_1535: 103,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fee
    field_1549: {
        field_1535: 102,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fef
    field_1550: {
        field_1535: 13,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._feh
    field_1551: {
        field_1535: 72,
        field_1477: 11
    },
    // 780 obf: bootstrap.blh._fei
    field_1552: {
        field_1535: 50,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fej
    field_1553: {
        field_1535: 78,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fek
    field_1554: {
        field_1535: 39,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fel
    field_1555: {
        field_1535: 19,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fem
    field_1556: {
        field_1535: 44,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fen
    field_1557: {
        field_1535: 134,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._feo
    field_1558: {
        field_1535: 90,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._feq
    field_1559: {
        field_1535: 94,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fes
    field_1560: {
        field_1535: 126,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fet
    field_1561: {
        field_1535: 115,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._feu
    field_1562: {
        field_1535: 27,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fev
    field_1563: {
        field_1535: 10,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._few
    field_1564: {
        field_1535: 0,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fey
    field_827: {
        field_1535: 28,
        field_1477: 14
    },
    // 780 obf: bootstrap.blh._ffa
    field_1565: {
        field_1535: 54,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffc
    field_1566: {
        field_1535: 17,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._ffe
    field_1567: {
        field_1535: 61,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fff
    field_1568: {
        field_1535: 81,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._ffg
    field_1569: {
        field_1535: 82,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._ffh
    field_1570: {
        field_1535: 120,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffj
    field_1571: {
        field_1535: 166,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._ffl
    field_1572: {
        field_1535: 79,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._ffn
    field_1573: {
        field_1535: 58,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._ffp
    field_1574: {
        field_1535: 23,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffr
    field_1575: {
        field_1535: 159,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._ffs
    field_1576: {
        field_1535: 133,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffu
    field_1577: {
        field_1535: 84,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffv
    field_1578: {
        field_1535: 85,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffw
    field_1579: {
        field_1535: 57,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._ffy
    field_1580: {
        field_1535: 76,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._ffz
    field_1581: {
        field_1535: 164,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fgb
    field_1582: {
        field_1535: 75,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fgd
    field_1583: {
        field_1535: 101,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fge
    field_1584: {
        field_1535: 155,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fgf
    field_1585: {
        field_1535: 117,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fgh
    field_1586: {
        field_1535: 77,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fgi
    field_1587: {
        field_1535: 125,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgj
    field_1588: {
        field_1535: 100,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgk
    field_1589: {
        field_1535: 32,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgm
    field_1590: {
        field_1535: 122,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgo
    field_1591: {
        field_1535: 92,
        field_1477: 20
    },
    // 780 obf: bootstrap.blh._fgq
    field_1592: {
        field_1535: 73,
        field_1477: 28
    },
    // 780 obf: bootstrap.blh._fgr
    field_1593: {
        field_1535: 11,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgt
    field_1594: {
        field_1535: 69,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fgv
    field_1595: {
        field_1535: 121,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fgw
    field_1596: {
        field_1535: 26,
        field_1477: 3 + MoveSpeed.field_1507 * 4
    },
    // 780 obf: bootstrap.blh._fgx
    field_1597: {
        field_1535: 129,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fgz
    field_1598: {
        field_1535: 160,
        field_1477: 12
    },
    // 780 obf: bootstrap.blh._fha
    field_1599: {
        field_1535: 71,
        field_1477: 22
    },
    // 780 obf: bootstrap.blh._fhb
    field_1600: {
        field_1535: 8,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fhc
    field_1601: {
        field_1535: 150,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fhd
    field_1602: {
        field_1535: 7,
        field_1477: 5
    },
    // 780 obf: bootstrap.blh._fhf
    field_1603: {
        field_1535: 3,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fhg
    field_1604: {
        field_1535: 86,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fhh
    field_1605: {
        field_1535: 64,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fhi
    field_1606: {
        field_1535: 35,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fhk
    field_1607: {
        field_1535: 139,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fhl
    field_1608: {
        field_1535: 105,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fhm
    field_1609: {
        field_1535: 110,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fhn
    field_1610: {
        field_1535: 107,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fho
    field_1611: {
        field_1535: 52,
        field_1477: 5
    },
    // 780 obf: bootstrap.blh._fhq
    field_1612: {
        field_1535: 93,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fhr
    field_1613: {
        field_1535: 59,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fht
    field_1614: {
        field_1535: 33,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fhv
    field_1615: {
        field_1535: 29,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fhw
    field_1616: {
        field_1535: 18,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fhy
    field_1617: {
        field_1535: 97,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fia
    field_1618: {
        field_1535: 135,
        field_1477: 12
    },
    // 780 obf: bootstrap.blh._fib
    field_1619: {
        field_1535: 165,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fid
    field_1620: {
        field_1535: 14,
        field_1477: 19
    },
    // 780 obf: bootstrap.blh._fie
    field_1621: {
        field_1535: 38,
        field_1477: 23
    },
    // 780 obf: bootstrap.blh._fig
    field_1622: {
        field_1535: 162,
        field_1477: 25
    },
    // 780 obf: bootstrap.blh._fih
    field_1623: {
        field_1535: 70,
        field_1477: 25
    },
    // 780 obf: bootstrap.blh._fii
    field_1624: {
        field_1535: 42,
        field_1477: 32
    },
    // 780 obf: bootstrap.blh._fik
    field_1625: {
        field_1535: 118,
        field_1477: 29
    },
    // 780 obf: bootstrap.blh._fim
    field_1626: {
        field_1535: 124,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fin
    field_1627: {
        field_1535: 169,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fip
    field_1628: {
        field_1535: 22,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fir
    field_1629: {
        field_1535: 88,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fis
    field_1630: {
        field_1535: 146,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._fit
    field_1631: {
        field_1535: 4,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fiu
    field_1632: {
        field_1535: 41,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fiv
    field_1633: {
        field_1535: 95,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fiw
    field_1634: {
        field_1535: 87,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fiy
    field_1475: {
        field_1535: 83,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fiz
    field_1478: {
        field_1535: 60,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fjb
    field_1479: {
        field_1535: 91,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fjc
    field_1480: {
        field_1535: 99,
        field_1477: 7
    },
    // 780 obf: bootstrap.blh._fje
    field_1481: {
        field_1535: 37,
        field_1477: 5
    },
    // 780 obf: bootstrap.blh._fjg
    field_1482: {
        field_1535: 49,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fji
    field_1483: {
        field_1535: 123,
        field_1477: 18
    },
    // 780 obf: bootstrap.blh._fjj
    field_1484: {
        field_1535: 21,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fjk
    field_1485: {
        field_1535: 15,
        field_1477: 7
    },
    // 780 obf: bootstrap.blh._fjl
    field_1486: {
        field_1535: 109,
        field_1477: 7
    },
    // 780 obf: bootstrap.blh._fjm
    field_1487: {
        field_1535: 127,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fjn
    field_1489: {
        field_1535: 140,
        field_1477: 21
    },
    // 780 obf: bootstrap.blh._fjp
    field_1490: {
        field_1535: 161,
        field_1477: 5
    },
    // 780 obf: bootstrap.blh._fjr
    field_1491: {
        field_1535: 46,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fjs
    field_1635: {
        field_1535: 25,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fjt
    field_1636: {
        field_1535: 131,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fju
    field_1637: {
        field_1535: 137,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fjw
    field_1638: {
        field_1535: 98,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fjy
    field_1639: {
        field_1535: 145,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fjz
    field_1640: {
        field_1535: 55,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fka
    field_1641: {
        field_1535: 56,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fkc
    field_1642: {
        field_1535: 40,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fke
    field_1643: {
        field_1535: 130,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fkg
    field_1644: {
        field_1535: 116,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fki
    field_1645: {
        field_1535: 68,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fkk
    field_1646: {
        field_1535: 144,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fkl
    field_1647: {
        field_1535: 143,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fkm
    field_1648: {
        field_1535: 74,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fkn
    field_1649: {
        field_1535: 48,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fkp
    field_1650: {
        field_1535: 53,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fkq
    field_1651: {
        field_1535: 158,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fkr
    field_1652: {
        field_1535: 65,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fkt
    field_1653: {
        field_1535: 119,
        field_1477: 3
    },
    // 780 obf: bootstrap.blh._fkv
    field_1654: {
        field_1535: 128,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fkw
    field_1655: {
        field_1535: 113,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fkx
    field_1656: {
        field_1535: 136,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fky
    field_1657: {
        field_1535: 24,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fla
    field_1658: {
        field_1535: 111,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._flc
    field_1659: {
        field_1535: 63,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fle
    field_1660: {
        field_1535: 108,
        field_1477: 9
    },
    // 780 obf: bootstrap.blh._flf
    field_1661: {
        field_1535: 141,
        field_1477: 9
    },
    // 780 obf: bootstrap.blh._flh
    field_1662: {
        field_1535: 142,
        field_1477: 5
    },
    // 780 obf: bootstrap.blh._flj
    field_1663: {
        field_1535: 104,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fll
    method_1510: {
        field_1535: 47,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fln
    field_1664: {
        field_1535: 36,
        field_1477: 8
    },
    // 780 obf: bootstrap.blh._flo
    field_1665: {
        field_1535: 67,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._flp
    field_1666: {
        field_1535: 89,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._flq
    field_1667: {
        field_1535: 148,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._flr
    field_1668: {
        field_1535: 152,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._flt
    field_1669: {
        field_1535: 51,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._flv
    field_1670: {
        field_1535: 112,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._flx
    field_1671: {
        field_1535: 132,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._flz
    field_1672: {
        field_1535: 62,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fma
    field_1673: {
        field_1535: 154,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fmc
    field_1674: {
        field_1535: 149,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fmd
    field_1675: {
        field_1535: 156,
        field_1477: -2
    },
    // 780 obf: bootstrap.blh._fme
    field_1676: {
        field_1535: 157,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fmg
    field_1677: {
        field_1535: 138,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fmh
    field_1678: {
        field_1535: 167,
        field_1477: 0
    },
    // 780 obf: bootstrap.blh._fmj
    field_1679: {
        field_1535: 34,
        field_1477: 10
    },
    // 780 obf: bootstrap.blh._fml
    field_1680: {
        field_1535: 151,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fmm
    field_1681: {
        field_1535: 6,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fmn
    field_1682: {
        field_1535: 147,
        field_1477: 6
    },
    // 780 obf: bootstrap.blh._fmo
    field_1683: {
        field_1535: 30,
        field_1477: 4
    },
    // 780 obf: bootstrap.blh._fmq
    field_1684: {
        field_1535: 96,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fmr
    field_1685: {
        field_1535: 20,
        field_1477: 1
    },
    // 780 obf: bootstrap.blh._fmt
    field_1686: {
        field_1535: 12,
        field_1477: -1
    },
    // 780 obf: bootstrap.blh._fmu
    field_1687: {
        field_1535: 31,
        field_1477: 2
    },
    // 780 obf: bootstrap.blh._fmw
    field_1688: {
        field_1535: 2,
        field_1477: 2
    }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_1526?: (arg0: Packet, arg1: number) => unknown };
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 780 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_1535] = entry;
    namesById[entry.field_1535] = key;
}

// 780 obf: bootstrap.blh.b
// 780 obf: bootstrap.blh
export const class_50 = records as Record<keyof typeof records, Entry> & {
    field_1492: (Entry | undefined)[];
    field_1493: (string | undefined)[];
};
// 780 obf: bootstrap.blh._fmy
class_50.field_1492 = byId;
// 780 obf: bootstrap.blh._fmz
class_50.field_1493 = namesById;
