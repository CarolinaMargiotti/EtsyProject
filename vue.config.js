const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  configureWebpack: {
    module: {
      rules: [
        {
          // vue-loader 15's generated entry module imports each <style> block as a
          // default export; newer webpack warns because plain CSS has no exports.
          // Styles are still extracted fine, so skip that check only for the
          // generated .vue entry module (not the <script> block itself).
          test: /\.vue$/,
          resourceQuery: { not: [/type=/] },
          parser: { importExportsPresence: false }
        }
      ]
    }
  }
})
