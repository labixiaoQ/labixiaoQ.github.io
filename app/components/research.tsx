type Publication = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year?: number;
  status: string;
  badge: string;
  figure: string;
  figureAlt: string;
  figureWidth: number;
  figureHeight: number;
  paperUrl?: string;
  bibtex: string;
};

const publications: Publication[] = [
  {
    id: "wise",
    title: "WISE: A Long-Horizon Agent in Minecraft with Why-Which Reasoning",
    authors: ["Renmin Cheng", "Changhao Chen"],
    venue: "Transactions on Machine Learning Research (TMLR)",
    year: 2026,
    status: "Published",
    badge: "TMLR",
    figure: "wise-architecture.png",
    figureWidth: 1201,
    figureHeight: 606,
    figureAlt: "WISE architecture connecting memory, exploration, reasoning, and task execution",
    paperUrl: "https://arxiv.org/abs/2606.12852",
    bibtex: `@article{cheng_wise,
  title = {WISE: A Long-Horizon Agent in Minecraft with Why-Which Reasoning},
  author = {Cheng, Renmin and Chen, Changhao},
  journal = {Transactions on Machine Learning Research},
  year = {2026},
  url = {https://arxiv.org/abs/2606.12852}
}`,
  },
  {
    id: "hoi4-bench",
    title: "HOI4-Bench: Evaluating Long-Horizon LLM Strategic Planning and Resource Coordination in Hearts of Iron IV",
    authors: ["Renmin Cheng", "Xiaowen Yang", "et al."],
    venue: "ACL Rolling Review (ARR)",
    status: "Submitted",
    badge: "ARR · Submitted",
    figure: "hoi4-bench-architecture.png",
    figureWidth: 1201,
    figureHeight: 592,
    figureAlt: "HOI4-Bench framework for evaluating strategic planning and resource coordination",
    bibtex: `@unpublished{cheng_hoi4bench,
  title = {HOI4-Bench: Evaluating Long-Horizon LLM Strategic Planning and Resource Coordination in Hearts of Iron IV},
  author = {Cheng, Renmin and Yang, Xiaowen and others},
  note = {Submitted to ACL Rolling Review}
}`,
  },
  {
    id: "segue",
    title: "SEGUE: Bridging Symbolic Coordination and Embodied Execution for Sequential Social Dilemmas",
    authors: ["Renmin Cheng", "Yufei Zhang", "et al."],
    venue: "Transactions on Machine Learning Research (TMLR)",
    status: "Submitted",
    badge: "TMLR · Submitted",
    figure: "segue-architecture.png",
    figureWidth: 1201,
    figureHeight: 619,
    figureAlt: "SEGUE architecture linking symbolic coordination to embodied multi-agent execution",
    bibtex: `@unpublished{cheng_segue,
  title = {SEGUE: Bridging Symbolic Coordination and Embodied Execution for Sequential Social Dilemmas},
  author = {Cheng, Renmin and Zhang, Yufei and others},
  note = {Submitted to Transactions on Machine Learning Research}
}`,
  },
  {
    id: "rcs",
    title: "Research on RCS Measurement Methods Based on Global Adaptive Extraction",
    authors: ["Renmin Cheng", "Rong Xie", "Lei Ran", "Zheng Liu"],
    venue: "Radar Science and Technology, 22(5), 515–523",
    year: 2024,
    status: "Published",
    badge: "Radar Science and Technology · 2024",
    figure: "rcs-method.png",
    figureWidth: 392,
    figureHeight: 608,
    figureAlt: "Global adaptive extraction method for radar cross-section imaging and measurement",
    paperUrl: "https://doi.org/10.3969/j.issn.1672-2337.2024.05.006",
    bibtex: `@article{cheng_rcs,
  title = {Research on RCS Measurement Methods Based on Global Adaptive Extraction},
  author = {Cheng, Renmin and Xie, Rong and Ran, Lei and Liu, Zheng},
  journal = {Radar Science and Technology},
  year = {2024},
  volume = {22},
  number = {5},
  pages = {515--523},
  doi = {10.3969/j.issn.1672-2337.2024.05.006}
}`,
  },
];

function Authors({ names }: { names: string[] }) {
  return <>{names.map((name, index) => (
    <span key={name}>{index > 0 ? ", " : ""}{name === "Renmin Cheng" ? <strong className="paper-author-self">{name}</strong> : name}</span>
  ))}</>;
}

export function Publications({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <>
      <Heading id="publications" className="section-title">📝 Selected Publications</Heading>
      {publications.map((paper) => (
        <article className="paper-box" key={paper.id} aria-labelledby={`paper-${paper.id}`}>
          <figure className="paper-box-image">
            <div className="paper-figure-wrap">
              <span className="badge">{paper.badge}</span>
              <a className="paper-figure-link" href={`./images/papers/${paper.figure}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${paper.id === "rcs" ? "RCS method" : paper.id.toUpperCase() + " architecture"} at full size`}>
                <img src={`./images/papers/${paper.figure}`} alt={paper.figureAlt} width={paper.figureWidth} height={paper.figureHeight} loading="lazy" />
              </a>
            </div>
            <figcaption><a href={`./images/papers/${paper.figure}`} target="_blank" rel="noopener noreferrer">View {paper.id === "rcs" ? "method overview" : "architecture"} <span aria-hidden="true">↗</span></a></figcaption>
          </figure>
          <div className="paper-box-text">
            <p className="paper-authors"><Authors names={paper.authors} /></p>
            <h3 id={`paper-${paper.id}`} className="paper-title">{paper.paperUrl ? <a href={paper.paperUrl}>{paper.title}</a> : paper.title}</h3>
            <p className="paper-venue"><cite>{paper.venue}</cite>{paper.year ? `, ${paper.year}` : ""}. <span className={`paper-status paper-status--${paper.status.toLowerCase()}`}>{paper.status}.</span></p>
            <div className="paper-actions">
              {paper.paperUrl && <a className="paper-link" href={paper.paperUrl}>Paper <span aria-hidden="true">↗</span></a>}
              <details className="paper-bibtex">
                <summary>BibTeX</summary>
                <pre><code>{paper.bibtex}</code></pre>
              </details>
            </div>
          </div>
        </article>
      ))}
      <h2 id="full-publications" className="section-title">📚 Full Publication List</h2>
      {[publications[1], publications[2], publications[0], publications[3]].map((paper) => (
        <div className="gs-pub-item" key={paper.id}>
          <div className="gs-pub-title">{paper.paperUrl ? <a href={paper.paperUrl}>{paper.title}</a> : paper.title}</div>
          <div className="gs-pub-authors"><Authors names={paper.authors} /></div>
          <div className="gs-pub-venue">{paper.venue}{paper.year ? `, ${paper.year}` : ""}. {paper.status}.</div>
        </div>
      ))}
    </>
  );
}

export function Software() {
  return (
    <div className="software-list">
      <article>
        <h3>WISE Agent</h3>
        <p className="project-date"><time dateTime="2025-05">May 2025</time> – <time dateTime="2026-07">July 2026</time> · Project lead</p>
        <p>A long-horizon Minecraft agent combining VLM-driven causal event graphs, opportunistic task scheduling, and multi-scale progressive exploration for memory retrieval and dynamic decision-making.</p>
        <p><a href="https://arxiv.org/abs/2606.12852">[Paper]</a></p>
      </article>
      <article>
        <h3>LLM Multi-Agent Social Dilemmas and Strategic Interaction</h3>
        <p className="project-date"><time dateTime="2025-05">May 2025</time> – <time dateTime="2026-07">July 2026</time> · Core contributor</p>
        <p>Developed Minecraft-based social dilemma environments to study cooperation, competition, and strategic behavior in LLM agents. Contributions included environment development, experimental design, behavior analysis, and paper writing.</p>
      </article>
      <article>
        <h3>MrSteve</h3>
        <p>Instruction-following Minecraft agents with What-Where-When memory.</p>
        <p><a href="https://github.com/labixiaoQ/MrSteve">[Code]</a></p>
      </article>
    </div>
  );
}
