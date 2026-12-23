// 858 bootstrap.bmk (module 291)
export class CameraBase {
    rotation(rotation: Float32Array) {}

    getViewDirection(direction: Float32Array) {}

    getCameraPosition(position: Float32Array) {}

    getViewMatrix(matrix: Float32Array) {}

    getFieldOfView(): number | undefined {
        return undefined;
    }

    getAspectRatio(width: number, height: number): number | undefined {
        return undefined;
    }
}
