// Two independent homepage cameos: a delayed hello and a section visit on scroll.
(function () {
  "use strict";

  const trigger = document.querySelector("[data-spider-trigger]");
  const scene = document.querySelector("[data-spider-scene]");
  const section = document.querySelector("[data-spider-section]");
  if (!trigger || !scene || !section) return;

  const stage = scene.querySelector("[data-spider-stage]");
  const actor = scene.querySelector("[data-spider-actor]");
  const head = scene.querySelector("[data-spider-head]");
  const eyes = scene.querySelector("[data-spider-eyes]");
  const ropes = scene.querySelectorAll("[data-spider-rope]");
  const hands = scene.querySelectorAll("[data-hand]");
  const bubble = scene.querySelector("[data-spider-bubble]");
  const bubbleOutline = scene.querySelector("[data-spider-bubble-outline]");
  const caption = scene.querySelector("[data-spider-caption]");
  const status = document.querySelector("[data-spider-status]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const mix = (a, b, progress) => a + (b - a) * progress;
  const ease = progress => progress * progress * (3 - 2 * progress);
  const greeting = ["what’s up"];
  const glasses = ["cool glasses"];
  const missingDenis = ["Where’s Denis?"];
  const sectionHello = ["Oh, this is about me.", "Nice."];
  let frame = 0;
  let messageTimer = 0;
  let endTimer = 0;
  let queueTimer = 0;
  let introTimer = 0;
  let active = null;
  let introDue = false;
  let introPlayed = false;
  let sectionPlayed = false;
  let sectionVisible = false;
  let automaticCancelled = false;
  let captionKey = "";
  let bubbleHalfWidth = 60;

  function say(lines) {
    const key = lines.join("\n");
    if (key === captionKey) return;
    captionKey = key;
    caption.textContent = "";
    const height = lines.length * 17 + 12;
    bubbleHalfWidth = Math.max(56, Math.max(...lines.map(line => line.length)) * 3.5 + 12);
    bubbleOutline.setAttribute("d", `M${-bubbleHalfWidth} ${-height - 6} H${bubbleHalfWidth} V-6 H8 L0 4 L-5-6 H${-bubbleHalfWidth} Z`);
    lines.forEach(function (line, index) {
      const span = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
      span.setAttribute("x", "0");
      span.setAttribute("y", -height + 10 + index * 17);
      span.textContent = line;
      caption.appendChild(span);
    });
    status.textContent = lines.join(" ");
  }

  // Sweep a fixed-length rope between equal-height endpoints. Cosine timing
  // slows the rider at the high points and peaks directly under the pivot.
  function swing(from, to, y, progress) {
    const pivot = (from + to) / 2;
    const radius = Math.hypot(y + 80, pivot - from);
    const theta = Math.atan2(from - pivot, y + 80) * Math.cos(Math.PI * progress);
    return {
      x: pivot + radius * Math.sin(theta),
      y: radius * Math.cos(theta) - 80,
      tilt: -theta * Math.sin(Math.PI * progress) * 0.78,
      pivot
    };
  }

  function finish(resumeQueue = true) {
    if (!active) return;
    window.cancelAnimationFrame(frame);
    window.clearTimeout(messageTimer);
    window.clearTimeout(endTimer);
    active = null;
    scene.hidden = true;
    scene.dataset.phase = "idle";
    trigger.disabled = false;
    trigger.style.removeProperty("width");
    trigger.textContent = "Replay Spider-Man’s visit";
    status.textContent = "";
    if (resumeQueue) queueTimer = window.setTimeout(drainQueue, 450);
  }

  function drainQueue() {
    if (active || document.hidden || automaticCancelled) return;
    if (introDue && !introPlayed) play("intro");
    else if (sectionVisible && !sectionPlayed) play("section");
  }

  function sectionPosition(width, scale) {
    const box = section.getBoundingClientRect();
    if (box.left < 145) {
      const button = trigger.getBoundingClientRect();
      return {
        x: Math.min(width - 60, button.right + 64),
        y: button.top + button.height / 2 - 52 * scale,
        mirror: -1
      };
    }
    return {
      x: box.left - 94 * scale - 6,
      y: clamp(section.querySelector("h3").getBoundingClientRect().top - 39 * scale, 85, window.innerHeight - 150),
      mirror: 1
    };
  }

  function introPosition(width, height) {
    const portrait = document.querySelector(".home-photo--portrait").getBoundingClientRect();
    const visible = portrait.top < height && portrait.bottom > 0 && portrait.left < width && portrait.right > 0;
    const onLeft = portrait.left >= 120;
    return {
      x: visible ? clamp(onLeft ? portrait.left - 75 : portrait.right + 55, 70, width - 70) : width * 0.58,
      y: visible ? clamp(portrait.top + portrait.height * 0.18, 135, height - 200) : height * 0.3,
      look: visible && !onLeft ? -1 : 1,
      mirror: 1
    };
  }

  function play(kind) {
    if (active || document.hidden) return;
    window.clearTimeout(queueTimer);
    active = kind;
    if (kind === "intro") introPlayed = true;
    else sectionPlayed = true;
    trigger.disabled = true;
    captionKey = "";
    const compact = kind === "section" && section.getBoundingClientRect().left < 145;
    if (compact) {
      trigger.style.width = Math.min(170, window.innerWidth - 160) + "px";
      trigger.textContent = "…";
    }
    scene.hidden = false;
    scene.dataset.cameo = kind;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scale = width < 600 || compact ? 0.5 : 0.76;
    const introRest = introPosition(width, height);
    const portrait = document.querySelector(".home-photo--portrait").getBoundingClientRect();
    const introReply = portrait.bottom > 0 && portrait.top < height &&
      portrait.right > 0 && portrait.left < width ? glasses : missingDenis;
    stage.setAttribute("viewBox", `0 0 ${width} ${height}`);

    head.removeAttribute("transform");
    eyes.removeAttribute("transform");

    function draw(x, y, angle, mirror, lines) {
      actor.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${scale * mirror} ${scale})`);
      bubble.style.display = lines && !compact ? "" : "none";
      if (!lines) return;
      if (compact) {
        if (status.textContent !== lines[0]) {
          trigger.textContent = lines[0];
          status.textContent = lines[0];
        }
        return;
      }
      say(lines);
      const radians = angle * Math.PI / 180;
      const headX = x - Math.sin(radians) * 39 * scale;
      const headY = y + Math.cos(radians) * 39 * scale;
      const bubbleX = kind === "section" ? headX - 24 * mirror : headX - 25;
      bubble.setAttribute("transform", `translate(${clamp(bubbleX, bubbleHalfWidth + 8, width - bubbleHalfWidth - 8)} ${Math.max(70, headY - 48)})`);
    }

    // Rotate each arm about its shoulder and use its actual tip as the rope endpoint.
    function arm(index, pose, rotation, anchor, length = 1) {
      const side = index ? 1 : -1;
      const shoulder = 6 + side * 12;
      hands[index].setAttribute("transform", `translate(${shoulder} 68) rotate(${rotation * 180 / Math.PI})`);
      const rope = ropes[index];
      rope.style.display = length ? "" : "none";
      if (!length) return;
      const dx = (shoulder + side * 32 * Math.cos(rotation) + 64 * Math.sin(rotation)) * scale * pose.mirror;
      const dy = (68 + side * 32 * Math.sin(rotation) - 64 * Math.cos(rotation)) * scale;
      const x = pose.x + dx * Math.cos(pose.tilt) - dy * Math.sin(pose.tilt);
      const y = pose.y + dx * Math.sin(pose.tilt) + dy * Math.cos(pose.tilt);
      for (const line of rope.children) {
        line.setAttribute("x1", x);
        line.setAttribute("y1", y);
        line.setAttribute("x2", mix(x, anchor, length));
        line.setAttribute("y2", mix(y, -80, length));
      }
    }

    if (reducedMotion.matches) {
      scene.classList.add("spider-swing--still");
      scene.dataset.phase = "still";

      const rest = kind === "intro" ? introRest : sectionPosition(width, scale);
      arm(0, rest, -1, 0, 0);
      arm(1, rest, 0.5, 0, 0);
      draw(rest.x, rest.y, 0, rest.mirror, kind === "intro" ? greeting : sectionHello);
      if (kind === "intro") messageTimer = window.setTimeout(() => say(introReply), 1300);
      endTimer = window.setTimeout(finish, kind === "intro" ? 2900 : 2500);
      return;
    }

    scene.classList.remove("spider-swing--still");
    const start = performance.now();
    const entrance = 1350;
    const departure = entrance + (kind === "intro" ? 2800 : 2500);
    const exit = 1450;
    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= departure + exit) return finish();
      const intro = kind === "intro";
      const rest = intro ? introRest : sectionPosition(width, scale);
      const { mirror } = rest;
      const from = intro || mirror < 0 ? -110 : width + 110;
      const to = mirror > 0 ? width + 110 : -110;
      const incoming = clamp(elapsed / entrance, 0, 1);
      const outgoing = clamp((elapsed - departure) / exit, 0, 1);
      const entryArc = swing(from, rest.x, rest.y, incoming);
      const exitArc = swing(rest.x, to, rest.y, outgoing);
      const pose = outgoing ? exitArc : entryArc;
      pose.mirror = mirror;

      const reach = ease(clamp((elapsed - departure + 460) / 320, 0, 1));
      const cast = ease(clamp((elapsed - departure + 160) / 160, 0, 1));
      const release = ease(clamp((elapsed - departure) / 370, 0, 1));
      const settle = ease(clamp((elapsed - entrance + 120) / 340, 0, 1));
      const wave = intro ? Math.sin((elapsed - entrance) / 95) * settle * 0.18 : -0.56 * settle;
      arm(0, pose, -1.25 * (intro ? release : settle), entryArc.pivot - 38 * scale * mirror,
          intro ? 1 - ease(clamp((elapsed - departure) / 120, 0, 1)) : 1 - settle);
      arm(1, pose, (0.87 + wave) * (1 - reach), exitArc.pivot + 50 * scale * mirror, cast);

      const turn = ease(clamp((elapsed - entrance - (intro ? 1100 : 0)) / 240, 0, 1)) * (1 - reach);
      const look = intro ? rest.look : 1;
      head.setAttribute("transform", `rotate(${look * turn * 8} 0 39)`);
      eyes.setAttribute("transform", `translate(${look * turn * 4} 0)`);
      let lines = null;
      if (elapsed < entrance) scene.dataset.phase = "swing-in";
      else if (elapsed >= departure) scene.dataset.phase = "swing-away";
      else if (intro) {
        const looking = elapsed >= entrance + 1300;
        scene.dataset.phase = looking ? "glasses" : "greeting";
        lines = looking ? introReply : greeting;
      } else {
        scene.dataset.phase = "perched";
        lines = sectionHello;
      }
      draw(pose.x, pose.y, pose.tilt * 180 / Math.PI, mirror, lines);
      frame = window.requestAnimationFrame(tick);
    }
    tick(start);
  }

  trigger.hidden = false;
  trigger.addEventListener("click", () => play("section"));
  const observer = new IntersectionObserver(function (entries) {
    sectionVisible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.4;
    if (active === "section" && !sectionVisible) finish();
    drainQueue();
  }, { threshold: 0.4, rootMargin: "0px 0px -60px 0px" });
  observer.observe(section.getBoundingClientRect().left < 145 ? trigger : section);

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    automaticCancelled = true;
    window.clearTimeout(introTimer);
    window.clearTimeout(queueTimer);
    finish(false);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) finish(false);
    else drainQueue();
  });
  window.addEventListener("resize", () => finish());
  reducedMotion.addEventListener("change", () => finish());

  introTimer = window.setTimeout(function () {
    introDue = true;
    drainQueue();
  }, 6000);
})();
