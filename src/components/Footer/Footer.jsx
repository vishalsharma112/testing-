import React from 'react'
import './Footer.css'
import facebook from '../../assets/footer_logo/fb.png'
import instagram from '../../assets/footer_logo/insta.png'
import twitter from '../../assets/footer_logo/twitter.png'
import youtube from '../../assets/footer_logo/youtube.png'
// import facebook_l from '../../assets/logos/facebook-l.gif'
// import instagram_l from '../../assets/logos/instagram-l.gif'
// import twitter_l from '../../assets/logos/twitter-l.gif'
// import youtube_l from '../../assets/logos/youtube-l.gif'

const Footer = () => {
  return (
    <div className='footer'>

        <div className="footer_logo">
            <img src={facebook} className="img" />
            <img src={instagram} className="img" />
            <img src={twitter} className="img" />
            <img src={youtube} className="img" />
        </div>

        <ul className='footer_list'>
            <li>Audio Description</li>
            <li>Investor Relations</li>
            <li>Legal Notices</li>
            <li>Help Centre</li>
            <li>Jobs</li>
            <li>Cookie Preferences</li>
            <li>Gift Cards</li>
            <li>Terms of Use</li>
            <li>Corporate Information</li>
            <li>Media Centre</li>
            <li>Privacy</li>
            <li>Contact Us</li>
        </ul>
        <div className="copy_right">1997-2023 Netflix, inc.</div>
    </div>
  )
}

export default Footer