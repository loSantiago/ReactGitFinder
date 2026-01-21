import type { PropsRepository } from "../services/Interfaces";


const Repositorys = (props: PropsRepository) => {

  return (
    <div className={(props.repos_quantity > 1) ? "repos-grid" : ""}>
        <div className="repo-card-horizontal">
        {/* Lado Esquerdo: Ícone de Repositório */}
        <div className="repo-icon-container">
            <svg className="repo-svg-icon" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-8.75a2.5 2.5 0 01-2.5-2.5v-9zm2.5 11h8.25V1.5H4.5a1 1 0 00-1 1v9a1 1 0 001 1z"></path>
            <path d="M4.5 4h4a.75.75 0 010 1.5h-4a.75.75 0 010-1.5z"></path>
            </svg>
        </div>

        {/* Lado Direito: Dados */}
        <div className="repo-content">
            <div className="repo-title-row">
            <a href={props.repo_link} className="repo-name">{props.repo_name}</a>
            <span className="repo-status-badge">{props.repo_status}</span>
            </div>

            <p className="repo-desc">
                {props.description}
            </p>

            {/* Informações em linha */}
            <div className="repo-stats-row">
            <div className="repo-stat-item">
                <span className="repo-lang-dot" style={{ backgroundColor: '#f34b7d' }}></span>
                <span>{props.prog_lang}</span>
            </div>

            <div className="repo-stat-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"></path>
                </svg>
                <span>{props.stars}</span>
            </div>

            <div className="repo-stat-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"></path>
                </svg>
                <span>{props.stats}</span>
            </div>
            </div>
        </div>
        </div>
    </div>
  );
};

export default Repositorys;