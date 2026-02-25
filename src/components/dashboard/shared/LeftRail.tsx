export function LeftRail() {
  return (
    <aside className="left-rail" aria-label="Primary navigation">
      <div className="rail-top">
        <div className="brand-mark">TF</div>
        <button className="rail-nav-button is-active" type="button">
          C
        </button>
      </div>
      <div className="rail-bottom">
        <button className="rail-icon" type="button" aria-label="Language">
          A
        </button>
        <button className="rail-icon" type="button" aria-label="Media">
          M
        </button>
        <button className="rail-icon" type="button" aria-label="Logout">
          L
        </button>
      </div>
    </aside>
  );
}
