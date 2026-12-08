import logoBrown from "../assets/logo-brown.webp";

/**
 * A quiet close in the site's footer gray. The copy deck has no footer text,
 * so this carries the logo only.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-mist py-14">
      <div className="wrap flex justify-center">
        <a href="#top" aria-label="Changes Wellness Center" className="block">
          <img
            src={logoBrown}
            alt=""
            width={617}
            height={175}
            loading="lazy"
            decoding="async"
            className="h-11 w-auto"
          />
        </a>
      </div>
    </footer>
  );
}
