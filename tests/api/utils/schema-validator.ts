
import Ajv from 'ajv';

const ajv = new Ajv({
  allErrors: true
});

export function validateSchema(schema: object, data: unknown): void {
  const validate = ajv.compile(schema);
  const isValid = validate(data);

  if (!isValid) {
    throw new Error(
      `API response schema validation failed:\n${JSON.stringify(
        validate.errors,
        null,
        2
      )}`
    );
  }
}
