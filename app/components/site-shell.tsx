import { SiteNav } from "./site-nav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="masthead"><div className="masthead__inner-wrap">
        <SiteNav />
      </div></header>
      <div id="main">
        <aside className="sidebar sticky" aria-label="Profile">
          <div itemScope itemType="https://schema.org/Person" className="profile_box">
            <div className="author__avatar"><img src="./renmin-cheng.jpg" alt="Portrait of Renmin Cheng" itemProp="image" width="180" height="180" /></div>
            <div className="author__content">
              <h2 className="author__name" itemProp="name">Renmin Cheng</h2>
              <p className="author__bio"><span lang="zh-CN">程人民</span><br />Ph.D. Student<br />Nanjing University</p>
            </div>
            <div className="author__urls-wrapper">
              <ul className="author__urls social-icons">
                <li><a href="https://www.lamda.nju.edu.cn/"><i className="fas fa-fw fa-university" aria-hidden="true" /> LAMDA Group</a></li>
                <li><a href="mailto:chengrm@lamda.nju.edu.cn" itemProp="email"><i className="fas fa-fw fa-envelope" aria-hidden="true" /> Email</a></li>
                <li><a href="https://github.com/labixiaoQ" itemProp="sameAs"><i className="fab fa-fw fa-github" aria-hidden="true" /> GitHub</a></li>
                <li><a href="https://www.linkedin.com/in/renmin-cheng-5a781a395/" itemProp="sameAs"><i className="fab fa-fw fa-linkedin-in" aria-hidden="true" /> LinkedIn</a></li>
                <li><a href="https://www.facebook.com/share/19kM3Cb5kw/" itemProp="sameAs"><i className="fab fa-fw fa-facebook" aria-hidden="true" /> Facebook</a></li>
                <li><a href="https://x.com/Xinzhails" itemProp="sameAs"><svg className="social-x-icon" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.52h2.039L6.487 3.24H4.3L17.612 20.673z" /></svg> X</a></li>
              </ul>
            </div>
          </div>
        </aside>
        <main id="content" className="page" tabIndex={-1}>
          <div className="page__inner-wrap">
            <div className="page__content">{children}</div>
            <footer className="site-footer">
              <p>Renmin Cheng · LAMDA Group, Nanjing University</p>
              <p><a href="mailto:chengrm@lamda.nju.edu.cn">chengrm@lamda.nju.edu.cn</a><a href="#content">Back to top ↑</a></p>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
