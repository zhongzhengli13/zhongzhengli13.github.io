<div class="research-list">
  <article class="research-entry" id="perceptive-locomotion">
    <div class="research-figure" data-research-covers>
      <div class="research-stills">
        <figure data-research-cover="terrain">
          <button type="button" data-research-video="BV1Xubj6GEFr" data-video-title="Perceptive locomotion across multiple terrains" aria-label="Play the multi-terrain perceptive locomotion video">
            <picture>
              <source srcset="/static/assets/img/research/terrain-walking.webp" type="image/webp">
              <img src="/static/assets/img/research/terrain-walking.jpg" width="640" height="360" alt="Video frame of the humanoid robot walking on indoor terrain platforms" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>Indoor multi-terrain walking test</figcaption>
        </figure>
        <figure data-research-cover="stairs" hidden>
          <button type="button" data-research-video="BV1Eh8X6oEHT" data-video-title="Real-robot stair ascent and descent" aria-label="Play the real-robot stair ascent and descent video">
            <picture>
              <source srcset="/static/assets/img/research/stair-walking.webp" type="image/webp">
              <img src="/static/assets/img/research/stair-walking.jpg" width="640" height="360" alt="Video frame of the humanoid robot stepping onto outdoor stairs" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>Outdoor stair ascent and descent test</figcaption>
        </figure>
        <figure data-research-cover="taishan" hidden>
          <button type="button" data-research-gallery='["/static/assets/img/taishan/challenge_results.png","/static/assets/img/taishan/img_5933.jpg","/static/assets/img/taishan/img_5936.jpg","/static/assets/img/taishan/img_5939.jpg","/static/assets/img/taishan/img_5926.jpg","/static/assets/img/taishan/1966.jpg"]' data-gallery-label="First CMG World Robot Mount Tai Climbing Competition photos" data-gallery-start="1" aria-label="View Mount Tai competition photos (6 images)">
            <picture>
              <source srcset="/static/assets/img/cards/taishan/img_5933.webp" type="image/webp">
              <img class="research-img-portrait-top" src="/static/assets/img/taishan/img_5933.jpg" width="640" height="480" alt="Team photo with the Unitree G1 robot at the Mount Tai competition venue" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>CMG Mount Tai Competition · 3,100+ outdoor stone steps</figcaption>
        </figure>
      </div>
      <div class="research-cover-options" role="group" aria-label="Switch project preview">
        <button type="button" data-select-research-cover="terrain" aria-pressed="true">Multi-terrain</button>
        <button type="button" data-select-research-cover="stairs" aria-pressed="false">Stairs</button>
        <button type="button" data-select-research-cover="taishan" aria-pressed="false">Mount Tai</button>
      </div>
    </div>
    <div class="research-copy">
      <h3>Perception-Integrated Humanoid Locomotion</h3>
      <p class="research-meta"><time datetime="2026-04">2026-04</time> – Present · Deployed on hardware</p>
      <ul class="research-tags" aria-label="Key topics">
        <li>Unitree G1</li>
        <li>Depth Encoder</li>
        <li>Reinforcement Learning</li>
        <li>MuJoCo Sim2Sim</li>
        <li>Sim2Real</li>
      </ul>
      <p>Developing depth-perception-driven reinforcement learning locomotion policies for the Unitree G1 humanoid, spanning simulation training, MuJoCo ONNX Sim2Sim validation, and closed-loop Sim2Real deployment across indoor multi-terrain transitions and outdoor stairs. As technical lead, this independently developed control stack powered our team across 3,100+ outdoor stone steps to win <strong>Third Place</strong> in the Humanoid Challenge Race at the First CMG World Robot Mount Tai Climbing Competition, and the accompanying Sim2Sim tool is open-sourced.</p>
      <div class="research-links">
        <button type="button" data-play-research-cover>Watch demo video</button>
        <a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">Code (G1-Perceptive-Sim2Sim) ↗</a>
        <a href="https://weixin.qq.com/sph/AH2zfz3jAe" target="_blank" rel="noopener noreferrer" aria-label="CCTV interview on WeChat Channels (opens in a new tab)">CCTV interview ↗</a>
        <a href="/journal/taishan01/?lang=en" hreflang="zh-CN">Mount Tai note (ZH)</a>
      </div>
      <details class="academic-details"><summary>Technical details</summary><dl>
        <div><dt>Pipeline &amp; open-source tool</dt><dd>Integrates a depth perception encoder into RL locomotion policies. Policies are first validated in MuJoCo via the open-source <a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">G1-Perceptive-Sim2Sim</a> harness (supporting ONNX inference and Instinct workflows) before physical deployment and on-robot iteration.</dd></div>
        <div><dt>Hardware &amp; field validation</dt><dd>The multi-terrain demo covers continuous indoor transitions (with minor wobble and drift from a hardware leg issue, as noted in the video description); the stair demo covers outdoor ascent and descent; the Mount Tai race further stress-tested generalization across 3,100+ uneven cobblestones and wet, irregular mountain stone steps.</dd></div>
        <div><dt>My contribution</dt><dd>Independently developed the RL policies, open-sourced the MuJoCo Sim2Sim validation tool, handled real-robot deployment and field debugging, and served as technical lead for the Mount Tai humanoid racing team.</dd></div>
      </dl><p class="research-direct-links"><a href="https://www.bilibili.com/video/BV1Xubj6GEFr/" target="_blank" rel="noopener noreferrer">Multi-terrain video ↗</a><a href="https://www.bilibili.com/video/BV1Eh8X6oEHT/" target="_blank" rel="noopener noreferrer">Stair video ↗</a><a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></p></details>
    </div>
  </article>

  <article class="research-entry" id="perceptive-stepping-stones">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="Perception-Guided Humanoid Locomotion on Stepping Stones" aria-label="Play the stepping-stone test on the physical robot">
          <picture>
            <source srcset="/static/assets/img/research/stepping-piles-real.webp" type="image/webp">
            <img src="/static/assets/img/research/stepping-piles-real.jpg" width="1080" height="607" alt="Humanoid robot stepping onto wooden stepping stones" loading="lazy" decoding="async">
          </picture>
        </button>
      </div>
      <figcaption>Real-robot stepping-stone test, Bilibili video cover</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perception-Guided Humanoid Locomotion on Stepping Stones</h3>
      <p class="research-meta"><time datetime="2026-09">2026-09</time> – Present · Hardware testing</p>
      <ul class="research-tags" aria-label="Key topics">
        <li>Unitree G1</li>
        <li>Discrete Footholds</li>
        <li>MuJoCo Sim2Sim</li>
        <li>Real-Robot Test</li>
      </ul>
      <p>Investigating how a humanoid robot uses stepping-stone geometry to achieve precise foothold placement, clean transitions, and dynamic balance across narrow discrete support surfaces in MuJoCo and on physical hardware.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="Perception-Guided Humanoid Locomotion on Stepping Stones">Watch the real-robot test</button>
        <a href="https://www.bilibili.com/video/BV15yCXzKEjh/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
        <a href="https://www.xiaohongshu.com/discovery/item/6ad6e701000000002901b37f?source=webshare&amp;xhsshare=pc_web&amp;xsec_token=ABjJLuYzMzWblSaQl3Y5L58JSZ1BrztBbP7JHcbGZUp6s=&amp;xsec_source=pc_share" target="_blank" rel="noopener noreferrer">Xiaohongshu demo ↗</a>
      </div>
      <details class="academic-details"><summary>Technical details</summary><dl>
        <div><dt>Task setup</dt><dd>Unlike continuous terrain or regular stairs, stepping stones restrict viable contact to small discrete patches, requiring perception-guided foothold adaptation between consecutive stones.</dd></div>
        <div><dt>Current progress</dt><dd>Progressed from MuJoCo Sim2Sim tests to physical hardware evaluation, demonstrating sequential foot placement and balance on wooden stepping stones.</dd></div>
      </dl></details>
    </div>
  </article>

  <article class="research-entry" id="perceptive-box-traversal">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a humanoid robot" aria-label="Play the humanoid box traversal test video">
          <picture>
            <source srcset="/static/assets/img/research/box-traversal.webp" type="image/webp">
            <img src="/static/assets/img/research/box-traversal.jpg" width="852" height="480" alt="A humanoid robot using its arms for support as it traverses two adjacent boxes" loading="lazy" decoding="async">
          </picture>
        </button>
      </div>
      <figcaption>Box traversal hardware test, video frame</figcaption>
    </figure>
    <div class="research-copy">
      <h3>Perceptive Box Traversal with a Humanoid Robot</h3>
      <p class="research-meta"><time datetime="2026-11">2026-11</time> – Present · Prototype testing</p>
      <ul class="research-tags" aria-label="Key topics">
        <li>Unitree G1</li>
        <li>Obstacle Climbing</li>
        <li>Whole-Body Coordination</li>
        <li>Perceptive Control</li>
      </ul>
      <p>Exploring perception-guided whole-body control for climbing and traversing elevated box obstacles, leveraging coordinated arm support and leg motion. Currently in active hardware testing and iteration.</p>
      <div class="research-links">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="Perceptive box traversal with a humanoid robot">Watch test video</button>
        <a href="https://www.bilibili.com/video/BV19dsz6eEtQ/" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>
      </div>
      <details class="academic-details"><summary>Technical details</summary><dl>
        <div><dt>Objective</dt><dd>Combine terrain perception with whole-body locomotion control so a humanoid robot can climb, brace, and traverse elevated box obstacles.</dd></div>
        <div><dt>Current progress</dt><dd>Initial policy training and physical trials are underway, with ongoing work on traversal stability and motion smoothness.</dd></div>
      </dl></details>
    </div>
  </article>
</div>
