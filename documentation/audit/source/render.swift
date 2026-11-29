// Make one PNG image from each page of a PDF, for a layout check.
// Usage: swift render.swift input.pdf output-folder
import PDFKit; import AppKit
let a = CommandLine.arguments
guard a.count == 3 else { print("Usage: swift render.swift input.pdf output-folder"); exit(1) }
guard let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { print("Cannot open the PDF: \(a[1])"); exit(1) }
print("pages", doc.pageCount)
for i in 0..<doc.pageCount {
  guard let p = doc.page(at: i) else { continue }
  let r = p.bounds(for: .mediaBox); let s: CGFloat = 1.3
  let img = NSImage(size: NSSize(width: r.width*s, height: r.height*s)); img.lockFocus()
  NSColor.white.set(); NSRect(x: 0, y: 0, width: r.width*s, height: r.height*s).fill()
  let ctx = NSGraphicsContext.current!.cgContext; ctx.scaleBy(x: s, y: s); p.draw(with: .mediaBox, to: ctx); img.unlockFocus()
  guard let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
        let png = rep.representation(using: .png, properties: [:]) else { print("Cannot make page \(i+1)"); exit(1) }
  do { try png.write(to: URL(fileURLWithPath: "\(a[2])/page\(i+1).png")) }
  catch { print("Cannot write to the folder: \(a[2])"); exit(1) }
}
