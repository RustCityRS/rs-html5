// 858 bootstrap.bao (module 545)
export function InterfaceDefinition(d) {
    const e = {} as {
        getInterfaceID: () => any;
        member7327: () => any;
        getStaticComponent: (j?: any) => any;
        member7344: () => any;
        getTopLevelComponents: () => any;
        setTopLevelComponents: (j?: any) => void;
        getDisableClientPredictionsRollback: () => any;
        destroy: (k?: any) => void;
    };
    let g;
    e.getInterfaceID = function () {
        return g;
    };
    let staticComponents;
    e.member7327 = function () {
        return staticComponents;
    };
    e.getStaticComponent = function (j) {
        return staticComponents[j];
    };
    let h;
    e.member7344 = function () {
        return h;
    };
    let topLevelComponents;
    e.getTopLevelComponents = function () {
        return topLevelComponents;
    };
    e.setTopLevelComponents = function (j) {
        topLevelComponents = j;
    };
    let disableClientPredictionsRollback;
    e.getDisableClientPredictionsRollback = function () {
        return disableClientPredictionsRollback;
    };
    if (
        d.itf !== undefined &&
        d.member8675 !== undefined &&
        d.disableClientPredictionsRollback !== undefined &&
        d.member8677 !== undefined
    ) {
        g = d.itf;
        staticComponents = d.member8675;
        disableClientPredictionsRollback = d.disableClientPredictionsRollback;
        h = d.member8677;
        topLevelComponents = h;
    } else {
        throw new Error('1291 ');
    }
    e.destroy = function (k) {
        for (let j = 0; j < staticComponents.length; j++) {
            staticComponents[j].destroy(k);
        }
    };
    d = undefined;
    return e;
}
