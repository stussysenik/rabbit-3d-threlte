/**
 * bunny.ts — The mesh, from first principles.
 *
 * A 3D model is not a magic file. It is *data*: a long list of points in
 * space (`positions`) and a list of triangles (`cells`) that say which three
 * points to weave together into a surface. That's the entire idea.
 *
 * The `bunny` package ships the iconic Stanford Bunny as exactly those two
 * raw arrays — nothing else. Everything you see rendered in these koans is
 * computed from these numbers. We turn them into a Three.js BufferGeometry,
 * compute smooth normals (the per-vertex "which way is out?" vectors that
 * lighting needs), then center and scale it to a friendly size.
 */
import { BufferGeometry, BufferAttribute, Vector3 } from 'three'
// @ts-expect-error — `bunny` ships untyped raw mesh data.
import bunnyData from 'bunny'

type Mesh = { positions: number[][]; cells: number[][] }

/** Build the bunny's BufferGeometry from raw {positions, cells} arrays. */
function build(): BufferGeometry {
  const { positions, cells } = bunnyData as Mesh
  const geo = new BufferGeometry()

  // positions: [[x,y,z], ...] → flat Float32Array [x,y,z, x,y,z, ...]
  const pos = new Float32Array(positions.length * 3)
  for (let i = 0; i < positions.length; i++) {
    pos[i * 3 + 0] = positions[i][0]
    pos[i * 3 + 1] = positions[i][1]
    pos[i * 3 + 2] = positions[i][2]
  }
  geo.setAttribute('position', new BufferAttribute(pos, 3))

  // cells: [[a,b,c], ...] → flat index array. Each triple is one triangle,
  // its three values pointing back into the positions list.
  const idx = new Uint32Array(cells.length * 3)
  for (let i = 0; i < cells.length; i++) {
    idx[i * 3 + 0] = cells[i][0]
    idx[i * 3 + 1] = cells[i][1]
    idx[i * 3 + 2] = cells[i][2]
  }
  geo.setIndex(new BufferAttribute(idx, 1))

  // Normals: averaged from the faces touching each vertex → smooth shading.
  geo.computeVertexNormals()

  // Normalize placement: centroid at the origin, longest side ≈ 2.4 units.
  geo.center()
  geo.computeBoundingBox()
  const size = new Vector3()
  geo.boundingBox!.getSize(size)
  const s = 2.4 / Math.max(size.x, size.y, size.z)
  geo.scale(s, s, s)
  geo.computeBoundingBox()

  return geo
}

// One shared geometry instance for every koan — built lazily on first use.
let cached: BufferGeometry | null = null
export const bunny = (): BufferGeometry => (cached ??= build())

// Handy facts for the prose (read straight off the source data).
export const stats = {
  vertices: (bunnyData as Mesh).positions.length,
  triangles: (bunnyData as Mesh).cells.length,
}
