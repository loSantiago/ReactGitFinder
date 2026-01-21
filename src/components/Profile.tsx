import type { PropsProfile } from "../services/Interfaces";


const Profile = (props: PropsProfile) => {
  return (
    <div className="container">
      {/* Lado Esquerdo: Logo/Avatar */}
      <div className="avatarSection">
        <img 
          src={props.avatar_src}
          alt="Profile Logo" 
          className="avatar"
        />
      </div>

      {/* Lado Direito: Informações */}
      <div className="infoSection">
        <div className="header">
          <h1 className="orgName">{props.orgName}</h1>
          <span className="username">@{props.username}</span>
        </div>

        <p className="description">
            {props.description}
        </p>

        {/* Informações em Linha (Metadata) */}
        <div className="metaInfo">
          <span className="metaItem">
            <svg className="icon" viewBox="0 0 16 16" fill="currentColor"><path d="M10.5 8a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM0 8c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8-8-3.58-8-8zm1.5 0c0 3.59 2.91 6.5 6.5 6.5s6.5-2.91 6.5-6.5-2.91-6.5-6.5-6.5-6.5 2.91-6.5 6.5z"></path></svg>
            <strong>{props.followers}</strong> followers
          </span>
          
          <a className="metaItem">
            <svg className="icon" viewBox="0 0 16 16" fill="currentColor"><path d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z"></path></svg>
            {props.link}
          </a>

          <a className="metaItem">
            <svg className="icon" viewBox="0 0 16 16" fill="currentColor"><path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0114.25 14H1.75A1.75 1.75 0 010 12.25v-8.5C0 2.784.784 2 1.75 2zM1.5 12.25c0 .138.112.25.25.25h12.5a.25.25 0 00.25-.25v-6.505l-6.315 4.102a.75.75 0 01-.87 0L1.5 5.745v6.505zm13-8.813V3.75a.25.25 0 00-.25-.25H1.75a.25.25 0 00-.25.25v.687l6.5 4.225 6.5-4.225z"></path></svg>
            {props.mail}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;