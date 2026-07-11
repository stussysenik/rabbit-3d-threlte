<!--
  Koan.svelte — the reading layout shared by every lesson.

  Left: the live bunny (full-bleed). Right: the reading column — a mantra, the
  prose that teaches the math, and the controls that let you play with it.
  One koan = one idea = one screen.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import Stage from './Stage.svelte'

  let {
    n,
    title,
    mantra,
    accent = '#e8e2d6',
    pantone,
    fov = 32,
    cameraPosition = [3.2, 1.6, 4.4] as [number, number, number],
    autoRotate = true,
    ortho = false,
    zoom = 200,
    read,
    children,
  }: {
    n: string
    title: string
    mantra: string
    accent?: string
    pantone?: string
    fov?: number
    cameraPosition?: [number, number, number]
    autoRotate?: boolean
    ortho?: boolean
    zoom?: number
    read: Snippet
    children: Snippet
  } = $props()
</script>

<section class="koan" style="--accent:{accent}">
  <div class="view">
    <Stage {fov} position={cameraPosition} {autoRotate} {ortho} {zoom}>
      {@render children()}
    </Stage>
    {#if pantone}
      <figure class="swatch" style="--c:{accent}">
        <span class="chip"></span>
        <figcaption>{pantone}</figcaption>
      </figure>
    {/if}
  </div>

  <aside class="read">
    <div class="scroll">
      <div class="eyebrow"><span class="dot"></span> Koan {n}</div>
      <h1>{title}</h1>
      <p class="mantra">{mantra}</p>
      <div class="prose">
        {@render read()}
      </div>
    </div>
  </aside>
</section>

<style>
  .koan {
    display: grid;
    grid-template-columns: 1fr minmax(360px, 30vw);
    height: 100%;
    min-height: 0;
  }
  .view {
    position: relative;
    background:
      radial-gradient(120% 120% at 30% 25%, #1a1a1c 0%, #0b0b0d 70%);
    overflow: hidden;
  }
  .read {
    border-left: 1px solid var(--line);
    background: var(--paper);
    min-height: 0;
    overflow: hidden;
  }
  .scroll {
    height: 100%;
    overflow-y: auto;
    padding: clamp(1.5rem, 3.5vw, 3rem);
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-2);
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--accent);
  }
  h1 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(1.9rem, 3.4vw, 2.7rem);
    line-height: 1.05;
    margin: 0.6rem 0 0;
    letter-spacing: -0.01em;
  }
  .mantra {
    font-family: var(--serif);
    font-style: italic;
    font-size: 1.05rem;
    color: var(--ink-2);
    margin: 0.6rem 0 1.6rem;
    padding-bottom: 1.4rem;
    border-bottom: 1px solid var(--line);
  }

  /* Pantone-style swatch in the corner of the render. */
  .swatch {
    position: absolute;
    left: 1.4rem;
    bottom: 1.4rem;
    margin: 0;
    background: #fbfbf9;
    color: #111;
    width: 124px;
    box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.7);
  }
  .swatch .chip {
    display: block;
    height: 92px;
    background: var(--c);
  }
  .swatch figcaption {
    font-family: var(--mono);
    font-size: 0.62rem;
    letter-spacing: 0.04em;
    padding: 0.5rem 0.6rem 0.6rem;
    line-height: 1.3;
  }

  @media (max-width: 820px) {
    .koan {
      grid-template-columns: 1fr;
      grid-template-rows: 52vh 1fr;
    }
    .read {
      border-left: none;
      border-top: 1px solid var(--line);
    }
  }
</style>
