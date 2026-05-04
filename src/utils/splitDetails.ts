export const splitDetails = (value?: string | null) =>
    value
      ?.split(';')
      .map((item) => item.trim())
      .filter(Boolean) ?? [];