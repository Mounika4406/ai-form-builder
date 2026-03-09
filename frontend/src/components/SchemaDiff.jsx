import useFormStore from "../store/formStore";

function SchemaDiff() {

  const { schema, previousSchema } = useFormStore();

  if (!previousSchema) return null;

  const newFields = Object.keys(schema.properties)
    .filter(f => !previousSchema.properties?.[f]);

  if (newFields.length === 0) return null;

  return (
    <div data-testid="schema-diff-panel">

      <h4>Schema Changes</h4>

      {newFields.map(f=>(
        <div key={f}>+ {f}</div>
      ))}

    </div>
  );
}

export default SchemaDiff;