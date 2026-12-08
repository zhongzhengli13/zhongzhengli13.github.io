<div class="research-list">
  <article class="research-entry" id="perceptive-box-traversal">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a bipedal robot" aria-label="Play the bipedal box traversal test video">
          <img src="static/assets/img/research/box-traversal.jpg" width="852" height="480" alt="A bipedal robot using its arms for support as it traverses two adjacent boxes" loading="lazy" decoding="async">
        </button>
      </div>
      <figcaption>Box traversal test, frame from my video</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perceptive Box Traversal with a Bipedal Robot</h3>
      <p>I am testing perception and locomotion control for a bipedal robot to traverse box obstacles. This project is currently in the testing stage.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a bipedal robot">Watch test video</button>
        <a href="https://www.bilibili.com/video/BV19dsz6eEtQ/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Objective</dt><dd>Combine terrain perception with locomotion control so a bipedal robot can climb over and traverse elevated box obstacles.</dd></div>
        <div><dt>Current progress</dt><dd>Initial policy tests and hardware trials are underway, with ongoing work on traversal stability and motion smoothness.</dd></div>
      </dl></details>
    </div>
  </article>
  <article class="research-entry">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV1Xubj6GEFr" data-video-title="Perceptive locomotion across multiple terrains" aria-label="Play the multi-terrain perceptive locomotion video">
          <img src="static/assets/img/research/terrain-walking.jpg" width="640" height="360" alt="Video frame of the bipedal robot walking on indoor terrain platforms" loading="lazy" decoding="async">
        </button>
        <button type="button" data-research-video="BV1Eh8X6oEHT" data-video-title="Real-robot stair ascent and descent" aria-label="Play the real-robot stair ascent and descent video">
          <img src="static/assets/img/research/stair-walking.jpg" width="640" height="360" alt="Video frame of the bipedal robot stepping onto outdoor stairs" loading="lazy" decoding="async">
        </button>
      </div>
      <figcaption>Multi-terrain walking and stairs, frames from my videos</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perception-Integrated Bipedal Locomotion</h3>
      <p>I train bipedal locomotion policies with reinforcement learning and perception, then test them on the real robot over varied terrain and stairs.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV1Xubj6GEFr" data-video-title="Perceptive locomotion across multiple terrains">Multi-terrain demo</button>
        <button type="button" data-research-video="BV1Eh8X6oEHT" data-video-title="Real-robot stair ascent and descent">Stair demo</button>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Approach</dt><dd>Train locomotion policies with reinforcement learning, integrate perception, and iterate through deployment and debugging on the real robot.</dd></div>
        <div><dt>My contribution</dt><dd>I carried out the full workflow from policy training to real-robot deployment and debugging. I received assistance during the initial debugging stage and independently handled subsequent debugging and iterations.</dd></div>
        <div><dt>Demo notes</dt><dd>The multi-terrain video shows continuous terrain transitions (as noted in the video description, a hardware leg issue introduces slight wobble and drift). The stair video demonstrates foot placement and balance during ascent and descent.</dd></div>
      </dl><p class="research-direct-links"><a href="https://www.bilibili.com/video/BV1Xubj6GEFr/" target="_blank" rel="noopener noreferrer">Multi-terrain video ↗</a><a href="https://www.bilibili.com/video/BV1Eh8X6oEHT/" target="_blank" rel="noopener noreferrer">Stair video ↗</a></p></details>
    </div>
  </article>
  <article class="research-entry">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV13v1VzdEzj" data-video-title="Perception-Guided Stepping Stones" aria-label="Play the stepping-stones simulation video">
          <img src="static/assets/img/research/stepping-piles-bilibili.jpg" width="960" height="540" alt="Humanoid robot stepping across blue and orange stepping stones in MuJoCo simulation" loading="lazy" decoding="async">
        </button>
      </div>
      <figcaption>Stepping-stones simulation in MuJoCo, Bilibili video cover</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perception-Guided Stepping Stones</h3>
      <p>I use MuJoCo to study how a humanoid robot can leverage stepping-stone positions to place its feet accurately and maintain balance on narrow support surfaces.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV13v1VzdEzj" data-video-title="Perception-Guided Stepping Stones">Watch simulation video</button>
        <a href="https://www.bilibili.com/video/BV13v1VzdEzj/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
        <a href="https://www.xiaohongshu.com/discovery/item/6ad6e701000000002901b37f?source=webshare&amp;xhsshare=pc_web&amp;xsec_token=ABjJLuYzMzWblSaQl3Y5L58JSZ1BrztBbP7JHcbGZUp6s=&amp;xsec_source=pc_share" target="_blank" rel="noopener noreferrer">Xiaohongshu demo ↗</a>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Task setup</dt><dd>The robot adapts its footholds based on stepping-stone positions and transitions cleanly from one stone to the next.</dd></div>
        <div><dt>Current progress</dt><dd>Simulation tests focus on foothold accuracy and balance during step transitions.</dd></div>
      </dl></details>
    </div>
  </article>
  <article class="research-entry research-entry--oss" id="g1-perceptive-sim2sim">
    <div class="research-copy">
      <div class="research-oss-header">
        <h3>G1-Perceptive-Sim2Sim</h3>
        <span class="research-badge">Open Source</span>
      </div>
      <p>An open-source MuJoCo Sim2Sim validation repository for quickly testing perceptive Unitree G1 locomotion policies trained with Instinct.</p>
      <div class="research-links">
        <a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>
      </div>
    </div>
  </article>
</div>
