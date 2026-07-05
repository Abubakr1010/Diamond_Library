export const fontFamily = {
  sans: 'Publica Sans',
};

export const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  bold: '700',
};

// 2. Size and Line Height Pairings (from your Figma specifications)
export const fontSizes = {
  11: {
    fontSize: 11,
    lineHeight: 18,
  },
  12: {
    fontSize: 12,
    lineHeight: 18,
  },
  
  14: {
    fontSize: 14,
    lineHeight: 21,
  },

  16: {
    fontSize: 16,
    lineHeight: 24,
  },

  18: {
    fontSize: 18,
    lineHeight: 27,
  },

  24: {
    fontSize: 24,
    lineHeight: 36,
  },

  28: {
    fontSize: 28,
    lineHeight: 42,
  },

  64: {
    fontSize: 64,
    lineHeight: 78,
  },

  90: {
    fontSize: 90,
    lineHeight: 99,
  },
};

// 3. Combined Semantic Typography Tokens
export const typography = {
  body11: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['11'].fontSize,
    lineHeight: fontSizes['11'].lineHeight,
  },
  body12: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['12'].fontSize,
    lineHeight: fontSizes['12'].lineHeight,
  },
  body14: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['14'].fontSize,
    lineHeight: fontSizes['14'].lineHeight,
  },
  body16: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['16'].fontSize,
    lineHeight: fontSizes['16'].lineHeight,
  },
  body18: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['18'].fontSize,
    lineHeight: fontSizes['18'].lineHeight,
  },
  body24: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['24'].fontSize,
    lineHeight: fontSizes['24'].lineHeight,
  },
  body28: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['28'].fontSize,
    lineHeight: fontSizes['28'].lineHeight,
  },
  body64: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['64'].fontSize,
    lineHeight: fontSizes['64'].lineHeight,
  },
  body90: {
    fontFamily: fontFamily.sans,
    fontSize: fontSizes['90'].fontSize,
    lineHeight: fontSizes['90'].lineHeight,
  },
};