import "./CommunityCard.styles.css";

export default function CommunityCard({ name, description, members, image }) {
    return (
        <div className="CommunityCard">
            <img src={image} alt={name} className="community-image" />
            <div className="community-info">
                <h3>{name}</h3>
                <p className="description">{description}</p>
                <p className="members">{members} members</p>
            </div>
        </div>
    );
}
