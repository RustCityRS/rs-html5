//! Resize the login artwork after the client's own layout pass. Leave the
//! component's hidden flag intact for scripts and input handling.
use crate::fixes::edit::edit;
use anyhow::{Result, ensure};

pub(super) fn repair(source: &str) -> Result<String> {
    edit("InterfaceManager login", source, |js| {
        let [login] = js.capture(r"(\w+\.\w+\.getGraphicsDefaults\(\)\.getLoginInterface\(\))")?;
        // Only the top-level resize reads both canvas dimensions. The same
        // layout routine is also called for nested interfaces.
        let [layout] = js.capture(concat!(
            r"var (\w+) = function\(\w+, \w+, \w+, \w+\) \{\s+",
            r"\w+\(\w+\.getTopLevelComponents\(\), \w+, \w+, \w+\);\s+\};"
        ))?;
        let [call, root, width, height] = js.capture(&format!(
            r"function\(\w+\) \{{\s+(?:\w+ = \w+\.\w+\.\w+\(\);\s+){{2}}({layout}\((\w+), (\w+), (\w+), \w+\);)\s+\}}"
        ))?;
        js.replace(
            call,
            &format!("{call}\nif ({root}.getInterfaceID() === {login}) {{\n\tfitLoginBackground({root}, {width}, {height});\n}}"),
        )?;

        // Early clients call component.isHidden() directly and later ones
        // use a local predicate. Both precede the draw loop's X/Y offsets.
        let [hidden, component] = js.capture(concat!(
            r"(?s)for \([^\n]*\) \{\s+var \w+ = \w+\[\w+\];\s+",
            r"if \(\w+ === undefined \|\| \w+ === null\) \{\s+continue;\s+\}\s+",
            r"if \((\w+\.\w+\(\)|\w+\(\w+\))\) \{\s+continue;\s+\}\s+",
            r"var \w+ = \w+ \+ (\w+)\.getCurrentX\(\);\s+var \w+ = \w+ \+ \w+\.getCurrentY\(\);.*"
        ))?;
        ensure!(
            hidden.starts_with(&format!("{component}."))
                || hidden.ends_with(&format!("({component})")),
            "visibility test for a different component"
        );
        js.replace(
            hidden,
            &format!("{hidden} && !isWideLoginFooter({component}, {login})"),
        )
    })
}
