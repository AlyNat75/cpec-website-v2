// usage: swift scripts/trim-tight.swift <in> <out.png>
// Crops a logo to the box around its visible ink (ignores transparent and near-white pixels),
// keeping transparency, so logos can sit close together.
import AppKit
let a = CommandLine.arguments
guard let src = NSImage(contentsOfFile: a[1]),
      let cg = src.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("cannot read \(a[1])"); exit(1) }
let w = cg.width, h = cg.height
var px = [UInt8](repeating: 0, count: w * h * 4)
let ctx = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                    space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.draw(cg, in: CGRect(x: 0, y: 0, width: w, height: h))
var minX = w, minY = h, maxX = -1, maxY = -1
for y in 0..<h { for x in 0..<w {
  let i = (y * w + x) * 4
  let al = Int(px[i+3]); if al < 40 { continue }
  // un-premultiply to judge whiteness
  let r = Int(px[i]) * 255 / al, g = Int(px[i+1]) * 255 / al, b = Int(px[i+2]) * 255 / al
  if r > 235 && g > 235 && b > 235 { continue }
  if x < minX { minX = x }; if x > maxX { maxX = x }; if y < minY { minY = y }; if y > maxY { maxY = y }
}}
if maxX < 0 { print("empty \(a[1])"); exit(1) }
let pad = max(2, Int(Double(max(maxX - minX, maxY - minY)) * 0.01))
let x0 = max(0, minX - pad), y0 = max(0, minY - pad), x1 = min(w - 1, maxX + pad), y1 = min(h - 1, maxY + pad)
// bitmap rows are top-down in memory here
let crop = ctx.makeImage()!.cropping(to: CGRect(x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1))!
let rep = NSBitmapImageRep(cgImage: crop)
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
print("\(a[1].split(separator: "/").last!) \(w)x\(h) -> \(crop.width)x\(crop.height)")
