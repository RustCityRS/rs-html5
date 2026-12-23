export type WorkerName = 'CapabilitiesWorker' | 'AssetWorker' | 'AssetWorker2' | 'Js5Worker';

export function createClientWorker(name: WorkerName): Worker {
    const url = URL.createObjectURL(new Blob([import.meta.clientWorkers[name]], { type: 'text/javascript' }));
    try {
        return new Worker(url, { name });
    } finally {
        URL.revokeObjectURL(url);
    }
}
