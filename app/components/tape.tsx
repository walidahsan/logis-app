const words = ["Fragile", "This way up", "Kitchen", "Handle with care", "Bedroom 1", "Do not stack", "Books, sorry"];

/** Two strips of packing tape stuck across the page. Decoration only. */
export function Tape() {
  return (
    <div className="tape relative h-48 overflow-hidden sm:h-56" aria-hidden="true">
      <div className="absolute top-1/2 -left-[5%] h-12 w-[110%] -translate-y-1/2 rotate-[2.5deg] bg-[#a9713b]" />
      <div className="absolute top-1/2 -left-[5%] w-[110%] -translate-y-1/2 -rotate-2 bg-[#e3b57c] py-3 text-ink">
        <div className="tape-run flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex">
              {words.map((word) => (
                <span key={word} className="font-display border-r-2 border-dashed border-ink/40 px-8 text-2xl font-black whitespace-nowrap sm:text-3xl">
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
