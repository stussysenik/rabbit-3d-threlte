<!--
  Steps.svelte — an atomic walkthrough.

  Some koans aren't a single idea but a *derivation*: the rabbit assembled one
  primitive at a time, or a vertex pushed through the camera pipeline one matrix
  at a time. This is the stepper that drives those journeys. It owns nothing but
  the current index (bindable, so the koan switches its visuals to match) and
  renders the math + a sentence for each step.
-->
<script lang="ts">
  export type Step = { title: string; math?: string; note?: string }

  let {
    steps,
    index = $bindable(0),
    label = 'Walkthrough',
  }: { steps: Step[]; index?: number; label?: string } = $props()

  const prev = () => (index = Math.max(0, index - 1))
  const next = () => (index = Math.min(steps.length - 1, index + 1))
</script>

<div class="steps">
  <div class="label">{label}</div>

  <div class="nav">
    <button class="arrow" onclick={prev} disabled={index === 0} aria-label="previous step">‹</button>
    <div class="dots">
      {#each steps as _, i}
        <button
          class="dot"
          class:done={i < index}
          class:cur={i === index}
          onclick={() => (index = i)}
          aria-label={`step ${i + 1}`}
        ></button>
      {/each}
    </div>
    <button class="arrow" onclick={next} disabled={index === steps.length - 1} aria-label="next step">›</button>
  </div>

  <div class="title">
    <span class="count">{String(index + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span>
    {steps[index].title}
  </div>

  {#if steps[index].math}
    <div class="code">{steps[index].math}</div>
  {/if}
  {#if steps[index].note}
    <p class="note">{steps[index].note}</p>
  {/if}
</div>

<style>
  .steps {
    margin: 1.4rem 0 0.4rem;
    padding-top: 1.2rem;
    border-top: 1px solid var(--line);
  }
  .label {
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-2);
    margin-bottom: 0.7rem;
  }
  .nav {
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }
  .arrow {
    appearance: none;
    background: none;
    border: 1px solid var(--line);
    border-radius: 50%;
    width: 30px;
    height: 30px;
    font-size: 1.1rem;
    line-height: 1;
    color: var(--ink);
    cursor: pointer;
    flex: none;
    transition: all 0.14s ease;
  }
  .arrow:hover:not(:disabled) {
    border-color: var(--accent);
    color: var(--accent);
  }
  .arrow:disabled {
    opacity: 0.3;
    cursor: default;
  }
  .dots {
    display: flex;
    gap: 0.45rem;
    flex: 1;
    align-items: center;
  }
  .dot {
    appearance: none;
    border: none;
    padding: 0;
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--line);
    cursor: pointer;
    transition: background 0.18s ease;
  }
  .dot.done {
    background: color-mix(in srgb, var(--accent) 55%, transparent);
  }
  .dot.cur {
    background: var(--accent);
  }
  .title {
    font-family: var(--serif);
    font-size: 1.15rem;
    margin: 1rem 0 0;
    line-height: 1.3;
  }
  .count {
    display: block;
    font-family: var(--mono);
    font-size: 0.66rem;
    letter-spacing: 0.12em;
    color: var(--ink-2);
    margin-bottom: 0.2rem;
  }
  .code {
    font-family: var(--mono);
    font-size: 0.78rem;
    line-height: 1.5;
    background: #14130d;
    color: #d9d4c4;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 0.7rem 0.85rem;
    overflow-x: auto;
    margin: 0.8rem 0 0;
    white-space: pre;
    -webkit-font-smoothing: auto;
  }
  .note {
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--ink);
    margin: 0.7rem 0 0;
  }
</style>
