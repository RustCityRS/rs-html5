/// <reference types="@webgpu/types" />
// Adapted from rs-lazarus std/src/wgsl/sharpScale.wgsl. Limit interpolation to the
// edge of each source pixel so bitmap text stays sharp at fractional display scales.
const sharpScale = `
struct Sizes {
    src: vec2f,
    dst: vec2f,
};
@group(0) @binding(0) var linearSampler: sampler;
@group(0) @binding(1) var source: texture_2d<f32>;
@group(0) @binding(2) var<uniform> sizes: Sizes;

@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    var corners = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
    return vec4f(corners[i], 0, 1);
}

@fragment
fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let p = pos.xy * sizes.src / sizes.dst;
    let scale = max(sizes.dst / sizes.src, vec2f(1));
    let f = fract(p);
    let sharp = clamp(f * scale, vec2f(0), vec2f(0.5))
              + clamp((f - vec2f(1)) * scale + vec2f(0.5), vec2f(0), vec2f(0.5));
    return textureSample(source, linearSampler, (floor(p) + sharp) / sizes.src);
}
`;

interface Presenter {
    target: HTMLCanvasElement;
    context: GPUCanvasContext;
    pipeline: GPURenderPipeline;
    sampler: GPUSampler;
    sizes: GPUBuffer;
}

export class SharpUpscaler {
    private started = false;
    private destroyed = false;
    private device?: GPUDevice;
    private presenter?: Presenter;
    private image?: { texture: GPUTexture; group: GPUBindGroup };

    constructor(private readonly source: HTMLCanvasElement) {}

    private async initialize(gpu: GPU): Promise<void> {
        const adapter = await gpu.requestAdapter({ powerPreference: 'high-performance' });
        if (!adapter || this.destroyed) {
            return;
        }
        const device = await adapter.requestDevice();
        if (this.destroyed) {
            return device.destroy();
        }
        this.device = device;
        device.onuncapturederror = () => this.destroy();
        void device.lost.then(() => this.destroy());

        const format = gpu.getPreferredCanvasFormat();
        const module = device.createShaderModule({ code: sharpScale });
        const pipeline = await device.createRenderPipelineAsync({
            layout: 'auto',
            vertex: { module, entryPoint: 'vs' },
            fragment: { module, entryPoint: 'fs', targets: [{ format }] }
        });
        if (this.destroyed) {
            return;
        }

        const target = document.createElement('canvas');
        target.id = 'client-upscaled';
        target.setAttribute('aria-hidden', 'true');
        target.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
        const context = target.getContext('webgpu');
        if (!context) {
            return this.destroy();
        }
        context.configure({ device, format, alphaMode: 'opaque' });
        this.presenter = {
            target,
            context,
            pipeline,
            sampler: device.createSampler({ minFilter: 'linear', magFilter: 'linear' }),
            sizes: device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
        };
        this.source.addEventListener('webglcontextlost', this.hide);
    }

    private readonly hide = () => {
        this.presenter?.target.remove();
    };

    // Call before returning from the WebGL draw. The browser may discard the drawing buffer afterwards.
    present(): void {
        if (this.destroyed) {
            return;
        }
        const { width, height } = this.source;
        const dpr = window.devicePixelRatio || 1;
        const dstWidth = Math.round(width * dpr);
        const dstHeight = Math.round(height * dpr);
        if (!dstWidth || !dstHeight || (width === dstWidth && height === dstHeight) || !this.source.isConnected) {
            if (this.presenter?.target.isConnected) {
                this.hide();
            }
            return;
        }
        if (!this.started) {
            this.started = true;
            if (navigator.gpu) {
                void this.initialize(navigator.gpu).catch(() => this.destroy());
            }
        }
        const { device, presenter } = this;
        if (!device || !presenter) {
            return;
        }
        if (Math.max(width, height, dstWidth, dstHeight) > device.limits.maxTextureDimension2D) {
            return this.hide();
        }

        try {
            const { target, context, pipeline, sizes, sampler } = presenter;
            let resized = target.width !== dstWidth || target.height !== dstHeight;
            if (target.width !== dstWidth) {
                target.width = dstWidth;
            }
            if (target.height !== dstHeight) {
                target.height = dstHeight;
            }
            if (!this.image || this.image.texture.width !== width || this.image.texture.height !== height) {
                this.image?.texture.destroy();
                const texture = device.createTexture({
                    size: [width, height],
                    format: 'rgba8unorm',
                    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
                });
                const group = device.createBindGroup({
                    layout: pipeline.getBindGroupLayout(0),
                    entries: [
                        { binding: 0, resource: sampler },
                        { binding: 1, resource: texture.createView() },
                        { binding: 2, resource: { buffer: sizes } }
                    ]
                });
                this.image = { texture, group };
                resized = true;
            }
            if (resized) {
                device.queue.writeBuffer(sizes, 0, new Float32Array([width, height, dstWidth, dstHeight]));
            }
            const { texture, group } = this.image;
            device.queue.copyExternalImageToTexture({ source: this.source }, { texture }, [width, height]);
            const encoder = device.createCommandEncoder();
            const pass = encoder.beginRenderPass({
                colorAttachments: [{ view: context.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store' }]
            });
            pass.setPipeline(pipeline);
            pass.setBindGroup(0, group);
            pass.draw(3);
            pass.end();
            device.queue.submit([encoder.finish()]);
            if (!target.isConnected) {
                this.source.after(target);
            }
        } catch {
            this.destroy();
        }
    }

    destroy(): void {
        if (this.destroyed) {
            return;
        }
        this.destroyed = true;
        this.hide();
        this.source.removeEventListener('webglcontextlost', this.hide);
        this.presenter?.context.unconfigure();
        this.device?.destroy();
        this.presenter = undefined;
        this.image = undefined;
        this.device = undefined;
    }
}
