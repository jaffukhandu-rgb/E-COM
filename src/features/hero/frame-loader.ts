import { frameIndex, frameUrl, type FrameSequence } from "./frame-config";

// Reserve one request for a missed frame while the other three look ahead.
const PREFETCH_SLOTS = 3;

export function createFrameLoader(
  sequence: FrameSequence,
  paint: (image: HTMLImageElement) => void,
) {
  const last = sequence.count - 1;
  const ahead = sequence.width > 1000 ? 10 : 7;
  // The look-ahead window plus three reverse frames, two endpoints, the
  // current target and the last painted frame always fit within this limit.
  const capacity = sequence.width > 1000 ? 18 : 14;
  const loaded = new Map<number, HTMLImageElement>();
  const pending = new Map<number, HTMLImageElement>();
  const failed = new Set<number>();
  const wanted = new Set<number>();
  let desired = -1;
  let drawn = -1;
  let direction = 1;
  let previousTime = 0;
  let velocity = 0;
  let latency = 0;
  let raf = 0;
  let disposed = false;
  let urgent: number | undefined;
  let settleTimer = 0;

  function draw() {
    raf = 0;
    let best = drawn;
    for (const index of loaded.keys()) {
      // A speculative frame may finish before a closer one. Don't jump
      // ahead of the playhead and then visibly rewind when that one arrives.
      if ((index - desired) * direction > 0 && !failed.has(desired)) continue;
      if (best < 0 || Math.abs(index - desired) < Math.abs(best - desired)) best = index;
    }
    if (best === drawn) return;
    paint(loaded.get(best)!);
    drawn = best;
  }

  function trim() {
    if (loaded.size <= capacity) return;
    // Keep both endpoints for reversals. Favour the current travel direction
    // while leaving recently passed frames available for a short backtrack.
    let victim = -1;
    let worst = -1;
    for (const index of loaded.keys()) {
      if (index === 0 || index === last || index === drawn || index === desired || wanted.has(index)) continue;
      const distance = (index - desired) * direction;
      const score = distance < 0 ? -distance * 1.5 : distance;
      if (score > worst) {
        victim = index;
        worst = score;
      }
    }
    loaded.delete(victim);
  }

  function cancel(index: number, image: HTMLImageElement) {
    pending.delete(index);
    if (urgent === index) urgent = undefined;
    image.onload = image.onerror = null;
    image.removeAttribute("src");
  }

  function request(index: number) {
    if (index < 0 || index > last || loaded.has(index) || failed.has(index)) return;
    const existing = pending.get(index);
    if (existing) {
      if (index === desired) existing.fetchPriority = "high";
      return;
    }
    const image = new Image();
    const started = performance.now();
    image.decoding = "async";
    image.fetchPriority = index === desired ? "high" : "low";
    pending.set(index, image);
    if (index === desired) urgent = index;
    image.onload = () => {
      if (disposed || pending.get(index) !== image) return;
      pending.delete(index);
      if (urgent === index) urgent = undefined;
      image.onload = image.onerror = null;
      latency = latency * .7 + (performance.now() - started) * .3;
      loaded.set(index, image);
      if (!raf && drawn !== desired) raf = requestAnimationFrame(draw);
      pump();
      trim();
    };
    image.onerror = () => {
      pending.delete(index);
      if (urgent === index) urgent = undefined;
      failed.add(index);
      pump();
    };
    image.src = frameUrl(sequence, index);
  }

  function pump() {
    if (disposed) return;
    const moving = performance.now() - previousTime < 100;
    // When scrolling outruns the connection, space out speculative requests.
    // Fill the intervening frames once the user slows down.
    const lead = moving ? Math.min(capacity, Math.round(velocity * latency)) : 0;
    const stride = Math.max(1, Math.ceil(lead / PREFETCH_SLOTS));
    const endpoint = direction > 0 ? last : 0;
    const remaining = Math.abs(endpoint - desired);
    wanted.clear();
    if (remaining <= ahead + lead * 2) wanted.add(endpoint);
    const offset = Math.min(lead, Math.floor(remaining / 2));
    for (let i = 1; i <= ahead; i++) {
      wanted.add(desired + direction * (offset + (i - 1) * stride + 1));
    }
    for (let i = 1; i <= 3; i++) wanted.add(desired - direction * i);
    // Preserve one live high-priority fetch during a fling. Continuously
    // replacing that fetch on every scroll event would starve slow connections.
    if (urgent === undefined || pending.has(desired)) request(desired);
    const limit = PREFETCH_SLOTS + (urgent === undefined ? 0 : 1);
    for (const index of wanted) {
      if (pending.size >= limit) break;
      request(index);
    }
  }

  function seek(progress: number) {
    const next = frameIndex(progress, sequence.count);
    if (next === desired || disposed) return;
    const now = performance.now();
    const delta = next - desired;
    const reversed = Math.sign(delta) !== direction;
    direction = Math.sign(delta);
    const speed = Math.abs(delta) / Math.max(16, now - previousTime);
    velocity = desired < 0 ? 0 : Math.min(.15, speed);
    previousTime = now;
    desired = next;
    if (reversed || Math.abs(delta) > 5) {
      for (const [index, image] of pending) {
        const distance = (index - next) * direction;
        if (distance < -2 || distance > capacity || (index === urgent && index !== next)) {
          cancel(index, image);
        }
      }
    }
    window.clearTimeout(settleTimer);
    if (!loaded.has(next) && urgent !== undefined && urgent !== next) {
      settleTimer = window.setTimeout(() => {
        if (loaded.has(desired) || pending.has(desired)) return;
        if (urgent !== undefined) cancel(urgent, pending.get(urgent)!);
        pump();
      }, 64);
    }
    // ScrollTrigger already aligns its updates with the display. Use the
    // exact cached frame now and coalesce asynchronous completions in draw().
    if (loaded.has(next)) {
      cancelAnimationFrame(raf);
      draw();
    } else if (!raf) {
      raf = requestAnimationFrame(draw);
    }
    pump();
  }

  return {
    seek,
    dispose() {
      disposed = true;
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(raf);
      for (const [index, image] of pending) cancel(index, image);
      loaded.clear();
    },
  };
}
