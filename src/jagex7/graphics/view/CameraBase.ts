// 858 bootstrap.bmk (module 291)
export function CameraBase(b?: any) {
    const c = {} as {
        rotation: (d?: any) => void;
        member3620: (d?: any) => void;
        member3621: (d?: any) => void;
        getViewMatrix: (d?: any) => void;
        getFieldOfView: () => number | undefined;
        getAspectRatio: (width: number, height: number) => number | undefined;
        translate?: (offset: ArrayLike<number>) => void;
        setPosition?: (position: ArrayLike<number>) => void;
        getPosition?: (dest: Float32Array) => void;
        rotate?: (rotation: ArrayLike<number>) => void;
        setOrientation?: (orientation: ArrayLike<number>) => void;
        member3625?: (dest: Float32Array) => void;
        getNear?: () => number;
        member3627?: (distance: number) => void;
        getDistanceForLOD?: () => number;
        member3629?: (distance: number) => void;
    };
    c.rotation = function (d) {};
    c.member3620 = function (d) {};
    c.member3621 = function (d) {};
    c.getViewMatrix = function (d) {};
    c.getFieldOfView = () => undefined;
    c.getAspectRatio = () => undefined;
    b = undefined;
    return c;
}
