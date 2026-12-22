// 858 f.dnb, g.fib, bootstrap.bhq (module 172)
export class BillboardRaw {
    textureID: number = -1;
    declare member1676: number;
    declare member1677: number;
    declare blendMode: number;
    declare member1678: number;
    declare member1679: boolean;
    declare member654: boolean;
    constructor(c) {
        ((this.member1676 = 64), (this.member1677 = 64));
        this.blendMode = 2;
        this.member1678 = 1;
        this.member1679 = false;
        this.member654 = false;
        if (c !== undefined) {
            b.call(this, c);
        } else {
            throw new Error('1740 ');
        }
    }
    getMaterialID() {
        return this.textureID;
    }
    member1680() {
        return this.member1676;
    }
    member1681() {
        return this.member1677;
    }
    getBlendMode() {
        return this.blendMode;
    }
    member1682() {
        return this.member1678;
    }
    member1893() {
        return this.member1679;
    }
    member1783() {
        return this.member654;
    }
}
var b = function (packet) {
    while (true) {
        const c = packet.g1();
        if (c === 0) {
            break;
        } else if (c === 1) {
            this.textureID = packet.g2();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (c === 2) {
            this.member1676 = packet.g2() + 1;
            this.member1677 = packet.g2() + 1;
        } else if (c === 3) {
            packet.g1s();
        } else if (c === 4) {
            this.blendMode = packet.g1();
        } else if (c === 5) {
            this.member1678 = packet.g1();
        } else if (c === 6) {
            this.member1679 = true;
        } else if (c === 7) {
            this.member654 = true;
        } else {
            throw new Error('1741 ' + c);
        }
    }
};
