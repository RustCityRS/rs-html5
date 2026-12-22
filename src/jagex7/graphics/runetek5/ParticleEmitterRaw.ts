// 858 f.edd, g.flb, bootstrap.de (module 164)
const g = 0;
const h = 1;
const j = 0;
const k = 1;
const i = 2;
const m = -2;
const e = -1;
const c = -1;
const d = 2048 / (2 * Math.PI);
export class ParticleEmitterRaw {
    declare type: number;
    declare member1736?: number;
    declare member1737?: number;
    declare member1738?: number;
    declare member1739?: number;
    declare member635?: number;
    declare member636?: number;
    declare member641?: number;
    declare member642?: number;
    declare member1743?: number;
    declare member1744?: number;
    declare member633?: number;
    declare member634?: number;
    declare member1748?: number;
    declare member1749?: number;
    declare member1740: any;
    declare member1741: any;
    declare member1742: any;
    declare member637: any;
    declare member638: number;
    declare member643: any;
    declare member644: number;
    declare member1745: boolean;
    declare member1746: any;
    declare member1747: number;
    declare member650: number;
    declare member754: number;
    declare member1750: number;
    declare member1751: number;
    declare member632: number;
    declare member1752: boolean;
    declare loop: boolean;
    declare member1753: number;
    declare member875: number;
    declare member1754: number;
    declare member1755: boolean;
    declare member657: number;
    declare member658: number;
    declare member659: number;
    declare member655: number;
    declare member656: number;
    declare member1756: boolean;
    declare member1757: boolean;
    declare member1758: boolean;
    declare member654: boolean;
    declare member678: any;
    constructor(n) {
        this.type = g;
        this.member1740 = j;
        this.member1741 = j;
        this.member1742 = undefined;
        this.member637 = undefined;
        this.member638 = 100;
        this.member643 = undefined;
        this.member644 = 100;
        this.member1745 = true;
        this.member1746 = undefined;
        this.member1747 = 100;
        this.member650 = 100;
        this.member754 = -1;
        this.member1750 = -2;
        this.member1751 = -2;
        this.member632 = 0;
        this.member1752 = true;
        this.loop = true;
        this.member1753 = -1;
        this.member875 = -1;
        this.member1754 = 0;
        this.member1755 = true;
        ((this.member657 = 0), (this.member658 = 0));
        this.member659 = 0;
        ((this.member655 = 0), (this.member656 = 0));
        this.member1756 = true;
        this.member1757 = false;
        this.member1758 = true;
        this.member654 = false;
        this.member678 = undefined;
        if (n !== undefined) {
            a.call(this, n);
        } else {
            throw new Error('1149 ');
        }
    }
    member1759() {
        return this.member1736;
    }
    member1760() {
        return this.member1737;
    }
    member1761() {
        return this.member1738;
    }
    member1762() {
        return this.member1739;
    }
    member1763() {
        return this.member635;
    }
    member1764() {
        return this.member636;
    }
    member1765() {
        return this.member1741;
    }
    member1766() {
        return this.member1742;
    }
    member691() {
        return this.member637;
    }
    member692() {
        return this.member638;
    }
    member698() {
        return this.member641;
    }
    member699() {
        return this.member642;
    }
    member696() {
        return this.member643;
    }
    member697() {
        return this.member644;
    }
    member1767() {
        return this.member1743;
    }
    member1768() {
        return this.member1744;
    }
    member1769() {
        return this.member1745;
    }
    member1770() {
        return this.member1746;
    }
    member1771() {
        return this.member1747;
    }
    member704() {
        return this.member650;
    }
    getMaterial() {
        return this.member754;
    }
    member1772() {
        return this.member633;
    }
    member1773() {
        return this.member634;
    }
    member1774() {
        return this.member1748;
    }
    member1775() {
        return this.member1749;
    }
    member688() {
        return this.member632;
    }
    member1776() {
        return this.member1755;
    }
    member1777() {
        return this.member655;
    }
    member1778() {
        return this.member656;
    }
    member1779() {
        return this.member657;
    }
    member1780() {
        return this.member658;
    }
    member1781() {
        return this.member659;
    }
    member1782() {
        return this.member1756;
    }
    member1783() {
        return this.member654;
    }
    member1784() {
        return this.member678;
    }
}
var a = function (packet) {
    while (true) {
        const o = packet.g1();
        if (o === 0) {
            break;
        } else if (o === 1) {
            this.member1736 = packet.g2() / d;
            this.member1737 = packet.g2() / d;
            this.member1738 = packet.g2() / d;
            this.member1739 = packet.g2() / d;
        } else if (o === 2) {
            this.member1740 = packet.g1();
        } else if (o === 3) {
            this.member635 = packet.g4s();
            this.member636 = packet.g4s();
        } else if (o === 4) {
            this.member1741 = packet.g1();
            this.member1742 = packet.g1s();
        } else if (o === 5) {
            this.member641 = this.member642 = packet.g2();
        } else if (o === 6) {
            this.member1743 = packet.g4s();
            this.member1744 = packet.g4s();
        } else if (o === 7) {
            this.member633 = packet.g2();
            this.member634 = packet.g2();
        } else if (o === 8) {
            this.member1748 = packet.g2();
            this.member1749 = packet.g2();
        } else if (o === 9) {
            var q = packet.g1();
            packet.setPos(packet.getPos() + q * 2);
        } else if (o === 10) {
            var q = packet.g1();
            this.member678 = new Array(q);
            for (let n = 0; n < q; n++) {
                this.member678[n] = packet.g2();
            }
        } else if (o === 12) {
            this.member1750 = packet.g1s();
        } else if (o === 13) {
            this.member1751 = packet.g1s();
        } else if (o === 14) {
            this.member632 = packet.g2();
        } else if (o === 15) {
            this.member754 = packet.g2();
        } else if (o === 16) {
            this.member1752 = packet.g1() === 1;
            this.member1753 = packet.g2();
            this.member875 = packet.g2();
            this.loop = packet.g1() === 1;
        } else if (o === 17) {
            packet.g2();
        } else if (o === 18) {
            this.member1746 = packet.g4s();
        } else if (o === 19) {
            this.member1754 = packet.g1();
        } else if (o === 20) {
            this.member1747 = packet.g1();
        } else if (o === 21) {
            this.member650 = packet.g1();
        } else if (o === 22) {
            this.member637 = packet.g4s();
            if (this.member637 === -1) {
                this.member637 = undefined;
            }
        } else if (o === 23) {
            this.member638 = packet.g1();
        } else if (o === 24) {
            this.member1745 = false;
        } else if (o === 25) {
            var q = packet.g1();
            packet.setPos(packet.getPos() + q * 2);
        } else if (o === 26) {
            this.member1755 = false;
        } else if (o === 27) {
            this.member643 = packet.g2();
        } else if (o === 28) {
            this.member644 = packet.g1();
        } else if (o === 29) {
            if (packet.g1() === 0) {
                this.member655 = this.member656 = packet.g2s() / d;
            } else {
                this.member655 = packet.g2s() / d;
                this.member656 = packet.g2s() / d;
            }
        } else if (o === 30) {
        } else if (o === 31) {
            this.member641 = packet.g2();
            this.member642 = packet.g2();
        } else if (o === 32) {
            this.member1756 = false;
        } else if (o === 33) {
            this.member1757 = true;
        } else if (o === 34) {
            this.member1758 = false;
        } else if (o === 35) {
            if (packet.g1() === 0) {
                this.member657 = this.member658 = packet.g2s() / d;
            } else {
                this.member657 = packet.g2s() / d;
                this.member658 = packet.g2s() / d;
                this.member659 = packet.g1();
            }
        } else if (o === 36) {
            this.member654 = true;
        } else {
            throw new Error('1150 ' + o);
        }
    }
};
