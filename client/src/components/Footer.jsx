// Footer shown at bottom of every page
function Footer() {
  return (
    <footer
      className="px-6 py-4 text-sm bg-secondary"
      style={{
        // black
        color: "white",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">
        
        {/* Left side text */}
        <p>
          © {new Date().getFullYear()}{" "}
          <span style={{ color: "var(--color-primary)" }}>
            I.T HYDRAULIC
          </span>
          . All rights reserved.
        </p>

        {/* Right side small info */}
        <p className="text-xs text-gray-400">
          Hydraulic Hose & Fittings Master System
        </p>
      </div>
    </footer>
  );
}

export default Footer;
