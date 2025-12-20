import React from 'react';
import './Profile.css'; // Assuming we might want separate CSS
import Particles from './component/Particles'
import ProfileCard from './component/ProfileCard'
const Profile = () => {
    return (
        <div className="profile-container">
            <Particles />
            <ProfileCard
                avatarUrl="/gs.png"
                iconUrl="/card-icon.png"
                onContactClick={() => window.location.href = 'mailto:singh.gurvinder08872@gmail.com'}
            />
        </div>
    );
};

export default Profile;
