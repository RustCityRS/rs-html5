type WorkerName = 'CapabilitiesWorker' | 'AssetWorker' | 'AssetWorker2' | 'Js5Worker';

// Bun supplies the compiled scripts. Each worker retains its own global scope.
declare const CLIENT_WORKERS: Record<WorkerName, string>;

export function createClientWorker(name: WorkerName): Worker {
    const url = URL.createObjectURL(new Blob([CLIENT_WORKERS[name]], { type: 'text/javascript' }));
    try {
        return new Worker(url, { name });
    } finally {
        URL.revokeObjectURL(url);
    }
}
