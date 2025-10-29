const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 要素のインデックスを取得
        const images = document.querySelectorAll(".js-slide-in-image");
        const index = Array.from(images).indexOf(entry.target);
        // インデックス × 200ms の遅延
        const delay = index * 200;
        setTimeout(() => {
          animateSlideIn(entry.target, index);
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -40% 0px",
  }
);

const images = document.querySelectorAll(".js-slide-in-image");
images.forEach((img) => observer.observe(img));

function animateSlideIn(element, index) {
  const clipPath = document.querySelector(`#slideClipPath${index} path`);
  const img = element.querySelector("img");
  let progress = 0;
  const duration = 1000;
  const startTime = performance.now();
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    progress = Math.min(elapsed / duration, 1);
    // イージング関数（ease-out）
    const eased = 1 - Math.pow(1 - progress, 3);
    // 表示する高さ（下から上へ）
    const y = 1 - eased;
    // 波の振幅（最初大きく、徐々に小さく、逆向き）
    const waveAmplitude = 0.9 * (1 - eased);
    // 波のY座標（制御点を下に）
    const waveY = y - waveAmplitude;
    // パスを更新: 下から波打ちながら上昇
    const pathD = `M 0 1 L 1 1 L 1 ${y} Q 0.5 ${waveY} 0 ${y} Z`;
    clipPath.setAttribute("d", pathD);

    // opacityも0から1へ
    img.style.opacity = eased;

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // アニメーション完了時は完全な矩形に
      clipPath.setAttribute("d", "M 0 0 Q 0.5 0 1 0 L 1 1 Q 0.5 1 0 1 Z");
      img.style.opacity = 1;
    }
  }
  requestAnimationFrame(animate);
}
