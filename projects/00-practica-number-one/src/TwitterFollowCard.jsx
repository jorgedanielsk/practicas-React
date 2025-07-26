    import "./App.css";
    import { useState } from "react";

    export function TwitterFollowCard({ userName, name }) {
    const [isFollowing, setIsFollowing] = useState(false);
    const imageSrc = `https://unavatar.io/${userName}`;

    const text = isFollowing ? "Siguiendo" : "Seguir";
    console.log(isFollowing);
    const buttonClassName = isFollowing
        ? "tw-followCard-button is-following"
        : "tw-followCard-button";

    const handleClick = () => {
        setIsFollowing(!isFollowing);
/*         if (isFollowing) {
        isFollowing = false;
        setIsFollowing(isFollowing);
        } else if (!isFollowing) {
        isFollowing = true;
        setIsFollowing(isFollowing);
        } */
    };

    return (
        <article className="tw-followCard">
        <header className="tw-followCard-header">
            <img
            className="tw-followCard-avatar"
            src={imageSrc}
            alt="El avatar de midudev"
            />
            <div className="tw-followCard-info">
            <strong>{name}</strong>
            <span>@{userName}</span>
            </div>
        </header>

        <aside>
            <button className={buttonClassName} onClick={handleClick}>
            {text}
            </button>
        </aside>
        </article>
    );
    }
