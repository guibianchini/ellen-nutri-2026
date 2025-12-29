module.exports = {
  plugins: [
    require('postcss-import'),  // Resolve @import e junta tudo
    require('cssnano')({        // Minifica
      preset: ['default', {
        discardComments: { removeAll: true },
        normalizeWhitespace: true,
      }]
    })
  ]
}
