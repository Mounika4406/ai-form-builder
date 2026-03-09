import ChatPane from "./components/ChatPane";
import FormRenderer from "./components/FormRenderer";
import SchemaDiff from "./components/SchemaDiff";
import ExportPanel from "./components/ExportPanel";

function App() {

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "#eef2f7",
      padding: "20px",
      boxSizing: "border-box",
      gap: "20px",
      fontFamily: "Inter, sans-serif"
    }}>

      {/* CHAT PANEL */}
      <div
        data-testid="chat-pane"
        style={{
          width: "30%",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        <ChatPane/>
      </div>

      {/* FORM PANEL */}
      <div
        data-testid="form-renderer-pane"
        style={{
          width: "70%",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          padding: "30px",
          overflowY: "auto"
        }}
      >
        <FormRenderer/>
        <SchemaDiff/>
        <ExportPanel/>
      </div>

    </div>
  );
}

export default App;