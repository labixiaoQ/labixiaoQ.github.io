import { Publications, Software } from "./components/research";

export default function Home() {
  return (
    <>
      <section aria-labelledby="about-me">
        <h1 id="about-me" className="sr-only">Renmin Cheng — Biography</h1>
        <p><strong>Renmin Cheng (程人民)</strong> is a Ph.D. student in the <a href="https://www.lamda.nju.edu.cn/">LAMDA Group</a> led by Professor <a href="https://cs.nju.edu.cn/zhouzh/"><strong>Zhi-Hua Zhou</strong></a> at <a href="https://www.nju.edu.cn/">Nanjing University</a>. He is advised by <a href="https://www.lamda.nju.edu.cn/guolz/"><strong>Lanzhe Guo</strong></a> and <a href="https://cs.nju.edu.cn/liyf/"><strong>Yufeng Li</strong></a>.</p>
        <p>Renmin&apos;s research interests include <strong>long-horizon game agents, embodied AI, and LLM multi-agent systems</strong>. Current work focuses on structured memory and reasoning to help agents perceive, plan, and act in complex environments, particularly Minecraft. Earlier research also includes radar cross-section measurement.</p>
        <p className="collab-note">🤝 I&apos;m always happy to connect with fellow researchers and new friends. If you&apos;d like to collaborate or just chat, feel free to <a href="mailto:chengrm@lamda.nju.edu.cn">drop me an email</a> or set up a coffee chat ☕.</p>
      </section>
      <h2 id="educations" className="section-title">🎓 Education</h2>
      <div className="edu-entry edu-entry--doctoral">
        <a className="edu-logo-link" href="https://www.nju.edu.cn/"><img src="./images/nanjing-emblem.jpg" className="edu-logo" alt="Nanjing University emblem" width="40" height="40" /></a>
        <div className="education-details">
          <div className="education-primary"><strong>Nanjing University</strong> · Ph.D. Student · <a href="https://www.lamda.nju.edu.cn/">LAMDA Group</a> · Electronic Information</div>
          <div className="education-secondary"><time dateTime="2026-09">Sep 2026</time> – Present · Advisors: <a href="https://www.lamda.nju.edu.cn/guolz/" title="郭兰哲"><strong>Lanzhe Guo</strong></a> and <a href="https://cs.nju.edu.cn/liyf/" title="李宇峰"><strong>Yufeng Li</strong></a></div>
        </div>
        <div className="lamda-watermark" aria-hidden="true">
          <img src="./LAMDA.png" alt="" width="206" height="87" />
        </div>
      </div>
      <div className="edu-entry edu-entry--research">
        <a className="edu-logo-link" href="https://www.hkust-gz.edu.cn/"><img src="./images/hkustgz-logo.png" className="edu-logo edu-logo--hkustgz" alt="HKUST (Guangzhou) emblem" width="40" height="40" /></a>
        <div className="education-details">
          <div className="education-primary"><strong title="Hong Kong University of Science and Technology (Guangzhou)">HKUST (Guangzhou)</strong> · Research Assistant · Open-world Agents &amp; Multi-agent Systems</div>
          <div className="education-secondary"><time dateTime="2025-05">May 2025</time> – <time dateTime="2026-07">Jul 2026</time> · Advisor: <a href="https://changhao-chen.github.io/" title="陈昶昊"><strong>Changhao Chen</strong></a></div>
        </div>
      </div>
      <div className="edu-entry">
        <a className="edu-logo-link" href="https://www.xidian.edu.cn/"><img src="./images/xidian-emblem.jpg" className="edu-logo" alt="Xidian University emblem" width="40" height="40" /></a>
        <div className="education-details">
          <div className="education-primary"><strong>Xidian University</strong> · Master’s · <span title="State Key Laboratory of Radar Signal Processing">Radar Signal Processing Lab</span> · Information &amp; Communication Engineering</div>
          <div className="education-secondary"><time dateTime="2021-09">Sep 2021</time> – <time dateTime="2024-06">Jun 2024</time> · Advisors: <a href="https://web.xidian.edu.cn/rxie/" title="谢荣"><strong>Rong Xie</strong></a>, <a href="https://web.xidian.edu.cn/ranlei/" title="冉磊"><strong>Lei Ran</strong></a> and <a href="https://web.xidian.edu.cn/liuzheng/" title="刘峥"><strong>Zheng Liu</strong></a></div>
        </div>
      </div>
      <h2 id="research" className="section-title">🔎 Research Interests</h2>
      <ul className="research-list">
        <li><strong>Long-horizon agents.</strong> Planning and adaptive task scheduling for complex, multi-step goals in Minecraft.</li>
        <li><strong>Memory and reasoning.</strong> Structured memory and causal reasoning that connect past experience with future decisions.</li>
        <li><strong>LLM multi-agent systems.</strong> Cooperation, competition, and strategic decision-making in embodied social dilemmas.</li>
      </ul>
      <h2 id="news" className="section-title">🗞️ News</h2>
      <ul>
        <li>Our paper <a href="https://arxiv.org/abs/2606.12852">WISE</a> has been accepted by <strong>TMLR</strong>.</li>
        <li><time dateTime="2026-09">September 2026</time> — I joined the LAMDA Group at Nanjing University as a Ph.D. student.</li>
        <li><time dateTime="2026-06">June 2026</time> — Our paper <a href="https://arxiv.org/abs/2606.12852">WISE</a> is available on arXiv.</li>
      </ul>
      <Publications />
      <p className="section-link"><a href="/publication/">View publications →</a></p>
      <h2 id="software" className="section-title">💻 Software</h2>
      <Software />
      <p className="section-link"><a href="/software/">Explore software →</a></p>
      <h2 id="experience" className="section-title">💼 Experience</h2>
      <div className="experience-list">
        <article>
          <h3>Baidu</h3>
          <p className="project-date">Backend Software Engineer · <time dateTime="2024-07">July 2024</time> – <time dateTime="2025-05">May 2025</time></p>
          <p>Worked on e-commerce search and recommendation infrastructure, focusing on service reliability and real-time retrieval architecture.</p>
        </article>
      </div>
      <h2 id="blog" className="section-title">✍️ Blog</h2>
      <p>No posts yet. <a href="/blog/">Visit the blog →</a></p>
    </>
  );
}
