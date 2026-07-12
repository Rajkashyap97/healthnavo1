// The site's signature visual: a colored tab peeking from a card's top edge,
// like a color-coded patient folder in a clinic's filing cabinet.
export default function FolderTag({ color = "#1D8A82" }) {
  return <span className="folder-tab" style={{ backgroundColor: color }} aria-hidden="true" />;
}
