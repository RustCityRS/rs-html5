// 858 bootstrap.bay (module 496)
export class SceneTimeOverride {
    private static time = -1;

    static setTime(value: number): void {
        SceneTimeOverride.time = value;
    }

    static getTime(): number {
        return SceneTimeOverride.time;
    }
}
