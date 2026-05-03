import React, { useState } from 'react'; 
import './ProfileCard.css';   // Import external CSS file for overall styles 
const ProfileCard = ({ name, bio, profilePicture, backgroundColor }) => { 
// Inline styles for dynamic elements 
const inlineStyles = { 
backgroundColor: backgroundColor || '#f0f0f0', // Default background if no 

textAlign: 'center', 
padding: '20px', 
borderRadius: '8px', 
boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', 
transition: 'background-color 0.3s ease', 
};   
// Hover effect using inline styles 
const [isHovered, setIsHovered] = useState(false); 
const hoverStyles = { 
backgroundColor: isHovered ? '#e0e0e0' : inlineStyles.backgroundColor,  
// Change on hover 
}; 
const handleMouseEnter = () => setIsHovered(true); 
const handleMouseLeave = () => setIsHovered(false); 
return ( 
<div 
className="profile-card" 
style={{ ...inlineStyles, ...hoverStyles }} 
onMouseEnter={handleMouseEnter} 
onMouseLeave={handleMouseLeave} 
> 
<img 
src={profilePicture} 
alt="Profile" 
className="profile-image" 
/> 
<h2>{name}</h2> 
<p>{bio}</p> 
</div> 
); 
}; 
export default ProfileCard;