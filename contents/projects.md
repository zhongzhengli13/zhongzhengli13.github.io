<div class="research-list">
  <article class="research-entry" id="perceptive-locomotion">
    <div class="research-figure" data-research-covers>
      <div class="research-stills">
        <figure data-research-cover="terrain">
          <button type="button" data-research-video="BV1Xubj6GEFr" data-video-title="多地形感知一镜到底" aria-label="播放多地形感知行走演示视频">
            <picture>
              <source srcset="/static/assets/img/research/terrain-walking.webp" type="image/webp">
              <img src="/static/assets/img/research/terrain-walking.jpg" width="640" height="360" alt="多地形行走视频截图，人形机器人站在实验平台边缘" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>室内多地形连续行走测试</figcaption>
        </figure>
        <figure data-research-cover="stairs" hidden>
          <button type="button" data-research-video="BV1Eh8X6oEHT" data-video-title="真机上下楼梯" aria-label="播放真机上下楼梯演示视频">
            <picture>
              <source srcset="/static/assets/img/research/stair-walking.webp" type="image/webp">
              <img src="/static/assets/img/research/stair-walking.jpg" width="640" height="360" alt="上下楼梯视频截图，人形机器人迈上室外台阶" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>室外楼梯上下行测试</figcaption>
        </figure>
        <figure data-research-cover="taishan" hidden>
          <button type="button" data-research-gallery='["/static/assets/img/taishan/challenge_results.png","/static/assets/img/taishan/img_5933.jpg","/static/assets/img/taishan/img_5936.jpg","/static/assets/img/taishan/img_5939.jpg","/static/assets/img/taishan/img_5926.jpg","/static/assets/img/taishan/1966.jpg"]' data-gallery-label="首届 CMG 世界机器人登泰山大赛现场照片" data-gallery-start="1" aria-label="查看登泰山大赛现场照片（共 6 张）">
            <picture>
              <source srcset="/static/assets/img/cards/taishan/img_5933.webp" type="image/webp">
              <img class="research-img-portrait-top" src="/static/assets/img/taishan/img_5933.jpg" width="640" height="480" alt="首届 CMG 世界机器人登泰山大赛红门赛场团队与 Unitree G1 合影" loading="lazy" decoding="async">
            </picture>
          </button>
          <figcaption>CMG 登泰山大赛 · 3100+ 级户外石阶实战</figcaption>
        </figure>
      </div>
      <div class="research-cover-options" role="group" aria-label="切换研究展示封面">
        <button type="button" data-select-research-cover="terrain" aria-pressed="true">多地形</button>
        <button type="button" data-select-research-cover="stairs" aria-pressed="false">上下楼梯</button>
        <button type="button" data-select-research-cover="taishan" aria-pressed="false">泰山实战</button>
      </div>
    </div>
    <div class="research-copy">
      <h3>感知—运控融合的人形机器人运动控制</h3>
      <p class="research-meta"><time datetime="2026-04">2026-04</time> – 至今 · 真机部署</p>
      <ul class="research-tags" aria-label="技术关键词">
        <li>Unitree G1</li>
        <li>深度感知编码器</li>
        <li>强化学习</li>
        <li>MuJoCo Sim2Sim</li>
        <li>Sim2Real</li>
      </ul>
      <p>面向 Unitree G1 人形机器人，研究深度感知驱动的强化学习运动控制，打通仿真训练、MuJoCo ONNX Sim2Sim 验证与 Sim2Real 真机闭环部署，实现室内多地形连续切换与室外上下楼梯。该套独立研发的算法支撑团队在<strong>首届 CMG 世界机器人登泰山大赛</strong>完成 3100 余级户外复杂石阶攀登（技术负责人，挑战赛第三名），相关 Sim2Sim 验证工具已开源。</p>
      <div class="research-links">
        <button type="button" data-play-research-cover>观看演示视频</button>
        <a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">开源工具 G1-Perceptive-Sim2Sim ↗</a>
        <a href="https://weixin.qq.com/sph/AH2zfz3jAe" target="_blank" rel="noopener noreferrer" aria-label="央视采访，微信视频号（新标签页打开）">央视采访 ↗</a>
        <a href="/journal/taishan01/">泰山比赛随笔</a>
      </div>
      <details class="academic-details"><summary>项目与技术说明</summary><dl>
        <div><dt>方法与验证链路</dt><dd>将深度感知编码器融入强化学习运动控制策略，配套开源 <a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">G1-Perceptive-Sim2Sim</a>（配合 Instinct 与 ONNX 策略推理）在 MuJoCo 中快速完成 Sim2Sim 验证，再迁移至真机持续迭代。</dd></div>
        <div><dt>实景与赛事检验</dt><dd>室内多地形视频展示连续地形切换（视频简介注明样机腿部硬件状态存在轻微晃动与偏移）；室外楼梯视频展示台阶落脚与上下行平衡；登泰山大赛进一步检验了策略在 3100+ 级非结构化鹅卵石与宽窄不一湿滑石阶上的泛化与鲁棒性。</dd></div>
        <div><dt>个人贡献</dt><dd>独立负责策略训练、Sim2Sim 验证工具开源、真机部署与现场迭代，并担任登泰山大赛人形竞速项目技术负责人。</dd></div>
      </dl><p class="research-direct-links"><a href="https://www.bilibili.com/video/BV1Xubj6GEFr/" target="_blank" rel="noopener noreferrer">多地形原视频 ↗</a><a href="https://www.bilibili.com/video/BV1Eh8X6oEHT/" target="_blank" rel="noopener noreferrer">楼梯原视频 ↗</a><a href="https://github.com/zhongzhengli13/G1-Perceptive-Sim2Sim" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a></p></details>
    </div>
  </article>

  <article class="research-entry" id="perceptive-stepping-stones">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="人形机器人感知梅花桩" aria-label="播放人形机器人感知梅花桩实机测试视频">
          <picture>
            <source srcset="/static/assets/img/research/stepping-piles-real.webp" type="image/webp">
            <img src="/static/assets/img/research/stepping-piles-real.jpg" width="1080" height="607" alt="人形机器人踩在木质梅花桩上" loading="lazy" decoding="async">
          </picture>
        </button>
      </div>
      <figcaption>梅花桩实机测试，B 站视频封面</figcaption>
    </figure>
    <div class="research-copy">
      <h3>人形机器人感知梅花桩</h3>
      <p class="research-meta"><time datetime="2026-09">2026-09</time> – 至今 · 实机测试</p>
      <ul class="research-tags" aria-label="技术关键词">
        <li>Unitree G1</li>
        <li>离散落脚点</li>
        <li>MuJoCo Sim2Sim</li>
        <li>实机验证</li>
      </ul>
      <p>开展人形机器人感知梅花桩的 MuJoCo 仿真与真机测试，探索如何利用桩体位置信息在有限离散支撑面上完成精准落脚、换步过渡与动态平衡控制。</p>
      <div class="research-links">
        <button type="button" data-research-video="BV15yCXzKEjh" data-video-title="人形机器人感知梅花桩">观看实机测试视频</button>
        <a href="https://www.bilibili.com/video/BV15yCXzKEjh/" target="_blank" rel="noopener noreferrer">B 站原视频 ↗</a>
        <a href="https://www.xiaohongshu.com/discovery/item/6ad6e701000000002901b37f?source=webshare&amp;xhsshare=pc_web&amp;xsec_token=ABjJLuYzMzWblSaQl3Y5L58JSZ1BrztBbP7JHcbGZUp6s=&amp;xsec_source=pc_share" target="_blank" rel="noopener noreferrer">小红书演示 ↗</a>
      </div>
      <details class="academic-details"><summary>项目与技术说明</summary><dl>
        <div><dt>任务设置</dt><dd>相比连续平面或台阶，梅花桩仅提供离散且面积受限的支撑区域，机器人需依据桩体位置调整步态与落脚点，依次踏上相邻桩体。</dd></div>
        <div><dt>当前进展</dt><dd>已完成 MuJoCo 仿真验证并推进至真机实测，演示视频展示机器人在木质梅花桩上的连续落脚与换步控制。</dd></div>
      </dl></details>
    </div>
  </article>

  <article class="research-entry" id="perceptive-box-traversal">
    <figure class="research-figure">
      <div class="research-stills">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="人形机器人感知翻越箱体" aria-label="播放人形机器人感知翻越箱体测试视频">
          <picture>
            <source srcset="/static/assets/img/research/box-traversal.webp" type="image/webp">
            <img src="/static/assets/img/research/box-traversal.jpg" width="852" height="480" alt="人形机器人撑在两个相邻的箱体上，正在翻越箱体" loading="lazy" decoding="async">
          </picture>
        </button>
      </div>
      <figcaption>翻越箱体实机测试，视频截图</figcaption>
    </figure>
    <div class="research-copy">
      <h3>人形机器人感知翻越箱体</h3>
      <p class="research-meta"><time datetime="2026-11">2026-11</time> – 至今 · 原型测试</p>
      <ul class="research-tags" aria-label="技术关键词">
        <li>Unitree G1</li>
        <li>高障碍翻越</li>
        <li>全身协同</li>
        <li>感知运控</li>
      </ul>
      <p>围绕较高箱体障碍开展人形机器人感知与全身运动控制测试，探索利用环境感知引导机器人结合上肢支撑与下肢跨越完成箱体翻越。目前处于实机测试与持续迭代阶段。</p>
      <div class="research-links">
        <button type="button" data-research-video="BV19dsz6eEtQ" data-video-title="人形机器人感知翻越箱体">观看测试视频</button>
        <a href="https://www.bilibili.com/video/BV19dsz6eEtQ/" target="_blank" rel="noopener noreferrer">B 站原视频 ↗</a>
      </div>
      <details class="academic-details"><summary>项目与技术说明</summary><dl>
        <div><dt>任务目标</dt><dd>结合环境感知信息，引导人形机器人在较高箱体障碍前完成攀爬、支撑与翻越等大尺度全身动作。</dd></div>
        <div><dt>当前进展</dt><dd>已完成初步策略训练与实机翻越尝试，正在持续优化翻越稳定性与动作流畅度。</dd></div>
      </dl></details>
    </div>
  </article>
</div>
