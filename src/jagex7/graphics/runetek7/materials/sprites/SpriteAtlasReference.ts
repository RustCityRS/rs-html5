// 858 f.dvz, g.eql, bootstrap.bzx (module 152)
import { RGBAImage } from '../../../../image/RGBAImage';
export class SpriteAtlasReference {
    member1503: number = -1;
    member1536: any = undefined;
    member1280: any = undefined;
    member1537: boolean = false;
    constructor(b, c) {
        if (b !== undefined && c !== undefined) {
            this.member1536 = b;
            this.member1280 = c;
            if (this.member1536 !== null) {
                this.member1503 = b.getID();
                this.member1279();
                this.member1537 = true;
            }
        } else {
            throw new Error('1612 ');
        }
    }
    member1538() {
        return this.member1503;
    }
    member1539() {
        return this.member1536;
    }
    member1494() {
        return this.member1280;
    }
    member1279() {
        this.member1536.member1279(this);
    }
    isLoaded() {
        if (this.member1536 === undefined || this.member1536 === null || this.member1280 === undefined) {
            return false;
        }
        return true;
    }
    member1541(b) {
        if (!this.member1537) {
            return false;
        }
        if (b) {
            this.member1537 = false;
        }
        return true;
    }
    destroy() {
        if (this.isLoaded()) {
            this.member1536.member1281(this);
        } else {
            RGBAImage.member1493(this);
        }
    }
    member1496(b) {
        this.member1536 = b;
        this.member1503 = b.getID();
        this.member1536.member1279(this);
        this.member1537 = true;
    }
}
