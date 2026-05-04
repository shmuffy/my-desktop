/* global React */

function StartMenu({ owner, onPick, onClose }) {
  React.useEffect(() => {
    function k(e) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  // Left column: pinned + frequently-used programs
  const leftPinned = [
    { id: "ie",       icon: "internet-explorer.svg", label: "Internet",      sub: "Internet Explorer" },
    { id: "notepad",  icon: "mail.svg",              label: "E-mail",        sub: "Outlook Express" },
  ];
  const leftFrequent = [
    { id: "notepad",  icon: "notepad.svg",     label: "Notepad" },
    { id: "cmd",      icon: "terminal.svg",    label: "Command Prompt" },
    { id: "mypics",   icon: "image.svg",       label: "Paint" },
    { id: "ie",       icon: "media-player.svg", label: "Windows Media Player" },
  ];

  // Right column: shell shortcuts
  const right = [
    { id: "mydocs",       icon: "my-documents.svg",      label: "My Documents" },
    { id: "mypics",       icon: "image.svg",             label: "My Pictures" },
    { id: "mycomputer",   icon: "my-computer.svg",       label: "My Computer" },
    { sep: true },
    { id: "controlpanel", icon: "control-panel.svg",     label: "Control Panel" },
    { id: "mynet",        icon: "my-network-places.svg", label: "Connect To",   chevron: true },
    { id: "controlpanel", icon: "globe.svg",             label: "Printers and Faxes" },
    { sep: true },
    { id: null,           icon: "doc.svg",               label: "Help and Support" },
    { id: null,           icon: "globe.svg",             label: "Search" },
    { id: "run",          icon: "my-computer.svg",       label: "Run..." },
  ];

  const Item = ({ item, large }) => {
    const [hov, setHov] = React.useState(false);
    if (item.sep) return <div style={{ height: 1, background: "#aca899", margin: "4px 8px", boxShadow: "0 1px 0 #fff" }}/>;
    return (
      <div
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        onClick={() => { if (item.id) { onPick(item.id); onClose(); } }}
        style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: large ? "5px 12px" : "4px 12px",
          font: "11px Tahoma, sans-serif",
          color: hov && item.id ? "#fff" : "#000",
          background: hov && item.id ? "#316ac5" : "transparent",
          cursor: "default",
          position: "relative",
        }}
      >
        <img src={`../../assets/icons/${item.icon}`} alt="" style={{
          width: large ? 32 : 24, height: large ? 32 : 24, imageRendering: "pixelated"
        }}/>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
          <span style={{ fontWeight: large ? 700 : 400, fontSize: large ? 12 : 11 }}>{item.label}</span>
          {item.sub && <span style={{ fontSize: 10, color: hov ? "#dbe8ff" : "#444" }}>{item.sub}</span>}
        </div>
        {item.chevron && <span style={{ position: "absolute", right: 8 }}>▶</span>}
      </div>
    );
  };

  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      style={{
        position: "absolute", left: 0, bottom: 30,
        width: 386, zIndex: 9999,
        background: "#fff",
        border: "1px solid #003c9d",
        borderBottom: "none",
        borderRadius: "8px 8px 0 0",
        boxShadow: "2px -2px 0 rgba(0,0,0,.4)",
        fontFamily: "Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
        overflow: "hidden",
      }}
    >
      {/* Header — user avatar + name on Luna gradient */}
      <div style={{
        background: "linear-gradient(180deg,#0058e6 0%,#3f8cf3 50%,#1f66d9 100%)",
        color: "#fff", padding: "8px 12px",
        display: "flex", alignItems: "center", gap: 10,
        textShadow: "1px 1px 0 rgba(0,0,0,.4)",
        borderBottom: "2px solid #ffb300",
      }}>
        <div style={{
          width: 42, height: 42,
          background: "#c00",
          border: "2px solid #fff",
          imageRendering: "pixelated",
          backgroundImage: "url('../../assets/logo-8x8.svg')",
          backgroundColor: "#a4221a",
          backgroundSize: "70%", backgroundPosition: "center", backgroundRepeat: "no-repeat",
          borderRadius: 3,
        }}/>
        <div style={{ font: "700 14px Tahoma" }}>{owner || "Owner"}</div>
      </div>

      {/* Two columns */}
      <div style={{ display: "flex" }}>
        <div style={{ flex: 1, background: "#fff", padding: "6px 0" }}>
          {leftPinned.map((i, k) => <Item key={`p${k}`} item={i} large />)}
          <div style={{ height: 1, background: "#aca899", margin: "4px 8px", boxShadow: "0 1px 0 #fff" }}/>
          {leftFrequent.map((i, k) => <Item key={`f${k}`} item={i} />)}
        </div>
        <div style={{ flex: 1, background: "#d3e5fa", padding: "6px 0", borderLeft: "1px solid #aca899" }}>
          {right.map((i, k) => <Item key={`r${k}`} item={i} />)}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: "linear-gradient(180deg,#3f8cf3 0%,#1f66d9 100%)",
        color: "#fff",
        font: "11px Tahoma",
        padding: "8px 14px",
        display: "flex", justifyContent: "flex-end", gap: 24,
        textShadow: "1px 1px 0 rgba(0,0,0,.4)",
        borderTop: "1px solid #003c9d",
      }}>
        <span style={{ cursor: "default", display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{
            display: "inline-block", width: 16, height: 16,
            background: "#ffb300", borderRadius: 2,
            border: "1px solid #aa7700",
            position: "relative",
          }}>
            <span style={{ position: "absolute", inset: 3, background: "#fff", borderRadius: 1 }}/>
          </span>
          Log Off
        </span>
        <span style={{ cursor: "default", display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{
            display: "inline-block", width: 16, height: 16,
            background: "#c42b1c", borderRadius: 2,
            border: "1px solid #5a0e07",
            position: "relative",
          }}>
            <span style={{ position: "absolute", left: 7, top: 2, width: 2, height: 8, background: "#fff" }}/>
          </span>
          Turn Off Computer
        </span>
      </div>
    </div>
  );
}

window.StartMenu = StartMenu;
