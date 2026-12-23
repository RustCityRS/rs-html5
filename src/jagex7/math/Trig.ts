// 858 f.eiv, g.fow, bootstrap.bxt (module 81)
const angleBits = 14;
const angleCount = 1 << angleBits;
const radiansPerStep = (Math.PI * 2) / angleCount;
const sine = new Array<number>(angleCount);
const cosine = new Array<number>(angleCount);
for (let angle = 0; angle < angleCount; angle++) {
    sine[angle] = Math.floor(angleCount * Math.sin(angle * radiansPerStep));
    cosine[angle] = Math.floor(angleCount * Math.cos(angle * radiansPerStep));
}

export class Trig {
    static readonly member610 = angleBits;

    static sin(angle: number): number {
        return sine[angle];
    }

    static cos(angle: number): number {
        return cosine[angle];
    }
}
