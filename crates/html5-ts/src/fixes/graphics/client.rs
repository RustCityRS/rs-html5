use crate::fixes::edit::edit;
use anyhow::{Result, ensure};

pub(super) fn client(src: &mut String) -> Result<()> {
    *src = edit("Client", src, |js| {
        let [canvas, id] = js.capture(r"(\w+) = document\.getElementById\((\w+)\);")?;
        let [init] = js.capture(r"(?s)(RT7Core\.\w+\(\{[^{}]*antialias: false,[^{}]*\}\);)")?;
        ensure!(
            init.contains(&format!("canvasElementID: {id},")),
            "unexpected game canvas"
        );
        let [lost] = js.capture(r"(\w+\.\w+\('webgl_context'\);)")?;
        let [quit] = js.capture(r"(ClientDebugTopBar\.\w+\(\);)")?;

        // Some clients also initialize a dummy renderer. Only present frames
        // from the WebGL path, using the canvas selected by this revision.
        let lookup = format!("{canvas} = document.getElementById({id});");
        js.replace(
            &lookup,
            &format!(
                r#"{lookup}
const displayOptions = new URLSearchParams(location.search);
const ssaa = displayOptions.get('ssaa');"#
            ),
        )?;
        let options = init.replace("antialias: false,", "antialias: false,\n    supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,");
        js.replace(
            init,
            &format!(
                r#"{options}
if (displayOptions.get('webgpu') !== '0') {{
    upscaler = new SharpUpscaler({canvas});
}}"#
            ),
        )?;

        let [state] = js.capture(r"(var \w+ = ClientState\.STARTUP;)")?;
        js.replace(state, &format!("{state}\nlet upscaler;"))?;
        js.replace(
            "GameActivityOverlay.mainDraw();",
            "GameActivityOverlay.mainDraw();\nupscaler?.present();",
        )?;
        for anchor in [lost, quit] {
            js.replace(
                anchor,
                &format!("upscaler?.destroy();\nupscaler = undefined;\n{anchor}"),
            )?;
        }
        Ok(())
    })?;
    Ok(())
}
