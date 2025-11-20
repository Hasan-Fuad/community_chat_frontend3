import { useState } from 'react'
import "./post.styles.css";

export default function Post({ user = 'UserName', avatar, date, text, img }) {
    const [comment, setComment] = useState('')

    const timeString = typeof date === 'string'
        ? date
        : new Intl.DateTimeFormat('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date)

    return (
        <article className="post">
            <div className="left">
                <img
                    className="avatar"
                    src={avatar || `https://ui-avatars.com/api/?name=${user}&background=0f5ff5&color=fff`}
                    alt={user}
                />
            </div>

            <div className="right">
                <header>
                    <span className="user">{user}</span>
                    <span className="time">{timeString}</span>
                </header>

                <div className="body">
                    <p>{text}</p>
                    {img && <img className="postImg" src={img} alt="post" />}
                </div>

                <div className="commentLine">
                    <input
                        type="text"
                        placeholder="Add a comment…"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                    />
                    <button
                        disabled={!comment.trim()}
                        onClick={() => {
                            setComment('')
                        }}
                    >
                        ➔
                    </button>
                </div>
            </div>
        </article>
    )
}