<!--
  Koan 0 · The Form — a mesh, assembled one primitive at a time.

  This is the atomic walkthrough: we build the rabbit from nothing. A single
  point. Then all 1,839. Then the first triangle that joins three of them. Then
  every triangle (the wireframe). Then the normals that let light find the
  surface — first flat, then smoothed. Same numbers throughout; each step just
  reads a little more meaning out of them.
-->
<script lang="ts">
  import { T } from '@threlte/core'
  import { BufferGeometry, BufferAttribute } from 'three'
  import Koan from '../lib/Koan.svelte'
  import Bunny from '../lib/Bunny.svelte'
  import Slider from '../lib/Slider.svelte'
  import Steps, { type Step } from '../lib/Steps.svelte'
  import { bunny, stats } from '../lib/bunny'

  const geo = bunny()
  const P = geo.attributes.position.array as Float32Array // transformed positions
  const I = geo.index!.array // triangle indices

  // --- sub-geometries for the early steps, built from the shared data ---
  const at = (i: number): [number, number, number] => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]
  const vec = (i: number) => new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(at(i)), 3))

  const onePoint = vec(0)

  // The first triangle: three indices → three points → one filled face.
  const a = I[0], b = I[1], c = I[2]
  const triFace = new BufferGeometry().setAttribute(
    'position',
    new BufferAttribute(new Float32Array([...at(a), ...at(b), ...at(c)]), 3),
  )
  triFace.computeVertexNormals()
  const triPts = new BufferGeometry().setAttribute(
    'position',
    new BufferAttribute(new Float32Array([...at(a), ...at(b), ...at(c)]), 3),
  )

  let step = $state(0)
  let size = $state(0.02)

  const steps: Step[] = [
    {
      title: 'One point',
      math: 'positions[0] = (' + at(0).map((n) => n.toFixed(2)).join(', ') + ')',
      note: 'The smallest unit of form: a single location in space. Alone, it is just a coordinate.',
    },
    {
      title: `${stats.vertices.toLocaleString()} points`,
      math: `positions = [ (x,y,z) × ${stats.vertices.toLocaleString()} ]`,
      note: 'The full set. You can already read the rabbit in the cloud — but it is only a suggestion, with no surface.',
    },
    {
      title: 'One triangle',
      math: `cells[0] = (${a}, ${b}, ${c})`,
      note: 'Three indices point back into the cloud and say: weave these into a flat face. This is the atom of every 3D surface.',
    },
    {
      title: `${stats.triangles.toLocaleString()} triangles`,
      math: `cells = [ (a,b,c) × ${stats.triangles.toLocaleString()} ]`,
      note: 'Every triangle drawn as edges — the wireframe. The skin exists now, but it has no idea which way is “out”.',
    },
    {
      title: 'Flat normals',
      math: 'n = normalize( cross(b − a, c − a) )',
      note: 'Each face gets one normal from its own edges. Light can land — but the facets show, because the surface lies to us in flat patches.',
    },
    {
      title: 'Smooth normals',
      math: 'n(vertex) = normalize( Σ faceNormals )',
      note: 'Average the face normals meeting at each vertex and the lighting flows smoothly across them. The low-poly cloud now reads as a solid body.',
    },
  ]
</script>

<Koan
  n="00"
  title="The Form"
  mantra="Before light, before color — a list of points in the dark."
  accent="#d8d3c4"
>
  {#snippet children()}
    <T.AmbientLight intensity={0.55} />
    <T.DirectionalLight position={[4, 6, 4]} intensity={1.5} />

    {#if step === 0}
      <T.Points geometry={onePoint}>
        <T.PointsMaterial size={0.12} color="#d8d3c4" sizeAttenuation />
      </T.Points>
    {:else if step === 1}
      <T.Points geometry={geo}>
        <T.PointsMaterial {size} color="#f3efe2" sizeAttenuation />
      </T.Points>
    {:else if step === 2}
      <!-- the cloud, dimmed, plus the first triangle lit up -->
      <T.Points geometry={geo}>
        <T.PointsMaterial size={0.012} color="#3a3a3c" sizeAttenuation />
      </T.Points>
      <T.Mesh geometry={triFace} rotation={[0, -0.5, 0]}>
        <T.MeshBasicMaterial color="#d8b15a" side={2} transparent opacity={0.85} />
      </T.Mesh>
      <T.Points geometry={triPts} rotation={[0, -0.5, 0]}>
        <T.PointsMaterial size={0.12} color="#f3efe2" sizeAttenuation />
      </T.Points>
    {:else if step === 3}
      <Bunny>
        <T.MeshBasicMaterial color="#c8a96a" wireframe />
      </Bunny>
    {:else}
      <Bunny>
        <T.MeshStandardMaterial color="#e9e4d6" roughness={0.6} metalness={0} flatShading={step === 4} />
      </Bunny>
    {/if}
  {/snippet}

  {#snippet read()}
    <div class="prose">
      <p>
        This is the Stanford Bunny — the rabbit every graphics paper has rendered
        since 1994. It arrives in your program as nothing but two arrays, and we
        can build it back up from them one piece at a time.
      </p>
      <p>
        <span class="k">positions</span> holds
        <strong>{stats.vertices.toLocaleString()}</strong> points; <span class="k">cells</span>
        holds <strong>{stats.triangles.toLocaleString()}</strong> triangles, each
        just three numbers indexing into that cloud. Walk the steps below and
        watch the form emerge.
      </p>

      <Steps {steps} bind:index={step} label="Building the rabbit" />

      {#if step === 1}
        <div class="controls">
          <Slider label="point size" min={0.006} max={0.05} step={0.001} bind:value={size} />
        </div>
      {/if}
    </div>
  {/snippet}
</Koan>
