import useFormStore from "../store/formStore";

function ExportPanel() {

  const { schema } = useFormStore();

  if (!schema) return null;

  // Export JSON file
  const exportJSON = () => {

    const blob = new Blob(
      [JSON.stringify(schema, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "form-schema.json";
    a.click();

    URL.revokeObjectURL(url);
  };


  // Copy React code snippet
  const copyCode = () => {

    const code =
`import Form from "@rjsf/core";
import validator from "@rjsf/validator-ajv8";

function MyForm() {
  return (
    <Form
      schema=${JSON.stringify(schema, null, 2)}
      validator={validator}
    />
  );
}

export default MyForm;`;

    navigator.clipboard.writeText(code);

    alert("React form code copied!");
  };


  // Copy CURL request
  const copyCurl = () => {

    const curl =
`curl -X POST http://localhost:8080/api/form/generate \\
-H "Content-Type: application/json" \\
-d '{"prompt":"Create a form with name and email"}'`;

    navigator.clipboard.writeText(curl);

    alert("Curl command copied!");
  };


  return (

    <div
      data-testid="export-panel"
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #eee",
        borderRadius: "10px",
        background: "#fafafa"
      }}
    >

      <h3 style={{marginBottom:"15px"}}>Export</h3>

      <div style={{display:"flex", gap:"12px"}}>

        <button
          data-testid="export-json-button"
          onClick={exportJSON}
          style={{
            padding:"8px 14px",
            borderRadius:"8px",
            border:"1px solid #ddd",
            background:"white",
            cursor:"pointer"
          }}
        >
          Export JSON
        </button>

        <button
          data-testid="copy-code-button"
          onClick={copyCode}
          style={{
            padding:"8px 14px",
            borderRadius:"8px",
            border:"1px solid #ddd",
            background:"white",
            cursor:"pointer"
          }}
        >
          Copy Code
        </button>

        <button
          data-testid="copy-curl-button"
          onClick={copyCurl}
          style={{
            padding:"8px 14px",
            borderRadius:"8px",
            border:"1px solid #ddd",
            background:"white",
            cursor:"pointer"
          }}
        >
          Copy Curl
        </button>

      </div>

    </div>

  );
}

export default ExportPanel;