export function Visual({
  digital = false,
  step = 0,
}: {
  digital?: boolean;
  step?: number;
}) {
  return (
    <div className={"instrument " + (digital ? "screen" : "")} aria-hidden>
      {digital ? (
        <div className="monitor">
          <b>Stok bengkel</b>
          <small> UNIT</small>
          <div className="plot">
            {[52, 76, 38, 55, 84, 68, 95].map((h, i) => (
              <i
                key={i}
                style={{
                  height: ((h + step * 4) % 82) + 18 + "%",
                  animationDelay: i * 0.065 + "s",
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="filterPart">
          <div />
          <b>FA–01</b>
        </div>
      )}
    </div>
  );
}
