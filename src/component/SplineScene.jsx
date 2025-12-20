import Spline from '@splinetool/react-spline';

export default function SplineScene() {
    return (
        <div className="spline-container" style={{
            position: 'fixed',
            top: '40%',
            right: '-15vw',
            width: '80vw',
            height: '105vh',
            transform: 'translateY(-50%)',
            zIndex: 1
        }}>
            <Spline
                scene="https://prod.spline.design/0MU9HBQZKT5P4U-m/scene.splinecode"
                style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
            />
        </div>
    );
}
