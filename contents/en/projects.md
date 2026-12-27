<div class="research-list">
  <article class="research-entry">
    <div class="research-figure" data-research-covers>
      <div class="research-stills">
        <figure data-research-cover="terrain">
          <button type="button" data-research-video="BV1Xubj6GEFr" data-video-title="Perceptive locomotion across multiple terrains" aria-label="Play the multi-terrain perceptive locomotion video">
            <img src="static/assets/img/research/terrain-walking.jpg" width="640" height="360" alt="Video frame of the humanoid robot walking on indoor terrain platforms" loading="lazy" decoding="async">
          </button>
          <figcaption>Indoor multi-terrain walking test</figcaption>
        </figure>
        <figure data-research-cover="stairs" hidden>
          <button type="button" data-research-video="BV1Eh8X6oEHT" data-video-title="Real-robot stair ascent and descent" aria-label="Play the real-robot stair ascent and descent video">
            <img src="static/assets/img/research/stair-walking.jpg" width="640" height="360" alt="Video frame of the humanoid robot stepping onto outdoor stairs" loading="lazy" decoding="async">
          </button>
          <figcaption>Outdoor stair ascent and descent test</figcaption>
        </figure>
      </div>
      <div class="research-cover-options" role="group" aria-label="Switch video cover">
        <button type="button" data-select-research-cover="terrain" aria-pressed="true">Multi-terrain</button>
        <button type="button" data-select-research-cover="stairs" aria-pressed="false">Stairs</button>
      </div>
    </div>
    <div class="research-copy">
      <h3>Perception-Integrated Humanoid Locomotion</h3>
      <p>I study depth-perception-based reinforcement learning for locomotion control on the Unitree G1 humanoid robot. I completed the full workflow from simulation training and Sim2Sim validation to Sim2Real deployment, enabling the robot to adapt to complex terrain and climb and descend stairs.</p>
      <div class="research-links">
        <button type="button" data-play-research-cover>Watch demo video</button>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Approach</dt><dd>Train locomotion policies with reinforcement learning, integrate perception, and iterate through deployment and debugging on the real robot.</dd></div>
        <div><dt>My contribution</dt><dd>I independently handled policy training, deployment on the physical robot, and subsequent debugging and iteration.</dd></div>
        <div><dt>Demo notes</dt><dd>The multi-terrain video shows continuous terrain transitions (as noted in the video description, a hardware leg issue introduces slight wobble and drift). The stair video demonstrates foot placement and balance during ascent and descent.</dd></div>
      </dl><p class="research-direct-links"><a href="https://www.bilibili.com/video/BV1Xubj6GEFr/" target="_blank" rel="noopener noreferrer">Multi-terrain video ↗</a><a href="https://www.bilibili.com/video/BV1Eh8X6oEHT/" target="_blank" rel="noopener noreferrer">Stair video ↗</a></p></details>
    </div>
  </article>
  <article class="research-entry" id="perceptive-box-traversal">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a humanoid robot" aria-label="Play the humanoid box traversal test video">
          <img src="static/assets/img/research/box-traversal.jpg" width="852" height="480" alt="A humanoid robot using its arms for support as it traverses two adjacent boxes" loading="lazy" decoding="async">
        </button>
      </div>
      <figcaption>Box traversal test, frame from my video</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perceptive Box Traversal with a Humanoid Robot</h3>
      <p>I am testing perception and locomotion control for a humanoid robot to traverse box obstacles. This project is currently in the testing stage.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a humanoid robot">Watch test video</button>
        <a href="https://www.bilibili.com/video/BV19dsz6eEtQ/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Objective</dt><dd>Combine terrain perception with locomotion control so a humanoid robot can climb over and traverse elevated box obstacles.</dd></div>
        <div><dt>Current progress</dt><dd>Initial policy tests and hardware trials are underway, with ongoing work on traversal stability and motion smoothness.</dd></div>
      </dl></details>
    </div>
  </article>
  <article class="research-entry" id="perceptive-stepping-stones">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="Perception-Guided Humanoid Locomotion on Stepping Stones" aria-label="Play the stepping-stone test on the physical robot">
          <img src="static/assets/img/research/stepping-piles-real.jpg" width="1080" height="607" alt="Humanoid robot stepping onto wooden stepping stones" loading="lazy" decoding="async">
        </button>
      </div>
      <figcaption>Real-robot stepping-stone test, Bilibili video cover</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perception-Guided Humanoid Locomotion on Stepping Stones</h3>
      <p>I study how a humanoid robot uses stepping-stone positions to place its feet accurately and maintain balance on narrow support surfaces, with tests in MuJoCo and on the physical robot.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="Perception-Guided Humanoid Locomotion on Stepping Stones">Watch the real-robot test</button>
        <a href="https://www.bilibili.com/video/BV15yCXzKEjh/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
        <a href="https://www.xiaohongshu.com/discovery/item/6ad6e701000000002901b37f?source=webshare&amp;xhsshare=pc_web&amp;xsec_token=ABjJLuYzMzWblSaQl3Y5L58JSZ1BrztBbP7JHcbGZUp6s=&amp;xsec_source=pc_share" target="_blank" rel="noopener noreferrer">Xiaohongshu demo ↗</a>
      </div>
      <details class="academic-details"><summary>Details</summary><dl>
        <div><dt>Task setup</dt><dd>The robot adapts its footholds based on stepping-stone positions and transitions cleanly from one stone to the next.</dd></div>
        <div><dt>Current progress</dt><dd>Testing has progressed to the physical robot. The video shows foot placement and transitions between stepping stones.</dd></div>
      </dl></details>
    </div>
  </article>
</div>
