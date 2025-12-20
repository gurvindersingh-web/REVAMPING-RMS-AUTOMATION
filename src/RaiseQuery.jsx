import React, { useEffect } from "react";
import Antigravity from "./component/Antigravity";
import RotatingText from "./component/RotatingText";
import ShinyText from "./component/ShinyText";
import ChatInterface from "./component/ChatInterface";

const RaiseQuery = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.12.21/build/spline-viewer.js";
    document.body.appendChild(script);

    return () => {
      // Optional cleanup
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        backgroundColor: "black",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          transform: "scale(1.5) translateX(10%)",
        }}
      >
        <spline-viewer
          url="https://prod.spline.design/fkLaYDBzbvf-Gkau/scene.splinecode"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <Antigravity />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          width: "100%",
          textAlign: "center",
          zIndex: 2,
          color: "white",
          fontSize: "2rem",
        }}
      >
        {/* <RotatingText
          texts={["Raise a Query", "Get Instant Help", "Resolve Issues"]}
          mainClassName="px-2 sm:px-2 md:px-3 bg-cyan-300 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
          staggerFrom="last"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-120%" }}
          staggerDuration={0.025}
          splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          rotationInterval={2000}
        /> */}
      </div>
      <div
        style={{
          position: "absolute",
          top: "70px",
          left: "40px",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div style={{ fontSize: "5rem", fontWeight: "bold" }}>
          <ShinyText
            text="RMSATION"
            disabled={false}
            speed={2}
            className="custom-class"
          />
        </div>

        <div
          style={{
            width: "1000px",
            height: "600px",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(5px)",
            padding: "20px",
            color: "white",
          }}
        >
          <ChatInterface
            webhookUrl={import.meta.env.VITE_N8N_WEBHOOK_URL}
            onSend={(msg) => console.log("User sent:", msg)}
          />
        </div>
      </div>
    </div>
  );
};

export default RaiseQuery;
