/* global React */

function DesktopIcon({ icon, label, selected, onSelect, onOpen }) {
  return (
    <div
      onMouseDown={(e) => { e.stopPropagation(); onSelect(); }}
      onDoubleClick={onOpen}
      style={{
        width: 75,
        padding: "4px 2px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        cursor: "default",
        userSelect: "none",
        font: "11px Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
        color: "#fff",
        textShadow: "1px 1px 0 rgba(0,0,0,.7)",
      }}
    >
      <img
        src={`../../assets/icons/${icon}`}
        alt=""
        style={{
          width: 32,
          height: 32,
          imageRendering: "pixelated",
          filter: selected ? "url(#xp-select)" : "none",
          opacity: selected ? 0.85 : 1,
        }}
      />
      <span
        style={{
          textAlign: "center",
          lineHeight: 1.15,
          padding: "1px 3px",
          background: selected ? "#316ac5" : "transparent",
          outline: selected ? "1px dotted #fff" : "none",
          outlineOffset: -1,
          maxWidth: 70,
        }}
      >
        {label}
      </span>
    </div>
  );
}

window.DesktopIcon = DesktopIcon;
