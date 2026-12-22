// 858 bootstrap.bay (module 496)
export const SceneTimeOverride = {} as { init: typeof e; member8207: typeof c; member8208: typeof b };
let d = -1;
const e = function () {};
SceneTimeOverride.init = e;
const c = function (g) {
    d = g;
};
SceneTimeOverride.member8207 = c;
const b = function () {
    return d;
};
SceneTimeOverride.member8208 = b;
