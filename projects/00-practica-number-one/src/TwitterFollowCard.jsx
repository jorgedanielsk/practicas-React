    import "./App.css";
    import { useState } from "react";

    export function TwitterFollowCard({ userName, children }) {
    const [isFollowing, setIsFollowing] = useState(false);
    

    const text = isFollowing ? "Siguiendo" : "Seguir";
    console.log(isFollowing);
    const buttonClassName = isFollowing
        ? "tw-followCard-button is-following"
        : "tw-followCard-button";

    return (
        <article className="tw-followCard">
        <header className="tw-followCard-header">
            <img
            className="tw-followCard-avatar"
            src={`https://unavatar.io/${userName}`}
            alt="El avatar de midudev"
            />
            <div className="tw-followCard-info">
            <strong>{children}</strong>
            <span>@{userName}</span>
            </div>
        </header>

        <aside>
            <button className={buttonClassName} onClick={() => setIsFollowing(!isFollowing)}>
            <span className="tw-followCard-text">{text}</span>
            
            <span className="tw-followCard-stopFollow">Dejar de seguir</span>
            </button>
        </aside>
        </article>
    );
    }
