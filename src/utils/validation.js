// Generic, schema-driven input validation with per-field error messages
// API:
// validateInputs({ values, schema })
//   values: { [fieldKey]: string }
//   schema: {
//     [fieldKey]: {
//       label?: string,
//       type: 'integer' | 'decimal',
//       required?: boolean,
//       min?: number,
//       max?: number,
//       inclusiveMin?: boolean, // default true
//       inclusiveMax?: boolean, // default true
//       messages?: { required?: string, type?: string, min?: string, max?: string }
//     }
//   }
// Returns: { isValid, isAnyEmpty, errors: { [fieldKey]: string | undefined }, parsed: { [fieldKey]: number } }
export function validateInputs({ values = {}, schema = {} }) {
  const errors = {}
  const parsed = {}

  const fieldKeys = Object.keys(schema)
  const isAnyEmpty = fieldKeys.some((key) => (values[key] ?? '') === '')

  for (const key of fieldKeys) {
    const config = schema[key] || {}
    const raw = values[key]
    const label = config.label || key
    const type = config.type || 'decimal'
    const required = config.required === true

    // Required check
    if (required && (raw === '' || raw === undefined || raw === null)) {
      errors[key] = message(config, 'required') || `${label} is required`
      parsed[key] = NaN
      continue
    }

    // Skip further checks if empty and not required
    if (raw === '' || raw === undefined || raw === null) {
      parsed[key] = NaN
      continue
    }

    // Type parsing
    const valueNum = type === 'integer' ? parseInt(raw, 10) : parseFloat(raw)
    if (Number.isNaN(valueNum)) {
      errors[key] = message(config, 'type') || `${label} must be a valid ${type}`
      parsed[key] = NaN
      continue
    }

    // Bounds
    const inclusiveMin = config.inclusiveMin !== undefined ? config.inclusiveMin : true
    const inclusiveMax = config.inclusiveMax !== undefined ? config.inclusiveMax : true

    if (typeof config.min === 'number') {
      const okMin = inclusiveMin ? valueNum >= config.min : valueNum > config.min
      if (!okMin) {
        errors[key] = message(config, 'min') || `${label} must be ${inclusiveMin ? 'at least' : 'greater than'} ${config.min}`
      }
    }

    if (!errors[key] && typeof config.max === 'number') {
      const okMax = inclusiveMax ? valueNum <= config.max : valueNum < config.max
      if (!okMax) {
        errors[key] = message(config, 'max') || `${label} must be ${inclusiveMax ? 'at most' : 'less than'} ${config.max}`
      }
    }

    parsed[key] = valueNum
  }

  const isValid = Object.values(errors).every((msg) => !msg)

  return { isValid, isAnyEmpty, errors, parsed}
}

function message(config, kind) {
  return config.messages && config.messages[kind]
}
