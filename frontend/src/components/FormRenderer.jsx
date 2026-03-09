import Form from "@rjsf/core";
import validator from "@rjsf/validator-ajv8";
import useFormStore from "../store/formStore";
import { useState } from "react";

function FormRenderer() {

  const { schema } = useFormStore();
  const [formData,setFormData] = useState({});

  if (!schema) return <div>No form generated yet</div>;

  const filteredProperties = {};

  Object.keys(schema.properties).forEach(key=>{

    const field = schema.properties[key];

    if(!field["x-show-when"]) {
      filteredProperties[key] = field;
      return;
    }

    const condition = field["x-show-when"];

    if(formData[condition.field] === condition.equals){
      filteredProperties[key] = field;
    }

  });

  const filteredSchema = {
    ...schema,
    properties: filteredProperties
  };

  return (
    <div>

      <h3>Generated Form</h3>

      <Form
        schema={filteredSchema}
        validator={validator}
        formData={formData}
        onChange={(e)=>setFormData(e.formData)}
      />

    </div>
  );
}

export default FormRenderer;