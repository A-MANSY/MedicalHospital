// import './App.css'
import Btn2 from './Btn2'


export default function ServiceCard({ icon, title, text, Color,children }) {
  return (
    <div 
      className="service-card"
      style={{
        width: "280px",
        padding: "25px",
        borderRadius: "20px",
        background: "white",
        boxShadow: "0 0 25px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      {/* Icon Box */}
      <div
        style={{
          width: "100px",
          color:"#12127e",
          height: "100px",
          fontSize:"70px",
          borderRadius: "18px",
          background: "#F7F7FF",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "5px"
        }}
      >
       {icon}
      </div>

      {/* Title */}
      <h2
        style={{
          color: "#0000ee",
          fontSize: "22px",
          fontWeight: "700"
        }}
      >
        {title}
      </h2>

      {/* Text */}
      <p
        style={{
          color: "#0000008f ",
          fontSize: "15px",
          lineHeight: "1.6",
          marginBottom: "10px"
        }}
      >
        {text}
      </p>

      {/* Button (from props children) */}
      <Btn2 style={{ marginTop: "10px" }} Color={Color}>
        {children}
      </Btn2>
    </div>
  );
}
