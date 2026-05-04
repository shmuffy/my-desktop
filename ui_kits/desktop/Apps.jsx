/* global React */

const SAMPLE_OWNER = { name: "Owner" };

/* ---------- shared bits ---------- */
const sidebarPanel = {
  background: "linear-gradient(180deg,#7da2ce 0%,#4d76a3 100%)",
  color: "#fff",
  padding: 8,
  width: 160,
  flexShrink: 0,
  font: "11px Tahoma",
};
const panelCard = {
  background: "rgba(255,255,255,0.92)",
  color: "#000",
  borderRadius: 4,
  padding: 8,
  marginBottom: 8,
};
const panelTitle = {
  color: "#1c3f80", font: "700 11px Tahoma",
  padding: "4px 6px", display: "flex", alignItems: "center", gap: 6,
  cursor: "default",
};
const addrBar = {
  display: "flex", alignItems: "center", gap: 6,
  padding: "4px 8px", borderTop: "1px solid #fff", borderBottom: "1px solid #aca899",
  background: "#ece9d8", font: "11px Tahoma",
};
const sunken = {
  background: "#fff",
  border: "1px solid",
  borderColor: "#404040 #fff #fff #404040",
  boxShadow: "inset 1px 1px 0 #808080",
  padding: "2px 5px",
  font: "11px Tahoma",
  outline: "none",
  flex: 1,
};
const xpBtn = {
  font: "11px Tahoma", background: "#efede0",
  border: "1px solid", borderColor: "#fff #404040 #404040 #fff",
  boxShadow: "inset 1px 1px 0 #fff, inset -1px -1px 0 #808080",
  padding: "3px 12px", minWidth: 75, cursor: "default",
};

function Toolbar({ children }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6, padding: "3px 6px",
      background: "#ece9d8", borderBottom: "1px solid #aca899",
      font: "11px Tahoma",
    }}>{children}</div>
  );
}
function ShellTile({ icon, name, sub, onOpen, size = 32 }) {
  const [hov, setHov] = React.useState(false);
  return (
    <div
      onDoubleClick={onOpen}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 8, padding: "4px 6px",
        background: hov ? "#d3e5fa" : "transparent",
        cursor: "default",
      }}
    >
      <img src={`../../assets/icons/${icon}`} style={{ width: size, height: size, imageRendering: "pixelated" }}/>
      <div>
        <div style={{ fontSize: 12, color: "#000" }}>{name}</div>
        {sub && <div style={{ fontSize: 11, color: "#666" }}>{sub}</div>}
      </div>
    </div>
  );
}

/* ---------- My Computer ---------- */
function MyComputerApp({ onOpen }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 360, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Search</span><span>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="My Computer" readOnly style={sunken}/>
        <button style={xpBtn}>Go</button>
      </div>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <div style={sidebarPanel}>
          <div style={{ ...panelCard }}>
            <div style={panelTitle}>System Tasks ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>View system information</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Add or remove programs</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Change a setting</div>
          </div>
          <div style={panelCard}>
            <div style={panelTitle}>Other Places ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>My Network Places</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>My Documents</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Control Panel</div>
          </div>
        </div>
        <div style={{ flex: 1, background: "#fff", padding: 12, overflow: "auto" }}>
          <div style={{ font: "700 11px Tahoma", color: "#1c3f80", borderBottom: "1px solid #aca899", paddingBottom: 4, marginBottom: 6 }}>
            Files Stored on This Computer
          </div>
          <ShellTile icon="folder.svg" name="Shared Documents" />
          <ShellTile icon="my-documents.svg" name="Owner's Documents" onOpen={() => onOpen("mydocs")}/>
          <div style={{ font: "700 11px Tahoma", color: "#1c3f80", borderBottom: "1px solid #aca899", padding: "8px 0 4px", marginTop: 6 }}>
            Hard Disk Drives
          </div>
          <ShellTile icon="my-computer.svg" name="Local Disk (C:)" sub="32.4 GB free of 74.5 GB" />
          <div style={{ font: "700 11px Tahoma", color: "#1c3f80", borderBottom: "1px solid #aca899", padding: "8px 0 4px", marginTop: 6 }}>
            Devices with Removable Storage
          </div>
          <ShellTile icon="my-computer.svg" name="3½ Floppy (A:)" />
          <ShellTile icon="my-computer.svg" name="CD Drive (D:)" />
        </div>
      </div>
    </div>
  );
}

/* ---------- My Documents ---------- */
function MyDocumentsApp({ onOpen }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 340, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Search</span><span>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="C:\\Documents and Settings\\Owner\\My Documents" readOnly style={sunken}/>
      </div>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <div style={sidebarPanel}>
          <div style={panelCard}>
            <div style={panelTitle}>File and Folder Tasks ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Make a new folder</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Publish to the Web</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Share this folder</div>
          </div>
          <div style={panelCard}>
            <div style={panelTitle}>Other Places ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Desktop</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>My Computer</div>
          </div>
        </div>
        <div style={{ flex: 1, background: "#fff", padding: 12, overflow: "auto" }}>
          <ShellTile icon="image.svg" name="My Pictures" onOpen={() => onOpen("mypics")}/>
          <ShellTile icon="folder.svg" name="My Music" />
          <ShellTile icon="folder.svg" name="My Videos" />
        </div>
      </div>
    </div>
  );
}

/* ---------- My Pictures ---------- */
function MyPicturesApp() {
  const tiles = ["image.svg","image.svg","image.svg","image.svg","image.svg","image.svg"];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 340, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Search</span><span>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="C:\\Documents and Settings\\Owner\\My Documents\\My Pictures" readOnly style={sunken}/>
      </div>
      <div style={{ flex: 1, background: "#fff", padding: 12, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, overflow: "auto" }}>
        {tiles.map((t,i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{
              width: 96, height: 72,
              border: "1px solid #aca899", padding: 2, background: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #cccccc",
            }}>
              <img src={`../../assets/icons/${t}`} style={{ width: 48, height: 48, imageRendering: "pixelated" }}/>
            </div>
            <span style={{ fontSize: 11 }}>Sample {String(i+1).padStart(2,"0")}.bmp</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- My Network Places ---------- */
function MyNetworkApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 320, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="My Network Places" readOnly style={sunken}/>
      </div>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <div style={sidebarPanel}>
          <div style={panelCard}>
            <div style={panelTitle}>Network Tasks ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Add a network place</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>View network connections</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Set up a home network</div>
          </div>
        </div>
        <div style={{ flex: 1, background: "#fff", padding: 12, overflow: "auto" }}>
          <div style={{ color: "#666", fontSize: 12 }}>The list of network places is empty.</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Internet Explorer ---------- */
function InternetExplorerApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 400, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>✕ Stop</span><span>↻ Refresh</span><span>⌂ Home</span>
        <span style={{ marginLeft: 12 }}>Search</span><span>Favorites</span><span>History</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="http://www.example.com/" readOnly style={sunken}/>
        <button style={xpBtn}>Go</button>
      </div>
      <div style={{ flex: 1, background: "#fff", padding: 16, overflow: "auto" }}>
        <h1 style={{ font: "700 22px 'Times New Roman', serif", margin: "0 0 8px" }}>Welcome</h1>
        <p style={{ fontSize: 13 }}>This is a placeholder home page.</p>
        <p style={{ fontSize: 12, color: "#666" }}>
          Internet connectivity is simulated for this desktop demo. Replace this content
          with your own portal page if desired.
        </p>
        <ul style={{ fontSize: 12, color: "#0058e6" }}>
          <li><span style={{ textDecoration: "underline" }}>News</span></li>
          <li><span style={{ textDecoration: "underline" }}>Mail</span></li>
          <li><span style={{ textDecoration: "underline" }}>Search</span></li>
        </ul>
      </div>
      <div style={{
        background: "#ece9d8", borderTop: "1px solid #fff",
        boxShadow: "inset 0 1px 0 #aca899",
        font: "11px Tahoma", padding: "3px 8px",
        display: "flex", justifyContent: "space-between",
      }}>
        <span>Done</span>
        <span>Internet</span>
      </div>
    </div>
  );
}

/* ---------- Recycle Bin ---------- */
function RecycleBinApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 260, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="Recycle Bin" readOnly style={sunken}/>
      </div>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <div style={sidebarPanel}>
          <div style={panelCard}>
            <div style={panelTitle}>Recycle Bin Tasks ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Empty the Recycle Bin</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Restore all items</div>
          </div>
        </div>
        <div style={{ flex: 1, background: "#fff", padding: 24, textAlign: "center" }}>
          <img src="../../assets/icons/recycle-bin.svg" style={{ width: 64, height: 64, imageRendering: "pixelated" }}/>
          <p style={{ fontSize: 13, marginTop: 12 }}>The Recycle Bin is empty.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Control Panel ---------- */
function ControlPanelApp() {
  const cats = [
    { icon: "control-panel.svg", name: "Appearance and Themes" },
    { icon: "my-network-places.svg", name: "Network and Internet Connections" },
    { icon: "my-computer.svg", name: "Performance and Maintenance" },
    { icon: "image.svg", name: "Printers and Other Hardware" },
    { icon: "my-documents.svg", name: "User Accounts" },
    { icon: "globe.svg", name: "Date, Time, Language, and Regional Options" },
    { icon: "doc.svg", name: "Accessibility Options" },
    { icon: "mail.svg", name: "Add or Remove Programs" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 360, color: "#000" }}>
      <Toolbar>
        <span>← Back</span><span>→</span><span>↑ Up</span>
        <span style={{ marginLeft: 12 }}>Search</span><span>Folders</span>
      </Toolbar>
      <div style={addrBar}>
        <span>Address</span>
        <input value="Control Panel" readOnly style={sunken}/>
      </div>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <div style={sidebarPanel}>
          <div style={panelCard}>
            <div style={panelTitle}>See Also ▾</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Windows Update</div>
            <div style={{ padding: "2px 8px", fontSize: 11, color: "#1c3f80" }}>Help and Support</div>
          </div>
        </div>
        <div style={{ flex: 1, background: "#fff", padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, overflow: "auto" }}>
          {cats.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "default" }}>
              <img src={`../../assets/icons/${c.icon}`} style={{ width: 40, height: 40, imageRendering: "pixelated" }}/>
              <span style={{ fontSize: 12, color: "#0058e6" }}>{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Notepad ---------- */
function NotepadApp() {
  return (
    <div style={{ background: "#fff", height: 280, padding: 0 }}>
      <textarea
        defaultValue=""
        style={{
          width: "100%", height: "100%", boxSizing: "border-box",
          border: 0, outline: "none", padding: 8, resize: "none",
          font: "12px 'Lucida Console', Consolas, monospace",
        }}
      />
    </div>
  );
}

/* ---------- Command Prompt ---------- */
function TerminalApp() {
  const [history, setHistory] = React.useState([
    "XP Desktop Demo Shell [Version 1.0]",
    "Type 'help' for a list of commands.",
    "",
  ]);
  const [val, setVal] = React.useState("");
  const ref = React.useRef(null);

  function onKey(e) {
    if (e.key !== "Enter") return;
    const cmd = val.trim();
    let out = [];
    if (cmd === "help")        out = ["Type a command. Try: dir, ver, whoami, cls, exit"];
    else if (cmd === "ver")    out = ["", "XP Desktop Demo Shell [Version 1.0]"];
    else if (cmd === "dir")    out = [" Volume in drive C has no label.", " Volume Serial Number is XXXX-XXXX", "", " Directory of C:\\Documents and Settings\\Owner", "", "<DIR>          My Documents", "<DIR>          Desktop", "       0 File(s)", "       2 Dir(s)"];
    else if (cmd === "whoami") out = ["xp\\owner"];
    else if (cmd === "cls")    { setHistory([]); setVal(""); return; }
    else if (cmd === "")       out = [];
    else                       out = [`'${cmd}' is not recognized as an internal or external command,`, "operable program or batch file."];
    setHistory((h) => [...h, `C:\\Documents and Settings\\Owner>${cmd}`, ...out, ""]);
    setVal("");
    setTimeout(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, 0);
  }

  return (
    <div ref={ref} onClick={() => document.getElementById("cmdline")?.focus()}
      style={{ background: "#000", color: "#c0c0c0", font: "13px 'Lucida Console', Consolas, monospace", padding: 8, height: 280, overflow: "auto" }}>
      {history.map((h, i) => <div key={i} style={{ whiteSpace: "pre" }}>{h}</div>)}
      <div style={{ display: "flex" }}>
        <span style={{ whiteSpace: "pre" }}>C:\Documents and Settings\Owner&gt;</span>
        <input id="cmdline" autoFocus value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={onKey}
          style={{ flex: 1, background: "transparent", border: "none", color: "#c0c0c0", outline: "none",
            font: "13px 'Lucida Console', Consolas, monospace" }}/>
      </div>
    </div>
  );
}

/* ---------- Run dialog ---------- */
function RunApp({ onClose }) {
  const [val, setVal] = React.useState("");
  return (
    <div style={{ padding: 14, color: "#000", width: 340 }}>
      <div style={{ display: "flex", gap: 12, marginBottom: 10 }}>
        <img src="../../assets/icons/my-computer.svg" style={{ width: 32, height: 32, imageRendering: "pixelated" }}/>
        <p style={{ fontSize: 11, margin: 0, lineHeight: 1.4 }}>
          Type the name of a program, folder, document, or Internet resource, and Windows will open it for you.
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: 11 }}>Open:</span>
        <input value={val} onChange={(e) => setVal(e.target.value)} style={{ ...sunken, padding: "3px 5px" }}/>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6 }}>
        <button style={xpBtn} onClick={onClose}>OK</button>
        <button style={xpBtn} onClick={onClose}>Cancel</button>
        <button style={xpBtn}>Browse...</button>
      </div>
    </div>
  );
}

window.MyComputerApp = MyComputerApp;
window.MyDocumentsApp = MyDocumentsApp;
window.MyPicturesApp = MyPicturesApp;
window.MyNetworkApp = MyNetworkApp;
window.InternetExplorerApp = InternetExplorerApp;
window.RecycleBinApp = RecycleBinApp;
window.ControlPanelApp = ControlPanelApp;
window.NotepadApp = NotepadApp;
window.TerminalApp = TerminalApp;
window.RunApp = RunApp;
window.SAMPLE_OWNER = SAMPLE_OWNER;
