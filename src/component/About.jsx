import React from 'react';
import FuzzyText from './FuzzyText';
import FallingText from './FallingText';

const About = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'black',
            zIndex: 20
        }}>
            <div style={{ position: 'relative', zIndex: 10 }}>
                <FuzzyText
                    fontSize="clamp(3rem, 15vw, 12rem)"
                    fontWeight={1000}
                    color="#ffffff"
                    enableHover={true}
                >
                    Error 404
                </FuzzyText>
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <FallingText
                    text="Oops! page is not working right now so it should fall apart"
                    highlightWords={['not', 'working', 'right', 'now', 'should', 'fall', 'apart']}
                    trigger="hover"
                    backgroundColor="transparent"
                    wireframes={false}
                    fontSize="clamp(1rem, 3vw, 6rem)"
                />
            </div>
        </div>
    );
};

export default About;
