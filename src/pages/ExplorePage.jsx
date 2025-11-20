import CommunityCard from "../components/CommunityCard";

export default function ExplorePage() {
    return (
        <div className="ExplorePage">
            <div className="page-header">
                <h1 className="page-title">Discover communities</h1>
            </div>

            <div className="page-content">
                <div className="genra">
                    <h2>Popular</h2>
                    <div className="card-grid">
                        <CommunityCard
                            name="Tech Innovators"
                            description="Discuss the latest in AI, robotics, and future tech."
                            members="6 millions"
                            image="https://alcorfund.com/wp-content/uploads/2020/09/Technical-Innovation.png"
                        />
                        <CommunityCard
                            name="Design Hub"
                            description="A creative space for designers and artists."
                            members="271K"
                            image="https://wallpapercave.com/wp/wp2742499.jpg"
                        />
                        <CommunityCard
                            name="Music Lovers"
                            description="Share and discover new tunes every day."
                            members="less than 20k"
                            image="https://valleycultural.org/wp-content/uploads/2021/07/Music-scaled.jpg"
                        />
                    </div>
                </div>

                <div className="genra">
                    <h2>Animes</h2>
                    <div className="card-grid">
                        <CommunityCard
                            name="One Piece Crew"
                            description="Talk about the latest chapters and theories."
                            members="18.2k"
                            image="https://wallpapers-clan.com/wp-content/uploads/2025/01/one-piece-monkey-d-luffy-peaceful-sea-desktop-wallpaper-preview.jpg"
                        />
                        <CommunityCard
                            name="Studio Ghibli Fans"
                            description="A cozy home for lovers of Ghibli films."
                            members="10.9k"
                            image="https://wallpapercat.com/w/full/2/3/4/1198593-3840x2160-desktop-4k-studio-ghibli-background.jpg"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
